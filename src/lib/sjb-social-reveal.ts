/** Team reveal social sets. Canva links are public for all users.
 * The Georgia Southern set (approved 2026-12-06) was replaced by the Fresno State vs South Alabama matchup;
 * its data and files stay archived here and are not displayed. */
export const SJB_REVEAL_DIR = "/downloads/sjb-social-reveal";
/** Archived Georgia Southern master (not shown). */
export const SJB_REVEAL_ARCHIVED_GEORGIA_SOUTHERN_MASTER = "https://www.canva.com/design/DAHc9MPBo_4/edit"; // all 15 pages EN+ES

export interface SjbRevealFile { file: string; url: string; canvaUrl: string }
export interface SjbRevealPost { key: string; nameEn: string; nameEs: string; size: "1080×1080"; en: SjbRevealFile; es: SjbRevealFile }

const f = (file: string, canvaUrl: string): SjbRevealFile => ({ file, url: `${SJB_REVEAL_DIR}/${file}`, canvaUrl });
const p = (key: string, nameEn: string, nameEs: string, en: string, es: string): SjbRevealPost => ({
  key, nameEn, nameEs, size: "1080×1080", en: f(`reveal-${key}-EN.jpg`, en), es: f(`reveal-${key}-ES.jpg`, es),
});

/** Archived Georgia Southern posts — not displayed (replaced 2026-12-06). */
export const SJB_REVEAL_ARCHIVED_GEORGIA_SOUTHERN: readonly SjbRevealPost[] = [
  p("action", "Action · Is In!", "Acción · ¡Confirmado!", "https://www.canva.com/d/0E_hGRoawWRFWFt", "https://www.canva.com/d/dWM1fzwD1CYOWFt"),
  p("light", "Varsity Light · Is In!", "Varsity claro · ¡Confirmado!", "https://www.canva.com/d/5ZJY1_6-tl5mMOl", "https://www.canva.com/d/wYzN7nUMz6izATd"),
  p("helmets", "Helmets · Just Announced!", "Cascos · ¡Es oficial!", "https://www.canva.com/d/rm49yGpawpiZzOk", "https://www.canva.com/d/8HFgAhqti5QDqoU"),
  p("vs", "Logo VS · Is In!", "Logo VS · ¡Confirmado!", "https://www.canva.com/d/oGPt9qrkRe5BVVB", "https://www.canva.com/d/jxF34TFsbNamtbm"),
  p("stadium", "Stadium Helmets · VS", "Estadio cascos · VS", "https://www.canva.com/d/AGavJtp6u_l67XZ", "https://www.canva.com/d/otbFk2uZ8duYK42"),
  p("field-announced", "Field · Just Announced!", "Campo · ¡Es oficial!", "https://www.canva.com/d/H2d1RCTBoVWHdxZ", "https://www.canva.com/d/rcL2oHDiKf3EkFt"),
  p("field-teams", "Field · Teams Announced!", "Campo · ¡Equipos anunciados!", "https://www.canva.com/d/MeJttvzfkmmYlZD", "https://www.canva.com/d/lSFEsL0W--_nsGr"),
];

