import { describe, expect, it } from "vitest";
import { buildInvitationTiming } from "../src/saas/services/invitation-timing.js";

describe("buildInvitationTiming", () => {
  it("returns null without enough samples or when PROC already exists", () => {
    expect(
      buildInvitationTiming({
        lagDays: [10, 12, 14],
        reqStartAt: new Date(),
        hasRelatedProc: false,
      }),
    ).toBeNull();
    expect(
      buildInvitationTiming({
        lagDays: [10, 12, 14, 16, 20, 22, 30],
        reqStartAt: new Date(),
        hasRelatedProc: true,
      }),
    ).toBeNull();
  });

  it("builds day clock and progress inside the typical window", () => {
    const lagDays = [8, 10, 12, 14, 16, 18, 20, 22, 24, 28];
    const reqStartAt = new Date(Date.now() - 15 * 24 * 60 * 60 * 1000);
    const timing = buildInvitationTiming({
      lagDays,
      reqStartAt,
      hasRelatedProc: false,
    });
    expect(timing).not.toBeNull();
    expect(timing!.sampleCount).toBe(10);
    expect(timing!.daysSinceReq).toBe(15);
    expect(timing!.p20Days).toBeTypeOf("number");
    expect(timing!.p80Days).toBeTypeOf("number");
    expect(timing!.labelEl).toMatch(/Ημέρα 15/);
    expect(timing!.progress).not.toBeNull();
    expect(timing!.progress!).toBeGreaterThan(0);
    expect(timing!.progress!).toBeLessThanOrEqual(1);
  });
});
