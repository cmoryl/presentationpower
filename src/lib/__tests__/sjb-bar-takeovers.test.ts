import { describe, expect, it } from "vitest";
import { SJB_BAR_TAKEOVERS } from "../sjb-bar-takeovers";
describe("bar takeovers", () => {
  it("lists the three supplied videos at their measured sizes", () => {
    expect(SJB_BAR_TAKEOVERS.map((v) => `${v.width}x${v.height}`)).toEqual(["3840x960", "7680x280", "1920x630"]);
  });
  it("invents no Canva links", () => {
    expect(SJB_BAR_TAKEOVERS.every((v) => v.canvaUrl === "")).toBe(true);
  });
});
