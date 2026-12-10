import { describe, expect, it } from "vitest";
import { SJB_TALENT_TICKETERA, SJB_ENTERTAINMENT_TICKETERA, SJB_TICKETERA_RELEASE } from "@/lib/sjb-ticketera-sizes";

const SIZES = ["1100x800", "720x720", "1291x918", "1210x450", "1032x336", "640x172", "720x338"];

describe("Ticketera sizes for the performer ads", () => {
  for (const [name, set] of [["talent", SJB_TALENT_TICKETERA], ["matchup", SJB_ENTERTAINMENT_TICKETERA]] as const) {
    it(`${name} has every Ticketera size in English and Spanish`, () => {
      for (const lang of ["en", "es"]) expect(set.filter((b) => b.lang === lang).map((b) => `${b.w}x${b.h}`)).toEqual(SIZES);
    });
  }
  it("stays not for release until reviewed", () => {
    expect(SJB_TICKETERA_RELEASE.forRelease).toBe(false);
  });
});
