import { describe, expect, it } from "vitest";
import { SJB_AREA_LINK_SCENES, SJB_AREA_SCENES, sjbAreaLinkKey } from "./sjb-area-scenes";
import { SJB_NAV_PILLARS, sjbNavPillars } from "./sjb-nav-pillars";

describe("Bowl event-area example scenes", () => {
  it("gives every event area on the home page one example picture", () => {
    const ids = SJB_NAV_PILLARS.flatMap(p => [...p.areas]);
    expect(ids).toHaveLength(14);
    for (const id of ids) expect(SJB_AREA_SCENES[id]?.image, id).toBeTruthy();
    expect(Object.keys(SJB_AREA_SCENES).sort()).toEqual([...ids].sort());
  });
  it("labels the Creator Zone and stadium pictures as not the real thing", () => {
    expect(SJB_AREA_SCENES["creator-zone"]?.caption).toContain("not a Creator Zone design");
    expect(SJB_AREA_SCENES["venue"]?.caption).toContain("not the stadium");
  });
  it("keys every sub-area picture to a link that is actually on the home page", () => {
    const keys = new Set(sjbNavPillars(true).flatMap(p => p.areas.flatMap(area => area.tools.map(tool => sjbAreaLinkKey(tool.link as { to: string; hash?: string })))));
    for (const key of Object.keys(SJB_AREA_LINK_SCENES)) expect(keys.has(key), key).toBe(true);
  });
  it("keeps private and restricted sub-areas on the card's main picture", () => {
    const keys = Object.keys(SJB_AREA_LINK_SCENES);
    for (const withheld of ["/badges", "/creator-zone", "#el-gran-combo", "#performers", "#myke-towers", "/sonesta-screen"]) expect(keys.some(key => key.includes(withheld)), withheld).toBe(false);
    expect(keys.some(key => key.endsWith("/tshirts"))).toBe(false);
  });
});
