import { describe, expect, it } from "vitest";
import {
  PRODUCTION_MILESTONES,
  PRODUCTION_RECIPES_BY_PLAYBOOK,
  STADIUM_PRODUCTION_RECIPES,
  productionMilestones,
  productionSchedule,
} from "@/lib/event-production-recipes";
import { SJB_EVENT } from "@/lib/san-juan-bowl";

const byId = (id: string) => STADIUM_PRODUCTION_RECIPES.find((r) => r.id === id)!;

describe("stadium production recipes", () => {
  it("allows realistic production time for the pieces with different vendor needs", () => {
    expect(productionMilestones(byId("signage-flags-vehicles")).lockDaysBefore).toBe(42);
    expect(productionMilestones(byId("tailgate-print")).lockDaysBefore).toBe(35);
    expect(productionMilestones(byId("shirts")).lockDaysBefore).toBe(56);
    expect(productionMilestones(byId("handouts")).lockDaysBefore).toBe(21);
    expect(productionMilestones(byId("screens")).lockDaysBefore).toBe(14);
    expect(productionMilestones(byId("after-game")).lockDaysBefore).toBe(14);
  });

  it("briefs the identity first and locks it before dependent design work", () => {
    const identity = productionMilestones(byId("logo-brand-guide"));
    const social = productionMilestones(byId("social-looks-calendar"));
    const signage = productionMilestones(byId("signage-flags-vehicles"));
    expect(identity.lockDaysBefore).toBe(112);
    expect(identity.briefDaysBefore).toBeGreaterThan(social.briefDaysBefore);
    expect(identity.lockDaysBefore).toBeGreaterThan(social.startDaysBefore);
    expect(identity.lockDaysBefore).toBeGreaterThan(signage.startDaysBefore);
  });

  it("runs Spanish with the main design work and prepares game-night templates two weeks ahead", () => {
    expect(productionMilestones(byId("second-language")).startDaysBefore).toBe(84);
    expect(productionMilestones(byId("after-game"))).toMatchObject({
      briefDaysBefore: 56,
      startDaysBefore: 42,
      approvalDaysBefore: 21,
      lockDaysBefore: 14,
    });
  });

  it("orders every group brief, design start, approval and final files", () => {
    expect(Object.keys(PRODUCTION_MILESTONES).sort()).toEqual(STADIUM_PRODUCTION_RECIPES.map((r) => r.id).sort());
    for (const r of STADIUM_PRODUCTION_RECIPES) {
      const m = productionMilestones(r);
      expect(m.briefDaysBefore, r.id).toBeGreaterThanOrEqual(m.startDaysBefore);
      expect(m.startDaysBefore, r.id).toBeGreaterThan(m.approvalDaysBefore);
      expect(m.approvalDaysBefore, r.id).toBeGreaterThan(m.lockDaysBefore);
      expect(m.note.length, r.id).toBeGreaterThan(20);
    }
  });

  it("locks every piece no later than it was last changed this year", () => {
    for (const r of STADIUM_PRODUCTION_RECIPES)
      expect(productionMilestones(r).lockDaysBefore, r.id).toBeGreaterThanOrEqual(r.measured.lastChangeDaysBefore);
  });

  it("dates all four milestones back from game day, earliest brief first", () => {
    const plan = productionSchedule("2030-01-01");
    expect(plan[0]!.recipe.id).toBe("logo-brand-guide");
    expect(plan[0]).toMatchObject({
      brief: "2029-07-05",
      start: "2029-07-17",
      approval: "2029-08-28",
      lock: "2029-09-11",
    });
    expect(plan.every((p) => p.brief <= p.start && p.start < p.approval && p.approval < p.lock)).toBe(true);
  });

  it("moves weekend deadlines to the previous Friday", () => {
    const plan = productionSchedule("2030-01-06");
    const afterGame = plan.find((p) => p.recipe.id === "after-game")!;
    expect(afterGame.start).toBe("2029-11-23");
    expect(afterGame.lock).toBe("2029-12-21");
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
