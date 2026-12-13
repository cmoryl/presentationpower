import { describe, expect, it } from "vitest";
import { canvaServedIds } from "./canva-sync-served";
import { canvaSyncTargets, SJB_SEQUENCE_FRAME_IDS } from "./canva-sync-targets";
import { SJB_MYKE_TOWERS_BILLBOARDS_RETIRED } from "./sjb-myke-towers";
import { SJB_TALENT_BANNER } from "./sjb-talent-banner";
import { SJB_TEAM_MATCHUP_SIDE, SJB_TEAM_MATCHUP_STACKED } from "./sjb-team-matchup";
import { planCanvaCleanup } from "./canva-sync-cleanup";
import { canvaFreshness, canvaSavedAt } from "./canva-sync-freshness";

describe("saved Canva pictures the site hands out", () => {
  const served = canvaServedIds();
  it("serves every watched design and every banner set a page shows", () => {
    for (const t of canvaSyncTargets()) expect(served.has(t.id)).toBe(true);
    for (const row of [...SJB_TALENT_BANNER, ...SJB_TEAM_MATCHUP_STACKED, ...SJB_TEAM_MATCHUP_SIDE]) expect(served.has(row.id)).toBe(true);
  });
  it("refuses withdrawn designs: retired Set 2/4 frames and the retired Myke Towers boards", () => {
    for (const id of SJB_SEQUENCE_FRAME_IDS) expect(served.has(id)).toBe(false);
    expect(SJB_MYKE_TOWERS_BILLBOARDS_RETIRED.length).toBeGreaterThan(0);
    for (const board of SJB_MYKE_TOWERS_BILLBOARDS_RETIRED) expect(served.has(board.id)).toBe(false);
  });
});

describe("Canva picture clean-up plan", () => {
  const served = new Set(Array.from({ length: 20 }, (_, i) => `KEEP${i}`));
  const now = Date.parse("2026-12-13T12:00:00Z");
  const old = "2026-12-10T00:00:00Z", fresh = "2026-12-13T11:50:00Z";
  const rows = [
    { design_id: "KEEP0", storage_path: "KEEP0/2-p1.jpg", page_paths: ["KEEP0/2-p1.jpg", "KEEP0/2-p2.jpg"] },
    { design_id: "GONE", storage_path: "GONE/1-p1.jpg", page_paths: null },
  ];
  const files = [
    { name: "KEEP0/1-p1.jpg", created_at: old }, { name: "KEEP0/2-p1.jpg", created_at: old }, { name: "KEEP0/2-p2.jpg", created_at: old },
    { name: "KEEP0/3-p1.jpg", created_at: fresh }, { name: "GONE/1-p1.jpg", created_at: fresh },
  ];
  it("removes a withdrawn design's record and files, and only the replaced copy of a kept one", () => {
    expect(planCanvaCleanup(rows, files, served, now)).toEqual({ dropRows: ["GONE"], dropFiles: ["KEEP0/1-p1.jpg", "GONE/1-p1.jpg"] });
  });
  it("removes nothing when the in-use list looks incomplete", () => {
    expect(() => planCanvaCleanup(rows, files, new Set(["KEEP0"]), now)).toThrow();
  });
});

describe("out-of-date decision", () => {
  it("prefers the exported revision, then the publish date, then the bundled picture", () => {
    expect(canvaSavedAt({ source_updated_at: "2026-12-02", synced_at: "2026-12-05" }, "2026-11-01")).toBe("2026-12-02");
    expect(canvaSavedAt({ source_updated_at: null, synced_at: "2026-12-05" }, "2026-11-01")).toBe("2026-12-05");
    expect(canvaSavedAt(undefined, "2026-11-01")).toBe("2026-11-01");
  });
  it("newer edit needs an update, equal is current, missing dates are handled", () => {
    expect(canvaFreshness("2026-12-06T00:00:00Z", "2026-12-05T00:00:00Z")).toBe("needs-update");
    expect(canvaFreshness("2026-12-05T00:00:00Z", "2026-12-05T00:00:00Z")).toBe("up-to-date");
    expect(canvaFreshness(null, "2026-12-05T00:00:00Z")).toBe("unchecked");
    expect(canvaFreshness("2026-12-05T00:00:00Z", null)).toBe("needs-update");
  });
});
