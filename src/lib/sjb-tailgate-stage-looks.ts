import { SJB_TAILGATE_STAGE_PACKAGE, SJB_TAILGATE_STAGE_PIECES, SJB_TAILGATE_STAGE_PROVENANCE } from "./sjb-tailgate-stage";
export interface TailgateStagePiece { id: string; label: string; group: string; wIn: number; hIn: number; note: string; pdf: string; image: string }
export interface TailgateStageLook { id: "a" | "b" | "c"; label: string; status: "Current" | "Test look, not approved"; note: string; pieces: readonly TailgateStagePiece[]; elevation: string; combinedPdf: string; zip: string; filename: string }
export function stageLookFromSearch(search: string): "a" | "b" | "c" { const value = new URLSearchParams(search).get("stageLook"); return value === "b" || value === "c" ? value : "a"; }
import b0pdf from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-pennant-left-b.pdf.asset.json";
import b0png from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-pennant-left-b.png.asset.json";
import b1pdf from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-pennant-right-b.pdf.asset.json";
import b1png from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-pennant-right-b.png.asset.json";
import b2pdf from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-strip-outer-left-b.pdf.asset.json";
import b2png from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-strip-outer-left-b.png.asset.json";
import b3pdf from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-strip-outer-right-b.pdf.asset.json";
import b3png from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-strip-outer-right-b.png.asset.json";
import b4pdf from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-strip-inner-left-b.pdf.asset.json";
import b4png from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-strip-inner-left-b.png.asset.json";
import b5pdf from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-strip-inner-right-b.pdf.asset.json";
import b5png from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-strip-inner-right-b.png.asset.json";
import b6pdf from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-front-b.pdf.asset.json";
import b6png from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-front-b.png.asset.json";
import b7pdf from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-badge-b.pdf.asset.json";
import b7png from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-badge-b.png.asset.json";
import belevation from "@/assets/sjb-tailgate-stage/look-b/tailgate-stage-elevation-b.png.asset.json";
import bcombinedPdf from "@/assets/sjb-tailgate-stage/look-b/SJB-Tailgate-Stage-Test-Look-B.pdf.asset.json";
import bzip from "@/assets/sjb-tailgate-stage/look-b/SJB-Tailgate-Stage-Test-Look-B.zip.asset.json";
const B_PIECES: readonly TailgateStagePiece[] = [
  { ...{"id": "tailgate-stage-pennant-left-b", "label": "Stage pennant · left (7 x 20 ft incl. point) · test look B", "wIn": 84.0, "hIn": 240.0, "note": "pennant concept (navy, gold keyline); plain navy band shortened 29.3 in so the point lands at 20 ft; test look B adds palm blades and football swoosh (Dec 3 comp motifs) in the plain band", "group": "pennants"}, pdf: b0pdf.url, image: b0png.url },
  { ...{"id": "tailgate-stage-pennant-right-b", "label": "Stage pennant · right (7 x 20 ft incl. point) · test look B", "wIn": 84.0, "hIn": 240.0, "note": "pennant concept (navy, gold keyline); plain navy band shortened 29.3 in so the point lands at 20 ft; test look B adds palm blades and football swoosh (Dec 3 comp motifs) in the plain band", "group": "pennants"}, pdf: b1pdf.url, image: b1png.url },
  { ...{"id": "tailgate-stage-strip-outer-left-b", "label": "Stage strip · outer left (navy TRANSPERFECT) · test look B", "wIn": 20.0, "hIn": 240.0, "note": "stage mock-up, far-left strip; art 175 in tall at 20 in wide, ground extended 65 in at the foot; test look B foot: palm blades, swoosh, football", "group": "strips"}, pdf: b2pdf.url, image: b2png.url },
  { ...{"id": "tailgate-stage-strip-outer-right-b", "label": "Stage strip · outer right (navy TRANSPERFECT) · test look B", "wIn": 20.0, "hIn": 240.0, "note": "stage mock-up, far-right strip; art 165 in tall at 20 in wide, ground extended 75 in at the foot; test look B foot: palm blades, swoosh, football", "group": "strips"}, pdf: b3pdf.url, image: b3png.url },
  { ...{"id": "tailgate-stage-strip-inner-left-b", "label": "Stage strip · inner left (sky SAN JUAN BOWL) · test look B", "wIn": 20.0, "hIn": 240.0, "note": "stage mock-up, inner-left strip; art 140 in tall at 20 in wide, ground extended 100 in at the foot; test look B foot: navy wedge, yellow/white stripes, palm blades, football", "group": "strips"}, pdf: b4pdf.url, image: b4png.url },
  { ...{"id": "tailgate-stage-strip-inner-right-b", "label": "Stage strip · inner right (sky SAN JUAN BOWL) · test look B", "wIn": 20.0, "hIn": 240.0, "note": "stage mock-up, inner-right strip; art 140 in tall at 20 in wide, ground extended 100 in at the foot; test look B foot: navy wedge, yellow/white stripes, palm blades, football", "group": "strips"}, pdf: b5pdf.url, image: b5png.url },
  { ...{"id": "tailgate-stage-front-b", "label": "Stage lower front · 32 x 5 ft · test look B", "wIn": 384.0, "hIn": 60.0, "note": "test look B: navy ground, star and chevrons at the ends, yellow fields with halftone and football laces after the Dec 3 comps; centre sun-and-waves lockup from tailgate-start.ai", "group": "front"}, pdf: b6pdf.url, image: b6png.url },
  { ...{"id": "tailgate-stage-badge-b", "label": "Stage badge · 7 ft high", "wIn": 86.33, "hIn": 84.0, "note": "badge from the stage mock-up header, die-cut, no ground", "group": "badge"}, pdf: b7pdf.url, image: b7png.url },
];
import c0pdf from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-strip-outer-left-c.pdf.asset.json";
import c0png from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-strip-outer-left-c.png.asset.json";
import c1pdf from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-strip-outer-right-c.pdf.asset.json";
import c1png from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-strip-outer-right-c.png.asset.json";
import c2pdf from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-strip-inner-left-c.pdf.asset.json";
import c2png from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-strip-inner-left-c.png.asset.json";
import c3pdf from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-strip-inner-right-c.pdf.asset.json";
import c3png from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-strip-inner-right-c.png.asset.json";
import c4pdf from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-pennant-left-c.pdf.asset.json";
import c4png from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-pennant-left-c.png.asset.json";
import c5pdf from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-pennant-right-c.pdf.asset.json";
import c5png from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-pennant-right-c.png.asset.json";
import c6pdf from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-badge-c.pdf.asset.json";
import c6png from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-badge-c.png.asset.json";
import c7pdf from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-front-c.pdf.asset.json";
import c7png from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-front-c.png.asset.json";
import celevation from "@/assets/sjb-tailgate-stage/look-c/tailgate-stage-elevation-c.png.asset.json";
import ccombinedPdf from "@/assets/sjb-tailgate-stage/look-c/SJB-Tailgate-Stage-Version-C.pdf.asset.json";
import czip from "@/assets/sjb-tailgate-stage/look-c/SJB-Tailgate-Stage-Version-C.zip.asset.json";
const C_PIECES: readonly TailgateStagePiece[] = [
  { ...{"id": "tailgate-stage-strip-outer-left-c", "label": "Stage strip · outer left · version C (yellow TRANSPERFECT)", "wIn": 20.0, "hIn": 240.0, "note": "from the yellow/sky TRANSPERFECT vertical banner concept; top 31 in and foot 23 in sections at one scale, lettering re-set at 14 in wide (135 in tall), ground extended between", "group": "strips"}, pdf: c0pdf.url, image: c0png.url },
  { ...{"id": "tailgate-stage-strip-outer-right-c", "label": "Stage strip · outer right · version C (yellow TRANSPERFECT)", "wIn": 20.0, "hIn": 240.0, "note": "from the yellow/sky TRANSPERFECT vertical banner concept; top 31 in and foot 23 in sections at one scale, lettering re-set at 14 in wide (135 in tall), ground extended between", "group": "strips"}, pdf: c1pdf.url, image: c1png.url },
  { ...{"id": "tailgate-stage-strip-inner-left-c", "label": "Stage strip · inner left · version C (navy/yellow SAN JUAN BOWL)", "wIn": 20.0, "hIn": 240.0, "note": "from the navy/yellow SAN JUAN BOWL vertical banner concept; top 40 in and foot 26 in sections at one scale, lettering re-set at 14 in wide (151 in tall), ground extended between", "group": "strips"}, pdf: c2pdf.url, image: c2png.url },
  { ...{"id": "tailgate-stage-strip-inner-right-c", "label": "Stage strip · inner right · version C (navy/yellow SAN JUAN BOWL)", "wIn": 20.0, "hIn": 240.0, "note": "from the navy/yellow SAN JUAN BOWL vertical banner concept; top 40 in and foot 26 in sections at one scale, lettering re-set at 14 in wide (151 in tall), ground extended between", "group": "strips"}, pdf: c3pdf.url, image: c3png.url },
  { ...{"id": "tailgate-stage-pennant-left-c", "label": "Stage pennant · left · version C (sky/white)", "wIn": 84.0, "hIn": 240.0, "note": "sky/white pennant concept; plain sky band shortened 26.5 in so the point lands at 20 ft; wave tips beyond the pennant edge are trimmed", "group": "pennants"}, pdf: c4pdf.url, image: c4png.url },
  { ...{"id": "tailgate-stage-pennant-right-c", "label": "Stage pennant · right · version C (sky/white)", "wIn": 84.0, "hIn": 240.0, "note": "sky/white pennant concept; plain sky band shortened 26.5 in so the point lands at 20 ft; wave tips beyond the pennant edge are trimmed", "group": "pennants"}, pdf: c5pdf.url, image: c5png.url },
  { ...{"id": "tailgate-stage-badge-c", "label": "Stage badge · 7 ft high", "wIn": 86.33, "hIn": 84.0, "note": "badge from the stage mock-up header, die-cut, no ground", "group": "badge"}, pdf: c6pdf.url, image: c6png.url },
  { ...{"id": "tailgate-stage-front-c", "label": "Stage lower front · 32 × 5 ft · version C (TAILGATE/PORTÓN artboard)", "wIn": 384, "hIn": 60, "note": "From TransPerfect's TAILGATE/PORTÓN artboard at 60 in high, widened to 32 ft by extending the plain navy either side of the lettering. Description from the supplied front_c.py; this piece is omitted from the supplied manifest.", "group": "front"}, pdf: c7pdf.url, image: c7png.url },
];
export const SJB_TAILGATE_STAGE_LOOKS: readonly TailgateStageLook[] = [
 { id: "a", label: "TransPerfect's stage layout", status: "Current", note: SJB_TAILGATE_STAGE_PROVENANCE, pieces: SJB_TAILGATE_STAGE_PIECES, ...SJB_TAILGATE_STAGE_PACKAGE, filename: "SJB-Tailgate-Stage-Live-Layouts" },
 { id: "b", label: "Comp motifs test", status: "Test look, not approved", note: "TransPerfect's A pieces with new flat-vector Dec 3 comp motifs in the logo palette; a new lower-front composition centres his sun-and-waves lockup. Test looks under review; not current artwork.", pieces: B_PIECES, elevation: belevation.url, combinedPdf: bcombinedPdf.url, zip: bzip.url, filename: "SJB-Tailgate-Stage-Test-Look-B" },
 { id: "c", label: "Live-file concepts test", status: "Test look, not approved", note: "Other concepts from tailgate-start.ai: yellow/sky outer strips, navy/yellow inner strips, sky/white pennants and TAILGATE/PORTÓN lower front, with the same badge. Test looks under review; not current artwork.", pieces: C_PIECES, elevation: celevation.url, combinedPdf: ccombinedPdf.url, zip: czip.url, filename: "SJB-Tailgate-Stage-Version-C" },
];
