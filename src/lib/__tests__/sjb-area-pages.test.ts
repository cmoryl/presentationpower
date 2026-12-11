import { existsSync, readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SJB_EVENT_AREAS, sjbEventAreas } from "../event-registry";
import { SJB_MAIN_STAGE_PATH, SJB_MAIN_STAGE_SECTIONS, mainStageOpenItems, mainStagePreview, mainStageWorkstreams, canShowBowlAreaLink } from "../sjb-main-stage-area";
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
  it("keeps Teams first and the three areas immediately after Brand & logos without moving the remaining groups", () => {
    expect(SJB_EVENT_AREAS.map(area => area.id)).toEqual(["teams", "brand", "tailgate", "main-stage", "creator-zone", "marketing", "app", "sponsors", "print", "signage", "event-materials", "creator-references", "venue", "production", "share"]);
  });
  it("puts each Main stage section in the internal group with its actual anchor", () => {
    const group = SJB_EVENT_AREAS.find(area => area.id === "main-stage");
    expect(group?.tools).toHaveLength(6);
    expect(group?.tools.map(tool => tool.link.hash)).toEqual(SJB_MAIN_STAGE_SECTIONS.map(section => section.id));
    for (const tool of group?.tools ?? []) { expect(tool.signedInOnly).not.toBe(true); expect(tool.link.to).toBe(SJB_MAIN_STAGE_PATH); }
  });
  it("leaves the six uncovered signage tools, including the Sonesta large screen", () => {
    expect(SJB_EVENT_AREAS.find(area => area.id === "signage")?.tools.map(tool => tool.link.to === "/events/san-juan-bowl/billboards" ? "billboards" : tool.link.hash ?? tool.link.to)).toEqual(["billboards", "event-signs", "hotel-elevators", "/events/san-juan-bowl/sonesta-screen", "feather-flags", "bus-wraps"]);
  });
  it("preserves the three Creator Zone anchors and adds live files and checklist", () => {
    expect(SJB_CREATOR_AREA_SECTIONS.map(section => section.id)).toEqual(["creator-zone", "creator-zone-demos", "creator-zone-kits", "live-files", "open-items"]);
    expect(SJB_EVENT_AREAS.find(area => area.id === "creator-zone")?.tools.map(tool => tool.link.hash)).toEqual(SJB_CREATOR_AREA_SECTIONS.map(section => section.id));
  });
  it.each(["tailgate", "main-stage", "creator-zone"])("opens %s and its descendants without sign-in", area => {
    const path = `/events/san-juan-bowl/${area}`;
    expect(requiresSignInPath(path)).toBe(false);
    expect(requiresSignInPath(`${path}/`)).toBe(false);
    expect(requiresSignInPath(`${path}/child`)).toBe(false);
    expect(loginUrl({ next: `${path}#live-files` })).toBe(`/auth?next=${encodeURIComponent(`${path}#live-files`)}`);
    expect(sjbEventAreas(false).some(group => group.id === area)).toBe(true);
  });
  it.each(["main-stage", "creator-zone"])("opens %s routes without redirects", area => {
    const source = readFileSync(`src/routes/events.san-juan-bowl_.${area}.tsx`, "utf8");
    expect(source).toContain(`createFileRoute("/events/san-juan-bowl_/${area}")`);
    expect(source).toContain("ssr: false");
    expect(source).not.toContain("beforeLoad");
    expect(existsSync(`src/routes/share.san-juan-bowl.${area}.tsx`)).toBe(false);
  });
  it("uses the recorded Main stage checklist and never substitutes Myke Towers for a master preview", () => {
    expect(mainStageWorkstreams().map(work => work.id)).toEqual(["main-stage", "pennant-banners"]);
    expect(mainStageOpenItems()).toEqual([...new Set(SJB_WORKSTREAMS.filter(work => ["main-stage", "pennant-banners"].includes(work.id)).flatMap(work => work.open))]);
    expect(mainStagePreview()).toBeUndefined();
    expect(SJB_WORKSTREAMS.find(work => work.id === "main-stage")?.status).toBe("in progress");
    expect(SJB_WORKSTREAMS.find(work => work.id === "creator-zone")?.status).toBe("concept");
  });
  it.each(["tailgate", "main-stage", "creator-zone", "production"])("withholds unreleased %s cross-links without changing share navigation", area => {
    const destination = `/events/san-juan-bowl/${area}`;
    expect(canShowBowlAreaLink(destination, false, false)).toBe(area === "tailgate");
    expect(canShowBowlAreaLink(destination, true, true)).toBe(false);
    expect(canShowBowlAreaLink(destination, true, false)).toBe(true);
  });
  it.each(["main-stage", "creator-zone", "production"])("marks %s as coming soon and covers direct links and descendants", area => {
    expect(sjbEventAreas(false).find(group => group.id === area)?.comingSoon).toBe(true);
    expect(sjbEventAreas(false).find(group => group.id === area)?.tools).toEqual([]);
    expect(sjbEventAreas(true).find(group => group.id === area)?.tools.length).toBeGreaterThan(0);
    expect(sjbEventAreas(true).find(group => group.id === area)?.comingSoon).toBe(true);
    expect(isBowlComingSoonPath(`/events/san-juan-bowl/${area}`)).toBe(true);
    expect(isBowlComingSoonPath(`/events/san-juan-bowl/${area}/child#files`)).toBe(true);
    expect(isBowlComingSoonPath(`/events/san-juan-bowl/${area}-other`)).toBe(false);
  });
  it("keeps Main stage digital templates waiting rather than substituting campaign animations", () => {
    expect(SJB_MAIN_STAGE_SECTIONS.find(section => section.id === "screen-loops")?.status).toBe("Waiting");
    expect(mainStageWorkstreams().some(work => work.id === "screen-loops")).toBe(false);
    expect(SJB_WORKSTREAMS.find(work => work.id === "main-stage")?.previews ?? []).toEqual([]);
    expect(mainStageOpenItems()).toContain("Create dedicated Main stage LED-screen digital templates and animated-banner templates; none are currently available.");
  });
  it("keeps normal public links visible", () => {
    expect(canShowBowlAreaLink("/share/san-juan-bowl/stadium", false, true)).toBe(true);
    expect(canShowBowlAreaLink("/events/san-juan-bowl/billboards", false, false)).toBe(true);
  });
});