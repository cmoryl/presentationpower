import { describe, expect, it } from "vitest";
import { SJB_MYKE_TOWERS, SJB_MYKE_TOWERS_BILLBOARDS, SJB_MYKE_TOWERS_COPY, SJB_MYKE_TOWERS_IMAGE } from "../sjb-myke-towers";
import { SJB_DESIGNER_FILES, SJB_PUBLIC_DESIGNER_FILES } from "../sjb-designer-files";
import { billboardWordCount } from "../sjb-billboards";
import { canvaSyncLabel, canvaSyncTargets } from "../canva-sync-targets";

describe("Myke Towers halftime source", () => {
  it("records only the supplied performer and phase without inventing performance details", () => {
    expect(SJB_MYKE_TOWERS.artist).toBe("Myke Towers");
    expect(SJB_MYKE_TOWERS.phase).toBe("Halftime");
    expect(SJB_MYKE_TOWERS.startTime).toBeNull();
    expect(SJB_MYKE_TOWERS.duration).toBeNull();
    expect(SJB_MYKE_TOWERS.setList).toBeNull();
    expect(SJB_MYKE_TOWERS.approvalRecorded).toBe(false);
  });

  it("preserves the supplied source dimensions and original filename", () => {
    expect([SJB_MYKE_TOWERS_IMAGE.width, SJB_MYKE_TOWERS_IMAGE.height]).toEqual([800, 1128]);
    expect(SJB_MYKE_TOWERS_IMAGE.download).toBe("myke-towers-halftime-original.jpeg");
    expect(SJB_MYKE_TOWERS_IMAGE.image).toMatch(/^\/__l5e\/assets-v1\//);
  });

  it("keeps the four approved bilingual boards at native sizes with the exact confirmed wording", () => {
    expect(SJB_MYKE_TOWERS_BILLBOARDS).toHaveLength(4);
    expect(new Set(SJB_MYKE_TOWERS_BILLBOARDS.map((board) => board.id)).size).toBe(4);
    expect(SJB_MYKE_TOWERS_BILLBOARDS.map((board) => [board.lang, board.w, board.h])).toEqual([
      ["en", 840, 400], ["es", 840, 400], ["en", 1728, 512], ["es", 1728, 512],
    ]);
    expect(SJB_MYKE_TOWERS_COPY.en).toEqual(["MYKE TOWERS", "HALFTIME SHOW", "SANJUANBOWL.COM"]);
    expect(SJB_MYKE_TOWERS_COPY.es).toEqual(["MYKE TOWERS", "SHOW DE MEDIO TIEMPO", "SANJUANBOWL.COM"]);
    expect(billboardWordCount(SJB_MYKE_TOWERS_COPY.en)).toBeLessThanOrEqual(7);
    expect(billboardWordCount(SJB_MYKE_TOWERS_COPY.es)).toBeLessThanOrEqual(7);
    expect(SJB_MYKE_TOWERS_BILLBOARDS.every((board) => board.image.startsWith("/__l5e/") && board.download.endsWith(".png"))).toBe(true);
  });

  it("watches all four live Canva designs in the existing billboard picture sync", () => {
    const targets = canvaSyncTargets();
    for (const board of SJB_MYKE_TOWERS_BILLBOARDS) {
      expect(targets.find((target) => target.id === board.id)).toEqual({ id: board.id, format: "png", allPages: false, group: "billboard" });
      expect(canvaSyncLabel(board.id)).toContain("Myke Towers halftime");
    }
  });

  it("includes the Chris-approved original in internal and public designer source downloads", () => {
    expect(SJB_DESIGNER_FILES.some((file) => file.id === "artist-myke-towers-original")).toBe(true);
    const publicSource = SJB_PUBLIC_DESIGNER_FILES.find((file) => file.id === "artist-myke-towers-original");
    expect(publicSource?.files).toEqual([{ label: "Unchanged original JPEG", url: SJB_MYKE_TOWERS_IMAGE.image, kind: "source" }]);
  });
});
