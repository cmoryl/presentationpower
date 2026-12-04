import { describe, expect, it } from "vitest";
import { SJB_BUS_WINDOW_SETS, SJB_BUS_WINDOW_PACKAGE } from "../sjb-bus-windows";
describe("Supplied current-year bus windows", () => {
  it("preserves the three bus pairs and 98-piece quantity from the supplied cut list", () => {
    expect(SJB_BUS_WINDOW_SETS.map((set) => [set.vehicleIds, set.panelFiles, set.pieces])).toEqual([
      [["181", "1070"], 16, 32], [["179", "180"], 16, 32], [["VH1", "VH2"], 17, 34],
    ]);
    expect(SJB_BUS_WINDOW_SETS.reduce((sum, set) => sum + set.panelFiles, 0)).toBe(49);
    expect(SJB_BUS_WINDOW_SETS.reduce((sum, set) => sum + set.pieces, 0)).toBe(98);
  });
  it("records supplied one-inch bleed without claiming release approval", () => {
    expect(SJB_BUS_WINDOW_PACKAGE.bleedInches).toBe(1);
    expect(SJB_BUS_WINDOW_PACKAGE.approval).toBe("not-recorded");
  });
});