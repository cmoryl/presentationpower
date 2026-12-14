import { describe, expect, it } from "vitest";
import { SJB_IN_PRODUCTION_SOCIALS } from "../sjb-in-production-socials";
import { SJB_SOCIAL_AREA_SECTIONS } from "../sjb-social-area";
import { SJB_PRODUCTION_GROUPS, SJB_WORKSTREAMS } from "../sjb-workstreams";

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
});
