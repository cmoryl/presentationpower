import { describe, expect, it } from "vitest";
import { SJB_EMAIL_AD_SETS } from "../sjb-email-ad-sets";

describe("ad-set email banners", () => {
  it("has the four current ad sets in English and Spanish at 800 × 350", () => {
    expect(SJB_EMAIL_AD_SETS.map(s => s.key)).toEqual(["team-stacked", "team-side", "matchup", "talent"]);
    for (const set of SJB_EMAIL_AD_SETS) {
      expect(set.banners.map(x => x.lang)).toEqual(["en", "es"]);
      expect(set.banners.every(x => x.download.endsWith("-800x350.png") && x.image.startsWith("/__l5e/"))).toBe(true);
    }
  });
  it("the approved team matchup and talent banners are marked for release, the matchup ad is not", () => {
    expect(SJB_EMAIL_AD_SETS.filter(s => s.release.forRelease).map(s => s.key)).toEqual(["team-stacked", "team-side", "talent"]);
  });
});
