import { describe, expect, it } from "vitest";
import { SJB_TALENT_BANNER } from "./sjb-talent-banner";

describe("talent banner sizes", () => {
  it("keeps the supplied square plus three social and two billboard sizes", () => {
    expect(SJB_TALENT_BANNER.map((s) => `${s.w}x${s.h}`)).toEqual(["1080x1080", "1080x1350", "1080x1920", "1200x628", "1728x512", "840x400"]);
    expect(SJB_TALENT_BANNER.filter((s) => s.kind === "billboard").map((s) => s.w)).toEqual([1728, 840]);
  });
  it("marks only the square as the original file", () => {
    expect(SJB_TALENT_BANNER.filter((s) => s.original).map((s) => s.id)).toEqual(["DAHdVLVR-8k"]);
  });
});
