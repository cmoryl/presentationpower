// TransPerfect San Juan Bowl — event record and brand kit data.
//
// The logo and its colours come from the designer's supplied FINAL_LOGO_26
// package (SVG/EPS/AI/PNG, colour and dark-background variants). Nothing here
// invents a venue, date or room: event facts below come from the official
// Sun Belt Conference announcement of 22 October 2026 and the official Bowl site.

import { BRAND } from "@/lib/brand-colors";
import logoColorSvg from "@/assets/san-juan-bowl/sjb-logo-color.svg.asset.json";
import logoColorPng from "@/assets/san-juan-bowl/sjb-logo-color.png.asset.json";
import logoDarkSvg from "@/assets/san-juan-bowl/sjb-logo-dark.svg.asset.json";
import logoDarkPng from "@/assets/san-juan-bowl/sjb-logo-dark.png.asset.json";
import southAlabamaBrandGuide from "@/assets/sjb-team-brand/south-alabama-2026-branding-guide.pdf.asset.json";

import fresnoStateLogo from "@/assets/sjb-team-brand/2026-12-08/fresno-state-bulldogs-primary.png.asset.json";
import fresnoStateLogoSvg from "@/assets/sjb-team-brand/2026-12-08/fresno-state-bulldogs-primary.svg.asset.json";
import fresnoStateDogLogo from "@/assets/sjb-team-brand/fresno-state-bulldogs-dog.png.asset.json";
import fresnoStateDogLogoAi from "@/assets/sjb-team-brand/fresno-state-bulldogs.ai.asset.json";
import southAlabamaLogo from "@/assets/sjb-team-brand/2026-12-08/south-alabama-jaguars-primary.png.asset.json";
import southAlabamaLogoSvg from "@/assets/sjb-team-brand/2026-12-08/south-alabama-jaguars-primary.svg.asset.json";
import southAlabamaLogoAi from "@/assets/sjb-team-brand/2026-12-08/south-alabama-jaguars-primary.ai.asset.json";
import southAlabamaLogoPdf from "@/assets/sjb-team-brand/2026-12-08/south-alabama-jaguars-primary.pdf.asset.json";
import southAlabamaJaguarLogo from "@/assets/sjb-team-brand/2026-12-08/south-alabama-jaguar-head.png.asset.json";
import southAlabamaJaguarLogoSvg from "@/assets/sjb-team-brand/2026-12-08/south-alabama-jaguar-head.svg.asset.json";

/** Earlier alternate supplied by TransPerfect on 2026-12-07; retained after the December 8 primary-logo replacement. */
export const SJB_FRESNO_DOG_LOGO = { id: "dog", url: fresnoStateDogLogo.url, filename: "DOG.png", sha256: "4c3bfe8b8539951e2fa3c899e530c09f7e7ba3a0e6e5d152cef5c5a07b9b2016", suppliedOriginalSha256: "248f4f3670e16402c4fee5d7ae585f55110103e4954e2599e3088bf0f08c1841", width: 1920, height: 1327, vectorUrl: fresnoStateDogLogoAi.url, vectorFilename: "DOG.ai", vectorSha256: "55d236f8ca0976b99c4087bb1f434b11d392e2fd6140b7f2b10045b37843a615", suppliedBy: "TransPerfect", supplied: "2026-12-07", schoolApprovalRecorded: false } as const;
export const SJB_SOUTH_ALABAMA_JAGUAR_LOGO = { id: "jaguar-head", url: southAlabamaJaguarLogo.url, filename: "south-alabama-jaguars-only.png", sha256: "62ddf880e3956dc7107720a7fb02d63383826e1cf3f785bdfad46ae190fe215d", width: 2500, height: 1786, vectorUrl: southAlabamaJaguarLogoSvg.url, vectorFilename: "south-alabama-jaguars only.svg", vectorSha256: "f77d0cb81c3faac76e696cdbde46080b14022f0148cf45f7208a36532dc22b00", suppliedBy: "TransPerfect", supplied: "2026-12-08", schoolApprovalRecorded: false } as const;

