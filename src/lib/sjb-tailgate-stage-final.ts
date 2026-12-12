// Final Tailgate stage print files, supplied by TransPerfect on December 12, 2026 (built from "stage sat.ai").
// The only stage version shown anywhere on the site; earlier A/B/C looks, working templates and re-layouts
// stay archived in their own registries and storage, unlisted. Files are served byte-for-byte as supplied;
// PNG previews are RGB renders of each PDF for browsing only.
import proof from "@/assets/sjb-tailgate-stage/final/00_Proof-Sheet_all-pieces.png.asset.json";
import zip from "@/assets/sjb-tailgate-stage/final/SJB-Tailgate-Stage-PRINT.zip.asset.json";
import readme from "@/assets/sjb-tailgate-stage/final/README_Print-Specs.txt.asset.json";
import sceneGolden from "@/assets/sjb-tailgate-stage/scenes/SJB-Tailgate-Stage_Scene_Golden-hour.jpg.asset.json";
import sceneBlue from "@/assets/sjb-tailgate-stage/scenes/SJB-Tailgate-Stage_Scene_Blue-hour.jpg.asset.json";
import sceneMidday from "@/assets/sjb-tailgate-stage/scenes/SJB-Tailgate-Stage_Scene_Midday.jpg.asset.json";
import ps01 from "@/assets/sjb-tailgate-stage/scenes/SJB-Tailgate-Stage_Piece-Scene_01_Strip-Outer-TRANSPERFECT_Golden-hour.jpg.asset.json";
import ps02 from "@/assets/sjb-tailgate-stage/scenes/SJB-Tailgate-Stage_Piece-Scene_02_Strip-Inner-SJB-sky_Blue-hour.jpg.asset.json";
import ps05 from "@/assets/sjb-tailgate-stage/scenes/SJB-Tailgate-Stage_Piece-Scene_05_Pennant-South-Alabama_Midday.jpg.asset.json";
import ps06 from "@/assets/sjb-tailgate-stage/scenes/SJB-Tailgate-Stage_Piece-Scene_06_Pennant-Fresno-State_Golden-hour.jpg.asset.json";
import ps07 from "@/assets/sjb-tailgate-stage/scenes/SJB-Tailgate-Stage_Piece-Scene_07_Lower-Front_Afternoon.jpg.asset.json";
import ps08 from "@/assets/sjb-tailgate-stage/scenes/SJB-Tailgate-Stage_Piece-Scene_08_Top-Badge_Daylight.jpg.asset.json";
import p01 from "@/assets/sjb-tailgate-stage/final/01_Strip-Outer-LEFT_TRANSPERFECT_20in-x-20ft.pdf.asset.json";
import i01 from "@/assets/sjb-tailgate-stage/final/01_Strip-Outer-LEFT_TRANSPERFECT_20in-x-20ft.png.asset.json";
import p02 from "@/assets/sjb-tailgate-stage/final/02_Strip-Inner-LEFT_SJB-sky_20in-x-20ft.pdf.asset.json";
import i02 from "@/assets/sjb-tailgate-stage/final/02_Strip-Inner-LEFT_SJB-sky_20in-x-20ft.png.asset.json";
import p03 from "@/assets/sjb-tailgate-stage/final/03_Strip-Inner-RIGHT_SJB-sky_20in-x-20ft.pdf.asset.json";
import i03 from "@/assets/sjb-tailgate-stage/final/03_Strip-Inner-RIGHT_SJB-sky_20in-x-20ft.png.asset.json";
import p04 from "@/assets/sjb-tailgate-stage/final/04_Strip-Outer-RIGHT_TRANSPERFECT_20in-x-20ft.pdf.asset.json";
import i04 from "@/assets/sjb-tailgate-stage/final/04_Strip-Outer-RIGHT_TRANSPERFECT_20in-x-20ft.png.asset.json";
import p05 from "@/assets/sjb-tailgate-stage/final/05_Pennant-LEFT_South-Alabama_7ft-x-20ft.pdf.asset.json";
import i05 from "@/assets/sjb-tailgate-stage/final/05_Pennant-LEFT_South-Alabama_7ft-x-20ft.png.asset.json";
import p06 from "@/assets/sjb-tailgate-stage/final/06_Pennant-RIGHT_Fresno-State_7ft-x-20ft.pdf.asset.json";
import i06 from "@/assets/sjb-tailgate-stage/final/06_Pennant-RIGHT_Fresno-State_7ft-x-20ft.png.asset.json";
import p07 from "@/assets/sjb-tailgate-stage/final/07_Lower-Front_32ft-x-5ft.pdf.asset.json";
import i07 from "@/assets/sjb-tailgate-stage/final/07_Lower-Front_32ft-x-5ft.png.asset.json";
import p08 from "@/assets/sjb-tailgate-stage/final/08_Top-Badge_7ft-high-die-cut.pdf.asset.json";
import i08 from "@/assets/sjb-tailgate-stage/final/08_Top-Badge_7ft-high-die-cut.png.asset.json";

