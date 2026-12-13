import { existsSync, readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SJB_EVENT_AREAS, sjbEventAreas } from "../event-registry";
import { canShowBowlAreaLink } from "../sjb-area-links";
import { SJB_NAV_PILLARS } from "../sjb-nav-pillars";
import { SJB_HERO_PLATES } from "../sjb-hero-plates";
import { SJB_CREATOR_AREA_SECTIONS } from "../sjb-creator-area";
import { requiresSignInPath, loginUrl } from "../sign-out";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";
import { isBowlComingSoonPath } from "../sjb-coming-soon";

describe("Shared Bowl areas", () => {
  it("opens every existing Bowl browsing route while leaving unrelated apps protected", () => {
    const routes = readdirSync("src/routes").filter(file => file.startsWith("events.san-juan-bowl") && file.endsWith(".tsx"));
    expect(routes.length).toBeGreaterThan(10);
    for (const file of routes) {
      const source = readFileSync(`src/routes/${file}`, "utf8");
      const path = source.match(/createFileRoute\(['"]([^'"]+)['"]\)/)?.[1]?.replaceAll("_", "");
      expect(path).toBeDefined();
      if (path) expect(requiresSignInPath(path)).toBe(false);
      expect(source).not.toContain("confirmSignedOut");
    }
    expect(requiresSignInPath("/admin")).toBe(true);
    expect(requiresSignInPath("/events/next/maps/london")).toBe(true);
  });
  it("keeps Teams first and Tailgate and Creator Zone immediately after Brand & logos without moving the remaining groups", () => {
    expect(SJB_EVENT_AREAS.map(area => area.id)).toEqual(["teams", "brand", "tailgate", "marketing", "app", "sponsors", "print", "signage", "event-materials", "creator-references", "venue", "production", "share"]);
  });
  it("has no Main stage anywhere: no area, menu entry, page, hero link or register row", () => {
    expect(SJB_EVENT_AREAS.some(area => area.id === "main-stage" || /main stage/i.test(area.title))).toBe(false);
    expect(SJB_NAV_PILLARS.flatMap(pillar => [...pillar.areas])).not.toContain("main-stage");
    expect(existsSync("src/routes/events.san-juan-bowl_.main-stage.tsx")).toBe(false);
    expect(SJB_HERO_PLATES.some(plate => /main.stage/i.test(`${plate.id} ${plate.label} ${plate.link ?? ""}`))).toBe(false);
    expect(SJB_WORKSTREAMS.some(work => work.id === "main-stage" || /main stage/i.test(work.name))).toBe(false);
    expect(SJB_WORKSTREAMS.flatMap(work => work.links ?? []).some(link => link.url.includes("main-stage"))).toBe(false);
    expect(isBowlComingSoonPath("/events/san-juan-bowl/main-stage")).toBe(false);
  });
  it("leaves the seven uncovered signage tools, including the Sonesta large screen and step and repeat", () => {
    expect(SJB_EVENT_AREAS.find(area => area.id === "signage")?.tools.map(tool => tool.link.to === "/events/san-juan-bowl/billboards" ? "billboards" : tool.link.hash ?? tool.link.to)).toEqual(["billboards", "event-signs", "hotel-elevators", "/events/san-juan-bowl/sonesta-screen", "step-and-repeat", "feather-flags", "bus-wraps"]);
  });
  it("preserves the three Creator Zone anchors and adds live files and checklist", () => {
    expect(SJB_CREATOR_AREA_SECTIONS.map(section => section.id)).toEqual(["creator-zone", "creator-zone-demos", "creator-zone-kits", "live-files", "open-items"]);
    expect(SJB_EVENT_AREAS.find(area => area.id === "creator-references")?.tools.filter(tool => tool.link.to === "/events/san-juan-bowl/creator-zone").map(tool => tool.link.hash)).toEqual(SJB_CREATOR_AREA_SECTIONS.map(section => section.id));
  });
  it.each(["tailgate", "creator-zone"])("opens %s and its descendants without sign-in", area => {
    const path = `/events/san-juan-bowl/${area}`;
    expect(requiresSignInPath(path)).toBe(false);
    expect(requiresSignInPath(`${path}/`)).toBe(false);
    expect(requiresSignInPath(`${path}/child`)).toBe(false);
    expect(loginUrl({ next: `${path}#live-files` })).toBe(`/auth?next=${encodeURIComponent(`${path}#live-files`)}`);
    expect(sjbEventAreas(false).some(group => group.id === area)).toBe(area === "tailgate");
  });
  it.each(["creator-zone"])("opens %s routes without redirects", area => {
    const source = readFileSync(`src/routes/events.san-juan-bowl_.${area}.tsx`, "utf8");
    expect(source).toContain(`createFileRoute("/events/san-juan-bowl_/${area}")`);
    expect(source).toContain("ssr: false");
    expect(source).not.toContain("beforeLoad");
    expect(existsSync(`src/routes/share.san-juan-bowl.${area}.tsx`)).toBe(false);
  });
  it("keeps the on-field screen brief, pennant banners and screen loops in the Production register", () => {
    expect(SJB_WORKSTREAMS.find(work => work.id === "halftime-on-field-screens")?.status).toBe("in progress");
    expect(SJB_WORKSTREAMS.some(work => work.id === "pennant-banners")).toBe(true);
    expect(SJB_WORKSTREAMS.some(work => work.id === "screen-loops")).toBe(true);
    expect(SJB_WORKSTREAMS.find(work => work.id === "creator-zone")?.status).toBe("concept");
  });
  it.each(["tailgate", "creator-zone", "production"])("withholds unreleased %s cross-links without changing share navigation", area => {
    const destination = `/events/san-juan-bowl/${area}`;
    expect(canShowBowlAreaLink(destination, false, false)).toBe(area === "tailgate");
    expect(canShowBowlAreaLink(destination, true, true)).toBe(false);
    expect(canShowBowlAreaLink(destination, true, false)).toBe(true);
  });
  it.each(["creator-zone", "production"])("marks %s as coming soon and covers direct links and descendants", area => {
    if (area === "production") {
      expect(sjbEventAreas(false).find(group => group.id === area)?.comingSoon).toBe(true);
      expect(sjbEventAreas(false).find(group => group.id === area)?.tools).toEqual([]);
      expect(sjbEventAreas(true).find(group => group.id === area)?.tools.length).toBeGreaterThan(0);
      expect(sjbEventAreas(true).find(group => group.id === area)?.comingSoon).toBe(true);
    }
    expect(isBowlComingSoonPath(`/events/san-juan-bowl/${area}`)).toBe(true);
    expect(isBowlComingSoonPath(`/events/san-juan-bowl/${area}/child#files`)).toBe(true);
    expect(isBowlComingSoonPath(`/events/san-juan-bowl/${area}-other`)).toBe(false);
  });
  it("keeps normal public links visible", () => {
    expect(canShowBowlAreaLink("/share/san-juan-bowl/stadium", false, true)).toBe(true);
    expect(canShowBowlAreaLink("/events/san-juan-bowl/billboards", false, false)).toBe(true);
  });
});