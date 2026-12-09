import f0svg from '@/assets/sjb-tailgate-live/tailgate-live-stadium-header.svg.asset.json';
import f0pdf from '@/assets/sjb-tailgate-live/tailgate-live-stadium-header.pdf.asset.json';
import f0png from '@/assets/sjb-tailgate-live/tailgate-live-stadium-header.png.asset.json';
import f1svg from '@/assets/sjb-tailgate-live/tailgate-live-barrier.svg.asset.json';
import f1pdf from '@/assets/sjb-tailgate-live/tailgate-live-barrier.pdf.asset.json';
import f1png from '@/assets/sjb-tailgate-live/tailgate-live-barrier.png.asset.json';
import f2svg from '@/assets/sjb-tailgate-live/tailgate-live-stage-strip.svg.asset.json';
import f2pdf from '@/assets/sjb-tailgate-live/tailgate-live-stage-strip.pdf.asset.json';
import f2png from '@/assets/sjb-tailgate-live/tailgate-live-stage-strip.png.asset.json';
import f3svg from '@/assets/sjb-tailgate-live/tailgate-live-stage-pennant.svg.asset.json';
import f3pdf from '@/assets/sjb-tailgate-live/tailgate-live-stage-pennant.pdf.asset.json';
import f3png from '@/assets/sjb-tailgate-live/tailgate-live-stage-pennant.png.asset.json';
import f4svg from '@/assets/sjb-tailgate-live/tailgate-live-stage-front.svg.asset.json';
import f4pdf from '@/assets/sjb-tailgate-live/tailgate-live-stage-front.pdf.asset.json';
import f4png from '@/assets/sjb-tailgate-live/tailgate-live-stage-front.png.asset.json';
import f5svg from '@/assets/sjb-tailgate-live/tailgate-live-stage-badge.svg.asset.json';
import f5pdf from '@/assets/sjb-tailgate-live/tailgate-live-stage-badge.pdf.asset.json';
import f5png from '@/assets/sjb-tailgate-live/tailgate-live-stage-badge.png.asset.json';
import f6svg from '@/assets/sjb-tailgate-live/tailgate-live-photo-wall.svg.asset.json';
import f6pdf from '@/assets/sjb-tailgate-live/tailgate-live-photo-wall.pdf.asset.json';
import f6png from '@/assets/sjb-tailgate-live/tailgate-live-photo-wall.png.asset.json';

/** Current non-stage pieces from TransPerfect's earlier Tailgate banner file. Stage artwork now comes from tailgate-start.ai. */
export const SJB_TAILGATE_LIVE_LAYOUTS = [
  { id: "tailgate-live-stadium-header", label: "Stadium entrance header", wIn: 480, hIn: 48, count: 1, svg: f0svg.url, pdf: f0pdf.url, image: f0png.url },
  { id: "tailgate-live-barrier", label: "Lightweight barrier", wIn: 90, hIn: 36, count: 1, svg: f1svg.url, pdf: f1pdf.url, image: f1png.url },
  { id: "tailgate-live-photo-wall", label: "Entry photo wall · structural-area study", wIn: 240, hIn: 144, count: 1, svg: f6svg.url, pdf: f6pdf.url, image: f6png.url },
] as const;

export const SJB_TAILGATE_SUPERSEDED_NOTE = "Superseded 9 Dec: re-layout of shield and lettering only";

/** Retained for source history; never presented as current stage artwork. */
export const SJB_TAILGATE_SUPERSEDED_LAYOUTS = [
  { id: "tailgate-live-stage-strip", label: "Stage vertical strip", wIn: 20, hIn: 240, count: 4, svg: f2svg.url, pdf: f2pdf.url, image: f2png.url, note: SJB_TAILGATE_SUPERSEDED_NOTE },
  { id: "tailgate-live-stage-pennant", label: "Stage pennant · provisional point", wIn: 84, hIn: 240, count: 2, svg: f3svg.url, pdf: f3pdf.url, image: f3png.url, note: SJB_TAILGATE_SUPERSEDED_NOTE },
  { id: "tailgate-live-stage-front", label: "Tailgate stage lower front", wIn: 384, hIn: 60, count: 1, svg: f4svg.url, pdf: f4pdf.url, image: f4png.url, note: SJB_TAILGATE_SUPERSEDED_NOTE },
  { id: "tailgate-live-stage-badge", label: "Stage badge", wIn: 77.9, hIn: 84, count: 1, svg: f5svg.url, pdf: f5pdf.url, image: f5png.url, note: SJB_TAILGATE_SUPERSEDED_NOTE },
] as const;
