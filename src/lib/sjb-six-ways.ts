// "Six Ways to Have a Great Time" social campaign (SJB sync · December 14): four live Canva formats,
// each Dark + Light in English and Spanish. Previews are the supplied JPGs, served unchanged from
// public/downloads/sjb-six-ways/ under their supplied names. Canva edit links stay signed-in only.
const DIR = "/downloads/sjb-six-ways";

export interface SjbSixWaysPreview {
  file: string;
  url: string;
  label: string;
  lang: "en" | "es";
  /** Pixel size of the supplied preview; absent until the file is supplied. */
  width?: number;
  height?: number;
  /** Wide strips and stacked sets always run the full card width, uncropped. */
  wide: boolean;
  /** False while the file name is known but the picture has not been supplied yet. */
  supplied: boolean;
}
const preview = (file: string, label: string, lang: "en" | "es", size?: readonly [number, number], wide = false, supplied = true): SjbSixWaysPreview =>
  ({ file, url: `${DIR}/${file}`, label, lang, ...(size ? { width: size[0], height: size[1] } : {}), wide, supplied });

export const SJB_SIX_WAYS = {
  id: "six-ways",
  title: "Six Ways to Have a Great Time at the San Juan Bowl",
  shortTitle: "Six Ways to Have a Great Time",
  intro: "One campaign, four live formats. Every file has Dark + Light versions in English and Spanish. All text is live and editable in Canva.",
  status: "Live Canva files · ready for review",
  updated: "2026-12-14",
  items: [
    { n: "01", en: "MEET THE TEAMS", enDetail: "Dec 14 · Royal Sonesta", es: "CONOCE A LOS EQUIPOS", esDetail: "14 de dic. · Royal Sonesta" },
    { n: "02", en: "PRE-GAME SALSA & HALFTIME ENERGY", enDetail: "El Gran Combo · Myke Towers", es: "SALSA PRE-JUEGO Y ENERGÍA EN EL MEDIO TIEMPO", esDetail: "" },
    { n: "03", en: "UPGRADE YOUR PRE-GAME!", enDetail: "Premium hospitality & drinks", es: "¡MEJORA TU PRE-JUEGO!", esDetail: "" },
    { n: "04", en: "GRAB SOME MERCH!", enDetail: "Merch Mercado · Tailgate", es: "¡LLÉVATE MERCANCÍA!", esDetail: "" },
    { n: "05", en: "PLAN YOUR ROUTE!", enDetail: "Explore Old San Juan", es: "¡PLANIFICA TU RUTA!", esDetail: "Descubre el Viejo San Juan" },
    { n: "06", en: "ENJOY THE SUN, SEA & SAND", enDetail: "Stay safe · Swim smart", es: "DISFRUTA EL SOL, EL MAR Y LA ARENA", esDetail: "Seguridad primero" },
  ],
  formats: [
    {
      id: "six-ways-master", title: "Master social graphic", size: "1291×918", count: "4 pages", detail: "Dark EN, Light EN, Dark ES, Light ES",
      canvaUrl: "https://www.canva.com/d/l8XfvWxn7sfjEe4",
      previews: [
        preview("sjb-sixways-master-dark-en-1291x918.jpg", "Dark · English", "en", [1291, 918]),
        preview("sjb-sixways-master-light-en-1291x918.jpg", "Light · English", "en", [1291, 918]),
        preview("sjb-sixways-master-dark-es-1291x918.jpg", "Dark · Spanish", "es", [1291, 918]),
        preview("sjb-sixways-master-light-es-1291x918.jpg", "Light · Spanish", "es", [1291, 918]),
      ],
    },
    {
      id: "six-ways-carousel-4x5", title: "Social carousel 4:5", size: "1080×1350", count: "32 slides", detail: "Cover + 01–06 + “See you at the” end slide, ×4 versions",
      canvaUrl: "https://www.canva.com/d/9SpHFPp8EMLX3HK",
      previews: [
        preview("sjb-sixways-carousel-4x5-dark-en-strip.jpg", "Dark · English · all 8 slides", "en", [4404, 675], true),
        preview("sjb-sixways-carousel-4x5-light-en-cover.jpg", "Light · English · cover", "en", [1080, 1350]),
        preview("sjb-sixways-carousel-4x5-dark-es-cover.jpg", "Dark · Spanish · cover", "es", [1080, 1350]),
      ],
    },
    {
      id: "six-ways-carousel-square", title: "Social carousel square 1:1", size: "1080×1080", count: "32 slides", detail: "Cover + 01–06 + “See you at the” end slide, ×4 versions",
      canvaUrl: "https://canva.link/vgpokqq9p6h0mb8",
      previews: [
        preview("sjb-sixways-carousel-square-dark-en-strip.jpg", "Dark · English · all 8 slides", "en", [4404, 540], true),
        preview("sjb-sixways-carousel-square-light-en-cover.jpg", "Light · English · cover", "en", [1080, 1080]),
        preview("sjb-sixways-carousel-square-dark-es-cover.jpg", "Dark · Spanish · cover", "es", [1080, 1080]),
      ],
    },
    {
      id: "six-ways-email-bars", title: "Email header bars", size: "1200×240 (600px email @2x)", count: "28 bars", detail: "Intro + 01–06, ×4 versions",
      canvaUrl: "https://www.canva.com/d/5smyS2AnR6GVOeu",
      // Email-bar previews: file names recorded on December 14; flip `supplied` once the three JPGs are saved.
      previews: [
        preview("sjb-sixways-email-bars-dark-en-set-1200x240.jpg", "Dark · English · 7 bars stacked", "en", undefined, true, false),
        preview("sjb-sixways-email-bar-light-en-intro-1200x240.jpg", "Light · English · intro bar", "en", [1200, 240], true, false),
        preview("sjb-sixways-email-bar-dark-es-intro-1200x240.jpg", "Dark · Spanish · intro bar", "es", [1200, 240], true, false),
      ],
    },
  ],
  open: [
    "Spanish copy not native-reviewed yet.",
    "“THE FIRST-EVER … IN PUERTO RICO” badge is English artwork on the ES versions.",
    "Some Canva page titles still read “EN” on ES pages.",
  ],
} as const satisfies {
  id: string; title: string; shortTitle: string; intro: string; status: string; updated: string;
  items: readonly { n: string; en: string; enDetail: string; es: string; esDetail: string }[];
  formats: readonly { id: string; title: string; size: string; count: string; detail: string; canvaUrl: string; previews: readonly SjbSixWaysPreview[] }[];
  open: readonly string[];
};

/** Supplied pictures only: listings never point at a file that has not been saved yet. */
export const SJB_SIX_WAYS_FILES = SJB_SIX_WAYS.formats.flatMap(format =>
  (format.previews as readonly SjbSixWaysPreview[]).filter(p => p.supplied).map(p => ({ ...p, formatId: format.id, formatTitle: format.title, size: format.size })));
