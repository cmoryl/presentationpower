import { describe, expect, it } from "vitest";
import { SJB_EVENT } from "./san-juan-bowl";
import { SJB_MATCHUP_SHIRT_EXAMPLES, SJB_SHIRT_MATCHUP_ORDER, sjbCurrentShirtPicture, SJB_AUDITED_SHIRT_NAMES, sjbCurrentShirtStudio, sjbShirtIsCurrent, sjbShirtFitPicture } from "./sjb-shirt-refresh";

describe("announced-team shirt examples", () => {
  it("keeps the replacement Fresno State logo on the left and South Alabama on the right", () => {
    expect(SJB_SHIRT_MATCHUP_ORDER.map((team) => team.name)).toEqual(["Fresno State", "South Alabama"]);
    expect(SJB_SHIRT_MATCHUP_ORDER[0].logo.filename).toBe("fresno-state-bulldogs.png");
    expect(SJB_SHIRT_MATCHUP_ORDER[1].logo.filename).toBe("south-alabama-jaguars.png");
    expect(SJB_SHIRT_MATCHUP_ORDER[0].logo.url).toBe(SJB_EVENT.home.logo.url);
    expect(SJB_SHIRT_MATCHUP_ORDER[1].logo.url).toBe(SJB_EVENT.away.logo.url);
  });

  it("replaces the pre-announcement jersey example without exposing its original picture", () => {
    const current = sjbCurrentShirtPicture("distressed-jersey-navy-gold", "archived-original");
    expect(current).not.toBe("archived-original");
    expect(current).toContain("jersey-no-conference-marks.jpg");
  });

  it("uses placement-corrected front/back sets while leaving unrelated originals alone", () => {
    expect(sjbCurrentShirtPicture("set-men-white-navy-shield-left-chest-front-black-playbook-back", "old-flat")).toContain("set-men-white");
    expect(sjbCurrentShirtPicture("role-staff-navy", "unchanged-staff")).not.toBe("unchanged-staff");
  });

  it("covers every current group and retires stale monogram artwork", () => {
    expect(SJB_AUDITED_SHIRT_NAMES).toHaveLength(38);
    for (const name of SJB_AUDITED_SHIRT_NAMES) {
      expect(sjbCurrentShirtPicture(name, "old")).not.toBe("old");
      if (name.startsWith("set-")) expect(sjbCurrentShirtStudio(name)).toContain("studio-set-");
    }
    expect(sjbShirtIsCurrent("design-09-charcoal")).toBe(false);
    expect(sjbShirtIsCurrent("set-kids-black-wordmark-front-stacked-flag-back")).toBe(false);
  });

  it("keeps all three colourways separate from the production master", () => {
    expect(SJB_MATCHUP_SHIRT_EXAMPLES.map((example) => example.id)).toEqual(["navy", "white", "charcoal"]);
    for (const example of SJB_MATCHUP_SHIRT_EXAMPLES) {
      expect(new Set([example.pair, example.studio, example.artwork]).size).toBe(3);
    }
  });
  it("provides distinct men, women and kids views for every tee version", () => {
    for (const name of SJB_AUDITED_SHIRT_NAMES.filter((name) => !name.startsWith("distressed-jersey"))) {
      const views = (["men", "women", "kids"] as const).map((fit) => sjbShirtFitPicture(name, "missing", fit));
      expect(new Set(views).size).toBe(3);
      expect(views.every((url) => url !== "missing")).toBe(true);
      expect(sjbShirtFitPicture(name, "missing", "original")).toBe(sjbCurrentShirtPicture(name, "missing"));
    }
  });
  it("keeps the replica jersey separate from unmeasured wearer adaptations", () => {
    expect(sjbShirtFitPicture("distressed-jersey-navy-gold", "old", "kids")).toBe(sjbCurrentShirtPicture("distressed-jersey-navy-gold", "old"));
  });
});