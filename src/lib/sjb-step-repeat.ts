import skySvg from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-sky.svg.asset.json';
import skyPdf from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-sky.pdf.asset.json';
import skyJpg from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-sky-preview.jpg.asset.json';
import skyZip from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-sky.zip.asset.json';
import yellowSvg from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-yellow.svg.asset.json';
import yellowPdf from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-yellow.pdf.asset.json';
import yellowJpg from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-yellow-preview.jpg.asset.json';
import yellowZip from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-yellow.zip.asset.json';
import navySvg from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-navy.svg.asset.json';
import navyPdf from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-navy.pdf.asset.json';
import navyJpg from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-navy-preview.jpg.asset.json';
import navyZip from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-navy.zip.asset.json';
import svg from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-v3.svg.asset.json';
import pdf from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-v3.pdf.asset.json';
import preview from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-preview-v3.jpg.asset.json';
import cdm from '@/assets/sjb-step-repeat/sjb-sponsor-casino-del-mar-logo-vector.svg.asset.json';
import zip from '@/assets/sjb-step-repeat/sjb-step-repeat-8x8ft-v3.zip.asset.json';

/** 8 × 8 ft step and repeat (Dec 10, 2026): white ground, 6 × 8 grid of 16 × 12 in cells cycling the Bowl colour
 * badge (8.5 in tall), TransPerfect single-colour black wordmark (12 in wide) and Share.com navy/pink wordmark (10.5 in wide)
 * and Casino del Mar (10.5 in wide; vector redrawn Dec 10 from the supplied 450 px PNG, colours kept), shifted one logo per row so no logo repeats beside itself. Supplied vector logos placed unchanged; no bleed until the printer confirms. */
export const SJB_STEP_REPEAT = {
  sizeLabel: '8 × 8 ft (96 × 96 in)', status: 'In progress · Not for release',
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

/** Colour-ground trials (Dec 10, 2026), same grid as the white version. Logos follow each ground: light blue and yellow use the
 * regular Bowl badge, black TransPerfect, navy/pink Share.com and a navy one-colour Casino del Mar; navy uses the white-outlined
 * Bowl logo, white TransPerfect, supplied cream/pink Share.com and a white one-colour Casino del Mar. Grounds are Bowl master colours. */
export const SJB_STEP_REPEAT_COLOURS = [
  { key: 'sky', name: 'Light blue', preview: skyJpg.url, files: colourFiles('sky', skySvg.url, skyPdf.url, skyJpg.url, skyZip.url) },
  { key: 'yellow', name: 'Yellow', preview: yellowJpg.url, files: colourFiles('yellow', yellowSvg.url, yellowPdf.url, yellowJpg.url, yellowZip.url) },
  { key: 'navy', name: 'Navy', preview: navyJpg.url, files: colourFiles('navy', navySvg.url, navyPdf.url, navyJpg.url, navyZip.url) },
] as const;
