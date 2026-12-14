import { describe, expect, it } from "vitest";
import { SJB_BUS_WRAP_REFERENCES, SJB_PRODUCTION_PRINT_MATERIALS, SJB_PRODUCTION_VISUALS } from "../sjb-production-visuals";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";

describe("Bowl production artwork references", () => {
  it("keeps all four next-year bus references separate from current live previews", () => {
    expect(SJB_BUS_WRAP_REFERENCES).toHaveLength(4);
    expect(new Set(SJB_BUS_WRAP_REFERENCES.map((visual) => visual.image)).size).toBe(4);
    expect(SJB_BUS_WRAP_REFERENCES.every((visual) => visual.image.startsWith("/__l5e/assets-v1/") && visual.download?.endsWith(".png"))).toBe(true);
    expect(SJB_BUS_WRAP_REFERENCES.every((visual) => visual.downloadLabel === "Download reference PNG")).toBe(true);
    const current = SJB_PRODUCTION_VISUALS.find((entry) => entry.workstreamId === "bus-wraps")?.visuals ?? [];
    expect(current).toHaveLength(3);
    expect(current.some((visual) => SJB_BUS_WRAP_REFERENCES.some((reference) => reference.image === visual.image))).toBe(false);
    expect(SJB_WORKSTREAMS.find((work) => work.id === "bus-wraps")?.specs[0]).toBe("Windows only — no body graphics.");
    expect(SJB_WORKSTREAMS.find((work) => work.id === "bus-wraps")?.status).toBe("in progress");
  });
  it("covers every production workstream without inventing missing designer files", () => {
    expect(SJB_PRODUCTION_VISUALS.map((entry) => entry.workstreamId)).toEqual(SJB_WORKSTREAMS.map((work) => work.id));
    expect(SJB_PRODUCTION_VISUALS.filter((entry) => entry.visuals.length).map((entry) => entry.workstreamId)).toEqual(["merch-mercado-pricing", "matchup-tee-photographic-comps", "team-player-profile-templates", "team-player-card-templates", "application-template-refresh", "home-hero-area-plates", "sonesta-screen", "tailgate-vip-entrance", "app-backgrounds", "tailgate-dimensions", "step-repeat", "logo-one-sheet", "credentials", "matchup-tee", "team-trifold", "creator-zone", "bus-wraps", "feather-flags", "lanyards", "gift-certificate", "social-varsity-print", "six-ways", "in-production-socials"]);
    expect(SJB_PRODUCTION_VISUALS.find((entry) => entry.workstreamId === "halftime-on-field-screens")?.visuals).toEqual([]);
    expect(SJB_PRODUCTION_VISUALS.find((entry) => entry.workstreamId === "matchup-tee")?.visuals).toHaveLength(1);
    expect(SJB_PRODUCTION_VISUALS.find((entry) => entry.workstreamId === "screen-loops")?.visuals).toEqual([]);
    expect(SJB_WORKSTREAMS.find((work) => work.id === "halftime-on-field-screens")?.liveFile.url).toBeUndefined();
  });
  it("keeps the four supplied Creator Zone interactive wall URLs", () => {
    expect(SJB_WORKSTREAMS.find((work) => work.id === "creator-zone")?.links?.filter((link) => link.url.startsWith("https://")).map((link) => link.url)).toEqual([
      "https://www.canva.com/d/FsJFrRkDWiuuACb", "https://www.canva.com/d/nH2QzD4DNv7kUFN",
      "https://www.canva.com/d/I6x3z920uMSniJp", "https://www.canva.com/d/IzyPDCw8g9UI4jP",
    ]);
  });
  it("separates physical print materials from stadium screens and backdrops", () => {
    expect(SJB_PRODUCTION_PRINT_MATERIALS.map((material) => material.id)).toEqual(["DAHbYLnqkFo", "DAHcsOLENOk", "DAHctm9EcLg", "DAHcl41dccs"]);
    expect(SJB_PRODUCTION_PRINT_MATERIALS.map((material) => material.visuals.length)).toEqual([5, 3, 3, 2]);
    expect(SJB_PRODUCTION_PRINT_MATERIALS.flatMap((material) => material.visuals).every((visual) => visual.image.startsWith("/__l5e/assets-v1/"))).toBe(true);
  });
});