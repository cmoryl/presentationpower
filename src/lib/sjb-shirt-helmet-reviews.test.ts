import { describe, expect, it } from "vitest";
import { SJB_HELMET_SHIRT_REVIEWS, SJB_HELMET_SHIRT_TEAMS } from "./sjb-shirt-helmet-reviews";

describe("helmet campaign shirt review studies", () => {
  it("keeps Fresno State home left with fs.png and South Alabama away right with ja.png", () => {
    expect(SJB_HELMET_SHIRT_TEAMS.map((team) => [team.name, team.logo.filename])).toEqual([
      ["Fresno State", "fs.png"], ["South Alabama", "ja.png"],
    ]);
  });
  it("supplies distinct adult, fitted adult and youth views for each review treatment", () => {
    expect(SJB_HELMET_SHIRT_REVIEWS.map((review) => review.id)).toEqual(["navy-front", "black-back", "white-front", "charcoal-back"]);
    for (const review of SJB_HELMET_SHIRT_REVIEWS) {
      expect(new Set(Object.values(review.wearers)).size).toBe(3);
      expect(review.pair).toBe(review.wearers.men);
    }
  });
});