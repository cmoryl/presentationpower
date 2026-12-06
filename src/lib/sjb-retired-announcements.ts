/** Retired saved artwork; original Canva files, bytes and dated plans remain archived. */
export const SJB_RETIRED_ANNOUNCEMENT_POSTS = ["05", "08", "12", "14", "15"] as const;
export function sjbAnnouncementArtworkRetired(post: string): boolean {
  return SJB_RETIRED_ANNOUNCEMENT_POSTS.some(retired => retired === post);
}
/** One-based pages of Feed ad options with unnamed team placeholders. */
export const SJB_RETIRED_FEED_OPTION_PAGES = [2, 3, 4, 5, 6] as const;
