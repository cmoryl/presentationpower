import { describe, expect, it } from "vitest";
import { SJB_TAILGATE_LIVE_LAYOUTS } from "../sjb-tailgate-live-layouts";
import { SJB_SELECTABLE_ASSETS } from "../sjb-asset-selection";

describe("Tailgate live-file layouts", () => {
  it("covers the supplied sizes", () => {
    const sizes = Object.fromEntries(SJB_TAILGATE_LIVE_LAYOUTS.map(p => [p.id, [p.wIn, p.hIn]]));
    expect(sizes["tailgate-live-stadium-header"]).toEqual([480, 48]);
    expect(sizes["tailgate-live-barrier"]).toEqual([90, 36]);
    expect(sizes["tailgate-live-stage-strip"]).toEqual([20, 240]);
    expect(sizes["tailgate-live-stage-pennant"]).toEqual([84, 240]);
    expect(sizes["tailgate-live-stage-front"]).toEqual([384, 60]);
    expect(sizes["tailgate-live-photo-wall"]).toEqual([240, 144]);
  });
  it("is listed in Master Assets", () => {
    for (const p of SJB_TAILGATE_LIVE_LAYOUTS) expect(SJB_SELECTABLE_ASSETS.some(a => a.url === p.pdf)).toBe(true);
  });
});
