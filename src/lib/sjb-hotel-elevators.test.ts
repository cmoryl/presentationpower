import { describe, expect, it } from "vitest";
import { SJB_HOTEL_ELEVATORS } from "./sjb-hotel-elevators";
import { SJB_ASSET_INDEX } from "./sjb-asset-index";

describe("Sonesta elevator panel measurements", () => {
  it("places all three confirmed door divisions at the vertical centre", () => {
    expect(SJB_HOTEL_ELEVATORS.map((p) => p.guides.divisionIn)).toEqual([20.75, 20.625, 20.5]);
  });
  it("uses the confirmed 1½-inch review safe inset for every panel", () => {
    expect(SJB_HOTEL_ELEVATORS.map((p) => p.guides.safeInsetIn)).toEqual([1.5, 1.5, 1.5]);
  });
  it("keeps guided files separate from clean artwork", () => {
    for (const p of SJB_HOTEL_ELEVATORS) {
      expect(p.guides.pdf).toContain(`${p.id}-review-guides.pdf`);
      expect(p.guides.svg).toContain(`${p.id}-review-guides.svg`);
      expect(p.guides.png).toContain(`${p.id}-review-guides.png`);
      expect(p.guides.pdf).not.toBe(p.pdf);
    }
  });
  it("keeps Elevator #1 at 41 ½ × 83 ½ inches", () => {
    const panel = SJB_HOTEL_ELEVATORS.find((p) => p.id === "hotel-elevator-1");
    expect([panel?.wIn, panel?.hIn]).toEqual([41.5, 83.5]);
  });
  it("keeps Elevator #2 at 41 ¼ × 83 ½ inches", () => {
    const panel = SJB_HOTEL_ELEVATORS.find((p) => p.id === "hotel-elevator-2");
    expect([panel?.wIn, panel?.hIn]).toEqual([41.25, 83.5]);
  });
  it("keeps Elevator #3 at 41 × 83 ¾ inches", () => {
    const panel = SJB_HOTEL_ELEVATORS.find((p) => p.id === "hotel-elevator-3");
    expect([panel?.wIn, panel?.hIn]).toEqual([41, 83.75]);
  });
  it("keeps the released elevator files current in the asset index", () => {
    const urls = SJB_HOTEL_ELEVATORS.flatMap((p) => [p.pdf, p.svg, p.png, p.guides.pdf, p.guides.svg, p.guides.png]);
    expect(urls).toHaveLength(18);
    for (const url of urls) {
      expect(SJB_ASSET_INDEX.find((a) => a.url === url)?.status).toBe("Current");
    }
  });
  it("registers separately sized vector files for all three Sonesta elevators", () => {
    expect(SJB_HOTEL_ELEVATORS).toHaveLength(3);
    const files = SJB_HOTEL_ELEVATORS.flatMap((p) => [p.pdf, p.svg, p.png]);
    expect(new Set(files).size).toBe(9);
    for (const panel of SJB_HOTEL_ELEVATORS) {
      expect(panel.hotel).toBe("Sonesta");
      expect(panel.pdf).toContain(`${panel.id}-final.pdf`);
      expect(panel.review.pdf).toContain(`${panel.id}-review.pdf`);
      expect(panel.svg).toContain(`${panel.id}-review.svg`);
    }
  });
});