export const SJB_EVENT = {
  id: "san-juan-bowl",
  name: "TransPerfect San Juan Bowl",
  shortName: "San Juan Bowl",
  city: "San Juan, Puerto Rico",
  /** Confirmed by the official Sun Belt Conference announcement. */
  venue: "Hiram Bithorn Stadium",
  /** Tailgate precinct confirmed by TransPerfect and the supplied dimension drawings. */
  tailgateVenue: "Plaza de la Independencia",
  datesLabel: "December 16, 2026",
  kickoffLabel: "7:30 p.m. ET / 6:30 p.m. CT",
  localKickoffLabel: "8:30 p.m. AST · San Juan time",
  kickoffUtc: "2026-12-17T00:30:00Z",
  websiteUrl: "https://www.sanjuanbowl.com/",
  ticketsUrl: "https://shop.ticketera.com/event/san-juan-bowl-ipb5yw?lang=en",
  contactEmail: "sanjuanbowl@transperfect.com",
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=Hiram+Bithorn+Stadium+San+Juan+Puerto+Rico",
  calendarUrl: "https://www.sanjuanbowl.com/wp-content/uploads/2026/10/sanjuanbowl-2026-en-1.ics",
  mediaUrl: "https://www.sanjuanbowl.com/#media",
  sponsorshipUrl: "https://www.sanjuanbowl.com/#sponsors",
  /** Teams announced by TransPerfect 2026-12-06. South Alabama (away) is always LEFT and Fresno State (home) always RIGHT in every layout (Chris, 2026-12-10). Matchup wording leads with South Alabama to match that side rule (Chris, 2026-12-11). */
  home: { name: "Fresno State", mascot: "Bulldogs", conference: "Pac-12", colors: [{ name: "Cardinal", pms: "PMS 186", hex: "#B1102B" }, { name: "Navy", pms: "PMS 2767", hex: null }], logo: { url: fresnoStateLogo.url, filename: "fresno-state-bulldogs.png", sha256: "e999c14ba465815b7ce55a957810e1faeb640b980bbebf8157af028eee101145", width: 2500, height: 1807, vectorUrl: fresnoStateLogoSvg.url, vectorFilename: "fresno-state-bulldogs.svg", vectorSha256: "95e6559eda3c6a366710469da88a5e294e671a72bf46277676cb5f03290061f5", suppliedBy: "TransPerfect", supplied: "2026-12-08", schoolApprovalRecorded: false }, alternateLogos: [SJB_FRESNO_DOG_LOGO], logoStatus: "TransPerfect's December 8 PNG and SVG replace the earlier primary mark across Bowl data. DOG.png and DOG.ai remain alternate designer artwork supplied on 2026-12-07. The Bulldog must always face left. Saved artwork stays unchanged until separately revised." },
  away: {
    name: "South Alabama",
    mascot: "Jaguars",
    conference: "Sun Belt",
    colors: [
      { name: "USA Blue", pms: "PMS 281", hex: "#00205B", cmyk: "100/90/31/35" },
      { name: "USA Red", pms: "PMS 193", hex: "#BF0D3E", cmyk: "18/100/73/7" },
    ],
    logo: { url: southAlabamaLogo.url, filename: "south-alabama-jaguars.png", sha256: "80fd3f22c0dbfc4068ac1a4fe2f7f10adb6e885059b2ae3a63d45fdf8f0c030a", width: 2000, height: 1584, vectorUrl: southAlabamaLogoSvg.url, vectorFilename: "south-alabama-jaguars.svg", vectorSha256: "aeb66afb5294850260f1244cfa2bd14bb577e1c0c11d1b7c9580fea3c0946079", illustratorUrl: southAlabamaLogoAi.url, illustratorFilename: "south-alabama-jaguars.ai", illustratorSha256: "445940d4b7bcbec23ce61a6751d174c7552ab0481f40c0e6fa71f78df2de71fe", pdfUrl: southAlabamaLogoPdf.url, pdfFilename: "south-alabama-jaguars.pdf", pdfSha256: "11f48cf22eb16b0a89202e892a1c904f448c0a3b7fdf8fe0fc6937b1bdf09357", suppliedBy: "TransPerfect", supplied: "2026-12-08", schoolApprovalRecorded: false }, alternateLogos: [SJB_SOUTH_ALABAMA_JAGUAR_LOGO], logoStatus: "TransPerfect's December 8 full Jaguars lockup replaces the earlier primary mark across Bowl data. The Jaguar-only PNG and SVG are supplied alternates. Saved artwork stays unchanged until separately revised; no separate school approval is recorded.",
    brandGuide: {
      title: "2026 Branding Guide and Tool Kit",
      filename: "South-Alabama-2026-Branding-Guide.pdf",
      url: southAlabamaBrandGuide.url,
      coverUrl: "/downloads/sjb-team-brand/south-alabama/guide-cover.jpg",
      pages: 17,
      bytes: 707258047,
      sha256: "911c9837952540f79ca15b88cb1876435d3b2e6aa07ce5b7cff61562423e716e",
      supplied: "2026-12-06",
      assetsUrl: "https://usajags.co/26brand",
      adobeAssetsUrl: "https://usajags.co/creativeassets26",
    },
  },
  matchupLabel: "South Alabama vs. Fresno State",
  matchupLabelEs: "South Alabama vs. Fresno State",
  conferenceLabel: "Pac-12 vs. Sun Belt",
  teamLogoPlaceholder: "Official logo pending approval",
  announcementUrl: "https://sunbeltsports.org/news/2026/10/22/football-sun-belt-conference-announces-historic-primary-agreement-with-transperfect-san-juan-bowl.aspx",
} as const;

