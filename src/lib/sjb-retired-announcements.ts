/** Retired saved artwork; original Canva files, bytes and dated plans remain archived. */
export const SJB_RETIRED_ANNOUNCEMENT_POSTS = ["05", "08", "12", "14", "15"] as const;
export function sjbAnnouncementArtworkRetired(post: string): boolean {
  return SJB_RETIRED_ANNOUNCEMENT_POSTS.some(retired => retired === post);
}
/** One-based Feed ad options: unnamed team placeholders and TransPerfect's withdrawn black-and-white football design. */
export const SJB_RETIRED_FEED_OPTION_PAGES = [2, 3, 4, 5, 6, 9] as const;

/** TransPerfect withdrew the old square VS placeholder on 2026-12-08; its source row stays archived. */
export const SJB_RETIRED_VARSITY_TEMPLATE_FILES = ["template-VS-Teams.jpg"] as const;
export function sjbVarsityTemplateRetired(file: string): boolean {
  return SJB_RETIRED_VARSITY_TEMPLATE_FILES.some(retired => retired === file);
}
export function sjbDevelopmentArtworkRetired(file: string): boolean {
  return file.toLowerCase().includes("vs-teams");
}

/** TransPerfect retired campaign Sets 2–4 on 2026-12-08; source registries stay recoverable. */
export const SJB_RETIRED_CAMPAIGN_MODES = ["set2", "set3", "set4"] as const;
export function sjbCampaignModeRetired(mode: string): boolean {
  return SJB_RETIRED_CAMPAIGN_MODES.some(retired => retired === mode);
}

/** Matching numbered collections in the original six-set Canva source registry. */
export const SJB_RETIRED_CANVA_COLLECTIONS = ["stadium-night", "action-spotlight", "launch"] as const;
export function sjbCanvaCollectionRetired(collection: string): boolean {
  return SJB_RETIRED_CANVA_COLLECTIONS.some(retired => retired === collection);
}

/** TransPerfect retired the two VIP arches and both wayfinding arrow signs on 2026-12-08; their generated files stay unlisted. */
export const SJB_RETIRED_SIGN_SLUGS = ["vip-entrance-arch", "vip-exit-arch", "wayfinding-arrow-vip-entrance", "wayfinding-arrow-exit", "table-wrap-main-front", "table-wrap-side-cube"] as const;
export function sjbSignRetired(slug: string): boolean {
  return SJB_RETIRED_SIGN_SLUGS.some(retired => retired === slug);
}
