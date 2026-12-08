import type { PrismaClient } from "@prisma/client";
import { requireOrgMembership } from "../auth/org-context.js";

const MONTH_LABELS_EL = [
  "Ιαν",
  "Φεβ",
  "Μαρ",
  "Απρ",
  "Μάι",
  "Ιουν",
  "Ιουλ",
  "Αυγ",
  "Σεπ",
  "Οκτ",
  "Νοε",
  "Δεκ",
];

export type BuyerCalendarMonth = {
  month: number; // 1–12
  labelEl: string;
  count: number;
  /** Relative intensity 0–1 within this buyer row. */
  intensity: number;
};

export type BuyerCalendarRow = {
  authority: string;
  totalActs: number;
  peakMonths: number[];
  months: BuyerCalendarMonth[];
  matchedInOrg: number;
};

export type BuyerCalendarResult = {
  yearsLookback: number;
  generatedAt: string;
  buyers: BuyerCalendarRow[];
  noteEl: string;
};

const normalizeAuthority = (value: string | null | undefined): string | null => {
  const t = value?.trim().replace(/\s+/g, " ");
  return t && t.length >= 3 ? t : null;
};

/**
 * Seasonal publish pattern for contracting authorities the org already touched
 * (matched / followed). Deterministic histogram from Tender.submissionDate —
 * not AI.
 */
export const getBuyerCalendarForOrganization = async (
  prisma: PrismaClient,
  input: { userId: string; organizationId: string | null; limit?: number },
): Promise<BuyerCalendarResult> => {
  const { organizationId } = await requireOrgMembership(
    prisma,
    input.userId,
    input.organizationId,
  );
  const limit = Math.min(40, Math.max(5, input.limit ?? 18));
  const yearsLookback = 3;
  const since = new Date();
  since.setFullYear(since.getFullYear() - yearsLookback);

  const orgTouches = await prisma.organizationTender.findMany({
    where: { organizationId },
    select: {
      tender: { select: { contractingAuthority: true } },
    },
    take: 500,
    orderBy: { updatedAt: "desc" },
  });

  const touchCounts = new Map<string, number>();
  for (const row of orgTouches) {
    const authority = normalizeAuthority(row.tender.contractingAuthority);
    if (!authority) continue;
    const key = authority.toLocaleLowerCase("el");
    touchCounts.set(key, (touchCounts.get(key) ?? 0) + 1);
  }

  const rankedAuthorities = [...touchCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);

  // Keep display casing from most recent tender with that authority.
  const displayName = new Map<string, string>();
  for (const row of orgTouches) {
    const authority = normalizeAuthority(row.tender.contractingAuthority);
    if (!authority) continue;
    const key = authority.toLocaleLowerCase("el");
    if (!displayName.has(key)) displayName.set(key, authority);
  }

  const buyers: BuyerCalendarRow[] = [];

  for (const [key, matchedInOrg] of rankedAuthorities) {
    const authority = displayName.get(key) ?? key;
    const tenders = await prisma.tender.findMany({
      where: {
        contractingAuthority: { equals: authority, mode: "insensitive" },
        submissionDate: { gte: since },
        recordType: { in: ["REQ", "PROC"] },
      },
      select: { submissionDate: true },
      take: 600,
    });

    const monthCounts = Array.from({ length: 12 }, () => 0);
    for (const tender of tenders) {
      if (!tender.submissionDate) continue;
      const m = tender.submissionDate.getUTCMonth();
      monthCounts[m] = (monthCounts[m] ?? 0) + 1;
    }
    const max = Math.max(0, ...monthCounts);
    const totalActs = monthCounts.reduce((a, b) => a + b, 0);
    if (totalActs < 3) continue;

    const months: BuyerCalendarMonth[] = monthCounts.map((count, idx) => ({
      month: idx + 1,
      labelEl: MONTH_LABELS_EL[idx]!,
      count,
      intensity: max > 0 ? count / max : 0,
    }));

    const peakMonths = months
      .filter((m) => m.intensity >= 0.7 && m.count > 0)
      .map((m) => m.month);

    buyers.push({
      authority,
      totalActs,
      peakMonths,
      months,
      matchedInOrg,
    });
  }

  buyers.sort((a, b) => b.matchedInOrg - a.matchedInOrg || b.totalActs - a.totalActs);

  return {
    yearsLookback,
    generatedAt: new Date().toISOString(),
    buyers,
    noteEl:
      "Μήνες με περισσότερες δημοσιεύσεις REQ/PROC ανά φορέα από το ιστορικό ΚΗΜΔΗΣ (όχι πρόβλεψη AI). Βάση: φορείς που έχετε ήδη δει στις ευκαιρίες σας.",
  };
};