/**
 * Colours read from the supplied logo file, not picked by eye.
 * HEX/RGB/HSL are exact. CMYK values are standard-conversion working builds
 * for coated stock — unproofed, so vendors must proof before print. Pantone
 * values are the nearest coated matches (SJB_PANTONE_LABEL); confirm on a proof.
 */
/** Label shown next to every Bowl Pantone reference. */
export const SJB_PANTONE_LABEL = "Nearest coated match";

/** "PANTONE 532 C (alt. Black 6 C)", or the paper/white-ink note for White. */
export function sjbPantoneText(c: { pantone: string | null; pantoneAlternates: readonly string[] }): string {
  if (!c.pantone) return "None (paper / white ink)";
  return c.pantoneAlternates.length ? `${c.pantone} (alt. ${c.pantoneAlternates.join(", ")})` : c.pantone;
}

export const SJB_COLORS = [
  {
    id: "navy",
    name: "Bowl Navy",
    hex: "#0D0E21",
    pantone: "PANTONE 532 C" as string | null,
    pantoneAlternates: ["Black 6 C"] as readonly string[],
    rgb: "13 · 14 · 33",
    hsl: "237° · 43% · 9%",
    cmyk: "87 · 81 · 55 · 75",
    textOn: "White",
    role: "Badge, outlines and dark backgrounds",
  },
  {
    id: "sky",
    name: "Caribbean Sky",
    hex: "#00AAE7",
    pantone: "PANTONE 2995 C" as string | null,
    pantoneAlternates: ["299 C"] as readonly string[],
    rgb: "0 · 170 · 231",
    hsl: "196° · 100% · 45%",
    cmyk: "86 · 8 · 0 · 0",
    textOn: "Bowl Navy",
    role: "Sky, waves and accent fills",
  },
  {
    id: "gold",
    name: "Banner Gold",
    hex: "#FFD600",
    pantone: "PANTONE 109 C" as string | null,
    pantoneAlternates: ["108 C", "115 C"] as readonly string[],
    rgb: "255 · 214 · 0",
    hsl: "50° · 100% · 50%",
    cmyk: "0 · 14 · 100 · 0",
    textOn: "Bowl Navy",
    role: "Banner, sun and highlights",
  },
  {
    id: "white",
    name: "White",
    hex: "#FFFFFF",
    pantone: null as string | null,
    pantoneAlternates: [] as readonly string[],
    rgb: "255 · 255 · 255",
    hsl: "0° · 0% · 100%",
    cmyk: "0 · 0 · 0 · 0",
    textOn: "Bowl Navy",
    role: "Type and artwork on navy",
  },
] as const;

