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
  it("is archived: no December 9 stage file is listed in Production, Master Assets, Designer files or Recent updates", () => {
    const work = SJB_WORKSTREAMS.find(w => w.id === "tailgate-dimensions");
    const old = [SJB_TAILGATE_STAGE_SOURCE.url, ...Object.values(SJB_TAILGATE_STAGE_PACKAGE), ...SJB_TAILGATE_STAGE_PIECES.map(p => p.pdf)];
    for (const url of old) {
      expect(SJB_SELECTABLE_ASSETS.some(a => a.url === url), url).toBe(false);
      expect(SJB_DESIGNER_FILES.some(f => f.files.some(file => file.url === url)), url).toBe(false);
      expect(work?.links?.some(link => link.url === url), url).toBe(false);
      expect(work?.previews?.some(link => link.url === url), url).toBe(false);
    }
    for (const item of SJB_TAILGATE_STAGE_OPEN_ITEMS) expect(work?.open).not.toContain(item);
    expect(SJB_DESIGNER_FILES.some(f => f.id === "tailgate-stage-live")).toBe(false);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(f => f.id === "tailgate-stage-live")).toBe(false);
    expect(SJB_RECENT_UPDATES.some(update => update.image === SJB_TAILGATE_STAGE_PACKAGE.elevation)).toBe(false);
  });
});
