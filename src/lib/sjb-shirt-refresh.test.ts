import { describe, expect, it } from "vitest";
import { SJB_EVENT } from "./san-juan-bowl";
import { SJB_MATCHUP_SHIRT_EXAMPLES, SJB_SHIRT_MATCHUP_ORDER, sjbCurrentShirtPicture } from "./sjb-shirt-refresh";

describe("announced-team shirt examples", () => {
  it("keeps the supplied Fresno State logo on the left and South Alabama on the right", () => {
    expect(SJB_SHIRT_MATCHUP_ORDER.map((team) => team.name)).toEqual(["Fresno State", "South Alabama"]);
    expect(SJB_SHIRT_MATCHUP_ORDER[0].logo.filename).toBe("fs.png");
    expect(SJB_SHIRT_MATCHUP_ORDER[1].logo.filename).toBe("ja.png");
    expect(SJB_SHIRT_MATCHUP_ORDER[0].logo.url).toBe(SJB_EVENT.home.logo.url);
    expect(SJB_SHIRT_MATCHUP_ORDER[1].logo.url).toBe(SJB_EVENT.away.logo.url);
  });

  it("replaces the pre-announcement jersey example without exposing its original picture", () => {
    const current = sjbCurrentShirtPicture("distressed-jersey-navy-gold", "archived-original");
    expect(current).not.toBe("archived-original");
    expect(current).toContain("jersey-no-conference-marks.jpg");
  });

  it("uses placement-corrected front/back sets while leaving unrelated originals alone", () => {
    expect(sjbCurrentShirtPicture("set-men-white-navy-shield-left-chest-front-black-playbook-back", "old-flat")).toContain("placement-set-men-white");
    expect(sjbCurrentShirtPicture("role-staff-navy", "unchanged-staff")).toBe("unchanged-staff");
  });

  it("keeps all three colourways separate from the production master", () => {
    expect(SJB_MATCHUP_SHIRT_EXAMPLES.map((example) => example.id)).toEqual(["navy", "white", "charcoal"]);
    for (const example of SJB_MATCHUP_SHIRT_EXAMPLES) {
      expect(new Set([example.pair, example.studio, example.artwork]).size).toBe(3);
    }
  });
});