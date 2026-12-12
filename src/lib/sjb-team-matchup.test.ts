import { describe, expect, it } from "vitest";
import { SJB_TEAM_MATCHUP_STACKED, SJB_TEAM_MATCHUP_SIDE, SJB_TEAM_MATCHUP_RELEASE } from "./sjb-team-matchup";
import { SJB_SOCIAL_SETS } from "./sjb-social-sets";

const SIZES = ["1080x1080", "1080x1350", "1080x1920", "1200x628", "1728x512", "840x400", "1100x800", "720x720", "1291x918", "1210x450", "1032x336", "640x172", "720x338"];

describe("team matchup ad sets", () => {
  for (const [name, set] of [["stacked", SJB_TEAM_MATCHUP_STACKED], ["side", SJB_TEAM_MATCHUP_SIDE]] as const) {
    it(`${name} has every size in English and Spanish with a picture`, () => {
      for (const lang of ["en", "es"] as const) {
        const got = set.filter(i => i.lang === lang).map(i => `${i.w}x${i.h}`).sort();
        expect(got).toEqual([...SIZES].sort());
      }
      expect(set.every(i => i.image.length > 0)).toBe(true);
      expect(new Set(set.map(i => i.id)).size).toBe(26);
    });
    it(`${name} uses the refreshed English and Spanish social downloads without replacing other sizes`, () => {
      const refreshed = import.meta.glob<{ url: string }>("../assets/sjb-team-matchup/social-refresh-2026-12-11/*.png.asset.json", { eager: true, import: "default" });
      const stories = import.meta.glob<{ url: string }>("../assets/sjb-team-matchup/story-refresh-2026-12-11/*.png.asset.json", { eager: true, import: "default" });
      const billboards = import.meta.glob<{ url: string }>("../assets/sjb-team-matchup/billboard-refresh-2026-12-11/*.png.asset.json", { eager: true, import: "default" });
      const originals = import.meta.glob<{ url: string }>("../assets/sjb-team-matchup/*.png.asset.json", { eager: true, import: "default" });
      expect(set.filter(item => item.kind === "social")).toHaveLength(8);
      for (const item of set) {
        const source = item.download.includes("-1080x1920-") ? stories : /-(1728x512|840x400)-/.test(item.download) ? billboards : item.kind === "social" ? refreshed : originals;
        const pointer = Object.entries(source).find(([path]) => path.endsWith(`/${item.download}.asset.json`));
        expect(pointer).toBeDefined();
        expect(item.image).toBe(pointer?.[1].url);
      }
    });
  }
  it("is approved for release (TransPerfect, December 12) and leads the social sets page", () => {
    expect(SJB_TEAM_MATCHUP_RELEASE.forRelease).toBe(true);
    expect(SJB_SOCIAL_SETS.filter(s => s.id.startsWith("team-matchup")).every(s => s.released)).toBe(true);
    expect(SJB_SOCIAL_SETS.slice(0, 2).map(s => s.id)).toEqual(["team-matchup-stacked", "team-matchup-side"]);
  });
});
