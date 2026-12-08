import { describe, expect, it } from "vitest";
import { __silentAwardRecordTypes } from "../src/saas/services/silent-awards.js";
import { decideProductEmail } from "../src/saas/services/email-channel-policy.js";
import { entitlementsForPlanKey } from "../src/saas/plans/catalog.js";
import { slackPrefKindForAttentionType } from "../src/saas/services/slack-channel-policy.js";
import { attentionTitleFor } from "../src/saas/services/attention.js";
import { resolveNotificationUrgency } from "../src/saas/services/notification-urgency.js";

const prefsOn = {
  emailEnabled: true,
  emailDeliveryMode: "IMMEDIATE" as const,
  weeklyEmailEnabled: true,
  recipients: [] as string[],
  events: {
    newOpportunity: true,
    relatedActOnFollowed: true,
    deadlineRadar: true,
    postSubmissionUpdate: true,
  },
};

describe("silent award policy", () => {
  it("targets AWRD and CONTRACT only", () => {
    const types = __silentAwardRecordTypes();
    expect(types.has("AWRD")).toBe(true);
    expect(types.has("CONTRACT")).toBe(true);
    expect(types.has("PROC")).toBe(false);
  });

  it("allows Pro immediate email for silent award misses", () => {
    const decision = decideProductEmail({
      plan: entitlementsForPlanKey("pro"),
      prefs: prefsOn,
      type: "SILENT_AWARD_MISSED",
    });
    expect(decision.allow).toBe(true);
    if (decision.allow) {
      expect(decision.path).toBe("immediate");
    }
  });

  it("defers Free plan to weekly digest", () => {
    const decision = decideProductEmail({
      plan: entitlementsForPlanKey("free"),
      prefs: prefsOn,
      type: "SILENT_AWARD_MISSED",
    });
    expect(decision.allow).toBe(false);
    if (!decision.allow) {
      expect(decision.reason).toBe("deferred_to_weekly_digest");
    }
  });

  it("routes Slack/push prefs and urgency for silent award", () => {
    expect(slackPrefKindForAttentionType("SILENT_AWARD_MISSED")).toBe(
      "newOpportunity",
    );
    expect(attentionTitleFor("SILENT_AWARD_MISSED", "CONFIRMED")).toMatch(
      /Κατακυρώθηκε/,
    );
    expect(
      resolveNotificationUrgency({
        type: "SILENT_AWARD_MISSED",
        planImmediateNewOpportunity: true,
        score: 80,
      }),
    ).toBe("IMPORTANT");
  });
});
