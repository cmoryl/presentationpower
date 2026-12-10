import { describe, expect, it } from "vitest";
import { SJB_SOCIAL_SETS, sjbSetUse } from "../sjb-social-sets";
describe("social sets page", () => {
  it("sorts sizes into plain groups", () => {
    expect(sjbSetUse({ kind: "social", w: 1080, h: 1920 })).toBe("story");
    expect(sjbSetUse({ kind: "social", w: 1200, h: 628 })).toBe("link");
    expect(sjbSetUse({ kind: "social", w: 1080, h: 1350 })).toBe("post");
    expect(sjbSetUse({ kind: "ticketera", w: 720, h: 720 })).toBe("tickets");
  });
  it("keeps the matchup set not for release and the talent set released", () => {
    expect(SJB_SOCIAL_SETS.find(s => s.id === "matchup")?.released).toBe(false);
    expect(SJB_SOCIAL_SETS.find(s => s.id === "talent")?.released).toBe(true);
    for (const s of SJB_SOCIAL_SETS) expect(s.items.length).toBe(26);
  });
});
