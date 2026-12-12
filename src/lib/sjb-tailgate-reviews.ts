import file0svg from '@/assets/sjb-tailgate-reviews/tailgate-stadium-header-review.svg.asset.json';
import file0pdf from '@/assets/sjb-tailgate-reviews/tailgate-stadium-header-review.pdf.asset.json';
import file0png from '@/assets/sjb-tailgate-reviews/tailgate-stadium-header-review.png.asset.json';
import file1svg from '@/assets/sjb-tailgate-reviews/tailgate-barrier-review.svg.asset.json';
import file1pdf from '@/assets/sjb-tailgate-reviews/tailgate-barrier-review.pdf.asset.json';
import file1png from '@/assets/sjb-tailgate-reviews/tailgate-barrier-review.png.asset.json';
import file2svg from '@/assets/sjb-tailgate-reviews/tailgate-stage-strip-review.svg.asset.json';
import file2pdf from '@/assets/sjb-tailgate-reviews/tailgate-stage-strip-review.pdf.asset.json';
import file2png from '@/assets/sjb-tailgate-reviews/tailgate-stage-strip-review.png.asset.json';
import file3svg from '@/assets/sjb-tailgate-reviews/tailgate-stage-pennant-review.svg.asset.json';
import file3pdf from '@/assets/sjb-tailgate-reviews/tailgate-stage-pennant-review.pdf.asset.json';
import file3png from '@/assets/sjb-tailgate-reviews/tailgate-stage-pennant-review.png.asset.json';
import file4svg from '@/assets/sjb-tailgate-reviews/tailgate-stage-front-review.svg.asset.json';
import file4pdf from '@/assets/sjb-tailgate-reviews/tailgate-stage-front-review.pdf.asset.json';
import file4png from '@/assets/sjb-tailgate-reviews/tailgate-stage-front-review.png.asset.json';
import file5svg from '@/assets/sjb-tailgate-reviews/tailgate-stage-badge-review.svg.asset.json';
import file5pdf from '@/assets/sjb-tailgate-reviews/tailgate-stage-badge-review.pdf.asset.json';
import file5png from '@/assets/sjb-tailgate-reviews/tailgate-stage-badge-review.png.asset.json';
import file6svg from '@/assets/sjb-tailgate-reviews/tailgate-photo-wall-study.svg.asset.json';
import file6pdf from '@/assets/sjb-tailgate-reviews/tailgate-photo-wall-study.pdf.asset.json';
import file6png from '@/assets/sjb-tailgate-reviews/tailgate-photo-wall-study.png.asset.json';
import file7svg from '@/assets/sjb-tailgate-reviews/tailgate-stage-elevation-review-v2.svg.asset.json';
import file7pdf from '@/assets/sjb-tailgate-reviews/tailgate-stage-elevation-review-v2.pdf.asset.json';
import file7png from '@/assets/sjb-tailgate-reviews/tailgate-stage-elevation-review-v2.png.asset.json';

/** Element-made review variations, not issued vendor masters. */
/** Every earlier review, stage pieces included; kept for the archive only. */
export const SJB_TAILGATE_REVIEWS_ARCHIVE = [
  { id: "tailgate-stadium-header-review", label: "Stadium entrance header", wIn: 480, hIn: 48, count: 1, note: "40 \u00d7 4 ft labelled header; structure is separately 42 \u00d7 13 ft.", svg: file0svg.url, pdf: file0pdf.url, image: file0png.url },
  { id: "tailgate-barrier-review", label: "Lightweight barrier", wIn: 90, hIn: 36, count: 1, note: "7 ft 6 in \u00d7 3 ft; copy follows the existing bilingual Tailgate signage.", svg: file1svg.url, pdf: file1pdf.url, image: file1png.url },
  { id: "tailgate-stage-strip-review", label: "Stage vertical strip", wIn: 20, hIn: 240, count: 4, note: "20 in \u00d7 20 ft; four matching placements in the supplied drawing.", svg: file2svg.url, pdf: file2pdf.url, image: file2png.url },
  { id: "tailgate-stage-pennant-review", label: "Stage pennant \u00b7 provisional point", wIn: 84, hIn: 240, count: 2, note: "7 \u00d7 labelled 20 ft envelope. Point is a review shape only; tip inclusion/cut line requires vendor confirmation.", svg: file3svg.url, pdf: file3pdf.url, image: file3png.url },
  { id: "tailgate-stage-front-review", label: "Tailgate stage lower front", wIn: 384, hIn: 60, count: 1, note: "32 \u00d7 5 ft lower front; no artist imagery or performance timing added.", svg: file4svg.url, pdf: file4pdf.url, image: file4png.url },
  { id: "tailgate-stage-badge-review", label: "Stage badge \u00b7 unchanged master", wIn: 84.0, hIn: 84, count: 1, note: "7 ft high with proportional width. Rectangular page is not a die line.", svg: file5svg.url, pdf: file5pdf.url, image: file5png.url },
  { id: "tailgate-photo-wall-study", label: "Entry photo wall \u00b7 structural-area study", wIn: 240, hIn: 144, count: 1, note: "20 \u00d7 12 ft overall-area study only; printed face/opening and finish are not confirmed.", svg: file6svg.url, pdf: file6pdf.url, image: file6png.url },
  { id: "tailgate-stage-elevation-review", label: "Tailgate stage \u00b7 coordinated elevation", wIn: 48, hIn: 30, count: 1, note: "Diagram sheet, 48 \u00d7 30 in. Pieces share scale; screen, gaps and structure unmeasured. Not a vendor layout.", svg: file7svg.url, pdf: file7pdf.url, image: file7png.url },
] as const;
/** Listed reviews: stage pieces left the listings when the final stage print files arrived (December 12). */
export const SJB_TAILGATE_REVIEWS = SJB_TAILGATE_REVIEWS_ARCHIVE.filter(piece => !piece.id.startsWith('tailgate-stage-'));
