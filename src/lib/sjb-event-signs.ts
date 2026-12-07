// San Juan Bowl event signs built by scripts/sjb-event-signs-build.py from the supplied
// Bowl logo SVGs (placed unchanged). Sizes flagged workingSize are estimates, not supplied.
import manifest from "./sjb-event-signs.json";

const files = import.meta.glob<{ url: string }>("../assets/sjb-event-signs/*.asset.json", { eager: true, import: "default" });
const url = (slug: string, ext: string) => files[`../assets/sjb-event-signs/${slug}.${ext}.asset.json`]?.url ?? "";

export const SJB_EVENT_SIGN_TITLES: Record<string, string> = {
  "football-wayfinding-sky": "Football wayfinding sign · Light blue",
  "football-wayfinding-gold": "Football wayfinding sign · Yellow",
  "vip-entrance-arch": "VIP entrance arch · Entrada VIP",
  "vip-exit-arch": "VIP exit arch · Salida",
  "table-wrap-main-front": "Table wrap · Main table front",
  "table-wrap-side-cube": "Table wrap · Side table face",
};

/** Live Canva files imported from each Illustrator PDF master (2026-12-07). */
export const SJB_EVENT_SIGN_CANVA: Record<string, string> = {
  "football-wayfinding-sky": "https://www.canva.com/d/GIvz2gh22OdQw2i",
  "football-wayfinding-gold": "https://www.canva.com/d/14UFYKC7o4iV4wl",
  "vip-entrance-arch": "https://www.canva.com/d/CNgFJZvNw8RwEMx", // live Varsity header copy, centred,
  "vip-exit-arch": "https://www.canva.com/d/z7IhAASoWHoCYmV", // live Varsity header copy, centred,
  "table-wrap-main-front": "https://www.canva.com/d/3D9Yp7N0edyBPhn",
  "table-wrap-side-cube": "https://www.canva.com/d/ZgMQnTsQ6KTfwwP",
};

/** Approved Canva Varsity versions (Chris liked, 2026-12-07); metadata-stripped PNG exports. */
const canvaPngs = import.meta.glob<{ url: string }>("../assets/sjb-event-signs-canva/*.asset.json", { eager: true, import: "default" });
const canvaPng = (slug: string) => canvaPngs[`../assets/sjb-event-signs-canva/${slug}.png.asset.json`]?.url;

/** LED on-field screen holding slides: working 1920×1080 until screen size is confirmed. */
export const SJB_LED_HOLDING_CANVA = "https://www.canva.com/d/bqhHUKBS9T-YJhW";

export const SJB_EVENT_SIGNS = manifest.map((p) => ({
  ...p,
  title: SJB_EVENT_SIGN_TITLES[p.slug] ?? p.slug,
  png: canvaPng(p.slug) ?? url(p.slug, "png"),
  pdf: url(p.slug, "pdf"),
  svg: url(p.slug, "svg"),
  canvaUrl: SJB_EVENT_SIGN_CANVA[p.slug] ?? "",
}));
