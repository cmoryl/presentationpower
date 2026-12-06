import { sjbCalendarDesign, type SjbCalendarMode, type SjbCalendarPost } from "./sjb-social-calendar";

export interface SjbCalendarFilters {
  search: string;
  phase: string;
  availability: "all" | "saved" | "waiting";
  period: "all" | "upcoming";
  today: string | null;
  mode: SjbCalendarMode;
}

/** Saved pixels and schedule status are independent; neither grants approval. */
export function sjbHasCalendarArtwork(post: SjbCalendarPost, mode: SjbCalendarMode) {
  return ["1350", "1080", "1920"].some((size) =>
    Boolean(sjbCalendarDesign(post.n, mode, size as "1350" | "1080" | "1920")?.previewUrl));
}

export function sjbFilterCalendarPosts(posts: readonly SjbCalendarPost[], filters: SjbCalendarFilters) {
  const search = filters.search.trim().toLocaleLowerCase();
  return posts.filter((post) => {
    if (filters.period === "upcoming" && filters.today && post.date && post.date < filters.today) return false;
    if (filters.phase !== "all" && post.phase !== filters.phase) return false;
    if (filters.availability === "saved" && !sjbHasCalendarArtwork(post, filters.mode)) return false;
    if (filters.availability === "waiting" && !post.waitingOn) return false;
    return !search || [post.title, post.brief, post.headline.join(" "), post.channel, post.date ?? "", post.waitingOn ?? ""].join(" ").toLocaleLowerCase().includes(search);
  }).sort((a, b) => (a.date ?? "9999").localeCompare(b.date ?? "9999") || Number(a.n) - Number(b.n));
}