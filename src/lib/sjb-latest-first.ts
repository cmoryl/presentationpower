/** Newest-first ordering for Bowl pages that keep receiving artwork (Billboards, Socials performers).
 * Each entry records when its artwork last changed; ties keep the later-added entry first. */
export interface SjbDatedSection { id: string; updated: string }

export function sjbLatestFirst<T extends SjbDatedSection>(sections: readonly T[]): T[] {
  return sections.map((s, i) => ({ s, i })).sort((a, b) => b.s.updated.localeCompare(a.s.updated) || b.i - a.i).map((x) => x.s);
}

/** Last artwork change per section, oldest-added first. Add new sets at the end with their date. */
export const SJB_BILLBOARD_SECTION_DATES = {
  banners: "2026-11-12",
  selected: "2026-11-20",
  team: "2026-12-06",
  talent: "2026-12-10",
  entertainment: "2026-12-10",
  matchup: "2026-12-11",
} as const;

export const SJB_PERFORMER_SECTION_DATES = {
  talent: "2026-12-10",
  entertainment: "2026-12-10",
  "talent-ticketera": "2026-12-10",
  "entertainment-ticketera": "2026-12-10",
} as const;

/** Upload dates, not release approvals. Older reference sections retain their order. */
export const SJB_SOCIAL_UPLOAD_DATES = {
  matchup: "2026-12-11",
  performers: "2026-12-10",
  announcement: "2026-12-09",
} as const;