/** Current matchup: the newer framed posts below are the active announcement artwork. */
export const SJB_REVEAL_STATUS = "Current framed announcement posts and supplied team logos are shown below.";
export const SJB_REVEAL_STATUS_ES = "Abajo se muestran las publicaciones enmarcadas actuales y los logos suministrados de los equipos.";
export interface SjbRevealMatchupStyle { key: "cream" | "white"; nameEn: string; nameEs: string; en: SjbRevealFile; es: SjbRevealFile }
const V = "/downloads/sjb-social-varsity";
const v = (file: string, canvaUrl: string): SjbRevealFile => ({ file, url: `${V}/${file}`, canvaUrl });
/** Withdrawn Cream/White placeholder sources, retained only as an unlisted archive. */
export const SJB_REVEAL_RETIRED_MATCHUP: readonly SjbRevealMatchupStyle[] = [
  { key: "cream", nameEn: "Teams Announced · VS (Cream)", nameEs: "Equipos anunciados · VS (Crema)", en: v("template-VS-Teams.jpg", "https://www.canva.com/d/BD0yuYrBxzhNlDK"), es: v("template-VS-Teams-ES.jpg", "https://www.canva.com/d/H9UnTz6BUNkmIzb") },
  { key: "white", nameEn: "Teams Announced · VS (White)", nameEs: "Equipos anunciados · VS (Blanco)", en: v("template-VS-Teams-WHITE.jpg", "https://www.canva.com/d/OEgLpFsorcMNbL5"), es: v("template-VS-Teams-WHITE-ES.jpg", "https://www.canva.com/d/ALmcAdLahaar2wU") },
];
export const SJB_REVEAL_MATCHUP: readonly SjbRevealMatchupStyle[] = [];

import sandVs from "@/assets/sjb-team-announce/team-announce-sand-vs-logo.png.asset.json";
import boundSjb from "@/assets/sjb-team-announce/team-announce-bound-sjb.png.asset.json";
import boundCentre from "@/assets/sjb-team-announce/team-announce-bound-logo-centre.png.asset.json";
import helmetSouth from "@/assets/sjb-team-announce/team-announce-helmet-south-alabama.png.asset.json";
import helmetFresno from "@/assets/sjb-team-announce/team-announce-helmet-fresno-state.png.asset.json";
import currentSand from "@/assets/sjb-team-announce/refresh-2026-12-09/sjb-socials-team-announcement-page-1-en-1080x1080.png.asset.json";
import currentBound from "@/assets/sjb-team-announce/refresh-2026-12-09/sjb-socials-team-announcement-page-2-en-1080x1080.png.asset.json";
import currentCentre from "@/assets/sjb-team-announce/refresh-2026-12-09/sjb-socials-team-announcement-page-3-en-1080x1080.png.asset.json";

/** Live Canva file "team announce": all three current pages exported directly
 * 2026-12-09 at native 1080×1080, metadata stripped without changing pixels. */
export const SJB_TEAM_ANNOUNCE_LIVE = { designId: "DAHc9MPBo_4", canvaUrl: "https://www.canva.com/design/DAHc9MPBo_4/edit", exportedAt: "2026-12-09" } as const;
export interface SjbTeamAnnouncePost { key: string; page: number; nameEn: string; nameEs: string; url: string; file: string }
const t = (key: string, page: number, nameEn: string, nameEs: string, a: { url: string; original_filename: string }): SjbTeamAnnouncePost => ({ key, page, nameEn, nameEs, url: a.url, file: a.original_filename });
/** Earlier snapshots remain stored, but no longer stand in for the live file. */
export const SJB_TEAM_ANNOUNCE_ARCHIVED_POSTS: readonly SjbTeamAnnouncePost[] = [
  t("sand-vs-logo", 1, "Helmets in the sand · VS", "Cascos en la arena · VS", sandVs),
  t("bound-sjb", 2, "San Juan Bound!", "San Juan Bound!", boundSjb),
  t("bound-logo-centre", 3, "San Juan Bound! · Centre logo", "San Juan Bound! · Logo al centro", boundCentre),
  t("helmet-south-alabama", 4, "South Alabama helmet", "Casco de South Alabama", helmetSouth),
  t("helmet-fresno-state", 6, "Fresno State helmet", "Casco de Fresno State", helmetFresno),
];
export const SJB_TEAM_ANNOUNCE_POSTS: readonly SjbTeamAnnouncePost[] = [
  t("sand-vs-logo", 1, "Helmets in the sand · VS", "Cascos en la arena · VS", currentSand),
  t("bound-sjb", 2, "San Juan Bound!", "San Juan Bound!", currentBound),
  t("bound-logo-centre", 3, "San Juan Bound! · Centre logo", "San Juan Bound! · Logo al centro", currentCentre),
];
