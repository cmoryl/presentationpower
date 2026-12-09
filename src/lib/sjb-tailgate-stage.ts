import elevation from "@/assets/sjb-tailgate-stage/tailgate-stage-elevation.png.asset.json";
import combinedPdf from "@/assets/sjb-tailgate-stage/SJB-Tailgate-Stage-Live-Layouts.pdf.asset.json";
import packageZip from "@/assets/sjb-tailgate-stage/SJB-Tailgate-Stage-Live-Layouts.zip.asset.json";
import sourceAi from "@/assets/sjb-tailgate-stage/tailgate-start.ai.asset.json";
import readme from "@/assets/sjb-tailgate-stage/README.txt.asset.json";
import sourceManifest from "@/assets/sjb-tailgate-stage/manifest.json.asset.json";

import outerLeftSvg from "@/assets/sjb-tailgate-stage/tailgate-stage-strip-outer-left.svg.asset.json";
import outerLeftPdf from "@/assets/sjb-tailgate-stage/tailgate-stage-strip-outer-left.pdf.asset.json";
import outerLeftPng from "@/assets/sjb-tailgate-stage/tailgate-stage-strip-outer-left.png.asset.json";
import outerRightSvg from "@/assets/sjb-tailgate-stage/tailgate-stage-strip-outer-right.svg.asset.json";
import outerRightPdf from "@/assets/sjb-tailgate-stage/tailgate-stage-strip-outer-right.pdf.asset.json";
import outerRightPng from "@/assets/sjb-tailgate-stage/tailgate-stage-strip-outer-right.png.asset.json";
import innerLeftSvg from "@/assets/sjb-tailgate-stage/tailgate-stage-strip-inner-left.svg.asset.json";
import innerLeftPdf from "@/assets/sjb-tailgate-stage/tailgate-stage-strip-inner-left.pdf.asset.json";
import innerLeftPng from "@/assets/sjb-tailgate-stage/tailgate-stage-strip-inner-left.png.asset.json";
import innerRightSvg from "@/assets/sjb-tailgate-stage/tailgate-stage-strip-inner-right.svg.asset.json";
import innerRightPdf from "@/assets/sjb-tailgate-stage/tailgate-stage-strip-inner-right.pdf.asset.json";
import innerRightPng from "@/assets/sjb-tailgate-stage/tailgate-stage-strip-inner-right.png.asset.json";
import pennantLeftSvg from "@/assets/sjb-tailgate-stage/tailgate-stage-pennant-left.svg.asset.json";
import pennantLeftPdf from "@/assets/sjb-tailgate-stage/tailgate-stage-pennant-left.pdf.asset.json";
import pennantLeftPng from "@/assets/sjb-tailgate-stage/tailgate-stage-pennant-left.png.asset.json";
import pennantRightSvg from "@/assets/sjb-tailgate-stage/tailgate-stage-pennant-right.svg.asset.json";
import pennantRightPdf from "@/assets/sjb-tailgate-stage/tailgate-stage-pennant-right.pdf.asset.json";
import pennantRightPng from "@/assets/sjb-tailgate-stage/tailgate-stage-pennant-right.png.asset.json";
import frontSvg from "@/assets/sjb-tailgate-stage/tailgate-stage-front.svg.asset.json";
import frontPdf from "@/assets/sjb-tailgate-stage/tailgate-stage-front.pdf.asset.json";
import frontPng from "@/assets/sjb-tailgate-stage/tailgate-stage-front.png.asset.json";
import badgeSvg from "@/assets/sjb-tailgate-stage/tailgate-stage-badge.svg.asset.json";
import badgePdf from "@/assets/sjb-tailgate-stage/tailgate-stage-badge.pdf.asset.json";
import badgePng from "@/assets/sjb-tailgate-stage/tailgate-stage-badge.png.asset.json";

export const SJB_TAILGATE_STAGE_SOURCE = {
  label: "Chris's live Illustrator file (tailgate-start.ai)",
  url: sourceAi.url,
  updated: "2026-12-09",
} as const;

export const SJB_TAILGATE_STAGE_PACKAGE = {
  elevation: elevation.url,
  combinedPdf: combinedPdf.url,
  zip: packageZip.url,
  readme: readme.url,
  manifest: sourceManifest.url,
} as const;