export const SJB_COLOR_NOTES = [
  "HEX, RGB and HSL values are exact, taken from the supplied artwork — use them as-is on screen and web.",
  "CMYK values are the inks set in the master EPS/AI files, so they match what the vector files print. They are not proofed: always run a vendor proof before print and adjust on press if needed.",
  "Pantone references are the nearest coated matches to the master CMYK builds. Confirm against a physical Pantone book or the vendor's proof before production.",
  "Body text on San Juan Bowl print is solid black (100K), same as every TransPerfect print piece.",
];

export type SjbLogoVariantId = "color" | "dark";

export const SJB_LOGOS = [
  {
    id: "color",
    label: "Full colour — for light backgrounds",
    svg: logoColorSvg.url,
    png: logoColorPng.url,
    previewBg: "#FFFFFF",
  },
  {
    id: "dark",
    label: "White outline — for dark backgrounds",
    svg: logoDarkSvg.url,
    png: logoDarkPng.url,
    previewBg: "#0D0E21",
  },
] as const;

/** What the badge is made of — for briefs and vendor conversations. */
export const SJB_LOGO_ANATOMY = [
  { part: "Diamond badge", detail: "The outer navy diamond frame that holds every element; never separated from them. Working files also call it the crest or shield — same thing." },
  { part: "El Morro fortress", detail: "The San Juan landmark at the heart of the badge, flanked by palm trees." },
  { part: "Football", detail: "Centred below the fortress — the Bowl itself." },
  { part: "Yellow banner", detail: "Carries TRANSPERFECT across the middle; also the clear-space measuring unit." },
  { part: "SAN JUAN BOWL lettering", detail: "Set into the badge; part of the artwork, never retyped." },
  { part: "Waves and sun", detail: "Caribbean Sky waves with a Banner Gold sun along the base." },
] as const;

/**
 * Clear space = x on every side, x = the full height of the ribbon element (outline included).
 * The diagram is drawn from these measured numbers (supplied SVG, viewBox 0 0 1254 1254),
 * so the dashed ring sits exactly x from the visible badge edge on all four sides.
 */
export const SJB_CLEAR_SPACE = {
  rule: "Keep clear space around the badge of at least x on every side, where x is the full height of the ribbon element, navy outline included (171.7 units, 14.47% of the logo width).",
  /** x in artwork units. */
  xUnits: 171.7,
  /** Visible badge bounds inside the 1254-unit square artboard (full-colour file). */
  art: { left: 33.7, top: 46.1, width: 1186.7, height: 1161.7, artboard: 1254 },
  /** Banner height as a share of badge height, measured from the artwork. */
  bannerPctOfBadge: 14.8,
} as const;

/**
 * Construction geometry, measured from the supplied SVG (viewBox 0 0 1254
 * 1254, Adobe Illustrator 29.8.11 export). All distances are expressed in x,
 * where x = the full height of the ribbon element, outline included (171.7 artwork units; the yellow band alone is 127.0).
 *
 *   badge  1186.7 × 1161.7  →  6.9x × 6.8x
 *   banner 1128.6 ×  171.7  →  6.6x × 1x
 *   artboard padding 33.7 / 46.1 units → 2.7% / 3.7% of the square file
 *   badge centre x = 627.00 = exactly half of the 1254-wide artboard
 */
