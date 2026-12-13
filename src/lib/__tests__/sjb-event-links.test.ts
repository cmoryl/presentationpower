import { describe, expect, it } from "vitest";
import { builtInEvent, SJB_EVENT_AREAS, sjbEventAreas } from "../event-registry";

describe("Bowl event isolation", () => {
  it("does not offer NEXT destinations in any Bowl home area", () => {
    const links = SJB_EVENT_AREAS.flatMap((area) => area.tools.map((tool) => tool.link.to));
    expect(links.filter((to) => to?.startsWith("/events/next"))).toEqual([]);
  });

  it("does not offer NEXT destinations in Bowl tabs or readiness links", () => {
    const bowl = builtInEvent("san-juan-bowl");
    expect(bowl).toBeDefined();
    const links = [
      ...(bowl?.tabs.flatMap((tab) => tab.tools.map((tool) => tool.link.to)) ?? []),
      ...(bowl?.readiness?.flatMap((item) => item.link ? [item.link.to] : []) ?? []),
    ];
    expect(links.filter((to) => to?.startsWith("/events/next"))).toEqual([]);
  });

  it("offers built Bowl badges while keeping unbuilt signs and pillars unavailable", () => {
    expect(sjbEventAreas(false).find((area) => area.id === "event-materials")?.tools.map((t) => t.link.to)).toEqual([
      "/events/san-juan-bowl/badges", "/events/san-juan-bowl/badges", "/events/san-juan-bowl/badges", "/events/san-juan-bowl/tshirts",
      "/events/san-juan-bowl/tshirts",
    ]);
    expect(builtInEvent("san-juan-bowl")?.tabs.find((tab) => tab.id === "badges")?.tools.map((tool) => tool.link.to)).toEqual(["/events/san-juan-bowl/badges"]);
    expect(builtInEvent("san-juan-bowl")?.tabs.find((tab) => tab.id === "signage")?.tools.map((tool) => tool.link.to)).toEqual([
      "/events/san-juan-bowl/billboards", "/share/san-juan-bowl/billboards",
    ]);
  });
  it("provides separate print, signage, event-material and marketing areas with specific destinations", () => {
    expect(sjbEventAreas(true).map((area) => area.id)).toEqual(["teams", "brand", "tailgate", "marketing", "app", "sponsors", "print", "signage", "event-materials", "creator-references", "venue", "production", "share"]);
    expect(SJB_EVENT_AREAS.find((area) => area.id === "print")?.tools.map((tool) => tool.link.hash)).toEqual(["print-materials", "team-trifold", "player-card-templates", "print-DAHbYLnqkFo", "print-DAHcsOLENOk", "print-DAHctm9EcLg", "print-DAHcl41dccs", "gift-certificate-files", "merch-mart"]);
    expect(SJB_EVENT_AREAS.find((area) => area.id === "signage")?.tools.map((tool) => tool.link.hash).filter(Boolean)).toEqual(["event-signs", "hotel-elevators", "step-and-repeat", "feather-flags", "bus-wraps"]);
  });
  it("withholds coming-soon destinations while preserving public Tailgate browsing", () => {
    const internal = (to?: string) => to === "/events/san-juan-bowl/production" || to === "/events/san-juan-bowl/creator-zone" || to === "/events/san-juan-bowl/tailgate";
    const publicDestinations = sjbEventAreas(false).flatMap((area) => area.tools).filter((tool) => internal(tool.link.to));
    expect(publicDestinations.length).toBeGreaterThan(0);
    expect(publicDestinations.every(tool => tool.link.to === "/events/san-juan-bowl/tailgate")).toBe(true);
    expect(sjbEventAreas(true).flatMap((area) => area.tools).filter((tool) => tool.link.to === "/events/san-juan-bowl/creator-zone").length).toBe(5);
  });
  it("links the master assets gallery from the event home areas for everyone", () => {
    expect(sjbEventAreas(true).find((area) => area.id === "brand")?.tools.map((t) => t.link.to)).toContain("/events/san-juan-bowl/assets");
    expect(sjbEventAreas(false).find((area) => area.id === "brand")?.tools.map((t) => t.link.to)).toContain("/events/san-juan-bowl/assets");
    expect(sjbEventAreas(false).find((area) => area.id === "share")?.tools.map((t) => t.link.to)).toContain("/share/san-juan-bowl/assets");
  });
  it("offers the step and repeat backdrops to everyone from the Sponsors area", () => {
    for (const signedIn of [true, false]) {
      const tool = sjbEventAreas(signedIn).find((area) => area.id === "sponsors")?.tools.find((t) => t.link.hash === "step-and-repeat");
      expect(tool?.link.to).toBe("/events/san-juan-bowl/sponsors");
      expect(tool?.signedInOnly).not.toBe(true);
    }
  });
  it("provides direct internal destinations for all Creator Zone and next-year reference subareas", () => {
    expect(sjbEventAreas(true).some((area) => area.id === "creator-zone")).toBe(false);
    expect(sjbEventAreas(true).find((area) => area.id === "creator-references")?.tools.map((tool) => tool.link.hash)).toEqual(["bus-wrap-references", "creator-zone", "creator-zone-demos", "creator-zone-kits", "live-files", "open-items"]);
    expect(sjbEventAreas(true).filter((area) => area.id !== "creator-references").flatMap((area) => area.tools).some((tool) => /creator.zone/i.test(`${tool.label} ${tool.link.to}`))).toBe(false);
    expect(sjbEventAreas(false).flatMap((area) => [area.title, ...area.tools.map((tool) => tool.label)]).some((text) => /creator.zone/i.test(text))).toBe(false);
    expect(sjbEventAreas(false).some((area) => area.id === "creator-references")).toBe(false);
  });
});