import skySvg from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-sky-v5.svg.asset.json';
import skyPdf from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-sky-v5.pdf.asset.json';
import skyJpg from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-sky-v5-preview.jpg.asset.json';
import skyZip from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-sky-v5.zip.asset.json';
import yellowSvg from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-yellow-v5.svg.asset.json';
import yellowPdf from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-yellow-v5.pdf.asset.json';
import yellowJpg from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-yellow-v5-preview.jpg.asset.json';
import yellowZip from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-yellow-v5.zip.asset.json';
import navySvg from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-navy-v5.svg.asset.json';
import navyPdf from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-navy-v5.pdf.asset.json';
import navyJpg from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-navy-v5-preview.jpg.asset.json';
import navyZip from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-navy-v5.zip.asset.json';
import svg from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-white-v5.svg.asset.json';
import pdf from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-white-v5.pdf.asset.json';
import preview from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-white-v5-preview.jpg.asset.json';
import cdm from '@/assets/sjb-step-repeat/sjb-sponsor-casino-del-mar-logo-vector.svg.asset.json';
import zip from '@/assets/sjb-step-repeat/v5/sjb-step-repeat-8x8ft-white-v5.zip.asset.json';

/** December 11 v5: scatter pattern with 2.5 in minimum logo clear space (v4 files kept); unchanged official share.com website vector.
 * Light grounds use separate navy contrast plates; original logos and earlier files remain intact.
 * 96 × 96 inches, no bleed until printer confirmation; not a production approval. */
export const SJB_STEP_REPEAT = {
  sizeLabel: '8 × 8 ft (96 × 96 in)', canvaUrl: 'https://www.canva.com/d/b8N4sF-cO1MdLdk', status: 'In progress · Not for release',
  preview: preview.url,
  files: [
    { label: 'Vector SVG · 1:1 at 96 × 96 in', url: svg.url, file: 'sjb-step-repeat-8x8ft.svg' },
    { label: 'Print PDF · 96 × 96 in', url: pdf.url, file: 'sjb-step-repeat-8x8ft.pdf' },
    { label: 'Preview JPG · 4800 px', url: preview.url, file: 'sjb-step-repeat-8x8ft-preview.jpg' },
    { label: 'Casino del Mar logo · vector SVG', url: cdm.url, file: 'casino-del-mar-logo.svg' },
    { label: 'All files · ZIP', url: zip.url, file: 'sjb-step-repeat-8x8ft.zip' },
  ],
} as const;

const colourFiles = (k: string, svg: string, pdf: string, jpg: string, zip: string) => [
  { label: 'Vector SVG · 96 × 96 in', url: svg, file: `sjb-step-repeat-8x8ft-${k}.svg` },
  { label: 'Print PDF', url: pdf, file: `sjb-step-repeat-8x8ft-${k}.pdf` },
  { label: 'Preview JPG', url: jpg, file: `sjb-step-repeat-8x8ft-${k}-preview.jpg` },
  { label: 'ZIP', url: zip, file: `sjb-step-repeat-8x8ft-${k}.zip` },
];

/** Live Canva files are the v5 PDF imports: logos movable, logo artwork placed unchanged.
 * Same v5 scatter placements across all four grounds. Official cream/pink share.com
 * vector is unchanged; white, sky and yellow have separate navy contrast plates. */
export const SJB_STEP_REPEAT_COLOURS = [
  { key: 'sky', canvaUrl: 'https://www.canva.com/d/GOYOa0plUsnLa_C', name: 'Light blue', preview: skyJpg.url, files: colourFiles('sky', skySvg.url, skyPdf.url, skyJpg.url, skyZip.url) },
  { key: 'yellow', canvaUrl: 'https://www.canva.com/d/WwInVHuR29qOHFi', name: 'Yellow', preview: yellowJpg.url, files: colourFiles('yellow', yellowSvg.url, yellowPdf.url, yellowJpg.url, yellowZip.url) },
  { key: 'navy', canvaUrl: 'https://www.canva.com/d/yAoBiC4HW9ELqoy', name: 'Navy', preview: navyJpg.url, files: colourFiles('navy', navySvg.url, navyPdf.url, navyJpg.url, navyZip.url) },
] as const;
