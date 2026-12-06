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

/** Current matchup (home LEFT, away RIGHT): Teams Announced VS template until logo-approved artwork is ready. */
export const SJB_REVEAL_STATUS = "Full reveal set in production — supplied team logos are ready for use; saved template previews remain unchanged.";
export const SJB_REVEAL_STATUS_ES = "Set completo en producción — los logos suministrados están listos para usar; las vistas previas guardadas siguen sin cambios.";
export interface SjbRevealMatchupStyle { key: "cream" | "white"; nameEn: string; nameEs: string; en: SjbRevealFile; es: SjbRevealFile }
const V = "/downloads/sjb-social-varsity";
const v = (file: string, canvaUrl: string): SjbRevealFile => ({ file, url: `${V}/${file}`, canvaUrl });
export const SJB_REVEAL_MATCHUP: readonly SjbRevealMatchupStyle[] = [
  { key: "cream", nameEn: "Teams Announced · VS (Cream)", nameEs: "Equipos anunciados · VS (Crema)", en: v("template-VS-Teams.jpg", "https://www.canva.com/d/BD0yuYrBxzhNlDK"), es: v("template-VS-Teams-ES.jpg", "https://www.canva.com/d/H9UnTz6BUNkmIzb") },
  { key: "white", nameEn: "Teams Announced · VS (White)", nameEs: "Equipos anunciados · VS (Blanco)", en: v("template-VS-Teams-WHITE.jpg", "https://www.canva.com/d/OEgLpFsorcMNbL5"), es: v("template-VS-Teams-WHITE-ES.jpg", "https://www.canva.com/d/ALmcAdLahaar2wU") },
];
