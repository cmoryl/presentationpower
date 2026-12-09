import reviews from "./sjb-shirt-helmet-reviews.json";
import { SJB_EVENT } from "./san-juan-bowl";
import type { SjbMatchupShirtExample } from "./sjb-shirt-refresh";

/** Separate Tier 3 review studies, never a replacement for TransPerfect's live file. */
export const SJB_HELMET_SHIRT_REVIEWS: readonly SjbMatchupShirtExample[] = reviews;
export const SJB_HELMET_SHIRT_TEAMS = [SJB_EVENT.home, SJB_EVENT.away] as const;