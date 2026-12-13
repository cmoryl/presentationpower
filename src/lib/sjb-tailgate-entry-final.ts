// Final Tailgate entry-area print files, supplied by TransPerfect on December 12, 2026
// (built from "full new copy saturday to export.ai", updated 12:25, alignment pass 12:30).
// The only version of the VIP entrance header, barricade cover, stadium entrance portal and entry photo wall
// shown anywhere on the site; earlier reviews, studies and re-layouts stay archived in their own registries
// and storage, unlisted. Files are served byte-for-byte as supplied; PNG previews are RGB renders of each
// PDF cropped to the finished size, for browsing only.
import proof from "@/assets/sjb-tailgate-entry/final/00_Proof-Sheet_all-pieces.png.asset.json";
import zip from "@/assets/sjb-tailgate-entry/final/SJB-Tailgate-Entry-Areas-PRINT.zip.asset.json";
import readme from "@/assets/sjb-tailgate-entry/final/README_Print-Specs.txt.asset.json";
import p01 from "@/assets/sjb-tailgate-entry/final/01_VIP-Entrance-Header_16ft-x-3ft.pdf.asset.json";
import i01 from "@/assets/sjb-tailgate-entry/final/01_VIP-Entrance-Header_16ft-x-3ft.png.asset.json";
import p02 from "@/assets/sjb-tailgate-entry/final/02_Verja-Liviana-Barricade-Cover_7ft6in-x-3ft.pdf.asset.json";
import i02 from "@/assets/sjb-tailgate-entry/final/02_Verja-Liviana-Barricade-Cover_7ft6in-x-3ft.png.asset.json";
import p03 from "@/assets/sjb-tailgate-entry/final/03_Portal-Entrada_ENTRADA-v1_40ft-x-4ft.pdf.asset.json";
import i03 from "@/assets/sjb-tailgate-entry/final/03_Portal-Entrada_ENTRADA-v1_40ft-x-4ft.png.asset.json";
import p04 from "@/assets/sjb-tailgate-entry/final/04_Portal-Entrada_ENTRADA-v2_40ft-x-4ft.pdf.asset.json";
import i04 from "@/assets/sjb-tailgate-entry/final/04_Portal-Entrada_ENTRADA-v2_40ft-x-4ft.png.asset.json";
import p05 from "@/assets/sjb-tailgate-entry/final/05_Entry-Photo-Op-Wall_20ft-x-12ft.pdf.asset.json";
import i05 from "@/assets/sjb-tailgate-entry/final/05_Entry-Photo-Op-Wall_20ft-x-12ft.png.asset.json";

import sceneVipGolden from "@/assets/sjb-tailgate-entry/scenes/SJB-Tailgate-VIP-Entrance_Scene_Golden-hour.jpg.asset.json";
import sceneVipMidday from "@/assets/sjb-tailgate-entry/scenes/SJB-Tailgate-VIP-Entrance_Scene_Midday.jpg.asset.json";
import sceneVipBlue from "@/assets/sjb-tailgate-entry/scenes/SJB-Tailgate-VIP-Entrance_Scene_Blue-hour.jpg.asset.json";
import scenePortalV1 from "@/assets/sjb-tailgate-entry/scenes/SJB-Tailgate-Entrance-Portal_Scene_ENTRADA-v1.jpg.asset.json";
import sceneWallGolden from "@/assets/sjb-tailgate-entry/scenes/SJB-Tailgate-Entry-Photo-Wall_Scene_Golden-hour.jpg.asset.json";
import sceneWallFans from "@/assets/sjb-tailgate-entry/scenes/SJB-Tailgate-Entry-Photo-Wall_Scene_Blue-hour-fans.jpg.asset.json";
import scenePortalV2 from "@/assets/sjb-tailgate-entry/scenes/SJB-Tailgate-Entrance-Portal_Scene_ENTRADA-v2.jpg.asset.json";

import exitPdf from "@/assets/sjb-tailgate-entry/exit/01_VIP-Exit-Header_16ft-x-3ft.pdf.asset.json";
import exitPreview from "@/assets/sjb-tailgate-entry/exit/sjb-tailgate-vip-exit-es-16ft-x-3ft.png.asset.json";