export interface SjbTailgateStageFinalPiece {
  id: string; group: "strips" | "pennants" | "front" | "badge"; label: string;
  /** Finished (trim) size in inches, as stated in the supplied print notes. */
  wIn: number; hIn: number;
  /** Bleed set in the supplied file, in inches. */
  bleedIn: number; dieCut: boolean; note: string; pdf: string; image: string; file: string;
}

const piece = (n: string, group: SjbTailgateStageFinalPiece["group"], label: string, wIn: number, hIn: number, bleedIn: number, dieCut: boolean, note: string, pdf: { url: string; original_filename: string }, image: { url: string }): SjbTailgateStageFinalPiece =>
  ({ id: `tailgate-stage-final-${n}`, group, label, wIn, hIn, bleedIn, dieCut, note, pdf: pdf.url, image: image.url, file: pdf.original_filename });

export const SJB_TAILGATE_STAGE_FINAL_PIECES: readonly SjbTailgateStageFinalPiece[] = [
  piece("01", "strips", "01 · Strip · outer left · TRANSPERFECT (navy)", 20, 240, 1, false, "Scaled to 20 in wide; plain navy added evenly between logo, lettering and burst to reach 20 ft.", p01, i01),
  piece("02", "strips", "02 · Strip · inner left · San Juan Bowl (sky)", 20, 240, 1, false, "Scaled to 20 in wide, lined up to the top of the cap; the sky field runs on at the foot.", p02, i02),
  piece("03", "strips", "03 · Strip · inner right · San Juan Bowl (sky)", 20, 240, 1, false, "Scaled to 20 in wide, lined up to the top of the cap; the sky field runs on at the foot.", p03, i03),
  piece("04", "strips", "04 · Strip · outer right · TRANSPERFECT (navy)", 20, 240, 1, false, "Scaled to 20 in wide; plain navy added evenly between logo, lettering and burst to reach 20 ft.", p04, i04),
  piece("05", "pennants", "05 · Pennant · left · South Alabama", 84, 240, 1, true, "Scaled to 7 ft wide; plain navy taken out of the two plain bands to reach 20 ft overall. Die-cut with a CutContour line; team name is live text with the font embedded.", p05, i05),
  piece("06", "pennants", "06 · Pennant · right · Fresno State", 84, 240, 1, true, "Scaled to 7 ft wide; plain navy taken out of the two plain bands to reach 20 ft overall. Die-cut with a CutContour line; team name is live text with the font embedded.", p06, i06),
  piece("07", "front", "07 · Lower front", 384, 60, 1, false, "Scaled to 5 ft high with the Bowl logo on the centre line; yellow field widened to 32 ft, burst carried into the top and bottom bleed.", p07, i07),
  piece("08", "badge", "08 · Top badge · die-cut", 85.8, 84, 0.5, true, "The vector logo from the comp, scaled to 7 ft high. Die-cut with a CutContour line.", p08, i08),
];

export const SJB_TAILGATE_STAGE_FINAL = {
  title: "Tailgate stage · Final print files",
  status: "Final print files · December 12",
  updated: "2026-12-12",
  revision: "Rev 2 · alignment pass · December 12, 10:55",
  proof: proof.url,
  proofFile: proof.original_filename,
  zip: zip.url,
  zipFile: zip.original_filename,
  readme: readme.url,
  readmeFile: readme.original_filename,
  provenance: "TransPerfect's own vector art taken 1:1 from the live comp file (stage sat.ai): CMYK, nothing traced, redrawn or recoloured, one uniform scale per piece. Full-size large-canvas PDFs (UserUnit 10): open in Illustrator or the RIP at 100%. TrimBox is the finished size; no crop marks.",
} as const;

