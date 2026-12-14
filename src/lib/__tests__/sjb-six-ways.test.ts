import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SJB_SIX_WAYS, SJB_SIX_WAYS_FILES } from "../sjb-six-ways";
import { SJB_SOCIAL_AREA_SECTIONS } from "../sjb-social-area";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";
import { SJB_ASSET_INDEX } from "../sjb-asset-index";
import { SJB_PUBLIC_DESIGNER_FILES } from "../sjb-designer-files";
import { SJB_RECENT_UPDATES } from "../sjb-recent-updates";

describe("Six Ways to Have a Great Time campaign", () => {
  it("keeps the supplied six items, with 05 as Plan Your Route", () => {
    expect(SJB_SIX_WAYS.items.map((item) => [item.n, item.en, item.es])).toEqual([
      ["01", "MEET THE TEAMS", "CONOCE A LOS EQUIPOS"],
      ["02", "PRE-GAME SALSA & HALFTIME ENERGY", "SALSA PRE-JUEGO Y ENERGÍA EN EL MEDIO TIEMPO"],
      ["03", "UPGRADE YOUR PRE-GAME!", "¡MEJORA TU PRE-JUEGO!"],
      ["04", "GRAB SOME MERCH!", "¡LLÉVATE MERCANCÍA!"],
      ["05", "PLAN YOUR ROUTE!", "¡PLANIFICA TU RUTA!"],
      ["06", "ENJOY THE SUN, SEA & SAND", "DISFRUTA EL SOL, EL MAR Y LA ARENA"],
    ]);
    expect(JSON.stringify(SJB_SIX_WAYS)).not.toMatch(/plan your trip/i);
  });

  it("lists four formats with their sizes, counts and live Canva files", () => {
    expect(SJB_SIX_WAYS.formats.map((f) => [f.title, f.size, f.count, f.canvaUrl, f.previews.length])).toEqual([
      ["Master social graphic", "1291×918", "4 pages", "https://www.canva.com/d/l8XfvWxn7sfjEe4", 4],
      ["Social carousel 4:5", "1080×1350", "32 slides", "https://www.canva.com/d/9SpHFPp8EMLX3HK", 3],
      ["Social carousel square 1:1", "1080×1080", "32 slides", "https://canva.link/vgpokqq9p6h0mb8", 3],
      ["Email header bars", "1200×240 (600px email @2x)", "28 bars", "https://www.canva.com/d/5smyS2AnR6GVOeu", 3],
    ]);
  });

  it("serves every supplied preview under its exact name and never lists a missing file", () => {
    const all = SJB_SIX_WAYS.formats.flatMap((f) => [...f.previews]);
    expect(all).toHaveLength(13);
    for (const p of all) {
      expect(p.url).toBe(`/downloads/sjb-six-ways/${p.file}`);
      expect(existsSync(`public${p.url}`)).toBe(p.supplied);
    }
    expect(SJB_SIX_WAYS_FILES.length).toBe(all.filter((p) => p.supplied).length);
  });

  it("is registered as a social section, a register entry, Master Assets and a recent update", () => {
    expect(SJB_SOCIAL_AREA_SECTIONS.some((section) => section.id === "six-ways")).toBe(true);
    const work = SJB_WORKSTREAMS.find((item) => item.id === "six-ways");
    expect(work?.status).toBe("Live Canva files · ready for review");
    expect(work?.open).toHaveLength(3);
    for (const file of SJB_SIX_WAYS_FILES) expect(SJB_ASSET_INDEX.find((asset) => asset.url === file.url)).toMatchObject({ area: "Socials", public: true });
    expect(SJB_RECENT_UPDATES[0]).toMatchObject({ date: "Dec 14, 2026", link: { hash: "six-ways" } });
  });

  it("keeps the Canva edit links signed-in only", () => {
    const canva = SJB_SIX_WAYS.formats.map((f) => f.canvaUrl as string);
    expect(SJB_PUBLIC_DESIGNER_FILES.some((file) => file.id === "six-ways")).toBe(false);
    for (const asset of SJB_ASSET_INDEX.filter((a) => a.public)) {
      expect(canva).not.toContain(asset.url);
      for (const url of canva) expect(asset.sourceLiveFile ?? "").not.toContain(url);
    }
  });
});
