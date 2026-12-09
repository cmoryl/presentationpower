import { describe, expect, it } from "vitest";
import { SJB_TAILGATE_STAGE_GROUPS, SJB_TAILGATE_STAGE_OPEN_ITEMS, SJB_TAILGATE_STAGE_PACKAGE, SJB_TAILGATE_STAGE_PIECES, SJB_TAILGATE_STAGE_SOURCE } from "../sjb-tailgate-stage";
import { SJB_SELECTABLE_ASSETS } from "../sjb-asset-selection";
import { SJB_DESIGNER_FILES, SJB_PUBLIC_DESIGNER_FILES } from "../sjb-designer-files";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";
import { SJB_RECENT_UPDATES } from "../sjb-recent-updates";

describe("TransPerfect's native Tailgate stage package", () => {
  it("records every supplied piece at the exact dimensions", () => {
    expect(SJB_TAILGATE_STAGE_PIECES.map(p => [p.id, p.wIn, p.hIn])).toEqual([
      ["tailgate-stage-strip-outer-left", 20, 240],
      ["tailgate-stage-strip-outer-right", 20, 240],
      ["tailgate-stage-strip-inner-left", 20, 240],
      ["tailgate-stage-strip-inner-right", 20, 240],
      ["tailgate-stage-pennant-left", 84, 240],
      ["tailgate-stage-pennant-right", 84, 240],
      ["tailgate-stage-front", 384, 60],
      ["tailgate-stage-badge", 86.33, 84],
    ]);
    expect(SJB_TAILGATE_STAGE_GROUPS.map(g => [g.id, g.count])).toEqual([["strips", 4], ["pennants", 2], ["front", 1], ["badge", 1]]);
  });
  it("keeps the native source, combined PDF, ZIP and elevation on hosted asset URLs", () => {
    expect(SJB_TAILGATE_STAGE_SOURCE.label).toBe("TransPerfect's live Illustrator file (tailgate-start.ai)");
    for (const url of [SJB_TAILGATE_STAGE_SOURCE.url, ...Object.values(SJB_TAILGATE_STAGE_PACKAGE)]) expect(url).toMatch(/^\/__l5e\/assets-v1\//);
  });
  it("makes the native stage current in Production, Master Assets and Designer files", () => {
    const work = SJB_WORKSTREAMS.find(w => w.id === "tailgate-dimensions");
    expect(work?.status).toBe("built from designer's file · awaiting TransPerfect's review");
    expect(work?.liveFile.url).toBe(SJB_TAILGATE_STAGE_SOURCE.url);
    expect(work?.previews?.[0]?.url).toBe(SJB_TAILGATE_STAGE_PACKAGE.elevation);
    expect(work?.open).toEqual(expect.arrayContaining([...SJB_TAILGATE_STAGE_OPEN_ITEMS]));
    for (const piece of SJB_TAILGATE_STAGE_PIECES) {
      expect(SJB_SELECTABLE_ASSETS.some(a => a.url === piece.pdf && a.group === "Tailgate-stage-live")).toBe(true);

    }
    expect(SJB_DESIGNER_FILES.find(f => f.id === "tailgate-stage-live")?.files.some(f => f.url === SJB_TAILGATE_STAGE_SOURCE.url)).toBe(true);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(f => f.id === "tailgate-stage-live")).toBe(true);
  });
  it("offers only PDFs for the eight revision 2 vector pieces", () => {
    const files = SJB_SELECTABLE_ASSETS.filter(a => a.group === "Tailgate-stage-live" && SJB_TAILGATE_STAGE_PIECES.some(p => a.id.startsWith(`${p.id}-`)));
    expect(files.map(a => a.id)).toEqual(SJB_TAILGATE_STAGE_PIECES.map(p => `${p.id}-pdf`));
    expect(files.every(a => a.file.endsWith(".pdf"))).toBe(true);
    const designer = SJB_DESIGNER_FILES.find(f => f.id === "tailgate-stage-live");
    expect(designer?.files.filter(f => f.url.endsWith(".svg"))).toEqual([]);
  });
  it("puts the elevation first in Recent updates with a direct Tailgate link", () => {
    expect(SJB_RECENT_UPDATES.find(update => update.title === "Tailgate stage · TransPerfect's live layouts")).toMatchObject({
      title: "Tailgate stage · TransPerfect's live layouts",
      date: "Dec 9, 2026",
      image: SJB_TAILGATE_STAGE_PACKAGE.elevation,
      link: { to: "/events/san-juan-bowl/tailgate", hash: "stage" },
    });
  });
});
