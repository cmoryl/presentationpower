import { describe, expect, it } from "vitest";
import { SJB_IN_PRODUCTION_PLAYER_CARD_EXAMPLES, SJB_IN_PRODUCTION_SOCIALS } from "../sjb-in-production-socials";
import { SJB_SOCIAL_AREA_SECTIONS } from "../sjb-social-area";
import { SJB_PRODUCTION_GROUPS, SJB_WORKSTREAMS } from "../sjb-workstreams";
import { SJB_EVENT } from "../san-juan-bowl";
import { SJB_CHAMPIONS_COMPS, SJB_CHAMPIONS_COMPS_META } from "../sjb-champions-comps";
import { SJB_MVP_COMPS, SJB_MVP_COMPS_META } from "../sjb-mvp-comps";

describe("Bowl in-production socials", () => {
  it("adds the post-game planning section to Socials and the Production register", () => {
    expect(SJB_SOCIAL_AREA_SECTIONS.find((section) => section.id === SJB_IN_PRODUCTION_SOCIALS.id)).toMatchObject({
      title: "In-production socials",
      status: "In progress",
    });
    expect(SJB_WORKSTREAMS.find((work) => work.id === SJB_IN_PRODUCTION_SOCIALS.id)).toMatchObject({
      tier: 3,
      status: "in progress",
      updated: "2026-12-14",
    });
    expect(SJB_PRODUCTION_GROUPS.find((group) => group.id === "production-campaigns")?.workstreams).toContain(SJB_IN_PRODUCTION_SOCIALS.id);
  });

  it("plans a separate Player cards subsection for both announced teams", () => {
    const { playerCards } = SJB_IN_PRODUCTION_SOCIALS;
    expect(playerCards).toMatchObject({ id: "in-production-player-cards", title: "Player cards" });
    expect(playerCards.items.map((item) => item.id)).toEqual(["south-alabama", "fresno-state"]);
    expect(playerCards.items.map((item) => item.title)).toEqual([
      `${SJB_EVENT.away.name} player cards`,
      `${SJB_EVENT.home.name} player cards`,
    ]);

    const work = SJB_WORKSTREAMS.find((item) => item.id === SJB_IN_PRODUCTION_SOCIALS.id);
    expect(work?.specs).toEqual(expect.arrayContaining(playerCards.items.map((item) => `${item.title}: ${item.detail}`)));
    expect(work?.direction.join(" ")).toContain("Player cards");
    expect(work?.open.join(" ")).toContain("approved photography");
  });

  it("shows existing Square and Story template examples for both teams", () => {
    expect(SJB_IN_PRODUCTION_PLAYER_CARD_EXAMPLES.map((card) => [card.teamId, card.format, card.width, card.height])).toEqual([
      ["south-alabama", "Square", 1080, 1080],
      ["south-alabama", "Story", 1080, 1920],
      ["fresno-state", "Square", 1080, 1080],
      ["fresno-state", "Story", 1080, 1920],
    ]);
    expect(SJB_IN_PRODUCTION_SOCIALS.playerCards.exampleNote).toContain("not post-game results");
    expect(SJB_WORKSTREAMS.find((work) => work.id === SJB_IN_PRODUCTION_SOCIALS.id)?.specs).toContain(
      "Player card examples: existing Square 1:1 (1080 × 1080) and Story 9:16 (1080 × 1920) template artwork for both teams; not post-game results.",
    );
  });

  it("lists the 12 Champions comps: both teams, three sizes, English and Spanish, South Alabama first", () => {
    expect(SJB_CHAMPIONS_COMPS).toHaveLength(12);
    expect(SJB_CHAMPIONS_COMPS_META.pages).toBe(12);
    expect(SJB_CHAMPIONS_COMPS.slice(0, 6).every((comp) => comp.teamId === "south-alabama")).toBe(true);
    expect(SJB_CHAMPIONS_COMPS.slice(6).every((comp) => comp.teamId === "fresno-state")).toBe(true);
    for (const teamId of ["south-alabama", "fresno-state"]) for (const lang of ["en", "es"]) {
      expect(SJB_CHAMPIONS_COMPS.filter((comp) => comp.teamId === teamId && comp.lang === lang).map((comp) => [comp.format, comp.width, comp.height])).toEqual([
        ["Feed", 1080, 1350], ["Square", 1080, 1080], ["Story", 1080, 1920],
      ]);
    }
    expect(new Set(SJB_CHAMPIONS_COMPS.map((comp) => comp.image)).size).toBe(12);
    expect(SJB_CHAMPIONS_COMPS.every((comp) => comp.file.endsWith(`-${comp.lang}-${comp.width}x${comp.height}.png`))).toBe(true);
    expect(SJB_IN_PRODUCTION_SOCIALS.champions.note).toContain("not for release");
  });

  it("lists the 12 MVP comps from the live Canva file: both teams, three sizes, English and Spanish, South Alabama first", () => {
    expect(SJB_MVP_COMPS).toHaveLength(12);
    expect(SJB_MVP_COMPS_META.pages).toBe(12);
    expect(SJB_MVP_COMPS.slice(0, 6).every((comp) => comp.teamId === "south-alabama")).toBe(true);
    expect(SJB_MVP_COMPS.slice(6).every((comp) => comp.teamId === "fresno-state")).toBe(true);
    for (const teamId of ["south-alabama", "fresno-state"]) for (const lang of ["en", "es"]) {
      expect(SJB_MVP_COMPS.filter((comp) => comp.teamId === teamId && comp.lang === lang).map((comp) => [comp.format, comp.width, comp.height])).toEqual([
        ["Feed", 1080, 1350], ["Square", 1080, 1080], ["Story", 1080, 1920],
      ]);
    }
    expect(new Set([...SJB_MVP_COMPS, ...SJB_CHAMPIONS_COMPS].map((comp) => comp.image)).size).toBe(24);
    expect(SJB_IN_PRODUCTION_SOCIALS.mvp.note).toContain("not for release");
    expect(SJB_IN_PRODUCTION_SOCIALS.items.find((item) => item.id === "standout-players")).toMatchObject({ anchor: SJB_MVP_COMPS_META.id });
    expect(SJB_WORKSTREAMS.find((work) => work.id === SJB_IN_PRODUCTION_SOCIALS.id)?.links?.map((link) => link.url)).toContain(SJB_MVP_COMPS_META.canvaUrl);
  });
});
