import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SJB_EVENT } from "../san-juan-bowl";
import { SJB_SOUTH_ALABAMA_BRAND } from "../sjb-team-brand";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";

describe("South Alabama 2026 team brand toolkit", () => {
  it("keeps the supplied original guide public without exposing its Dropbox location", () => {
    const guide = SJB_EVENT.away.brandGuide;
    expect(guide.title).toBe("2026 Branding Guide and Tool Kit");
    expect(guide.pages).toBe(17);
    expect(guide.bytes).toBe(707258047);
    expect(guide.sha256).toBe("911c9837952540f79ca15b88cb1876435d3b2e6aa07ce5b7cff61562423e716e");
    expect(guide.url).toMatch(/^\/__l5e\/assets-v1\/.+\/South-Alabama-2026-Branding-Guide\.pdf$/);
    expect(JSON.stringify(guide)).not.toContain("dropbox");
    expect(existsSync(new URL("../../assets/sjb-team-brand/south-alabama-2026-branding-guide.pdf.asset.json", import.meta.url))).toBe(true);
    expect(existsSync(new URL(`../../../public${guide.coverUrl}`, import.meta.url))).toBe(true);
  });

  it("derives the team colours from the announced away-team facts and records the guide's CMYK builds", () => {
    expect(SJB_SOUTH_ALABAMA_BRAND.colors).toBe(SJB_EVENT.away.colors);
    expect(SJB_SOUTH_ALABAMA_BRAND.colors.map((color) => [color.hex, color.cmyk])).toEqual([
      ["#00205B", "100/90/31/35"],
      ["#BF0D3E", "18/100/73/7"],
    ]);
  });

  it("keeps Point Guard out of football and retains the official toolkit links", () => {
    expect(SJB_SOUTH_ALABAMA_BRAND.primaryFonts).not.toContain("Point Guard");
    expect(SJB_SOUTH_ALABAMA_BRAND.footballExclusion.en).toContain("baseball/softball only");
    expect(SJB_SOUTH_ALABAMA_BRAND.guide.assetsUrl).toBe("https://usajags.co/26brand");
    expect(SJB_SOUTH_ALABAMA_BRAND.guide.adobeAssetsUrl).toBe("https://usajags.co/creativeassets26");
  });

  it("does not treat the supplied guide as standalone team-logo approval", () => {
    expect(SJB_EVENT.away.logo.schoolApprovalRecorded).toBe(false);
    expect(SJB_EVENT.away.logo.suppliedBy).toBe("TransPerfect");
    expect(SJB_SOUTH_ALABAMA_BRAND.logoNote.en).toContain("not standalone logo approval");
    expect(SJB_SOUTH_ALABAMA_BRAND.rules[0]?.detailEn).toContain("approved logo assets");
  });

  it("lists the public guide in the existing production workstream", () => {
    const work = SJB_WORKSTREAMS.find((item) => item.id === "social-varsity-print");
    expect(work?.links?.some((link) => link.url === SJB_EVENT.away.brandGuide.url)).toBe(true);
    expect(work?.specs.join(" ")).toContain("South Alabama 2026 Branding Guide and Tool Kit");
  });
});
