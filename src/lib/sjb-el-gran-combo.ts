import photo1 from "@/assets/sjb-el-gran-combo/photo-1.jpg.asset.json";
import photo2 from "@/assets/sjb-el-gran-combo/photo-2.jpg.asset.json";
import logo from "@/assets/sjb-el-gran-combo/official-logo.png.asset.json";
import illustration from "@/assets/sjb-el-gran-combo/rafael-ithier.png.asset.json";
import instructions from "@/assets/sjb-el-gran-combo/official-instructions.pdf.asset.json";
import phosphate from "@/assets/sjb-el-gran-combo/phosphate-fixed-solid.ttf.asset.json";
import avantGarde from "@/assets/sjb-el-gran-combo/avant-garde-medium.otf.asset.json";
import originals from "@/assets/sjb-el-gran-combo/originals.zip.asset.json";
import socialEn from "@/assets/sjb-el-gran-combo/canva/social-1.png.asset.json";
import socialEs from "@/assets/sjb-el-gran-combo/canva/social-2.png.asset.json";
import compactEn from "@/assets/sjb-el-gran-combo/canva/840-720-1.png.asset.json";
import compactEs from "@/assets/sjb-el-gran-combo/canva/840-720-2.png.asset.json";
import largeEn from "@/assets/sjb-el-gran-combo/canva/1472-1280-1.png.asset.json";
import largeEs from "@/assets/sjb-el-gran-combo/canva/1472-1280-2.png.asset.json";
import dateStrip from "@/assets/sjb-el-gran-combo/canva/date-strip-2.png.asset.json";
import screen from "@/assets/sjb-el-gran-combo/canva/screen-1.png.asset.json";
import type { SjbProductionVisual } from "./sjb-production-visuals";

/** User-confirmed context only; the artist package contains no show schedule or stage plan. */
export const SJB_EL_GRAN_COMBO = {
  artist: "El Gran Combo de Puerto Rico",
  phase: "Pre-game",
  area: "Tailgate stage area",
  contextSource: "User-provided performance context",
  startTime: null,
  duration: null,
  sourceArchive: "1ADMATS_2026_EGC.zip",
  instructionsUrl: instructions.url,
  originalsUrl: originals.url,
  originalsDownload: "el-gran-combo-2026-originals.zip",
  missingFiles: ["Red editable PSD", "Green editable PSD"],
} as const;

export interface SjbArtistUsageRule {
  id: string;
  title: string;
  sourcePages: readonly number[];
  items: readonly string[];
}

/** English extraction of the supplied Spanish PDF. Artist restrictions add to Bowl governance. */
export const SJB_EL_GRAN_COMBO_POLICY = {
  modificationsAllowed: false,
  photoOverlaysAllowed: false,
  illustrationPosition: "right-of-logo",
  illustrationFacing: "towards-logo",
  fontSubstitutionAllowed: false,
  approvalAuthority: "EGC, Corp.",
  approvalRequired: true,
  promotionApproval: "not-recorded",
} as const;

export const SJB_EL_GRAN_COMBO_RULES: readonly SjbArtistUsageRule[] = [
  { id: "originals", title: "Preserve every supplied original", sourcePages: [1], items: [
    "Images, logos and artwork must not be altered under any circumstances.",
    "Use materials exactly as supplied: no changes to colours, composition, proportions or graphic elements.",
  ] },
  { id: "illustration", title: "Don Rafael Ithier illustration", sourcePages: [1, 2], items: [
    "Keep its original position, to the right of the El Gran Combo logo and facing towards that logo.",
    "Do not crop the image, relocate elements, or apply effects, filters or visual changes.",
  ] },
  { id: "photos", title: "Official photographs", sourcePages: [2], items: [
    "Use photographs in their original form without editing or alteration.",
    "No filters, colour changes, retouching or overlays.",
  ] },
  { id: "fonts", title: "Artist promotion typography", sourcePages: [2], items: [
    "Use only the included fonts for the artist’s promotional artwork; keep them unchanged, without substitution or modification.",
    "This requirement applies to artist promotion, not the supporting typography of this internal reference page.",
  ] },
  { id: "versions", title: "Editable artwork versions", sourcePages: [2, 3], items: [
    "The instructions describe official red and green editable PSD versions; select a supplied version without modifications.",
    "Neither PSD nor the ADMATs folder is present in this archive. Obtain the original versions from the artist team; do not recreate them.",
  ] },
  { id: "approval", title: "Mandatory artist approval", sourcePages: [3, 4], items: [
    "Every promotion must be approved by EGC, Corp. These are mandatory 2026 artist guidelines; non-compliance may affect approval.",
    "No approval of a Bowl promotion is recorded in this package. Artist approval is additional to TransPerfect’s Bowl design authorship or sign-off.",
  ] },
];

export const SJB_EL_GRAN_COMBO_CONTACTS = [
  { label: "Artist team", email: "correograncombo@gmail.com" },
  { label: "Graphic artist · Lexter", email: "lexter@nivelesproductions.com" },
  { label: "Graphic artist · Christian", email: "christian@nivelesproductions.com" },
] as const;

export interface SjbArtistVisual extends SjbProductionVisual {
  width: number;
  height: number;
}

