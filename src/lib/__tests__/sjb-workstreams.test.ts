import { describe, expect, it } from "vitest";
import { existsSync, readdirSync } from "node:fs";
import { SJB_WORKSTREAMS, SJB_PRODUCTION_GROUPS, sjbProductionWorkstreams } from "../sjb-workstreams";
import { SJB_VARSITY_ALL_PSD, SJB_VARSITY_ALL_PSD_URL, SJB_VARSITY_TEMPLATES, SJB_VARSITY_TEMPLATE_SOURCES } from "../sjb-social-varsity";
import { SJB_EXPRESSION_TIERS, SJB_LOCKUPS, SJB_EVENT, SJB_MIN_SIZES, SJB_COLORS } from "../san-juan-bowl";
import { isPublicNoLoginPath, requiresSignInPath } from "../sign-out";
import { SJB_HOTEL_ELEVATORS } from "../sjb-hotel-elevators";
import { SJB_APPROVED_SHIRT } from "../sjb-approved-shirt";

describe("Bowl design-session governance", () => {
  // Records deliberately outside the Production page: hidden from the register, or
  // tracked on their own pages. A new workstream must be grouped or listed here.
  const OUTSIDE_PRODUCTION_GROUPS = [
    "creator-zone", "event-home-area-browsing", "home-hero-area-plates",
    "asset-organisation", "tailgate-illustrator-templates", "tailgate-vip-entrance",
    "step-repeat", "social-varsity-print",
    "team-player-card-templates", "team-player-profile-templates",
  ];
  it("organizes every Production record once while leaving Creator Zone on its own page", () => {
    const ids = SJB_PRODUCTION_GROUPS.flatMap((group) => [...group.workstreams]);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort()).toEqual(SJB_WORKSTREAMS.filter((work) => !OUTSIDE_PRODUCTION_GROUPS.includes(work.id)).map((work) => work.id).sort());
    expect(SJB_PRODUCTION_GROUPS.find((group) => group.id === "print-materials")?.workstreams).toContain("team-trifold");
    expect(SJB_PRODUCTION_GROUPS.find((group) => group.id === "production-access")?.workstreams).toEqual(["credentials", "lanyards"]);
  });
  it("keeps the Sonesta elevators in a released area of the register", () => {
    expect(SJB_WORKSTREAMS.find((work) => work.id === "hotel-elevators")?.status).toBe("released");
    expect(SJB_PRODUCTION_GROUPS.find((group) => group.id === "production-released")?.workstreams).toEqual(["hotel-elevators"]);
    expect(SJB_PRODUCTION_GROUPS.find((group) => group.id === "production-signage")?.workstreams).not.toContain("hotel-elevators");
  });
  it("links each elevator's current guided SVG and PDF from the production register", () => {
    const links = SJB_WORKSTREAMS.find((w) => w.id === "hotel-elevators")?.links;
    expect(links).toHaveLength(7);
    expect(links?.[0]?.url).toMatch(/\/sonesta-hotel-elevators-v4\.zip$/);
    expect(links?.slice(1).map((link) => link.url)).toEqual(
      SJB_HOTEL_ELEVATORS.flatMap((panel) => [panel.guides.svg, panel.guides.pdf]),
    );
    for (const link of links ?? []) expect(link.url).toMatch(/^\/__l5e\/assets-v1\//);
  });
  it("keeps the registered workstreams and their tier/status assignments", () => {
    expect(SJB_WORKSTREAMS.map((w) => [w.id, w.tier, w.status])).toEqual([
      ["merch-mercado-pricing", 2, "live"],
      ["matchup-tee-photographic-comps", 3, "in review"],
      ["team-player-profile-templates", 3, "in review"],
      ["team-player-card-templates", 3, "live"],
      ["application-template-refresh", 2, "in review"],
      ["event-home-area-browsing", 1, "in review"],
      ["home-hero-area-plates", 3, "in review"],
      ["home-hero-grounds", 3, "in progress"],
      ["teams", 3, "in review"],
      ["sonesta-screen", 2, "in progress"],
      ["asset-organisation", 1, "in progress"],
      ["tailgate-illustrator-templates", 2, "in progress"],
      ["tailgate-vip-entrance", 2, "live"],
      ["app-backgrounds", 1, "live"],
      ["tailgate-dimensions", 2, "live"],
      ["step-repeat", 2, "in progress"],
      ["hotel-elevators", 2, "released"],
      ["logo-one-sheet", 1, "live"],
      ["credentials", 2, "live"],
      ["matchup-tee", 3, "live"],
      ["team-trifold", 2, "released"],
      ["halftime-on-field-screens", 2, "in progress"],
      ["pennant-banners", 2, "in progress"],
      ["creator-zone", 3, "concept"],
      ["screen-loops", 3, "live"],
      ["tagline", 3, "in progress"],
      ["bus-wraps", 2, "in progress"],
      ["flag-football-jerseys", 2, "in progress"],
      ["feather-flags", 2, "in progress"],
      ["lanyards", 2, "in progress"],
      ["bowl-icon", 1, "exploratory"],
      ["gift-certificate", 3, "live"],
      ["social-varsity-print", 3, "templates ready \u00b7 layered"],
      ["six-ways", 3, "Live Canva files · ready for review"],
      ["in-production-socials", 3, "in progress"],
    ]);
  });
  it("releases only the approved supplied matchup file to ordinary Production readers", () => {
    const tee = SJB_WORKSTREAMS.find((w) => w.id === "matchup-tee");
    expect(tee).toBeDefined();
    expect(tee?.adminOnly).not.toBe(true);
    expect(sjbProductionWorkstreams(false).map((w) => w.id)).toContain("matchup-tee");
    expect(sjbProductionWorkstreams(true).map((w) => w.id)).toContain("matchup-tee");
    expect(tee?.status).toBe("live");
    expect(tee?.liveFile.url).toBe(SJB_APPROVED_SHIRT.original);
    expect(tee?.previews?.map((p) => p.url)).toEqual([SJB_APPROVED_SHIRT.preview]);
  });
  it("retains supplied date precision instead of inventing days", () => {
    for (const w of SJB_WORKSTREAMS) expect(w.updated, w.id).toMatch(/^2026-\d{2}(-\d{2})?$/);
    expect(SJB_WORKSTREAMS.filter((w) => !/-\d{2}-\d{2}$/.test(w.updated)).map((w) => [w.id, w.updated])).toEqual([["flag-football-jerseys", "2026-11"], ["lanyards", "2026-11"]]);
    expect(SJB_WORKSTREAMS.find((w) => w.id === "bowl-icon")?.updated).toBe("2026-10-26");
    expect(SJB_WORKSTREAMS.find((w) => w.id === "credentials")?.liveFile.url).toBeUndefined();
    expect(SJB_WORKSTREAMS.find((w) => w.id === "feather-flags")?.liveFile.url).toMatch(/^\/__l5e\/assets-v1\//);
  });
  it("gives every Varsity Print template a layered PSD source on disk", () => {
    const dir = new URL("../../../public/downloads/sjb-social-varsity/psd/", import.meta.url);
    const psds = readdirSync(dir).filter((f) => f.endsWith(".zip")).sort();
    expect(psds).toEqual(SJB_VARSITY_TEMPLATE_SOURCES.map((t) => t.psd).sort());
    for (const t of SJB_VARSITY_TEMPLATES) {
      expect(existsSync(new URL(t.psd, dir)), t.psd).toBe(true);
      expect(t.psd).toContain(`${t.width}x${t.height}`);
    }
    // The all-in-one zip is over the repository's 10 MB per-file limit, so it is served from app file storage.
    expect(SJB_VARSITY_ALL_PSD).toBe("SJB-Varsity-ALL-layered-PSD.zip");
    expect(SJB_VARSITY_ALL_PSD_URL).toContain(SJB_VARSITY_ALL_PSD);
    expect(existsSync(new URL("../../assets/sjb-varsity-active-layered-psd.zip.asset.json", import.meta.url))).toBe(true);
  });
  it("gives every Varsity Print template its own Canva master, listed in the register", () => {
    const urls = SJB_VARSITY_TEMPLATES.map((t) => t.canvaUrl);
    expect(urls).toHaveLength(9);
    expect(new Set(urls).size).toBe(9);
    for (const url of urls) expect(url).toMatch(/^https:\/\/www\.canva\.com\/d\/[\w-]+$/);
    const entry = SJB_WORKSTREAMS.find((w) => w.id === "social-varsity-print");
    expect(entry?.links?.filter((l) => l.url.startsWith("https://www.canva.com/")).map((l) => l.url)).toEqual([
      ...urls,
      "https://www.canva.com/d/2EF6GecWiyHi0lq",
      "https://www.canva.com/d/7Snd79OrZE_nb_f",
      ...SJB_VARSITY_TEMPLATES.flatMap((t) => [t.whiteCanvaUrl, t.whiteEsCanvaUrl]),
    ]);
    expect(entry?.links?.find((l) => l.url === "/events/san-juan-bowl/brand-kit#bowl-designer-live-files")).toBeDefined();
    expect(entry?.liveFile.url).toBe("https://www.canva.com/d/BmC1NGhwDv8E5EO");
  });
  it("opens the register and the Bowl guide without sign-in", () => {
    expect(requiresSignInPath("/events/san-juan-bowl/production")).toBe(false);
    expect(isPublicNoLoginPath("/events/san-juan-bowl/production/")).toBe(true);
    expect(isPublicNoLoginPath("/events/san-juan-bowl/production/anything")).toBe(true);
    expect(isPublicNoLoginPath("/events/san-juan-bowl/brand-kit/guide")).toBe(true);
  });
  it("retains three expression tiers, the core reproduction minimums and the master palette", () => {
    expect(SJB_EXPRESSION_TIERS.map((t) => t.tier)).toEqual([1, 2, 3]);
    expect(SJB_MIN_SIZES.find((s) => s.context === "Print")?.minimum).toBe("40 mm wide");
    expect(SJB_MIN_SIZES.find((s) => s.context === "Screen")?.minimum).toBe("160 px wide");
    expect(SJB_COLORS.map((c) => c.hex)).toEqual(["#0D0E21", "#00AAE7", "#FFD600", "#FFFFFF"]);
  });
  it("derives the venue lockup date from confirmed event facts", () => {
    const venue = SJB_LOCKUPS.items.find((l) => l.id === "venue-date");
    expect(venue?.rules.includes(SJB_EVENT.datesLabel)).toBe(true);
  });
});