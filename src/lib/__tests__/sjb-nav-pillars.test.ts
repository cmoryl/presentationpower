import { describe, expect, it } from "vitest";
import { SJB_NAV_PILLARS, sjbNavPillars } from "../sjb-nav-pillars";
import { SJB_EVENT_AREAS } from "../event-registry";

describe("Bowl navigation pillars", () => {
  it("has six pillars covering every area exactly once", () => {
    expect(SJB_NAV_PILLARS).toHaveLength(6);
    const ids = SJB_NAV_PILLARS.flatMap((p) => [...p.areas]);
    expect([...ids].sort()).toEqual(SJB_EVENT_AREAS.map((a) => a.id).sort());
  });
  it("lists the Merch Mart price sheet once", () => {
    const tools = sjbNavPillars(true).flatMap((p) => p.areas.flatMap((a) => a.tools));
    expect(tools.filter((t) => t.label === "Merch Mart price sheet")).toHaveLength(1);
  });
  it('keeps backdrops reachable from both Brand and Signage for visitors', () => {
    for (const signedIn of [false, true]) {
      for (const id of ['brand', 'signage']) {
        const pillar = sjbNavPillars(signedIn).find(p => p.id === id);
        const links = pillar?.areas.flatMap(a => a.tools).filter(t => t.link.to === '/events/san-juan-bowl/sponsors' && t.link.hash === 'step-and-repeat');
        expect(links).toHaveLength(1);
      }
    }
  });
  it("gives signed-out visitors no coming-soon links", () => {
    const soon = sjbNavPillars(false).flatMap((p) => p.areas).filter((a) => a.comingSoon);
    expect(soon.every((a) => a.tools.length === 0)).toBe(true);
  });
});