export const SJB_EL_GRAN_COMBO_PHOTOS: readonly SjbArtistVisual[] = [
  { label: "Official group photo · 1", image: photo1.url, download: "EGC 2026 1.jpg", width: 4240, height: 2832, source: "Supplied artist original · 4240 × 2832 px · Unchanged JPG" },
  { label: "Official group photo · 2", image: photo2.url, download: "EGC 2026 2.jpg", width: 4240, height: 2832, source: "Supplied artist original · 4240 × 2832 px · Unchanged JPG" },
];

export const SJB_EL_GRAN_COMBO_LOGO: SjbArtistVisual = { label: "Official El Gran Combo logo", image: logo.url, download: "LOGO EGC.png", width: 1023, height: 839, source: "Supplied artist original · 1023 × 839 px · Unchanged PNG; dark viewing ground is not part of the file" };
export const SJB_EL_GRAN_COMBO_ILLUSTRATION: SjbArtistVisual = { label: "Don Rafael Ithier · Official illustration", image: illustration.url, download: "Ilustracion Rafael Ithier.PNG", width: 1254, height: 1254, source: "Supplied artist original · 1254 × 1254 px · Unchanged PNG; separate file preview, not an assembled promotion" };

export const SJB_EL_GRAN_COMBO_FONTS = [
  { label: "Phosphate Fixed Solid", url: phosphate.url, download: "Phosphate_Fixed_Solid.ttf", format: "TTF" },
  { label: "ITC Avant Garde Gothic Medium", url: avantGarde.url, download: "ITC Avant Garde Gothic Medium.otf", format: "OTF" },
] as const;

/** Live saved Canva documents checked December 4; links do not establish artist approval. */
export interface SjbArtistCanvaDesign {
  id: string;
  label: string;
  detail: string;
  url: string;
  layout: "standard" | "wide";
  previews: readonly (SjbArtistVisual & { page: number })[];
}

export const SJB_EL_GRAN_COMBO_CANVA: readonly SjbArtistCanvaDesign[] = [
  { id: "DAHcrvCO2xU", label: "El Gran Combo · Social post", detail: "English and Spanish · 2 pages", url: "https://www.canva.com/d/675jGVYBeae2YT8", layout: "standard", previews: [
    { page: 1, label: "Social post · English", image: socialEn.url, download: "el-gran-combo-social-en.png", width: 1080, height: 1080, source: "Saved Canva artwork · Page 1 · 1080 × 1080 px · December 4 snapshot" },
    { page: 2, label: "Social post · Spanish", image: socialEs.url, download: "el-gran-combo-social-es.png", width: 1080, height: 1080, source: "Saved Canva artwork · Page 2 · 1080 × 1080 px · December 4 snapshot" },
  ] },
  { id: "DAHcyktT4bA", label: "El Gran Combo · 840 × 720 px", detail: "English and Spanish · 2 pages", url: "https://www.canva.com/d/e4DdDlVqyZJnmcP", layout: "standard", previews: [
    { page: 1, label: "840 × 720 · English", image: compactEn.url, download: "el-gran-combo-840-720-en.png", width: 840, height: 720, source: "Saved Canva artwork · Page 1 · 840 × 720 px · December 4 snapshot" },
    { page: 2, label: "840 × 720 · Spanish", image: compactEs.url, download: "el-gran-combo-840-720-es.png", width: 840, height: 720, source: "Saved Canva artwork · Page 2 · 840 × 720 px · December 4 snapshot" },
  ] },
  { id: "DAHcyt-6Qy4", label: "El Gran Combo · 1472 × 1280 px", detail: "English and Spanish · 2 pages", url: "https://www.canva.com/d/q4egkhtlWAH1Pc5", layout: "standard", previews: [
    { page: 1, label: "1472 × 1280 · English", image: largeEn.url, download: "el-gran-combo-1472-1280-en.png", width: 1472, height: 1280, source: "Saved Canva artwork · Page 1 · 1472 × 1280 px · December 4 snapshot" },
    { page: 2, label: "1472 × 1280 · Spanish", image: largeEs.url, download: "el-gran-combo-1472-1280-es.png", width: 1472, height: 1280, source: "Saved Canva artwork · Page 2 · 1472 × 1280 px · December 4 snapshot" },
  ] },
  { id: "DAHctmHxKwc", label: "El Gran Combo · Date strip", detail: "Pre-game artwork on page 2 · Game artwork on page 1", url: "https://www.canva.com/d/tCW5rLpRZ6_dSKx", layout: "wide", previews: [
    { page: 2, label: "Date strip · Spanish pre-game artwork", image: dateStrip.url, download: "el-gran-combo-date-strip-es.png", width: 1280, height: 200, source: "Saved Canva artwork · Page 2 only · 1280 × 200 px · December 4 snapshot" },
  ] },
  { id: "DAHct7mfcRU", label: "El Gran Combo · Large-screen animation", detail: "Spanish pre-game artwork · 1 page", url: "https://www.canva.com/d/OL2dtDbOrBpktNU", layout: "wide", previews: [
    { page: 1, label: "Large-screen animation · Static Spanish reference", image: screen.url, download: "el-gran-combo-large-screen-static-es.png", width: 3840, height: 960, source: "Saved Canva artwork · Static PNG, not animation playback · 3840 × 960 px · December 4 snapshot" },
  ] },
];

/** Display-format artwork only; reuse saved artist previews without adding the social square. */
export const SJB_EL_GRAN_COMBO_BILLBOARDS = SJB_EL_GRAN_COMBO_CANVA.filter((design) =>
  ["DAHcyktT4bA", "DAHcyt-6Qy4", "DAHctmHxKwc", "DAHct7mfcRU"].includes(design.id),
);