/** Exact supplied manifest notes and dimensions; native AI operators were not redrawn or recoloured. */
export const SJB_TAILGATE_STAGE_PIECES = [
  { id: "tailgate-stage-strip-outer-left", group: "strips", label: "Stage strip · outer left (navy TRANSPERFECT)", wIn: 20, hIn: 240, note: "stage mock-up, far-left strip; art 175 in tall at 20 in wide, ground extended 65 in at the foot", svg: outerLeftSvg.url, pdf: outerLeftPdf.url, image: outerLeftPng.url },
  { id: "tailgate-stage-strip-outer-right", group: "strips", label: "Stage strip · outer right (navy TRANSPERFECT)", wIn: 20, hIn: 240, note: "stage mock-up, far-right strip; art 165 in tall at 20 in wide, ground extended 75 in at the foot", svg: outerRightSvg.url, pdf: outerRightPdf.url, image: outerRightPng.url },
  { id: "tailgate-stage-strip-inner-left", group: "strips", label: "Stage strip · inner left (sky SAN JUAN BOWL)", wIn: 20, hIn: 240, note: "stage mock-up, inner-left strip; art 140 in tall at 20 in wide, ground extended 100 in at the foot", svg: innerLeftSvg.url, pdf: innerLeftPdf.url, image: innerLeftPng.url },
  { id: "tailgate-stage-strip-inner-right", group: "strips", label: "Stage strip · inner right (sky SAN JUAN BOWL)", wIn: 20, hIn: 240, note: "stage mock-up, inner-right strip; art 140 in tall at 20 in wide, ground extended 100 in at the foot", svg: innerRightSvg.url, pdf: innerRightPdf.url, image: innerRightPng.url },
  { id: "tailgate-stage-pennant-left", group: "pennants", label: "Stage pennant · left (7 × 20 ft incl. point)", wIn: 84, hIn: 240, note: "pennant concept (navy, gold keyline); plain navy band shortened 29.3 in so the point lands at 20 ft", svg: pennantLeftSvg.url, pdf: pennantLeftPdf.url, image: pennantLeftPng.url },
  { id: "tailgate-stage-pennant-right", group: "pennants", label: "Stage pennant · right (7 × 20 ft incl. point)", wIn: 84, hIn: 240, note: "pennant concept (navy, gold keyline); plain navy band shortened 29.3 in so the point lands at 20 ft", svg: pennantRightSvg.url, pdf: pennantRightPdf.url, image: pennantRightPng.url },
  { id: "tailgate-stage-front", group: "front", label: "Stage lower front · 32 × 5 ft", wIn: 384, hIn: 60, note: "stage mock-up bottom row (badge, SJB panels, sun-and-waves lockup) at one uniform scale on white", svg: frontSvg.url, pdf: frontPdf.url, image: frontPng.url },
  { id: "tailgate-stage-badge", group: "badge", label: "Stage badge · 7 ft high", wIn: 86.33, hIn: 84, note: "badge from the stage mock-up header, die-cut, no ground", svg: badgeSvg.url, pdf: badgePdf.url, image: badgePng.url },
] as const;

export const SJB_TAILGATE_STAGE_GROUPS = [
  { id: "strips", title: "Stage strips", count: 4 },
  { id: "pennants", title: "Stage pennants", count: 2 },
  { id: "front", title: "Lower front", count: 1 },
  { id: "badge", title: "Badge", count: 1 },
] as const;

export const SJB_TAILGATE_STAGE_PROVENANCE = "Built December 9 from Chris's tailgate-start.ai. Off-artboard native Illustrator data was copied operator-for-operator into 1:1 CMYK vector PDFs: paths, CMYK fills/strokes, clip groups and compound paths. Nothing traced, redrawn or recoloured; one uniform scale per piece, with flat grounds extended or a plain band shortened rather than stretched. SVG and PNG files are RGB previews.";

export const SJB_TAILGATE_STAGE_OPEN_ITEMS = [
  "No bleed or safe zone yet; the vendor specification is unknown.",
  "Pennant 20 ft is assumed to include the point.",
  "Lower-front ground is white as in Chris's file.",
  "Both pennants use the first navy concept; a second navy version and a sky/white version remain in the source file.",
] as const;
