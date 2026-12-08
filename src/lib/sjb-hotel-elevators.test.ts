import { describe, expect, it } from "vitest";
import { SJB_HOTEL_ELEVATORS } from "./sjb-hotel-elevators";

describe("Sonesta elevator panel measurements", () => {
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
  it("registers separately sized vector files for all three Sonesta elevators", () => {
    expect(SJB_HOTEL_ELEVATORS).toHaveLength(3);
    const files = SJB_HOTEL_ELEVATORS.flatMap((p) => [p.pdf, p.svg, p.png]);
    expect(new Set(files).size).toBe(9);
    for (const panel of SJB_HOTEL_ELEVATORS) {
      expect(panel.hotel).toBe("Sonesta");
      expect(panel.pdf).toContain(`${panel.id}-review.pdf`);
      expect(panel.svg).toContain(`${panel.id}-review.svg`);
    }
  });
});