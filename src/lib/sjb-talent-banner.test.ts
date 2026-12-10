import { describe, expect, it } from "vitest";
import { SJB_TALENT_BANNER } from "./sjb-talent-banner";

describe("talent banner sizes", () => {
  it("keeps the supplied square plus three social and two billboard sizes", () => {
    expect(SJB_TALENT_BANNER.filter((s) => s.lang === "en").map((s) => `${s.w}x${s.h}`)).toEqual(["1080x1080", "1080x1350", "1080x1920", "1200x628", "1728x512", "840x400"]);
    expect(SJB_TALENT_BANNER.filter((s) => s.kind === "billboard").map((s) => s.w)).toEqual([1728, 840, 1728, 840]);
  });
  it("has a Spanish version of every English size", () => {
    const sizes = (l: string) => SJB_TALENT_BANNER.filter((s) => s.lang === l).map((s) => `${s.w}x${s.h}`);
    expect(sizes("es")).toEqual(sizes("en"));
  });
  it("marks only the square as the original file", () => {
    expect(SJB_TALENT_BANNER.filter((s) => s.original).map((s) => s.id)).toEqual(["DAHdVLVR-8k"]);
  });
});

import { SJB_TALENT_BANNER_RELEASE as TALENT_RELEASE } from "./sjb-talent-banner";
import { SJB_ENTERTAINMENT_BANNER_RELEASE } from "./sjb-entertainment-banner";
import { describe as d2, expect as e2, it as i2 } from "vitest";
d2("banner release status", () => {
  i2("talent banner is released after owner approval", () => e2(TALENT_RELEASE.forRelease).toBe(true));
  i2("entertainment banner stays not for release until its layouts are reviewed", () => e2(SJB_ENTERTAINMENT_BANNER_RELEASE.forRelease).toBe(false));
});
