import type { PrismaClient } from "@prisma/client";
import type { KimdisClient } from "../../kimdis/client.js";
import {
  flushImmediateRelatedActEmails,
  flushOpportunityEmailDigests,
  flushRelatedActEmailDigests,
} from "../services/notify.js";
import { athensHourKey } from "../services/digest-hours.js";
import { monitorFollowedThreads } from "./monitor-followed-threads.js";
import { runDeadlineRadarForOrganizations } from "./deadline-radar.js";
import {
  listOrganizationsDueAtHour,
  runPeriodicWatchProfileScans,
} from "./periodic-watch-scans.js";
import { processPromotionLifecycleEmails } from "../services/promotions.js";

/**
 * Hourly Athens wave: orgs whose selected digest hour matches now.
 * Respects plan slot caps via normalizeDigestHours + periodic quota.
 * Free weekly cadence is excluded (empty digestHours).
 */
export const runHourlyNotificationWave = async (
  prisma: PrismaClient,
  kimdis: KimdisClient | undefined,
  now = new Date(),
): Promise<{
  hour: string;
  dueOrgs: number;
  scans: Awaited<ReturnType<typeof runPeriodicWatchProfileScans>>;
  opportunityFlush: Awaited<ReturnType<typeof flushOpportunityEmailDigests>>;
  relatedFlush: Awaited<ReturnType<typeof flushRelatedActEmailDigests>>;
  immediateRelatedFlush: Awaited<ReturnType<typeof flushImmediateRelatedActEmails>>;
  deadlineRadar: Awaited<ReturnType<typeof runDeadlineRadarForOrganizations>>;
  promotions: Awaited<ReturnType<typeof processPromotionLifecycleEmails>>;
}> => {
  const hour = athensHourKey(now);
  const dueOrgIds = await listOrganizationsDueAtHour(prisma, hour);

  const scans = await runPeriodicWatchProfileScans(prisma, kimdis, {
    dueHour: hour,
    organizationIds: dueOrgIds,
  });

  // Discover related acts globally (incl. a small public-UI budget).
  // Unbounded JSF scrapes here freeze the API for minutes every hour.
  await monitorFollowedThreads(prisma, {
    enablePublicUiDiscovery: true,
    maxPublicUiDiscoveries: 5,
    publicUiTimeoutMs: 8_000,
    preferPriorityPublicUi: true,
  });

  const opportunityFlush = await flushOpportunityEmailDigests(prisma, {
    organizationIds: dueOrgIds,
  });

  // Pro IMMEDIATE related: all such orgs (not only digest-hour due).
  const immediateRelatedFlush = await flushImmediateRelatedActEmails(prisma);
  // Digest related: only orgs due this hour.
  const relatedFlush = await flushRelatedActEmailDigests(prisma, {
    organizationIds: dueOrgIds,
    modes: ["DIGEST"],
  });

  const deadlineRadar = await runDeadlineRadarForOrganizations(
    prisma,
    dueOrgIds,
  );

  const promotions = await processPromotionLifecycleEmails(prisma, { now });

  return {
    hour,
    dueOrgs: dueOrgIds.length,
    scans,
    opportunityFlush,
    relatedFlush,
    immediateRelatedFlush,
    deadlineRadar,
    promotions,
  };
};