export const SJB_CONSTRUCTION = {
  unit: "x = the full height of the ribbon element (outline included)",
  grid: 12,
  badge: { w: 6.9, h: 6.8 },
  banner: { w: 6.6, h: 1 },
  clearSpace: 1,
  /** Smallest footprint the badge may occupy: badge + 1x clear space per side. */
  footprint: { w: 8.9, h: 8.8 },
  /** Empty padding inside the supplied square file, per side. */
  canvasPadPct: { x: 2.7, y: 3.7 },
  centerNote:
    "The badge is exactly centred on the vertical axis of its square artboard — always align it on centre, never optically.",
  scaleNote:
    "Every distance scales linearly with the badge. At the 40 mm print minimum, x = 5.8 mm and clear space is 5.8 mm per side.",
} as const;

/**
 * Large-format reproduction — stadium signage, field application, banners.
 * x = banner height = badge width / 6.91; clear space = 1x per side.
 */
export const SJB_LARGE_FORMAT = {
  intro:
    "The badge is built to run from a 40 mm printed card to a 20 m midfield painting. Every rule below is the same construction math from the grid, scaled up — there is no separate 'large' version of the artwork.",
  /** Scale table: badge width → x (clear space per side) → typical use. */
  scale: [
    { width: "1 m (3.3 ft)", x: "14.5 cm", use: "Concourse signage, press backdrops" },
    { width: "2 m (6.6 ft)", x: "28.9 cm", use: "Stage surrounds, entrance features" },
    { width: "5 m (16.4 ft)", x: "72.4 cm", use: "Stadium fascia, large banners" },
    { width: "10 m (32.8 ft)", x: "1.45 m", use: "Building wraps, stand coverings" },
    { width: "20 m (65.6 ft)", x: "2.89 m", use: "Field application, midfield mark" },
  ],
  production: [
    "Reproduce from the vector master (SVG/PDF) only — never upscale a PNG. The vector file scales to any size with no quality loss.",
    "Hand the vendor the vector master plus the construction sheet (PDF). The vendor converts it in their own RIP, cutter or stencil workflow — nobody redraws anything.",
    "Colour at scale is matched physically: the vendor matches spot colours to a Pantone swatch book, or prints the CMYK working builds with a contract proof. Never let a vendor match colour from a screen.",
    "At stadium viewing distances the fine detail (waves, sun rays, banner lettering) reads as texture — that is expected. The badge is designed to be recognised as a whole from 50 m and beyond.",
    "For field paint or turf application, the vendor prepares stencils from the vector master. Painted detail narrower than about 5 cm is merged at stencil stage — this is a production simplification, not a redesign.",
    "On panelled or mesh installations, seams and panel breaks fall at the artboard edge — never through the badge.",
    "Clear space scales with the badge: at 10 m wide, keep 1.45 m clear on every side.",
  ],
} as const;

/** Smallest sizes the badge may reproduce at before detail is lost. */
export const SJB_MIN_SIZES = [
  { context: "Print", minimum: "40 mm wide", note: "Keeps the 7.8-unit keyline at 0.26 mm; at 25 mm it drops to 0.16 mm and the lace and letter details to 0.07 mm, below what presses hold." },
  { context: "Screen", minimum: "160 px wide", note: "Every line stays at or above 1 px. Below 160 px the detail fills in on every version, including single colour — use the small-size mark files (the same badge, trimmed and pre-sized) and check legibility." },
  { context: "Embroidery / patch (full colour)", minimum: "90 mm wide", note: "Stitching needs about 1 mm per detail; at 60 mm the keyline is 0.39 mm. One-colour embroidery can go to 60 mm with a digitiser stitch-out (see Single colour)." },
] as const;

/**
 * Small-size mark: the supplied full badge (sjb-logo-color.svg) cropped to its EPS bounds —
 * artwork untouched, only the viewBox changes. Icons/avatars use the dark-background badge on navy.
 */
