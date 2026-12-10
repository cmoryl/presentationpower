import { SJB_TALENT_BANNER, SJB_TALENT_BANNER_RELEASE, SJB_TALENT_BANNER_FOLDER, type SjbTalentBannerSize } from "@/lib/sjb-talent-banner";
import { SJB_ENTERTAINMENT_BANNER, SJB_ENTERTAINMENT_BANNER_RELEASE, SJB_ENTERTAINMENT_BANNER_FOLDER } from "@/lib/sjb-entertainment-banner";
import { SJB_TALENT_TICKETERA, SJB_ENTERTAINMENT_TICKETERA, SJB_TICKETERA_RELEASE } from "@/lib/sjb-ticketera-sizes";
import { SJB_RELEASE_SETS } from "@/lib/sjb-release-sets";
import { SJB_TEAM_MATCHUP_STACKED, SJB_TEAM_MATCHUP_SIDE, SJB_TEAM_MATCHUP_RELEASE } from "@/lib/sjb-team-matchup";

/** Plain-language "where it's used" groups for people outside design work. */
export type SjbSetUse = "post" | "story" | "link" | "billboard" | "tickets";
export const SJB_SET_USES: readonly { id: SjbSetUse; title: string; hint: string }[] = [
  { id: "post", title: "Feed posts", hint: "Instagram, Facebook and LinkedIn posts" },
  { id: "story", title: "Stories", hint: "Full-screen Instagram and Facebook Stories" },
  { id: "link", title: "Link previews", hint: "The picture shown when a web link is shared" },
  { id: "billboard", title: "Digital billboards", hint: "Wide screens and road-side boards" },
  { id: "tickets", title: "Ticket sites", hint: "Ticketera pages, emails and phone wallet passes" },
];

export function sjbSetUse(s: Pick<SjbTalentBannerSize, "kind" | "w" | "h">): SjbSetUse {
  if (s.kind === "ticketera") return "tickets";
  if (s.kind === "billboard") return "billboard";
  if (s.h > s.w * 1.5) return "story";
  if (s.w > s.h * 1.5) return "link";
  return "post";
}

export interface SjbSocialSet {
  id: string; title: string; summary: string; released: boolean; statusLabel: string;
  cover: string; canvaFolder: string; zip?: string; items: readonly SjbTalentBannerSize[];
}

/** One entry per ad set, newest first; projects the existing registries only. */
export const SJB_SOCIAL_SETS: readonly SjbSocialSet[] = [
  { id: "team-matchup-stacked", title: "Team matchup · Stacked", summary: "Fresno State on top, South Alabama below, with team stats, El Gran Combo before the game and Myke Towers at half-time.",
    released: SJB_TEAM_MATCHUP_RELEASE.forRelease, statusLabel: SJB_TEAM_MATCHUP_RELEASE.label,
    cover: SJB_TEAM_MATCHUP_STACKED.find(i => i.original && i.lang === "en")?.image ?? "", canvaFolder: "https://www.canva.com/design/DAHdWpZH5Mc/edit",
    items: SJB_TEAM_MATCHUP_STACKED },
  { id: "team-matchup-side", title: "Team matchup · Side by side", summary: "Fresno State on the left, South Alabama on the right, with team stats, El Gran Combo before the game and Myke Towers at half-time.",
    released: SJB_TEAM_MATCHUP_RELEASE.forRelease, statusLabel: SJB_TEAM_MATCHUP_RELEASE.label,
    cover: SJB_TEAM_MATCHUP_SIDE.find(i => i.original && i.lang === "en")?.image ?? "", canvaFolder: "https://www.canva.com/design/DAHdWx6QMDg/edit",
    items: SJB_TEAM_MATCHUP_SIDE },
  { id: "matchup", title: "Game day matchup + music", summary: "South Alabama vs Fresno State, with El Gran Combo before the game and Myke Towers at half-time.",
    released: SJB_ENTERTAINMENT_BANNER_RELEASE.forRelease, statusLabel: SJB_ENTERTAINMENT_BANNER_RELEASE.label,
    cover: SJB_ENTERTAINMENT_BANNER[0]?.image ?? "", canvaFolder: SJB_ENTERTAINMENT_BANNER_FOLDER,
    zip: SJB_RELEASE_SETS.find(r => r.id === "matchup")?.url, items: [...SJB_ENTERTAINMENT_BANNER, ...SJB_ENTERTAINMENT_TICKETERA] },
  { id: "talent", title: "El Gran Combo + Myke Towers", summary: "The two performers for the Bowl, with game date, stadium and TV channel.",
    released: SJB_TALENT_BANNER_RELEASE.forRelease, statusLabel: SJB_TALENT_BANNER_RELEASE.label,
    cover: SJB_TALENT_BANNER[0]?.image ?? "", canvaFolder: SJB_TALENT_BANNER_FOLDER,
    zip: SJB_RELEASE_SETS.find(r => r.id === "talent")?.url, items: [...SJB_TALENT_BANNER, ...SJB_TALENT_TICKETERA] },
];
export const SJB_TICKET_SIZES_NOTE = SJB_TICKETERA_RELEASE.label;
