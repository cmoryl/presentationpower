import { describe, expect, it } from "vitest";
import { EVENT_PLAYBOOKS, getExpandedCollateral, getPlaybook } from "@/lib/event-playbooks";
import { SJB_EVENT } from "@/lib/san-juan-bowl";
import { KIT_PROFILES_BY_ID, SOCIAL_FORMATS_BY_ID } from "@/lib/social-formats";

describe("stadium bowl game archetype", () => {
  const pb = getPlaybook("stadium-bowl-game");

  it("is a stadium-game playbook with the heavy physical collateral", () => {
    expect(pb?.kind).toBe("stadium-game");
    expect(pb?.chip).toBe("Bowl game");
    expect(KIT_PROFILES_BY_ID[pb!.kitProfileId]).toBeDefined();
    const base = EVENT_PLAYBOOKS.find((p) => p.kind === "webinar")!;
    expect(getExpandedCollateral(pb!).length - pb!.deliverables.length).toBeGreaterThan(
      getExpandedCollateral(base).length - base.deliverables.length,
    );
  });

  it("uses only existing format ids across its five phases", () => {
    expect(pb?.phases.map((p) => p.label)).toEqual([
      "Teams announced",
      "Countdown",
      "Game week print",
      "Game day live",
      "Winners and recap",
    ]);
    for (const phase of pb!.phases)
      for (const id of phase.formats) expect(SOCIAL_FORMATS_BY_ID[id], id).toBeDefined();
  });

  it("carries placeholder facts, never the San Juan Bowl's", () => {
    const text = JSON.stringify(pb);
    expect(pb?.facts.name).toBe("Example Bowl");
    expect(text).not.toContain("San Juan");
    expect(text).not.toContain(SJB_EVENT.venue);
    expect(text).not.toContain(SJB_EVENT.kickoffUtc.slice(0, 10));
  });
});
