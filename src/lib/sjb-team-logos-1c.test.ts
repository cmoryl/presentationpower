import { describe, expect, it } from "vitest";
import { SJB_TEAM_LOGOS_1C } from "./sjb-team-logos-1c";
describe("single-colour team logos", () => {
  it("has navy, white and black for home and away", () => {
    for (const side of ["home", "away"] as const) expect(Object.keys(SJB_TEAM_LOGOS_1C[side]).sort()).toEqual(["black", "navy", "white"]);
  });
});