export const SJB_SMALL_MARK = {
  dir: "/downloads/sjb-mark",
  svg: "/downloads/sjb-mark/sjb-mark-shield.svg",
  pack: "/downloads/sjb-mark/sjb-mark-pack.zip",
  use: "The full San Juan Bowl badge, trimmed to its edges and sized for small uses: social avatars, app icons, browser tabs, merch tags, video watermarks. Fine details soften below 160 px — check legibility at the size you use.",
  rules: [
    "This is the real badge, not a redraw — never swap in lettering on its own as the logo.",
    "Use the supplied file at the size needed; never redraw, simplify or recolour it.",
    "On Bowl Navy, use the navy icon/avatar files (dark-background badge).",
    "Above 160 px (or 40 mm in print), use the full badge files with clear space.",
  ],
  geometry: [
    { label: "Source", value: "sjb-logo-color.svg, artwork unchanged" },
    { label: "Crop", value: "viewBox 33.69895 46.1505 1186.6021 1161.699 (EPS bounds)" },
    { label: "Proportion", value: "1.021437 : 1" },
    { label: "Icons", value: "Dark badge on #0D0E21, 12% margin each side" },
  ],
  files: [
    { label: "SVG", file: "sjb-mark-shield.svg" },
    { label: "PNG 1024", file: "sjb-mark-shield-1024.png" },
    { label: "PNG 512", file: "sjb-mark-shield-512.png" },
    { label: "PNG 160", file: "sjb-mark-shield-160.png" },
    { label: "PNG 64", file: "sjb-mark-shield-64.png" },
    { label: "PNG 48", file: "sjb-mark-shield-48.png" },
    { label: "Avatar 1080 (navy)", file: "sjb-mark-avatar-1080.png" },
    { label: "App icon 512", file: "sjb-mark-icon-512.png" },
    { label: "App icon 192", file: "sjb-mark-icon-192.png" },
    { label: "Apple touch 180", file: "sjb-mark-apple-touch-icon-180.png" },
    { label: "Favicon (ICO)", file: "sjb-mark-favicon.ico" },
  ],
} as const;

/**
 * Lockups (approved Oct 2026): editable SVG templates with the badge copied in untouched, x clear space
 * on every side, live Geist text and dashed placeholder groups for team and partner logos.
 */
export const SJB_LOCKUPS = {
  dir: "/downloads/sjb-lockups",
  pack: "/downloads/sjb-lockups/sjb-lockups-pack.zip",
  items: [
    {
      id: "team-matchup",
      name: "Team matchup",
      use: "Game-day graphics, tickets, scoreboard and social. Team A · badge · Team B with the venue line.",
      rules: "Team logos sit inside the 780-unit square slots (2/3 of badge height), 1.6x from the badge, never larger than the badge. Names Geist Bold, venue line Geist Regular.",
    },
    {
      id: "official-partner",
      name: "Official partner",
      use: "Sponsor kits and partner co-marketing.",
      rules: "Rule at x from the badge; OFFICIAL PARTNER label and partner logo start at 2x. The partner logo fits inside its 1100 × 480 slot and never exceeds the badge height.",
    },
    {
      id: "venue-date",
      name: "Badge + venue / date",
      use: "Save-the-dates, posters, invitations and email headers.",
      rules: `Gold rule 240 × 9 at 0.5x under the badge, then ${SJB_EVENT.venue.toUpperCase()} (Geist Bold) and the city/date line (Geist Regular). Use the confirmed date: ${SJB_EVENT.datesLabel}; keep the rule and spacing.`,
    },
  ],
} as const;

/** Approved backgrounds and which variant sits on each. */
export const SJB_BACKGROUNDS: ReadonlyArray<{
  id: string;
  name: string;
  hex: string;
  variant: SjbLogoVariantId;
  note: string;
}> = [
  { id: "white", name: "White", hex: BRAND.white, variant: "color", note: "Default for documents and print." },
  { id: "navy", name: "Bowl Navy", hex: "#0D0E21", variant: "dark", note: "Event dark panels and merchandise." },
  { id: "ink", name: "TransPerfect Ink", hex: BRAND.ink, variant: "dark", note: "When the badge sits inside enterprise material." },
  { id: "light", name: "Light Gray", hex: BRAND.lightGray, variant: "color", note: "Neutral UI and wayfinding panels." },
];

