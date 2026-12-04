import { describe, expect, it } from "vitest";
import { SJB_SCREEN_LOOPS } from "../sjb-screen-loops";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";
import { SJB_EL_GRAN_COMBO_POLICY } from "../sjb-el-gran-combo";

describe("saved Bowl screen animations", () => {
  it("keeps the two live masters and artist animation with measured export dimensions", () => {
    expect(SJB_SCREEN_LOOPS.map(({ id, width, height, seconds, fps }) => [id, width, height, seconds, fps])).toEqual([
      ["DAHctQ9z8tY", 5760, 1440, 12.01, 30], ["DAHctSDxolk", 15082, 548, 12.01, 30], ["DAHct7mfcRU", 5760, 1440, 5, 30],
    ]);
    for (const loop of SJB_SCREEN_LOOPS) {
      expect(loop.preview).not.toBe(loop.video);
      expect(SJB_WORKSTREAMS.find((work) => work.id === "screen-loops")?.links?.some((link) => link.url === loop.canvaUrl)).toBe(true);
    }
  });
  it("does not imply artist promotion approval from animation availability", () => {
    expect(SJB_SCREEN_LOOPS.find((loop) => loop.id === "DAHct7mfcRU")?.artistApprovalRequired).toBe(true);
    expect(SJB_EL_GRAN_COMBO_POLICY.promotionApproval).toBe("not-recorded");
  });
});