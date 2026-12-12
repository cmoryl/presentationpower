import { describe, expect, it } from "vitest";
import { SJB_TAILGATE_STAGE_FINAL, SJB_TAILGATE_STAGE_FINAL_OPEN_ITEMS, SJB_TAILGATE_STAGE_FINAL_PIECES, SJB_TAILGATE_STAGE_PIECE_SCENES, SJB_TAILGATE_STAGE_SCENES } from "../sjb-tailgate-stage-final";
import { SJB_TAILGATE_STAGE_LOOKS } from "../sjb-tailgate-stage-looks";
import { SJB_STAGE_ILLUSTRATOR_SETS } from "../sjb-stage-illustrator";
import { SJB_SELECTABLE_ASSETS } from "../sjb-asset-selection";
import { SJB_DESIGNER_FILES, SJB_PUBLIC_DESIGNER_FILES } from "../sjb-designer-files";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";
import { bowlAssetsForAccess } from "../sjb-asset-index";

describe("Final Tailgate stage print files (December 12)", () => {
  it("records the eight supplied pieces at their finished sizes and bleed", () => {
    expect(SJB_TAILGATE_STAGE_FINAL_PIECES.map(p => [p.file, p.wIn, p.hIn, p.bleedIn, p.dieCut])).toEqual([
      ["01_Strip-Outer-LEFT_TRANSPERFECT_20in-x-20ft.pdf", 20, 240, 1, false],
      ["02_Strip-Inner-LEFT_SJB-sky_20in-x-20ft.pdf", 20, 240, 1, false],
      ["03_Strip-Inner-RIGHT_SJB-sky_20in-x-20ft.pdf", 20, 240, 1, false],
      ["04_Strip-Outer-RIGHT_TRANSPERFECT_20in-x-20ft.pdf", 20, 240, 1, false],
      ["05_Pennant-LEFT_South-Alabama_7ft-x-20ft.pdf", 84, 240, 1, true],
      ["06_Pennant-RIGHT_Fresno-State_7ft-x-20ft.pdf", 84, 240, 1, true],
      ["07_Lower-Front_32ft-x-5ft.pdf", 384, 60, 1, false],
      ["08_Top-Badge_7ft-high-die-cut.pdf", 85.8, 84, 0.5, true],
    ]);
    expect(SJB_TAILGATE_STAGE_FINAL.zipFile).toBe("SJB-Tailgate-Stage-PRINT.zip");
  });
  it("puts South Alabama on the left pennant and Fresno State on the right", () => {
    const pennants = SJB_TAILGATE_STAGE_FINAL_PIECES.filter(p => p.group === "pennants").map(p => p.label);
    expect(pennants[0]).toMatch(/left · South Alabama/);
    expect(pennants[1]).toMatch(/right · Fresno State/);
  });
  it("is the stage version listed in Master Assets, Designer files, Production and the Tailgate asset strip, for visitors too", () => {
    const work = SJB_WORKSTREAMS.find(w => w.id === "tailgate-dimensions");
    expect(work?.liveFile.url).toBe(SJB_TAILGATE_STAGE_FINAL.zip);
    expect(work?.open).toEqual(expect.arrayContaining([...SJB_TAILGATE_STAGE_FINAL_OPEN_ITEMS]));
    const visitor = bowlAssetsForAccess(false, false);
    for (const piece of SJB_TAILGATE_STAGE_FINAL_PIECES) {
      expect(SJB_SELECTABLE_ASSETS.some(a => a.url === piece.pdf && a.group === "Tailgate-stage-final")).toBe(true);
      expect(work?.links?.some(link => link.url === piece.pdf)).toBe(true);
      expect(visitor.some(a => a.url === piece.pdf && a.areas.includes("Tailgate") && a.status === "Current")).toBe(true);
    }
    expect(SJB_DESIGNER_FILES.find(f => f.id === "tailgate-stage-final")?.files.some(f => f.url === SJB_TAILGATE_STAGE_FINAL.zip)).toBe(true);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(f => f.id === "tailgate-stage-final")).toBe(true);
  });
  it("leaves no earlier stage look or working template listed anywhere", () => {
    const old = new Set([
      ...SJB_TAILGATE_STAGE_LOOKS.flatMap(look => [look.zip, look.combinedPdf, look.elevation, ...look.pieces.filter(p => p.group !== "badge").flatMap(p => [p.pdf, p.image])]),
      ...SJB_STAGE_ILLUSTRATOR_SETS.flatMap(set => [set.zip, set.master, ...set.pieces.map(p => p.pdf)]),
    ]);
    expect(SJB_SELECTABLE_ASSETS.filter(a => old.has(a.url)).map(a => a.id)).toEqual([]);
    expect(SJB_DESIGNER_FILES.filter(f => f.files.some(file => old.has(file.url))).map(f => f.id)).toEqual([]);
    expect(bowlAssetsForAccess(true, false, true).filter(a => old.has(a.url)).map(a => a.title)).toEqual([]);
    expect(SJB_WORKSTREAMS.find(w => w.id === "tailgate-illustrator-templates")?.hidden).toBe(true);
  });
});

describe("Tailgate stage realistic scenes", () => {
  it("draws all four strips and both pennants at the same 20 ft length as the print files", () => {
    const hung = SJB_TAILGATE_STAGE_FINAL_PIECES.filter(p => p.group === "strips" || p.group === "pennants");
    expect(hung).toHaveLength(6);
    expect(hung.every(p => p.hIn === SJB_TAILGATE_STAGE_SCENES.hungLengthFt * 12)).toBe(true);
    expect(SJB_TAILGATE_STAGE_SCENES.hungLengthFt).toBe(20);
  });
  it("offers three scene options, each a saved picture", () => {
    expect(SJB_TAILGATE_STAGE_SCENES.scenes.map(s => s.id)).toEqual(["golden-hour", "blue-hour", "midday"]);
    expect(SJB_TAILGATE_STAGE_SCENES.scenes.every(s => s.image.startsWith("/__l5e/assets-v1/") && s.file.endsWith(".jpg"))).toBe(true);
  });
  it("shows every one of the eight pieces in a scene of its own", () => {
    const shown = SJB_TAILGATE_STAGE_PIECE_SCENES.scenes.flatMap(s => [...s.pieces]).sort();
    expect(shown).toEqual(SJB_TAILGATE_STAGE_FINAL_PIECES.map(p => p.id).sort());
    expect(SJB_TAILGATE_STAGE_PIECE_SCENES.scenes).toHaveLength(6);
    expect(SJB_TAILGATE_STAGE_PIECE_SCENES.scenes.every(s => s.image.startsWith("/__l5e/assets-v1/") && s.file.endsWith(".jpg"))).toBe(true);
  });
});
