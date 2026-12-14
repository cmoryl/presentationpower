import { describe, expect, it } from "vitest";
import {
  LOCK_DAYS_BEFORE,
  PRODUCTION_RECIPES_BY_PLAYBOOK,
  STADIUM_PRODUCTION_RECIPES,
  productionSchedule,
  recommendedOffsets,
} from "@/lib/event-production-recipes";
import { SJB_EVENT } from "@/lib/san-juan-bowl";

const byId = (id: string) => STADIUM_PRODUCTION_RECIPES.find((r) => r.id === id)!;

describe("stadium production recipes", () => {
  it("locks print 14 days out, digital 7 and live templates 3", () => {
    expect(LOCK_DAYS_BEFORE).toEqual({ print: 14, digital: 7, live: 3 });
  });

  it("starts at twice this year's working days before the lock, never under two weeks", () => {
    // Signage: 16 working days, print → 14 + 32.
    expect(recommendedOffsets(byId("signage-flags-vehicles"))).toEqual({ startDaysBefore: 46, lockDaysBefore: 14 });
    // Tri-fold: 3 working days, print → 14 + 14 floor.
    expect(recommendedOffsets(byId("handouts"))).toEqual({ startDaysBefore: 28, lockDaysBefore: 14 });
    // After-game: live → 3 + 14, against 2 days this year.
    expect(recommendedOffsets(byId("after-game"))).toEqual({ startDaysBefore: 17, lockDaysBefore: 3 });
  });

  it("locks every piece no later than it was last changed this year", () => {
    for (const r of STADIUM_PRODUCTION_RECIPES)
      expect(recommendedOffsets(r).lockDaysBefore, r.id).toBeGreaterThanOrEqual(r.measured.lastChangeDaysBefore);
  });

  it("dates the plan back from game day, earliest start first", () => {
    const plan = productionSchedule("2030-01-01");
    expect(plan[0]!.recipe.id).toBe("signage-flags-vehicles");
    expect(plan[0]!.start).toBe("2029-11-16");
    expect(plan[0]!.lock).toBe("2029-12-18");
    expect(plan.every((p) => p.start < p.lock)).toBe(true);
  });

  it("gives every recipe inputs, steps and checks, and belongs to the stadium playbook", () => {
    expect(PRODUCTION_RECIPES_BY_PLAYBOOK["stadium-bowl-game"]).toHaveLength(13);
    for (const r of STADIUM_PRODUCTION_RECIPES) {
      expect(r.collect.length, r.id).toBeGreaterThan(0);
      expect(r.steps.length, r.id).toBeGreaterThan(0);
      expect(r.checks.length, r.id).toBeGreaterThan(0);
      expect(r.measured.corrections).toBeLessThanOrEqual(r.measured.changes);
    }
  });

  it("never repeats the San Juan Bowl's name, venue or date", () => {
    const text = JSON.stringify(STADIUM_PRODUCTION_RECIPES);
    expect(text).not.toContain("San Juan");
    expect(text).not.toContain(SJB_EVENT.venue);
    expect(text).not.toContain(SJB_EVENT.kickoffUtc.slice(0, 10));
  });
});
