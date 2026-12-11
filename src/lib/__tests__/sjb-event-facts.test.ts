import { describe, expect, it } from "vitest";
import { SJB_EVENT } from "@/lib/san-juan-bowl";
import { builtInEvent, readinessProgress } from "@/lib/event-registry";

describe("San Juan Bowl official announcement", () => {
  it("connects the existing event to every established brand guideline entry point", () => {
    const brand = builtInEvent("san-juan-bowl")?.tabs.find(t => t.id === "brand");
    expect(brand?.tools.map(t => t.link.to)).toEqual([
      "/events/san-juan-bowl/brand-kit",
      "/events/san-juan-bowl/brand-kit/guide",
      "/events/san-juan-bowl/brand-kit/single-colour",
      "/share/san-juan-bowl",
      "/events/san-juan-bowl/email-banners",
    ]);
  });
  it("uses the announced inaugural date in the event directory", () => {
    expect(SJB_EVENT.datesLabel).toBe("December 16, 2026");
    expect(builtInEvent("san-juan-bowl")?.dates).toBe("December 16, 2026");
  });
  it("uses the announced Hiram Bithorn venue in San Juan", () => {
    expect(SJB_EVENT.venue).toBe("Hiram Bithorn Stadium");
    expect(SJB_EVENT.city).toBe("San Juan, Puerto Rico");
  });
  it("preserves the announcement's kickoff time zones", () => {
    expect(SJB_EVENT.kickoffLabel).toBe("7:30 p.m. ET / 6:30 p.m. CT");
  });
  it("names the announced teams with South Alabama first, matching the left/right side rule", () => {
    expect(SJB_EVENT.matchupLabel).toBe("South Alabama vs. Fresno State");
    expect(SJB_EVENT.matchupLabelEs).toBe("South Alabama vs. Fresno State");
    expect(SJB_EVENT.conferenceLabel).toBe("Pac-12 vs. Sun Belt");
    expect(SJB_EVENT.home.name).toBe("Fresno State");
    expect(SJB_EVENT.away.name).toBe("South Alabama");
    expect(SJB_EVENT.home.colors[0]?.hex).toBe("#B1102B");
    expect(SJB_EVENT.away.colors.map((c) => c.hex)).toEqual(["#00205B", "#BF0D3E"]);
  });
  it("marks venue and dates ready with the supplied official source", () => {
    const items = builtInEvent("san-juan-bowl")?.readiness ?? [];
    const facts = items.find((item) => item.label === "Venue and dates");
    expect(facts?.state).toBe("ready");
    expect(facts?.blockedOn).toBeUndefined();
    expect(facts?.source?.url).toBe(SJB_EVENT.websiteUrl);
    expect(readinessProgress(items)).toEqual({ ready: 2, total: 4 });
  });
});