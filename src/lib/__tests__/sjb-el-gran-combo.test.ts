import { describe, expect, it } from "vitest";
import { SJB_EL_GRAN_COMBO, SJB_EL_GRAN_COMBO_POLICY, SJB_EL_GRAN_COMBO_PHOTOS, SJB_EL_GRAN_COMBO_LOGO, SJB_EL_GRAN_COMBO_ILLUSTRATION, SJB_EL_GRAN_COMBO_FONTS, SJB_EL_GRAN_COMBO_CANVA, SJB_EL_GRAN_COMBO_BILLBOARDS } from "../sjb-el-gran-combo";
import { sjbEventAreas } from "../event-registry";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";
import { SJB_DESIGNER_FILES } from "../sjb-designer-files";

// No Main stage (December 12): the register row keeps halftime only; El Gran Combo lives on Tailgate and in designer files.
const halftimeLinks = () => SJB_WORKSTREAMS.find((work) => work.id === "halftime-on-field-screens")?.links ?? [];
const designerUrls = () => SJB_DESIGNER_FILES.flatMap((file) => file.files.map((link) => link.url));

describe("El Gran Combo supplied artist handoff", () => {
  it("reuses the four existing display masters and six previews in the billboard area", () => {
    expect(SJB_EL_GRAN_COMBO_BILLBOARDS.map((design) => design.id)).toEqual(["DAHcyktT4bA", "DAHcyt-6Qy4", "DAHctmHxKwc", "DAHct7mfcRU"]);
    expect(SJB_EL_GRAN_COMBO_BILLBOARDS.flatMap((design) => design.previews)).toHaveLength(6);
    for (const design of SJB_EL_GRAN_COMBO_BILLBOARDS) expect(SJB_EL_GRAN_COMBO_CANVA).toContain(design);
    expect(halftimeLinks().some((link) => /el gran combo/i.test(link.label))).toBe(false);
  });
  it("records only the supplied pre-game tailgate context, with no invented timing", () => {
    expect(SJB_EL_GRAN_COMBO).toMatchObject({ artist: "El Gran Combo de Puerto Rico", phase: "Pre-game", area: "Tailgate stage area", startTime: null, duration: null });
  });
  it("disallows altering original artist assets", () => {
    expect(SJB_EL_GRAN_COMBO_POLICY.modificationsAllowed).toBe(false);
  });
  it("disallows overlays on official photos", () => {
    expect(SJB_EL_GRAN_COMBO_POLICY.photoOverlaysAllowed).toBe(false);
  });
  it("keeps the illustration to the right facing the logo", () => {
    expect(SJB_EL_GRAN_COMBO_POLICY.illustrationPosition).toBe("right-of-logo");
    expect(SJB_EL_GRAN_COMBO_POLICY.illustrationFacing).toBe("towards-logo");
  });
  it("disallows substituting the supplied artist fonts", () => {
    expect(SJB_EL_GRAN_COMBO_POLICY.fontSubstitutionAllowed).toBe(false);
    expect(SJB_EL_GRAN_COMBO_FONTS.map((font) => font.download)).toEqual(["Phosphate_Fixed_Solid.ttf", "ITC Avant Garde Gothic Medium.otf"]);
  });
  it("requires EGC approval without inventing an approval", () => {
    expect(SJB_EL_GRAN_COMBO_POLICY).toMatchObject({ approvalRequired: true, approvalAuthority: "EGC, Corp.", promotionApproval: "not-recorded" });
  });
  it("records both missing PSD versions rather than claiming editable masters exist", () => {
    expect(SJB_EL_GRAN_COMBO.missingFiles).toEqual(["Red editable PSD", "Green editable PSD"]);
  });
  it("preserves the four supplied visual dimensions", () => {
    expect([...SJB_EL_GRAN_COMBO_PHOTOS, SJB_EL_GRAN_COMBO_LOGO, SJB_EL_GRAN_COMBO_ILLUSTRATION].map((asset) => [asset.width, asset.height])).toEqual([[4240, 2832], [4240, 2832], [1023, 839], [1254, 1254]]);
  });
  it("offers the performance section while keeping its artist handoff restricted", () => {
    expect(sjbEventAreas(true).flatMap((area) => area.tools).some((tool) => tool.link.hash === "el-gran-combo")).toBe(true);
    expect(sjbEventAreas(false).flatMap((area) => area.tools).some((tool) => tool.link.hash === "el-gran-combo")).toBe(true);
    expect(halftimeLinks().map((link) => link.url)).toEqual(["#myke-towers"]);
  });
  it("keeps the five verified Canva documents in the designer files without granting approval", () => {
    expect(SJB_EL_GRAN_COMBO_CANVA.map((design) => design.id)).toEqual(["DAHcrvCO2xU", "DAHcyktT4bA", "DAHcyt-6Qy4", "DAHctmHxKwc", "DAHct7mfcRU"]);
    for (const { label, url } of SJB_EL_GRAN_COMBO_CANVA) {
      expect(label).toMatch(/^El Gran Combo/);
      expect(designerUrls()).toContain(url);
    }
    expect(SJB_EL_GRAN_COMBO_POLICY.promotionApproval).toBe("not-recorded");
  });
  it("provides saved previews for every listed design without substituting the game-only date-strip page", () => {
    expect(SJB_EL_GRAN_COMBO_CANVA.map((design) => design.previews.map((preview) => [preview.page, preview.width, preview.height]))).toEqual([
      [[1, 1080, 1080], [2, 1080, 1080]],
      [[1, 840, 720], [2, 840, 720]],
      [[1, 1472, 1280], [2, 1472, 1280]],
      [[2, 1280, 200]], [[1, 3840, 960]],
    ]);
    const images = SJB_EL_GRAN_COMBO_CANVA.flatMap((design) => design.previews.map((preview) => preview.image));
    expect(new Set(images).size).toBe(8);
    expect(images.every((image) => image.startsWith("/__l5e/assets-v1/"))).toBe(true);
    expect(SJB_EL_GRAN_COMBO_POLICY.promotionApproval).toBe("not-recorded");
  });
});