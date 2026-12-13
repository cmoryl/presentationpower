import { describe, expect, it } from "vitest";
import { SJB_TAILGATE_ENTRY_FINAL, SJB_TAILGATE_ENTRY_FINAL_OPEN_ITEMS, SJB_TAILGATE_ENTRY_FINAL_PIECES, SJB_VIP_EXIT_HEADER, tailgateEntryPieces } from "../sjb-tailgate-entry-final";
import { SJB_TAILGATE_DIMENSIONS as d } from "../sjb-tailgate-dimensions";
import { SJB_TAILGATE_LIVE_LAYOUTS } from "../sjb-tailgate-live-layouts";
import { SJB_TAILGATE_REVIEWS_ARCHIVE } from "../sjb-tailgate-reviews";
import { SJB_VIP_HEADER } from "../sjb-entrances";
import { SJB_TAILGATE_ENTRANCE_BANNER as EB } from "../sjb-tailgate-entrance-banner";
import { SJB_PHOTO_WALL_DESIGN, SJB_LONG_SIGN_DESIGN, SJB_LONG_SIGN_INVERTED, SJB_TAILGATE_VECTOR_SET } from "../sjb-tailgate-photo-wall";
import { SJB_SELECTABLE_ASSETS } from "../sjb-asset-selection";
import { SJB_DESIGNER_FILES, SJB_PUBLIC_DESIGNER_FILES } from "../sjb-designer-files";
import { SJB_TAILGATE_SOURCES } from "../sjb-tailgate-sources";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";
import { bowlAssetsForAccess } from "../sjb-asset-index";

describe("Final Tailgate entry-area print files (December 12)", () => {
  it("adds the supplied 16 × 3 ft VIP exit separately without changing the issued five-piece package", () => {
    expect([SJB_VIP_EXIT_HEADER.wIn, SJB_VIP_EXIT_HEADER.hIn]).toEqual([192, 36]);
    expect(SJB_VIP_EXIT_HEADER.file).toBe("01_VIP-Exit-Header_16ft-x-3ft.pdf");
    expect(tailgateEntryPieces("vip").map(p => p.id)).toEqual(["tailgate-entry-final-01", "tailgate-entry-final-vip-exit"]);
    expect(SJB_TAILGATE_ENTRY_FINAL_PIECES).toHaveLength(5);
    expect(SJB_SELECTABLE_ASSETS.some(a => a.url === SJB_VIP_EXIT_HEADER.pdf)).toBe(true);
    expect(SJB_PUBLIC_DESIGNER_FILES.find(f => f.id === "tailgate-vip-exit")?.files[0]?.url).toBe(SJB_VIP_EXIT_HEADER.pdf);
    expect(SJB_WORKSTREAMS.find(w => w.id === "tailgate-vip-entrance")?.links?.some(l => l.url === SJB_VIP_EXIT_HEADER.pdf)).toBe(true);
  });
  it("records the five supplied pieces at their finished sizes with 1 in bleed", () => {
    expect(SJB_TAILGATE_ENTRY_FINAL_PIECES.map(p => [p.file, p.wIn, p.hIn, p.bleedIn])).toEqual([
      ["01_VIP-Entrance-Header_16ft-x-3ft.pdf", 192, 36, 1],
      ["02_Verja-Liviana-Barricade-Cover_7ft6in-x-3ft.pdf", 90, 36, 1],
      ["03_Portal-Entrada_ENTRADA-v1_40ft-x-4ft.pdf", 480, 48, 1],
      ["04_Portal-Entrada_ENTRADA-v2_40ft-x-4ft.pdf", 480, 48, 1],
      ["05_Entry-Photo-Op-Wall_20ft-x-12ft.pdf", 240, 144, 1],
    ]);
    expect(SJB_TAILGATE_ENTRY_FINAL.zipFile).toBe("SJB-Tailgate-Entry-Areas-PRINT.zip");
  });
  it("matches the supplied Tailgate dimensions", () => {
    const [vip, barrier, portal, , wall] = SJB_TAILGATE_ENTRY_FINAL_PIECES;
    expect([vip?.wIn, vip?.hIn]).toEqual([d.vip.headerWidthIn, d.vip.headerHeightIn]);
    expect([barrier?.wIn, barrier?.hIn]).toEqual([d.barrier.widthIn, d.barrier.heightIn]);
    expect([portal?.wIn, portal?.hIn]).toEqual([d.stadiumEntry.headerWidthIn, d.stadiumEntry.headerHeightIn]);
    expect([wall?.wIn, wall?.hIn]).toEqual([240, 144]);
  });
  it("is listed in Master Assets, Designer files, Production and the Tailgate asset strip, for visitors too", () => {
    const work = SJB_WORKSTREAMS.find(w => w.id === "tailgate-vip-entrance");
    expect(work?.status).toBe("live");
    expect(work?.liveFile.url).toBe(SJB_TAILGATE_ENTRY_FINAL.zip);
    expect(work?.open).toEqual(expect.arrayContaining([...SJB_TAILGATE_ENTRY_FINAL_OPEN_ITEMS]));
    const visitor = bowlAssetsForAccess(false, false);
    for (const piece of SJB_TAILGATE_ENTRY_FINAL_PIECES) {
      expect(SJB_SELECTABLE_ASSETS.some(a => a.url === piece.pdf && a.group === "Tailgate-entry-final")).toBe(true);
      expect(work?.links?.some(link => link.url === piece.pdf)).toBe(true);
      expect(visitor.some(a => a.url === piece.pdf && a.areas.includes("Tailgate") && a.status === "Current")).toBe(true);
    }
    expect(SJB_DESIGNER_FILES.find(f => f.id === "tailgate-entry-final")?.files.some(f => f.url === SJB_TAILGATE_ENTRY_FINAL.zip)).toBe(true);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(f => f.id === "tailgate-entry-final")).toBe(true);
  });
  it("leaves no earlier entry-area version listed anywhere", () => {
    const urls = (o: object) => Object.values(o).filter((v): v is string => typeof v === "string" && v.startsWith("/__l5e/"));
    const old = new Set([
      ...SJB_TAILGATE_LIVE_LAYOUTS.flatMap(urls),
      ...SJB_TAILGATE_REVIEWS_ARCHIVE.filter(p => !p.id.startsWith("tailgate-stage-")).flatMap(urls),
      ...[SJB_VIP_HEADER, EB, SJB_PHOTO_WALL_DESIGN, SJB_LONG_SIGN_DESIGN, SJB_LONG_SIGN_INVERTED, SJB_TAILGATE_VECTOR_SET].flatMap(urls),
    ]);
    expect(old.size).toBeGreaterThan(30);
    expect(SJB_SELECTABLE_ASSETS.filter(a => old.has(a.url)).map(a => a.id)).toEqual([]);
    expect(SJB_DESIGNER_FILES.filter(f => f.files.some(file => old.has(file.url))).map(f => f.id)).toEqual([]);
    expect(SJB_TAILGATE_SOURCES.filter(s => old.has(s.url)).map(s => s.id)).toEqual([]);
    expect(SJB_WORKSTREAMS.filter(w => [...(w.previews ?? []), ...(w.links ?? []), w.liveFile].some(l => !!l?.url && old.has(l.url))).map(w => w.id)).toEqual([]);
    for (const [signedIn, share, admin] of [[true, false, true], [true, false, false], [false, true, false]] as const)
      expect(bowlAssetsForAccess(signedIn, share, admin).filter(a => old.has(a.url)).map(a => a.title)).toEqual([]);
  });
});

