import { describe, expect, it } from "vitest";
import { SJB_MYKE_TOWERS, SJB_MYKE_TOWERS_BILLBOARDS, SJB_MYKE_TOWERS_BILLBOARDS_RETIRED, SJB_MYKE_TOWERS_COPY, SJB_MYKE_TOWERS_IMAGE, SJB_MYKE_TOWERS_SOURCE_PHOTOS } from "../sjb-myke-towers";
import { SJB_DESIGNER_FILES, SJB_PUBLIC_DESIGNER_FILES } from "../sjb-designer-files";
import { SJB_ASSET_INDEX } from "../sjb-asset-index";
import { filterBowlAssets } from "../sjb-asset-index";
import { billboardWordCount } from "../sjb-billboards";
import { canvaSyncLabel, canvaSyncTargets } from "../canva-sync-targets";

describe("Myke Towers halftime source", () => {
  it("keeps every halftime asset in progress and outside current releases", () => {
    expect(SJB_MYKE_TOWERS.release.status).toBe("In progress");
    expect(SJB_MYKE_TOWERS.release.forRelease).toBe(false);
    const urls = [...SJB_MYKE_TOWERS_SOURCE_PHOTOS.map(photo => photo.image), ...SJB_MYKE_TOWERS_BILLBOARDS.map(board => board.image)];
    const assets = SJB_ASSET_INDEX.filter(asset => urls.includes(asset.url));
    expect(assets).toHaveLength(2);
    expect(assets.map(asset => asset.status)).toEqual(Array(2).fill("In progress"));
    expect(filterBowlAssets(assets)).toEqual([]);
  });
  it("records only the supplied performer and phase without inventing performance details", () => {
    expect(SJB_MYKE_TOWERS.artist).toBe("Myke Towers");
    expect(SJB_MYKE_TOWERS.phase).toBe("Halftime");
    expect(SJB_MYKE_TOWERS.startTime).toBeNull();
    expect(SJB_MYKE_TOWERS.duration).toBeNull();
    expect(SJB_MYKE_TOWERS.setList).toBeNull();
    expect(SJB_MYKE_TOWERS.approvalRecorded).toBe(false);
  });

  it("keeps both supplied source photographs, newest first, with their original filenames", () => {
    expect(SJB_MYKE_TOWERS_SOURCE_PHOTOS.map(photo => [photo.supplied, photo.width, photo.height, photo.download])).toEqual([
      ["2026-12-09", 1280, 1920, "sjb-socials-myke-towers-source-photo-2026-12-09.jpeg"],
      ["2026-12-08", 800, 1128, "myke-towers-halftime-original.jpeg"],
    ]);
    expect(SJB_MYKE_TOWERS_IMAGE).toBe(SJB_MYKE_TOWERS_SOURCE_PHOTOS[0]);
    expect(SJB_MYKE_TOWERS_IMAGE.image).toMatch(/^\/__l5e\/assets-v1\//);
  });

  it("lists none of the retired template-look ads", () => {
    expect(SJB_MYKE_TOWERS_BILLBOARDS).toHaveLength(0);
  });

  it("keeps the template-look set: six sizes in English and Spanish, each its own Canva design", () => {
    expect(SJB_MYKE_TOWERS_BILLBOARDS_RETIRED).toHaveLength(12);
    expect(new Set(SJB_MYKE_TOWERS_BILLBOARDS_RETIRED.map((board) => board.id)).size).toBe(12);
    expect(SJB_MYKE_TOWERS_BILLBOARDS_RETIRED.map((board) => [board.lang, board.w, board.h])).toEqual([
      ["en", 1080, 1080], ["es", 1080, 1080], ["en", 1080, 1350], ["es", 1080, 1350], ["en", 1080, 1920], ["es", 1080, 1920],
      ["en", 1920, 1080], ["es", 1920, 1080], ["en", 1728, 512], ["es", 1728, 512], ["en", 840, 400], ["es", 840, 400],
    ]);
    expect(SJB_MYKE_TOWERS_COPY.en).toEqual(["MYKE TOWERS", "HALFTIME SHOW", "SANJUANBOWL.COM"]);
    expect(SJB_MYKE_TOWERS_COPY.es).toEqual(["MYKE TOWERS", "SHOW DE MEDIO TIEMPO", "SANJUANBOWL.COM"]);
    expect(billboardWordCount(SJB_MYKE_TOWERS_COPY.en)).toBeLessThanOrEqual(7);
    expect(billboardWordCount(SJB_MYKE_TOWERS_COPY.es)).toBeLessThanOrEqual(7);
    expect(SJB_MYKE_TOWERS_BILLBOARDS_RETIRED.every((board) => board.image.startsWith("/__l5e/") && board.download.endsWith(".png"))).toBe(true);
    expect(SJB_MYKE_TOWERS_BILLBOARDS_RETIRED.map(board => board.edit)).toEqual([
      "https://www.canva.com/d/ErAZUvcBfyw_S3I", "https://www.canva.com/d/LUfgUJpEEBNfgDW",
      "https://www.canva.com/d/ZzmLubJHoGcvY24", "https://www.canva.com/d/4Qz2nS_AoCTnITs",
      "https://www.canva.com/d/phbyrv8Wf_J4SHC", "https://www.canva.com/d/247u73qxjYoPAq6",
      "https://www.canva.com/d/3YBL9Topy1-ZrzQ", "https://www.canva.com/d/zt46Q5fiE0YZF5V",
      "https://www.canva.com/d/0-I0dnN2w69rmmM", "https://www.canva.com/d/K-Imf_GDWLmYBhr",
      "https://www.canva.com/d/ezJr4i0jez3mSIi", "https://www.canva.com/d/xHrHMrIRrySjzRG",
    ]);
    for (const board of SJB_MYKE_TOWERS_BILLBOARDS) {
      const handoff = SJB_PUBLIC_DESIGNER_FILES.find(file => file.id === `myke-billboard-${board.id}`);
      expect(handoff?.files.some(link => link.url === board.image && link.label.endsWith('PNG'))).toBe(true);
    }
  });

  it("watches every live Canva design in the set in the existing billboard picture sync", () => {
    const targets = canvaSyncTargets();
    for (const board of SJB_MYKE_TOWERS_BILLBOARDS) {
      expect(targets.find((target) => target.id === board.id)).toEqual({ id: board.id, format: "png", allPages: false, group: "billboard" });
      expect(canvaSyncLabel(board.id)).toContain("Myke Towers halftime");
    }
  });

  it("includes the TransPerfect-approved original in internal and public designer source downloads", () => {
    expect(SJB_DESIGNER_FILES.some((file) => file.id === "artist-myke-towers-original")).toBe(true);
    const publicSource = SJB_PUBLIC_DESIGNER_FILES.find((file) => file.id === "artist-myke-towers-original");
    expect(publicSource?.files).toEqual([
      { label: "Unchanged original JPEG · 2026-12-09", url: SJB_MYKE_TOWERS_SOURCE_PHOTOS[0]?.image, kind: "source" },
      { label: "Unchanged original JPEG · 2026-12-08", url: SJB_MYKE_TOWERS_SOURCE_PHOTOS[1]?.image, kind: "source" },
    ]);
  });
});