export type SjbMisuseDemo =
  | "stretch"
  | "recolour"
  | "crop"
  | "rotate"
  | "busy"
  | "lowContrast"
  | "shadow"
  | "retype";

/** The don'ts, each with a live demo of the mistake. */
export const SJB_MISUSE: ReadonlyArray<{ id: SjbMisuseDemo; title: string; detail: string }> = [
  { id: "stretch", title: "Don't stretch or squash", detail: "The badge always keeps its supplied proportions." },
  { id: "recolour", title: "Don't recolour", detail: "No tints, gradients or new colours. One-colour use only as shown on the Single colour page: the supplied Navy, Black and White files, or an event-colour ink signed off by the designer. (Tier 1 — resting badge. Designer-led Tier 3 work is the exception; see Expression tiers.)" },
  { id: "crop", title: "Don't crop", detail: "The whole diamond stays visible, banner to waves." },
  { id: "rotate", title: "Don't rotate", detail: "The badge sits upright on its point, never tilted." },
  { id: "busy", title: "Don't use busy backgrounds", detail: "No photography or patterns that fight the artwork. (Tier 1 — resting badge. Designer-led Tier 3 work is the exception; see Expression tiers.)" },
  { id: "lowContrast", title: "Don't lose contrast", detail: "Full colour never sits on Caribbean Sky or similar mid-tones." },
  { id: "shadow", title: "Don't add effects", detail: "No drop shadows, glows, bevels or outlines on the resting logo. Motion graphics may use light and shadow for depth while the badge moves. (Tier 1 — resting badge. Designer-led Tier 3 work is the exception; see Expression tiers.)" },
  { id: "retype", title: "Don't retype the lettering", detail: "The words inside the badge are artwork, not live text. (Tier 1 — resting badge. Designer-led Tier 3 work is the exception; see Expression tiers.)" },
];

export const SJB_LOGO_RULES = [
  "Use the artwork exactly as supplied — never redraw, stretch, recolour or crop the badge.",
  "Light backgrounds: use the main full-colour logo.",
  "Dark backgrounds: use the white outline version (the dark-background variant).",
  "Single colour: when we get to choose the one colour, navy is preferred.",
  "If only black and white are available, use the black version on light backgrounds and the white version on dark backgrounds.",
  SJB_CLEAR_SPACE.rule,
  "Don't place the badge over busy photography or patterns that fight the artwork.",
];

export const SJB_DISPLAY_TYPE_NOTE = "Large-format and campaign work (Tiers 2–3) may use a condensed display face chosen by the designer; current working files use Anton — pending designer sign-off as the official display face.";

export const SJB_TYPE_NOTE =
  "Supporting type for documents, web and Tier 1 is Geist, the TransPerfect house face — Geist Bold for headlines, Geist Regular for body. The lettering inside the badge is part of the artwork and is never retyped. " + SJB_DISPLAY_TYPE_NOTE;

/** Supporting type scale (Geist). Sizes are starting points per surface. */
export const SJB_TYPE_SCALE = [
  { role: "Display", weight: 700, web: "56 px", print: "48 pt", signage: "Cap height ≥ 1/50 of viewing distance", leading: "100%", sample: "San Juan Bowl" },
  { role: "Headline", weight: 700, web: "32 px", print: "28 pt", signage: "Cap height ≥ 1/100 of viewing distance", leading: "110%", sample: "Game day in San Juan" },
  { role: "Subhead", weight: 600, web: "20 px", print: "16 pt", signage: "Secondary lines only", leading: "120%", sample: "Kick-off details to follow" },
  { role: "Body", weight: 400, web: "16 px", print: "10 pt", signage: "Not used on signage", leading: "140%", sample: "Supporting copy sits in Geist Regular with comfortable leading." },
  { role: "Label", weight: 600, web: "12 px", print: "7 pt", signage: "Not used on signage", leading: "120%", sample: "GATE · SECTION · ROW" },
] as const;