export type SjbTailgateEntryGroup = "vip" | "barrier" | "portal" | "photo-wall";
export interface SjbTailgateEntryFinalPiece {
  id: string; group: SjbTailgateEntryGroup; label: string;
  /** Finished (trim) size in inches, as stated in the supplied print notes. */
  wIn: number; hIn: number;
  /** Bleed set in the supplied file, in inches. */
  bleedIn: number; note: string; pdf: string; image: string; file: string;
}

const piece = (n: string, group: SjbTailgateEntryGroup, label: string, wIn: number, hIn: number, note: string, pdf: { url: string; original_filename: string }, image: { url: string }): SjbTailgateEntryFinalPiece =>
  ({ id: `tailgate-entry-final-${n}`, group, label, wIn, hIn, bleedIn: 1, note, pdf: pdf.url, image: image.url, file: pdf.original_filename });

export const SJB_TAILGATE_ENTRY_FINAL_PIECES: readonly SjbTailgateEntryFinalPiece[] = [
  piece("01", "vip", "01 · VIP entrance header", 192, 36, "Fitted to 3 ft high with the castle centred; each VIP and sun block sits at the ends with equal margins, the right an exact mirror of the left. The sunburst is scaled up evenly so it still reaches the top corners.", p01, i01),
  piece("02", "barrier", "02 · Verja liviana · Barricade cover", 90, 36, "Placed 1:1 from the comp. UPGRADE YOUR GAMEDAY and VIP TICKETS AVAILABLE HERE are each centred in their half.", p02, i02),
  piece("03", "portal", "03 · Portal de entrada al estadio · ENTRADA v1", 480, 48, "Large word. Fitted to 4 ft high with the sky field widened to 40 ft; Bowl logos 13.5 in from each end, burst and ENTRADA on the centre line, burst carried into the top and bottom bleed.", p03, i03),
  piece("04", "portal", "04 · Portal de entrada al estadio · ENTRADA v2", 480, 48, "The 12:25 update. Fitted to 4 ft high with the sky field widened to 40 ft; Bowl logos 13.5 in from each end, burst and ENTRADA on the centre line, burst carried into the top and bottom bleed.", p04, i04),
  piece("05", "photo-wall", "05 · Entry photo-op wall", 240, 144, "Frame set to 12 ft high on a white ground; the Bowl logo sits on the burst's centre line and the burst runs off the panel at the top and bottom, as in the comp.", p05, i05),
];

export const SJB_TAILGATE_ENTRY_FINAL = {
  title: "Tailgate entry areas · Final print files",
  status: "Final print files · December 12",
  updated: "2026-12-12",
  revision: "Alignment pass · December 12, 12:30",
  proof: proof.url,
  proofFile: proof.original_filename,
  zip: zip.url,
  zipFile: zip.original_filename,
  readme: readme.url,
  readmeFile: readme.original_filename,
  provenance: "TransPerfect's own vector art taken 1:1 from the live file (full new copy saturday to export.ai): CMYK only, fonts embedded, nothing traced, redrawn or recoloured, one uniform scale per element. Full-size large-canvas PDFs (UserUnit 10): open in Illustrator or the RIP at 100%. TrimBox is the finished size; bleed is 1 in on every edge; no crop marks.",
} as const;

/** Checks stated in the supplied print notes; they stay open until the vendor answers. */
export const SJB_TAILGATE_ENTRY_FINAL_OPEN_ITEMS = [
  "Vendor to confirm which entrance portal prints: 03 and 04 both read ENTRADA (v1 large word, v2 the 12:25 update), or whether they are the two faces of a double-sided portal.",
  "Vendor to confirm hems, grommets and pole pockets for the entry-area pieces: none are specified, and every file carries 1 in bleed.",
  "Vendor to confirm the photo-op wall's 20 ft × 12 ft is the printed face, not the outside of the truss.",
] as const;

