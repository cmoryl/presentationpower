import { describe, expect, it } from "vitest";
import { sjbVarsityCalendarSets } from "../sjb-varsity-calendar";

describe("Varsity Print scheduled sets", () => {
  it("uses existing scheduled posts from December 6, not invented daily posts", () => {
    const sets = sjbVarsityCalendarSets("2026-12-06");
    expect(sets.map((set) => set.post.n)).toEqual(["15", "16", "17", "18", "20", "21", "22", "23", "24", "25"]);
    expect(sets.map((set) => set.post.date)).toEqual(["2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-12", "2026-12-14", "2026-12-15", "2026-12-16", "2026-12-16", "2026-12-17"]);
  });
  it("offers only the nine active framed templates and keeps the dated matchup plan", () => {
    const sets = sjbVarsityCalendarSets("2026-12-06");
    expect(sets.every((set) => set.templates.length === 9)).toBe(true);
    expect(sets.some((set) => set.templates.some((template) => template.file === "template-VS-Teams.jpg"))).toBe(false);
    expect(sets[0]?.post.waitingOn).toBe("Full matchup reveal artwork with the supplied team logos");
    expect(sets[0]?.status).toBe("Artwork to prepare");
  });
});