/** Checks stated in the supplied print notes; they stay open until the vendor answers. */
export const SJB_TAILGATE_STAGE_FINAL_OPEN_ITEMS = [
  "Vendor to confirm pennant and lower-front sizes: the comp is not drawn to scale for them, and these files follow the labelled 7 ft × 20 ft and 32 ft × 5 ft. A 7 ft pennant would fill the gap between the posts and a 20 ft pennant would reach the ground.",
  "Vendor to confirm bleed and hem or pole-pocket allowances: the files carry 1 in bleed (0.5 in on the badge); ½ in per edge was the allowance confirmed on December 9.",
] as const;

/** Realistic event scenes of the stage, for visualisation only. The surroundings (plaza, truss, lighting) are
 *  AI-rendered; the eight pieces are the final print previews placed at one common scale taken from the
 *  32 ft lower front, so the four strips and both pennants are each 20 ft long (scripts/sjb-tailgate-stage/scene_place.py). */
export const SJB_TAILGATE_STAGE_SCENES = {
  title: "Stage in the plaza · realistic scenes",
  note: "Visualisation only, not a print file or a site survey. The plaza, truss and lighting are AI-rendered; the banners are the final print files placed to scale: four strips 20 in × 20 ft, two pennants 7 ft × 20 ft, lower front 32 ft × 5 ft, badge 7 ft high. The stage structure itself is illustrative until the vendor confirms the build.",
  /** Feet. Every hung piece shares this length in the scenes. */
  hungLengthFt: 20,
  scenes: [
    { id: "golden-hour", label: "Golden hour · front view", image: sceneGolden.url, file: sceneGolden.original_filename },
    { id: "blue-hour", label: "Blue hour · front view, stage lights on", image: sceneBlue.url, file: sceneBlue.original_filename },
    { id: "midday", label: "Midday · front view", image: sceneMidday.url, file: sceneMidday.original_filename },
  ],
} as const;

/** One realistic scene per stage piece (the left and right strips share a design, so each pair shares a scene).
 *  Visualisation only: the surroundings are AI-rendered from a to-scale drawing of that part of the stage and the
 *  final print preview is placed on it at its own proportions (scripts/sjb-tailgate-stage/scene_piece_place.py). */
export const SJB_TAILGATE_STAGE_PIECE_SCENES = {
  title: "Each piece in place · realistic scenes",
  note: "Visualisation only, not a print file or a site survey. Each picture shows one final print file on its own part of the stage, placed at its finished proportions and never stretched. The truss, plaza, people and lighting are AI-rendered, and the stage structure is illustrative until the vendor confirms the build.",
  scenes: [
    { id: "strip-outer", shape: "portrait", pieces: ["tailgate-stage-final-01", "tailgate-stage-final-04"], label: "Outer strips 01 and 04 · TRANSPERFECT (navy) · 20 in × 20 ft · golden hour", image: ps01.url, file: ps01.original_filename },
    { id: "strip-inner", shape: "portrait", pieces: ["tailgate-stage-final-02", "tailgate-stage-final-03"], label: "Inner strips 02 and 03 · San Juan Bowl (sky) · 20 in × 20 ft · blue hour", image: ps02.url, file: ps02.original_filename },
    { id: "pennant-south-alabama", shape: "portrait", pieces: ["tailgate-stage-final-05"], label: "Pennant 05 · South Alabama · 7 ft × 20 ft · midday", image: ps05.url, file: ps05.original_filename },
    { id: "pennant-fresno-state", shape: "portrait", pieces: ["tailgate-stage-final-06"], label: "Pennant 06 · Fresno State · 7 ft × 20 ft · golden hour", image: ps06.url, file: ps06.original_filename },
    { id: "lower-front", shape: "wide", pieces: ["tailgate-stage-final-07"], label: "Lower front 07 · 32 ft × 5 ft · afternoon", image: ps07.url, file: ps07.original_filename },
    { id: "top-badge", shape: "wide", pieces: ["tailgate-stage-final-08"], label: "Top badge 08 · 7 ft high, die-cut · daylight", image: ps08.url, file: ps08.original_filename },
  ],
} as const;