/** December 13 supplement, separate from the issued December 12 ZIP and proof. */
export const SJB_VIP_EXIT_HEADER = {
  ...piece("vip-exit", "vip", "VIP exit header · SALIDA", 192, 36, "Supplied December 13, unchanged. PDF page is 194 × 38 in, including a 1 in allowance around the named 16 × 3 ft finished size. TrimBox is not separately defined; confirm trim and finishing with the printer. Separate download, not included in the December 12 ZIP or proof sheet.", exitPdf, exitPreview),
  updated: "2026-12-13",
} as const;
export function tailgateEntryPieces(group: SjbTailgateEntryGroup) { return [...SJB_TAILGATE_ENTRY_FINAL_PIECES, SJB_VIP_EXIT_HEADER].filter(p => p.group === group); }

/** Pointer paths of the entry-area versions these files replaced; the asset index keeps them out of every listing. */
export const SJB_TAILGATE_ENTRY_SUPERSEDED_PATHS = /sjb-entrances\/vip-header\.|sjb-tailgate-live\/tailgate-live-(?:stadium-header|barrier|photo-wall)\.|sjb-tailgate-reviews\/tailgate-(?:stadium-header-review|barrier-review|photo-wall-study)\.|sjb-tailgate-photo-wall\/|sjb-tailgate-vector-svg-set|sjb-tailgate-entrance-navy-gold/;

/** Realistic event scenes of the entry areas, for visualisation only. The plaza, truss and lighting are
 *  AI-rendered from a to-scale elevation of the supplied sizes; the signs are the final print previews placed
 *  at their own proportions, never stretched (scripts/sjb-tailgate-entry/scene_place.py). */
export const SJB_TAILGATE_ENTRY_SCENES = {
  title: "In the plaza · realistic scenes",
  note: "Visualisation only, not a print file or a site survey. The surroundings, truss and lighting are AI-rendered from the supplied sizes; the signs are the final print files placed at their own proportions. The exact spot, the truss build and the surroundings are illustrative until the vendor confirms them.",
  scenes: [
    { id: "vip-golden-hour", groups: ["vip", "barrier"], pieces: ["01", "02"], label: "VIP entrance · golden hour", spec: "12 ft gate · 16 ft × 3 ft header · 7 ft 6 in × 3 ft barricade covers", image: sceneVipGolden.url, file: sceneVipGolden.original_filename },
    { id: "vip-midday", groups: ["vip", "barrier"], pieces: ["01", "02"], label: "VIP entrance · midday", spec: "12 ft gate · 16 ft × 3 ft header · 7 ft 6 in × 3 ft barricade covers", image: sceneVipMidday.url, file: sceneVipMidday.original_filename },
    { id: "vip-blue-hour", groups: ["vip", "barrier"], pieces: ["01", "02"], label: "VIP entrance · blue hour, crowd arriving", spec: "12 ft gate · 16 ft × 3 ft header · 7 ft 6 in × 3 ft barricade covers", image: sceneVipBlue.url, file: sceneVipBlue.original_filename },
    { id: "portal-v2", groups: ["portal"], pieces: ["04"], label: "Stadium entrance portal · ENTRADA v2", spec: "42 ft × 13 ft structure · 40 ft × 4 ft header", image: scenePortalV2.url, file: scenePortalV2.original_filename },
    { id: "portal-v1", groups: ["portal"], pieces: ["03"], label: "Stadium entrance portal · ENTRADA v1", spec: "42 ft × 13 ft structure · 40 ft × 4 ft header", image: scenePortalV1.url, file: scenePortalV1.original_filename },
    { id: "photo-wall-golden-hour", groups: ["photo-wall"], pieces: ["05"], label: "Entry photo-op wall · golden hour", spec: "20 ft × 12 ft printed face on a freestanding truss frame", image: sceneWallGolden.url, file: sceneWallGolden.original_filename },
    { id: "photo-wall-blue-hour", groups: ["photo-wall"], pieces: ["05"], label: "Entry photo-op wall · blue hour, fans posing", spec: "20 ft × 12 ft printed face on a freestanding truss frame", image: sceneWallFans.url, file: sceneWallFans.original_filename },
  ],
} as const;
export function tailgateEntryScenes(group: SjbTailgateEntryGroup) { return SJB_TAILGATE_ENTRY_SCENES.scenes.filter(scene => (scene.groups as readonly string[]).includes(group)); }
