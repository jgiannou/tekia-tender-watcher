import type { PrismaClient, RecordType } from "@prisma/client";
import { HIGH_MATCH_SCORE_THRESHOLD } from "../plans/catalog.js";
import { pruneAttentionEventsForOrg } from "./attention.js";
import { queueAttentionEmail } from "./notify.js";

const AWARD_TYPES = new Set<RecordType>(["AWRD", "CONTRACT"]);
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Regret engine: org matched a REQ earlier, never followed/monitored it,
 * then an award/contract landed on that thread (parent link or RelatedActLink).
 * In-app always; email follows NEW_OPPORTUNITY channel policy.
 */
export const detectSilentAwards = async (
  prisma: PrismaClient,
  options?: { lookbackHours?: number; limit?: number },
): Promise<{ scanned: number; eventsCreated: number }> => {
  const lookbackHours = options?.lookbackHours ?? 72;
  const limit = options?.limit ?? 40;
  const since = new Date(Date.now() - lookbackHours * 60 * 60 * 1000);

  const awards = await prisma.tender.findMany({
    where: {
      recordType: { in: ["AWRD", "CONTRACT"] },
      firstSeenAt: { gte: since },
    },
    select: {
      id: true,
      referenceNumber: true,
      recordType: true,
      title: true,
      contractingAuthority: true,
      winnerName: true,
      awardAmount: true,
      firstSeenAt: true,
      parentTenderId: true,
    },
    orderBy: { firstSeenAt: "desc" },
    take: limit,
  });

  if (awards.length === 0) return { scanned: 0, eventsCreated: 0 };

  let eventsCreated = 0;

  for (const award of awards) {
    const sourceIds = new Set<string>();
    if (award.parentTenderId) sourceIds.add(award.parentTenderId);

    const links = await prisma.relatedActLink.findMany({
      where: {
        targetTenderId: award.id,
        confidence: { not: "DISMISSED" },
      },
      select: { sourceTenderId: true },
      take: 8,
    });
    for (const link of links) sourceIds.add(link.sourceTenderId);

    if (sourceIds.size === 0) continue;

    const sources = await prisma.tender.findMany({
      where: { id: { in: [...sourceIds] }, recordType: "REQ" },
      select: {
        id: true,
        referenceNumber: true,
        title: true,
        contractingAuthority: true,
        submissionDate: true,
        firstSeenAt: true,
      },
    });

    for (const source of sources) {
      const matched = await prisma.organizationTender.findMany({
        where: {
          tenderId: source.id,
          following: false,
          monitoringActive: false,
          OR: [
            { score: { gte: HIGH_MATCH_SCORE_THRESHOLD } },
            { relevanceStatus: { in: ["RELEVANT", "NEEDS_REVIEW"] } },
          ],
          // Matched at least 2 days before we first saw the award.
          createdAt: { lte: new Date(award.firstSeenAt.getTime() - 2 * DAY_MS) },
        },
        select: {
          id: true,
          organizationId: true,
          score: true,
          createdAt: true,
        },
        take: 80,
      });

      for (const orgTender of matched) {
        const dedupeKey = `SILENT_AWARD_MISSED:${orgTender.id}:${award.id}`;
        const daysSinceMatch = Math.max(
          1,
          Math.round(
            (award.firstSeenAt.getTime() - orgTender.createdAt.getTime()) /
              DAY_MS,
          ),
        );
        const awardLabel =
          award.recordType === "CONTRACT" ? "σύμβαση" : "κατακύρωση";
        const title =
          source.title?.trim() ||
          award.title?.trim() ||
          `Χαμένη ${awardLabel} · ${source.referenceNumber}`;

        try {
          const event = await prisma.organizationAttentionEvent.create({
            data: {
              organizationId: orgTender.organizationId,
              organizationTenderId: orgTender.id,
              relatedTenderId: award.id,
              type: "SILENT_AWARD_MISSED",
              title,
              dedupeKey,
              metadata: {
                kind: "silent_award_missed",
                daysSinceMatch,
                score: orgTender.score,
                referenceNumber: source.referenceNumber,
                recordType: "REQ",
                tenderTitle: source.title,
                authority:
                  source.contractingAuthority ?? award.contractingAuthority,
                relatedTenderTitle: award.title,
                relatedReferenceNumber: award.referenceNumber,
                relatedRecordType: award.recordType,
                winnerName: award.winnerName,
                awardAmount: award.awardAmount,
                sourceTenderTitle: source.title,
                sourceReferenceNumber: source.referenceNumber,
              },
            },
          });
          eventsCreated += 1;
          queueAttentionEmail(prisma, event.id);
          await pruneAttentionEventsForOrg(prisma, orgTender.organizationId);
        } catch (error) {
          if (
            error &&
            typeof error === "object" &&
            "code" in error &&
            (error as { code?: string }).code === "P2002"
          ) {
            continue;
          }
          throw error;
        }
      }
    }
  }

  return { scanned: awards.length, eventsCreated };
};

/** Test helper — expose award type set. */
export const __silentAwardRecordTypes = (): Set<RecordType> => AWARD_TYPES;
