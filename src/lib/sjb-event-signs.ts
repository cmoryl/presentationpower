// San Juan Bowl event signs built by scripts/sjb-event-signs-build.py from the supplied
// Bowl logo SVGs (placed unchanged). Sizes flagged workingSize are estimates, not supplied.
import manifest from "./sjb-event-signs.json";

const files = import.meta.glob<{ url: string }>("../assets/sjb-event-signs/*.asset.json", { eager: true, import: "default" });
const url = (slug: string, ext: string) => files[`../assets/sjb-event-signs/${slug}.${ext}.asset.json`]?.url ?? "";

export const SJB_EVENT_SIGN_TITLES: Record<string, string> = {
  "football-wayfinding-sky": "Wayfinding sign · 3 × 4 ft · Logo only",
  "football-wayfinding-gold": "Football wayfinding sign · Yellow",
  "vip-entrance-arch": "VIP entrance arch · Entrada VIP",
  "vip-exit-arch": "VIP exit arch · Salida",
  "table-wrap-main-front": "Table wrap · Main table front",
  "table-wrap-side-cube": "Table wrap · Side table face",
};

/** Live Canva files imported from each Illustrator PDF master (2026-12-07). */
export const SJB_EVENT_SIGN_CANVA: Record<string, string> = {
  "football-wayfinding-sky": "https://www.canva.com/d/DTeRRHxDgWz4eBt",
  "football-wayfinding-gold": "https://www.canva.com/d/DTeRRHxDgWz4eBt",
  "vip-entrance-arch": "https://www.canva.com/d/qnmCtSJHN_x6Ne1", // varsity lettering, no dates
  "vip-exit-arch": "https://www.canva.com/d/z7IhAASoWHoCYmV", // live Varsity header copy, centred,
  "table-wrap-main-front": "https://www.canva.com/d/QR5pu1RpZHLOs-z",
  "table-wrap-side-cube": "https://www.canva.com/d/q_iSDgbzgSQTLag",
};

/** Approved Canva Varsity versions (Chris liked, 2026-12-07); metadata-stripped PNG exports. */
const canvaPngs = import.meta.glob<{ url: string }>("../assets/sjb-event-signs-canva/*.asset.json", { eager: true, import: "default" });
const canvaPng = (slug: string) => canvaPngs[`../assets/sjb-event-signs-canva/${slug}.png.asset.json`]?.url;

/** Bilingual arrow wayfinding signs, built in Canva only (2026-12-07); no Illustrator master yet.
 *  Arrow direction is a placeholder — flip it in Canva for each placement. */
const SJB_ARROW_SIGNS = [
  { slug: "wayfinding-arrow-vip-entrance", wIn: 36, hIn: 48, workingSize: false, title: "Wayfinding arrow · Entrada VIP / VIP Entrance",
    note: "Bowl logo, bilingual title and arrow; flip the arrow in Canva for each spot. Base not included.", canvaUrl: "https://www.canva.com/d/lKBewCT5DX4DkfX" },
  { slug: "wayfinding-arrow-exit", wIn: 36, hIn: 48, workingSize: false, title: "Wayfinding arrow · Salida / Exit",
    note: "Bowl logo, bilingual title and arrow; flip the arrow in Canva for each spot. Base not included.", canvaUrl: "https://www.canva.com/d/HDQXfub_E15xhRm" },
  // Alternate: outlined "It's on us" lettering (from Chris's screenshot), set horizontal, navy arrow.
  { slug: "wayfinding-arrow-vip-entrance-outline", wIn: 36, hIn: 48, workingSize: false, title: "Wayfinding arrow · Entrada VIP / VIP Entrance · Outline lettering",
    note: "Alternate title style: outlined lettering, navy arrow. Flip the arrow in Canva for each spot. Base not included.", canvaUrl: "https://www.canva.com/d/DAqEH0xw9LF8hq2" },
  { slug: "wayfinding-arrow-exit-outline", wIn: 36, hIn: 48, workingSize: false, title: "Wayfinding arrow · Salida / Exit · Outline lettering",
    note: "Alternate title style: outlined lettering, navy arrow. Flip the arrow in Canva for each spot. Base not included.", canvaUrl: "https://www.canva.com/d/sVVFsh_KqJYbKhw" },
];

export const SJB_EVENT_SIGNS = manifest.filter((p) => p.slug !== "football-wayfinding-gold").map((p) => ({
  ...p,
  title: SJB_EVENT_SIGN_TITLES[p.slug] ?? p.slug,
  png: canvaPng(p.slug) ?? url(p.slug, "png"),
  pdf: url(p.slug, "pdf"),
  svg: url(p.slug, "svg"),
  canvaUrl: SJB_EVENT_SIGN_CANVA[p.slug] ?? "",
})).concat(SJB_ARROW_SIGNS.map((a) => ({ ...a, png: canvaPng(a.slug) ?? "", pdf: "", svg: "" })));