describe("Tailgate entry-area realistic scenes", () => {
  it("shows three VIP entrance scenes and both ENTRADA portal versions, each with a saved picture", async () => {
    const { SJB_TAILGATE_ENTRY_SCENES, tailgateEntryScenes } = await import("@/lib/sjb-tailgate-entry-final");
    expect(tailgateEntryScenes("vip")).toHaveLength(3);
    expect(tailgateEntryScenes("portal").map(scene => scene.id)).toEqual(["portal-v2", "portal-v1"]);
    expect(tailgateEntryScenes("photo-wall")).toHaveLength(2);
    for (const scene of SJB_TAILGATE_ENTRY_SCENES.scenes) { expect(scene.image).toMatch(/^\/__l5e\/assets-v1\//); expect(scene.file).toMatch(/\.jpg$/); }
    expect(SJB_TAILGATE_ENTRY_SCENES.note).toMatch(/Visualisation only/);
  });
  it("states the supplied sizes on every scene", async () => {
    const { tailgateEntryScenes } = await import("@/lib/sjb-tailgate-entry-final");
    for (const scene of tailgateEntryScenes("vip")) expect(scene.spec).toContain("16 ft × 3 ft header");
    for (const scene of tailgateEntryScenes("portal")) expect(scene.spec).toContain("40 ft × 4 ft header");
    expect(tailgateEntryScenes("photo-wall").map(scene => scene.id)).toEqual(["photo-wall-golden-hour", "photo-wall-blue-hour"]);
    for (const scene of tailgateEntryScenes("photo-wall")) expect(scene.spec).toContain("20 ft × 12 ft");
  });
});
