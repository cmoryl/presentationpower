import { describe, expect, it } from "vitest";
import { SJB_ENTERTAINMENT_BANNER } from "@/lib/sjb-entertainment-banner";

describe("SJB entertainment banner", () => {
  it("has the same six sizes in English and Spanish", () => {
    for (const lang of ["en", "es"] as const) {
      expect(SJB_ENTERTAINMENT_BANNER.filter((b) => b.lang === lang).map((b) => `${b.w}x${b.h}`)).toEqual(["1080x1080", "1080x1350", "1080x1920", "1200x628", "1728x512", "840x400"]);
    }
  });
  it("marks only the two wide sizes as billboards", () => {
    expect(SJB_ENTERTAINMENT_BANNER.filter((b) => b.kind === "billboard").map((b) => b.w)).toEqual([1728, 840, 1728, 840]);
  });
});
