import { describe, expect, it } from "vitest";
import { SJB_TAILGATE_B_TEMPLATE, SJB_TAILGATE_B_TEMPLATE_PIECES } from "../sjb-tailgate-b-template";
import { SJB_TAILGATE_STAGE_LOOKS } from "../sjb-tailgate-stage-looks";
import { SJB_ASSET_INDEX } from "../sjb-asset-index";
import { SJB_PUBLIC_DESIGNER_FILES } from "../sjb-designer-files";

describe("Look B supplied-template detail review", () => {
  it("preserves all eight supplied B piece sizes", () => {
    const original = SJB_TAILGATE_STAGE_LOOKS.find(look => look.id === "b");
    expect(SJB_TAILGATE_B_TEMPLATE_PIECES).toHaveLength(8);
    for (const piece of SJB_TAILGATE_B_TEMPLATE_PIECES) {
      const source = original?.pieces.find(row => row.id === `tailgate-stage-${piece.id}-b`);
      expect(source).toBeDefined();
      expect([piece.widthIn, piece.heightIn]).toEqual([source?.wIn, source?.hIn]);
      expect(piece.pdf).not.toBe(source?.pdf);
    }
  });
  it("keeps A current and the new review unapproved", () => {
    expect(SJB_TAILGATE_B_TEMPLATE.status).toBe("Test look, not approved");
    expect(SJB_TAILGATE_STAGE_LOOKS.filter(look => look.status === "Current").map(look => look.id)).toEqual(["a"]);
  });
  it("renders large-page units at 45 PPI without confusing raster native detail", () => {
    expect(SJB_TAILGATE_B_TEMPLATE.elevationPixels).toEqual([8928, 4320]);
    for (const piece of SJB_TAILGATE_B_TEMPLATE_PIECES) {
      expect(piece.renderPpi).toBe(45);
      expect(Math.abs((piece.pixels[0] ?? 0) / piece.widthIn - 45)).toBeLessThan(0.1);
      expect(Math.abs((piece.pixels[1] ?? 0) / piece.heightIn - 45)).toBeLessThan(0.1);
    }
    expect(SJB_TAILGATE_B_TEMPLATE_PIECES.find(piece => piece.id === "pennant-left")?.rasterAreas[0]?.nativePixels).toEqual([3392, 5056]);
    expect(SJB_TAILGATE_B_TEMPLATE_PIECES.find(piece => piece.id === "front")?.rasterAreas[0]?.nativePixels).toEqual([6336, 2688]);
  });
  it("indexes review files as tests without expanding public source access", () => {
    for (const piece of SJB_TAILGATE_B_TEMPLATE_PIECES) {
      const asset = SJB_ASSET_INDEX.find(row => row.url === piece.pdf);
      expect(asset?.status).toBe("Test");
      expect(asset?.areas).toContain("Tailgate");
      expect(asset?.public).toBe(false);
    }
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === "tailgate-b-template-review")).toBe(false);
  });
});