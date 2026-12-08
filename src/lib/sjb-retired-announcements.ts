/** Retired saved artwork; original Canva files, bytes and dated plans remain archived. */
export const SJB_RETIRED_ANNOUNCEMENT_POSTS = ["05", "08", "12", "14", "15"] as const;
export function sjbAnnouncementArtworkRetired(post: string): boolean {
  return SJB_RETIRED_ANNOUNCEMENT_POSTS.some(retired => retired === post);
}
/** One-based pages of Feed ad options with unnamed team placeholders. */
export const SJB_RETIRED_FEED_OPTION_PAGES = [2, 3, 4, 5, 6] as const;

/** Chris withdrew the old square VS placeholder on 2026-12-08; its source row stays archived. */
export const SJB_RETIRED_VARSITY_TEMPLATE_FILES = ["template-VS-Teams.jpg"] as const;
export function sjbVarsityTemplateRetired(file: string): boolean {
  return SJB_RETIRED_VARSITY_TEMPLATE_FILES.some(retired => retired === file);
}
export function sjbDevelopmentArtworkRetired(file: string): boolean {
  return file.toLowerCase().includes("vs-teams");
}
