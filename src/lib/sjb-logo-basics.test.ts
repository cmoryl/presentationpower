import { describe, expect, it } from "vitest";
import {
  SJB_LOGO_EXTRA,
  SJB_LOGO_GROUNDS,
  SJB_LOGO_NEVERS,
  SJB_LOGO_RULES,
  SJB_LOGO_SET,
} from "./sjb-logo-basics";

describe("San Juan Bowl logo one-sheet", () => {
  it("carries exactly the four rules TransPerfect set on 2026-12-07, in sheet order", () => {
    expect(SJB_LOGO_RULES.map((r) => r.id)).toEqual([
      "color-light",
      "outline-dark",
      "one-colour-light",
      "one-colour-dark",
    ]);
  });

  it("pairs each rule with the ground it names", () => {
    const grounds = Object.fromEntries(SJB_LOGO_RULES.map((r) => [r.id, r.ground]));
    expect(grounds).toEqual({
      "color-light": "light",
      "outline-dark": "dark",
      "one-colour-light": "light",
      "one-colour-dark": "dark",
    });
    expect(SJB_LOGO_GROUNDS).toEqual({ light: "#FFFFFF", dark: "#0D0E21" });
  });

  it("states each rule as one line the reader has to remember", () => {
    const byId = Object.fromEntries(SJB_LOGO_RULES.map((r) => [r.id, r.rule]));
    expect(byId["color-light"]).toContain("Light background");
    expect(byId["color-light"]).toContain("regular logo");
    expect(byId["outline-dark"]).toContain("Dark background");
    expect(byId["outline-dark"]).toContain("white outlined logo");
    expect(byId["one-colour-light"]).toContain("One-colour print on a light background");
    expect(byId["one-colour-light"]).toContain("dark logo");
    expect(byId["one-colour-dark"]).toContain("One-colour print on a dark background");
    expect(byId["one-colour-dark"]).toContain("light logo");
    for (const rule of SJB_LOGO_RULES) {
      expect(rule.rule).toMatch(/→/);
      expect(rule.when.length).toBeGreaterThan(20);
    }
  });

  it("serves every supplied format from hosted storage, unchanged", () => {
    for (const rule of SJB_LOGO_RULES) {
      expect(rule.files.length).toBeGreaterThan(1);
      expect(rule.files[0].url).toBe(rule.file.url);
      for (const f of rule.files) {
        expect(f.url).toMatch(/^\/__l5e\/assets-v1\//);
        expect(f.label.length).toBeGreaterThan(0);
      }
      expect(rule.sha256).toMatch(/^[0-9a-f]{64}$/);
      expect(rule.pixels).toBe("2500 × 2500");
    }
  });

  it("keeps the navy one-colour mark supplied but outside the four rules", () => {
    const extraId: string = SJB_LOGO_EXTRA.id;
    expect(SJB_LOGO_RULES.some((r) => r.id === extraId)).toBe(false);
    expect(SJB_LOGO_EXTRA.files.map((f) => f.label)).toEqual(["PNG", "SVG", "EPS"]);
    expect(SJB_LOGO_EXTRA.ground).toBe("light");
    expect(SJB_LOGO_EXTRA.sha256).toMatch(/^[0-9a-f]{64}$/);
  });

  it("keeps the never list short and the full set downloadable", () => {
    expect(SJB_LOGO_NEVERS).toHaveLength(2);
    expect(SJB_LOGO_NEVERS[0]).toMatch(/dark ground/);
    expect(SJB_LOGO_NEVERS[1]).toMatch(/light ground/);
    expect(SJB_LOGO_SET.url).toMatch(/^\/__l5e\/assets-v1\//);
    expect(SJB_LOGO_SET.source).toBe("For_Team_SJB_Logo_Set.zip");
    expect(SJB_LOGO_SET.supplied).toBe("2026-12-07");
  });
});
