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

export const SJB_EVENT_SIGNS = manifest.map((p) => ({
  ...p,
  title: SJB_EVENT_SIGN_TITLES[p.slug] ?? p.slug,
  png: url(p.slug, "png"),
  pdf: url(p.slug, "pdf"),
  svg: url(p.slug, "svg"),
}));
