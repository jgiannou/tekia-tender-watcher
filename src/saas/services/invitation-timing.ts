import type { PrismaClient } from "@prisma/client";

export type InvitationTimingStats = {
  sampleCount: number;
  p50Days: number | null;
  p20Days: number | null;
  p80Days: number | null;
  /** Days since REQ submission (or firstSeen). */
  daysSinceReq: number | null;
  /** 0–1 progress through typical window (p20→p80), clamped. */
  progress: number | null;
  labelEl: string;
  descriptionEl: string;
};

const percentile = (sorted: number[], p: number): number | null => {
  if (sorted.length === 0) return null;
  const idx = Math.min(
    sorted.length - 1,
    Math.max(0, Math.ceil((p / 100) * sorted.length) - 1),
  );
  return sorted[idx] ?? null;
};

const DAY_MS = 24 * 60 * 60 * 1000;

type CacheEntry = { at: number; days: number[] };
let globalCache: CacheEntry | null = null;
const CACHE_TTL_MS = 30 * 60 * 1000;

/**
 * Historical REQ→PROC lag from confirmed/likely RelatedActLink pairs.
 * Optional authority filter narrows to the same contracting authority.
 */
export const loadReqToProcLagDays = async (
  prisma: PrismaClient,
  options?: { authority?: string | null },
): Promise<number[]> => {
  const authority = options?.authority?.trim() || null;
  if (!authority && globalCache && Date.now() - globalCache.at < CACHE_TTL_MS) {
    return globalCache.days;
  }

  const links = await prisma.relatedActLink.findMany({
    where: {
      relationType: { in: ["REQ_TO_PROC", "REQ_PROC"] },
      confidence: { in: ["CONFIRMED", "LIKELY"] },
      sourceTender: {
        recordType: "REQ",
        ...(authority
          ? { contractingAuthority: { equals: authority, mode: "insensitive" } }
          : {}),
      },
      targetTender: { recordType: "PROC" },
    },
    select: {
      sourceTender: {
        select: { submissionDate: true, firstSeenAt: true },
      },
      targetTender: {
        select: { submissionDate: true, firstSeenAt: true },
      },
    },
    take: authority ? 200 : 800,
    orderBy: { createdAt: "desc" },
  });

  const days: number[] = [];
  for (const link of links) {
    const reqAt =
      link.sourceTender.submissionDate?.getTime() ??
      link.sourceTender.firstSeenAt.getTime();
    const procAt =
      link.targetTender.submissionDate?.getTime() ??
      link.targetTender.firstSeenAt.getTime();
    if (!Number.isFinite(reqAt) || !Number.isFinite(procAt)) continue;
    const lag = Math.round((procAt - reqAt) / DAY_MS);
    if (lag < 0 || lag > 365) continue;
    days.push(lag);
  }

  if (!authority) {
    globalCache = { at: Date.now(), days };
  }
  return days;
};

export const buildInvitationTiming = (input: {
  lagDays: number[];
  reqStartAt: Date | null;
  hasRelatedProc: boolean;
}): InvitationTimingStats | null => {
  if (input.hasRelatedProc) return null;
  if (!input.reqStartAt) return null;
  const sorted = [...input.lagDays].sort((a, b) => a - b);
  if (sorted.length < 5) return null;

  const p20 = percentile(sorted, 20);
  const p50 = percentile(sorted, 50);
  const p80 = percentile(sorted, 80);
  const daysSinceReq = Math.max(
    0,
    Math.round((Date.now() - input.reqStartAt.getTime()) / DAY_MS),
  );

  let progress: number | null = null;
  if (p20 != null && p80 != null && p80 > p20) {
    progress = Math.min(1, Math.max(0, (daysSinceReq - p20) / (p80 - p20)));
  }

  const windowLabel =
    p20 != null && p80 != null
      ? `συνήθως σε ${p20}–${p80} ημέρες`
      : p50 != null
        ? `συνήθως ~${p50} ημέρες`
        : "χωρίς επαρκή δείγματα";

  const phase =
    p80 != null && daysSinceReq > p80
      ? "Έχετε περάσει το τυπικό παράθυρο — η πρόσκληση μπορεί να αργεί ή να μην εκδοθεί."
      : p50 != null && daysSinceReq >= p50
        ? "Είστε μέσα στο συνηθισμένο παράθυρο έκδοσης πρόσκλησης."
        : "Ακόμα νωρίς για το τυπικό παράθυρο — καλό διάστημα για προετοιμασία φακέλου.";

  return {
    sampleCount: sorted.length,
    p50Days: p50,
    p20Days: p20,
    p80Days: p80,
    daysSinceReq,
    progress,
    labelEl: `Ημέρα ${daysSinceReq} · ${windowLabel}`,
    descriptionEl: phase,
  };
};

export const resolveInvitationTimingForReq = async (
  prisma: PrismaClient,
  input: {
    authority: string | null;
    reqStartAt: Date | null;
    hasRelatedProc: boolean;
  },
): Promise<InvitationTimingStats | null> => {
  if (input.hasRelatedProc || !input.reqStartAt) return null;
  let lagDays = await loadReqToProcLagDays(prisma, {
    authority: input.authority,
  });
  if (lagDays.length < 5) {
    lagDays = await loadReqToProcLagDays(prisma, { authority: null });
  }
  return buildInvitationTiming({
    lagDays,
    reqStartAt: input.reqStartAt,
    hasRelatedProc: input.hasRelatedProc,
  });
};

/** Test-only. */
export const __resetInvitationTimingCache = (): void => {
  globalCache = null;
};
