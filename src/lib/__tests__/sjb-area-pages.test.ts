import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SJB_EVENT_AREAS, sjbEventAreas } from "../event-registry";
import { SJB_MAIN_STAGE_PATH, SJB_MAIN_STAGE_SECTIONS, mainStageOpenItems, mainStagePreview, mainStageWorkstreams, canShowBowlAreaLink } from "../sjb-main-stage-area";
import { SJB_CREATOR_AREA_SECTIONS } from "../sjb-creator-area";
import { requiresSignInPath, loginUrl } from "../sign-out";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";

describe("Shared internal Bowl areas", () => {
  it("orders the three areas immediately after Brand & logos without moving the remaining groups", () => {
    expect(SJB_EVENT_AREAS.map(area => area.id)).toEqual(["brand", "tailgate", "main-stage", "creator-zone", "marketing", "print", "signage", "event-materials", "creator-references", "venue", "production", "share"]);
  });
  it("puts each Main stage section in the internal group with its actual anchor", () => {
    const group = SJB_EVENT_AREAS.find(area => area.id === "main-stage");
    expect(group?.tools).toHaveLength(6);
    expect(group?.tools.map(tool => tool.link.hash)).toEqual(SJB_MAIN_STAGE_SECTIONS.map(section => section.id));
    for (const tool of group?.tools ?? []) { expect(tool.signedInOnly).toBe(true); expect(tool.link.to).toBe(SJB_MAIN_STAGE_PATH); }
  });
  it("leaves only the five uncovered signage tools", () => {
    expect(SJB_EVENT_AREAS.find(area => area.id === "signage")?.tools.map(tool => tool.link.to === "/events/san-juan-bowl/billboards" ? "billboards" : tool.link.hash)).toEqual(["billboards", "event-signs", "hotel-elevators", "feather-flags", "bus-wraps"]);
  });
  it("preserves the three Creator Zone anchors and adds live files and checklist", () => {
    expect(SJB_CREATOR_AREA_SECTIONS.map(section => section.id)).toEqual(["creator-zone", "creator-zone-demos", "creator-zone-kits", "live-files", "open-items"]);
    expect(SJB_EVENT_AREAS.find(area => area.id === "creator-zone")?.tools.map(tool => tool.link.hash)).toEqual(SJB_CREATOR_AREA_SECTIONS.map(section => section.id));
  });
  it.each(["tailgate", "main-stage", "creator-zone"])("requires sign-in for %s and its descendants", area => {
    const path = `/events/san-juan-bowl/${area}`;
    expect(requiresSignInPath(path)).toBe(true);
    expect(requiresSignInPath(`${path}/`)).toBe(true);
    expect(requiresSignInPath(`${path}/child`)).toBe(true);
    expect(loginUrl({ next: `${path}#live-files` })).toBe(`/auth?next=${encodeURIComponent(`${path}#live-files`)}`);
    expect(sjbEventAreas(false).some(group => group.id === area)).toBe(false);
  });
  it.each(["main-stage", "creator-zone"])("keeps %s routes client-gated and preserves the return anchor", area => {
    const source = readFileSync(`src/routes/events.san-juan-bowl_.${area}.tsx`, "utf8");
    expect(source).toContain(`createFileRoute("/events/san-juan-bowl_/${area}")`);
    expect(source).toContain("ssr: false");
    expect(source).toContain('if (await confirmSignedOut()) throw redirect({ to: "/auth"');
    expect(source).toContain("location.hash");
    expect(existsSync(`src/routes/share.san-juan-bowl.${area}.tsx`)).toBe(false);
  });
  it("uses the recorded Main stage checklist and never substitutes Myke Towers for a master preview", () => {
    expect(mainStageWorkstreams().map(work => work.id)).toEqual(["main-stage", "pennant-banners", "screen-loops"]);
    expect(mainStageOpenItems()).toEqual([...new Set(SJB_WORKSTREAMS.filter(work => ["main-stage", "pennant-banners", "screen-loops"].includes(work.id)).flatMap(work => work.open))]);
    expect(mainStagePreview()).toBeUndefined();
    expect(SJB_WORKSTREAMS.find(work => work.id === "main-stage")?.status).toBe("in progress");
    expect(SJB_WORKSTREAMS.find(work => work.id === "creator-zone")?.status).toBe("concept");
  });
  it.each(["tailgate", "main-stage", "creator-zone"])("never offers %s links to a public visitor or on a share page", area => {
    const destination = `/events/san-juan-bowl/${area}`;
    expect(canShowBowlAreaLink(destination, false, false)).toBe(false);
    expect(canShowBowlAreaLink(destination, true, true)).toBe(false);
    expect(canShowBowlAreaLink(destination, true, false)).toBe(true);
  });
  it("keeps normal public links visible", () => {
    expect(canShowBowlAreaLink("/share/san-juan-bowl/stadium", false, true)).toBe(true);
    expect(canShowBowlAreaLink("/events/san-juan-bowl/billboards", false, false)).toBe(true);
  });
});