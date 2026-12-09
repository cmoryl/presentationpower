import { describe, expect, it } from "vitest";
import { SJB_TAILGATE_LIVE_LAYOUTS, SJB_TAILGATE_SUPERSEDED_LAYOUTS, SJB_TAILGATE_SUPERSEDED_NOTE } from "../sjb-tailgate-live-layouts";
import { SJB_SELECTABLE_ASSETS } from "../sjb-asset-selection";

describe("Tailgate live-file layouts", () => {
  it("keeps only the header, barrier and photo wall current in this earlier layout set", () => {
    expect(SJB_TAILGATE_LIVE_LAYOUTS.map(p => [p.id, p.wIn, p.hIn])).toEqual([
      ["tailgate-live-stadium-header", 480, 48],
      ["tailgate-live-barrier", 90, 36],
      ["tailgate-live-photo-wall", 240, 144],
    ]);
  });
  it("retains all four earlier stage pieces with the exact superseded label", () => {
    expect(SJB_TAILGATE_SUPERSEDED_LAYOUTS.map(p => p.id)).toEqual([
      "tailgate-live-stage-strip", "tailgate-live-stage-pennant", "tailgate-live-stage-front", "tailgate-live-stage-badge",
    ]);
    expect(SJB_TAILGATE_SUPERSEDED_LAYOUTS.every(p => p.note === SJB_TAILGATE_SUPERSEDED_NOTE)).toBe(true);
    expect(SJB_TAILGATE_SUPERSEDED_NOTE).toBe("Superseded 9 Dec: re-layout of shield and lettering only");
  });
  it("keeps current and superseded downloads separately available in Master Assets", () => {
    for (const p of SJB_TAILGATE_LIVE_LAYOUTS) expect(SJB_SELECTABLE_ASSETS.some(a => a.url === p.pdf && a.group === "Tailgate-live-layouts")).toBe(true);
    for (const p of SJB_TAILGATE_SUPERSEDED_LAYOUTS) expect(SJB_SELECTABLE_ASSETS.some(a => a.url === p.pdf && a.group === "Tailgate-superseded-2026-12-09" && a.note.includes(SJB_TAILGATE_SUPERSEDED_NOTE))).toBe(true);
  });
});
