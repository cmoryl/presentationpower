import { canonicalBowlPointers } from './sjb-asset-canonical';
// San Juan Bowl event signs. Current look = TransPerfect's Tailgate/Portón live file (2026-12-07):
// flat navy, supplied dark-ground shield unchanged, Barlow Condensed Bold Italic caps (Bowl heading face), English/Spanish.
// Built by scripts/sjb-signs-tailgate-style.py. Earlier Varsity/Canva versions stay in
// src/assets/sjb-event-signs*/ and in Canva but are no longer shown.
import manifest from "./sjb-event-signs-tailgate.json";
import { sjbSignRetired } from "./sjb-retired-announcements";
import liveAi from "@/assets/sjb-event-signs-tailgate/tailgate-live-file.ai.asset.json";
import livePreview from "@/assets/sjb-event-signs-tailgate/tailgate-live-file-preview.png.asset.json";
import whitePreview from "@/assets/sjb-event-signs-tailgate/tailgate-banner-white-wrap-review.png.asset.json";
import whitePdf from "@/assets/sjb-event-signs-tailgate/tailgate-banner-white-wrap-review.pdf.asset.json";
import whiteSvg from "@/assets/sjb-event-signs-tailgate/tailgate-banner-white-wrap-review.svg.asset.json";

const files = canonicalBowlPointers(import.meta.glob<{ url: string }>("../assets/sjb-event-signs-tailgate/*.asset.json", { eager: true, import: "default" }));
const url = (slug: string, ext: string) => files[`../assets/sjb-event-signs-tailgate/${slug}.${ext}.asset.json`]?.url ?? "";

export const SJB_EVENT_SIGN_TITLES: Record<string, string> = {
  "football-wayfinding-sky": "Wayfinding sign · 3 × 4 ft · Logo only",
  "vip-entrance-arch": "VIP entrance arch · VIP Entrance / Entrada VIP",
  "vip-exit-arch": "VIP exit arch · Exit / Salida",
  "table-wrap-main-front": "Table wrap · Main table front (TransPerfect’s updated file)",
  "table-wrap-side-cube": "Table wrap · Side table face · Welcome (TransPerfect’s updated file)",
  "wayfinding-arrow-vip-entrance": "Wayfinding arrow · VIP Entrance / Entrada VIP",
  "wayfinding-arrow-exit": "Wayfinding arrow · Exit / Salida",
};

/** TransPerfect's supplied live Illustrator file that set the signage look. Not used at the event: unlisted everywhere since 2026-12-12 (archive only). */
export const SJB_TAILGATE_LIVE_FILE = {
  title: "Tailgate / Portón banner · TransPerfect's live file",
  wIn: 72, hIn: 12.25,
  ai: liveAi.url,
  png: livePreview.url,
};

/** Separate review adaptation. Not used at the event: unlisted everywhere since 2026-12-12 (archive only). */
export const SJB_TAILGATE_WHITE_BANNER = {
  title: "Tailgate / Portón banner · White table-wrap look",
  wIn: SJB_TAILGATE_LIVE_FILE.wIn,
  hIn: SJB_TAILGATE_LIVE_FILE.hIn,
  png: whitePreview.url,
  pdf: whitePdf.url,
  svg: whiteSvg.url,
  file: "tailgate-banner-white-wrap-review",
};

/** "flag" = the feather-flag look (TransPerfect's Dec 4 flags): flag sky ground, full-colour shield, white lettering, white + gold diagonal stripes over a navy corner. */
export type SjbSignGround = "dark" | "light" | "flag";

/** Slugs where TransPerfect's own supplied file replaces every generated look (2026-12-07). */
const SUPPLIED_SIGNS = new Set(["table-wrap-main-front", "table-wrap-side-cube"]);

/** TransPerfect's latest live football wayfinding files (2026-12-08): lblue-3.pdf, navy-3.pdf and yellow-3.pdf, unchanged. Earlier supplied copies stay archived. */
export const SJB_FOOTBALL_WAYFINDING = [
  { colour: "sky", title: "Football wayfinding sign · Sky blue" },
  { colour: "dark", title: "Football wayfinding sign · Navy" },
  { colour: "gold", title: "Football wayfinding sign · Gold" },
].map((w) => {
  const file = `football-wayfinding-${w.colour}-updated-20261208-v3`;
  return { ...w, file, wIn: 36, hIn: 48, png: url(file, "png"), pdf: url(file, "pdf") };
});

/** TransPerfect's Registration side-table face versions (2026-12-08), 30 × 30 in, supplied PDFs unchanged. */
const SJB_SUPPLIED_REGISTRATION_TABLE_WRAPS = [
  { colour: "white", title: "Registration table face · White with waves" },
  { colour: "sky", title: "Registration table face · Sky blue" },
  { colour: "gold", title: "Registration table face · Gold" },
].map((w) => {
  const file = `table-wrap-side-cube-registration-${w.colour}`;
  return { ...w, file, wIn: 30, hIn: 30, png: url(file, "png"), pdf: url(file, "pdf"), svg: "", supplied: true, status: "Current supplied original" };
});

/** Screenshot-led additions, released by TransPerfect on 2026-12-12; supplied originals remain unchanged. */
export const SJB_REGISTRATION_CUBE_REVIEWS = [
  { colour: "sky", title: "Registration cube · Blue diagonal style" },
  { colour: "gold", title: "Registration cube · Yellow diagonal style" },
].map(w => {
  const file = `table-wrap-side-cube-registration-${w.colour}-diagonal-review`;
  return { ...w, file, wIn: 30, hIn: 30, png: url(file, "png"), pdf: url(file, "pdf"), svg: url(file, "svg"), supplied: false, status: "Released · December 12, 2026" };
});
export const SJB_REGISTRATION_CUBE_REVIEW_ZIP = url("registration-diagonal-review-sources", "zip");
export const SJB_REGISTRATION_TABLE_WRAPS = [...SJB_SUPPLIED_REGISTRATION_TABLE_WRAPS, ...SJB_REGISTRATION_CUBE_REVIEWS];

export const SJB_EVENT_SIGNS = manifest.filter((p) => p.slug !== "football-wayfinding-sky" && !sjbSignRetired(p.slug)).map((p) => ({
  ...p,
  title: SJB_EVENT_SIGN_TITLES[p.slug] ?? p.slug,
  png: url(p.slug, "png"),
  pdf: url(p.slug, "pdf"),
  svg: url(p.slug, "svg"),
  /** Dark/light ground, with or without the footer frame (gold keyline, CBS mark, SANJUANBOWL.COM). */
  look: (ground: SjbSignGround, footer: boolean) => {
    // TransPerfect supplied the final table-wrap faces (2026-12-07); they replace every generated look.
    if (SUPPLIED_SIGNS.has(p.slug)) {
      const v = `${p.slug}-supplied`;
      return { file: v, png: url(v, "png"), pdf: url(v, "pdf"), svg: "", supplied: true };
    }
    const v = `${p.slug}--${ground}${footer ? "-footer" : ""}`;
    return { file: v, png: url(v, "png"), pdf: url(v, "pdf"), svg: url(v, "svg") };
  },
  canvaUrl: "",
}));
