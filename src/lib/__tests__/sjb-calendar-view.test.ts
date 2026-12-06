import { describe, expect, it } from "vitest";
import { SJB_CALENDAR_POSTS } from "../sjb-social-calendar";
import { sjbFilterCalendarPosts, sjbHasCalendarArtwork, type SjbCalendarFilters } from "../sjb-calendar-view";

const filters: SjbCalendarFilters = { search: "", phase: "all", availability: "all", period: "all", today: "2026-12-06", mode: "light" };
describe("Bowl calendar visual filters", () => {
  it("keeps existing scheduled posts from December 6 onwards without changing their dates", () => {
    const posts = sjbFilterCalendarPosts(SJB_CALENDAR_POSTS, { ...filters, period: "upcoming" }).filter((p) => p.date);
    expect(posts.map((p) => p.n)).toEqual(["15", "16", "17", "18", "20", "21", "22", "23", "24", "25"]);
  });
  it("searches the actual missing-input warning", () => {
    expect(sjbFilterCalendarPosts(SJB_CALENDAR_POSTS, { ...filters, search: "Full matchup reveal artwork" }).map((p) => p.n)).toEqual(["15"]);
  });
  it("keeps missing-input posts separate from saved-artwork availability", () => {
    const waiting = sjbFilterCalendarPosts(SJB_CALENDAR_POSTS, { ...filters, availability: "waiting", phase: "Matchup" });
    expect(waiting.map((p) => p.n)).toEqual(["15", "16", "18", "20", "19"]);
    const partnerPost = SJB_CALENDAR_POSTS.find((p) => p.n === "04");
    expect(partnerPost).toBeDefined();
    if (!partnerPost) throw new Error("Missing supplied title-partner post");
    expect(sjbHasCalendarArtwork(partnerPost, "light")).toBe(true);
    const saved = sjbFilterCalendarPosts(SJB_CALENDAR_POSTS, { ...filters, availability: "saved" });
    expect(saved.length).toBeGreaterThan(0);
    expect(saved.every((p) => sjbHasCalendarArtwork(p, "light"))).toBe(true);
  });
});