export const SJB_TYPE_RULES = [
  "For documents, web and Tier 1: Geist only — no script, slab or novelty faces, even for a sports or island feel.",
  "Headlines in Geist Bold, sentence case. Labels may be uppercase with open tracking.",
  "Never set type inside the badge or on its banner; the badge lettering is artwork.",
  "Keep type outside the logo's clear space (1x on every side).",
  SJB_DISPLAY_TYPE_NOTE,
];

/** Suggested share of colour in a layout — guidance, not a measured rule. */
export const SJB_COLOR_PROPORTION = [
  { id: "navy", pct: 60 },
  { id: "white", pct: 25 },
  { id: "sky", pct: 10 },
  { id: "gold", pct: 5 },
] as const;

/** Text/background pairs to check; ratios are computed, not typed. */
export const SJB_PAIRINGS = [
  { fg: "white", bg: "navy" },
  { fg: "gold", bg: "navy" },
  { fg: "sky", bg: "navy" },
  { fg: "navy", bg: "white" },
  { fg: "navy", bg: "gold" },
  { fg: "navy", bg: "sky" },
  { fg: "sky", bg: "white" },
  { fg: "gold", bg: "white" },
] as const;

function lum(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const l = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2];
}

/** WCAG 2.x contrast ratio between two hex colours. */
export function sjbContrast(a: string, b: string) {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

export const SJB_NAMING = [
  { label: "First mention", value: "TransPerfect San Juan Bowl" },
  { label: "After first mention", value: "San Juan Bowl" },
  { label: "Never", value: "Never in public-facing copy: SJB, the TP Bowl, San Juan Classic. 'SJB' is fine in internal file names." },
];


/** The Bowl badge as a kit event lockup, when a kit is for the San Juan Bowl.
 *  The renderer only sees the copy, so the headline naming the Bowl identifies it. */
export function sjbEventLogoFor(eventName: string | null | undefined) {
  if (!eventName || !/san\s*juan\s*bowl/i.test(eventName)) return undefined;
  return { url: logoColorSvg.url, urlDark: logoDarkSvg.url, ratio: 1186.6021 / 1161.699 };
}

/** Bowl colours for kit assets (event-only palette, like NEXT's). */
export function sjbKitTokens() {
  const hex = (id: string) => SJB_COLORS.find((c) => c.id === id)!.hex;
  return { primary: hex("navy"), accent: hex("sky"), surface: "#E6F7FD", ink: hex("navy") };
}

export interface SjbExpressionTier {
  tier: 1 | 2 | 3;
  name: string;
  applications: string[];
  rules: string[];
}

export const SJB_EXPRESSION_TIERS: readonly SjbExpressionTier[] = [
  { tier: 1, name: "Core identity", applications: ["The badge as supplied"], rules: ["Every existing core rule stays exactly as written: clear space, minimum sizes, misuse and single colour."] },
  { tier: 2, name: "Brand system applications", applications: ["Signage", "Stage", "Pennants", "Flags", "Credentials", "Bus windows", "Lanyards"], rules: ["Logo elements (waves, sun, yellow ribbon with star ends, palms, fort, birds) may be extended and interpreted in the logo's own illustration style: flat fills, thick navy outlines, two-tone shading, hard white highlights.", "No gradients, glow or 3D.", "Waves are interpreted and continued from the logo's waves, never stretched, copied, tiled or placed; compositions are symmetric about the centre line.", "Nothing is ever non-proportionally scaled."] },
  { tier: 3, name: "Campaign and merch expression", applications: ["Matchup tees", "Creator Zone", "Tagline treatments", "Billboards", "Screen loops"], rules: ["Designer-led stylisation is allowed: restyled/metallic SAN JUAN BOWL lettering, extruded tagline type, photoreal helmets, players and stadium photography, light effects.", "Tier 3 work is authored or signed off by the designer (TransPerfect); nobody else restyles the badge."] },
];
