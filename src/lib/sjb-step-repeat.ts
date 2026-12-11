import skySvg from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-sky-grid-b.svg.asset.json';
import skyPdf from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-sky-grid-b.pdf.asset.json';
import skyJpg from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-sky-grid-b-preview.jpg.asset.json';
import skyZip from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-sky-grid-b.zip.asset.json';
import yellowSvg from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-yellow-grid-b.svg.asset.json';
import yellowPdf from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-yellow-grid-b.pdf.asset.json';
import yellowJpg from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-yellow-grid-b-preview.jpg.asset.json';
import yellowZip from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-yellow-grid-b.zip.asset.json';
import navySvg from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-navy-grid-b.svg.asset.json';
import navyPdf from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-navy-grid-b.pdf.asset.json';
import navyJpg from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-navy-grid-b-preview.jpg.asset.json';
import navyZip from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-navy-grid-b.zip.asset.json';
import svg from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-white-grid-b.svg.asset.json';
import pdf from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-white-grid-b.pdf.asset.json';
import preview from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-white-grid-b-preview.jpg.asset.json';
import cdm from '@/assets/sjb-step-repeat/sjb-sponsor-casino-del-mar-logo-vector.svg.asset.json';
import zip from '@/assets/sjb-step-repeat/grid-b/sjb-step-repeat-8x8ft-white-grid-b.zip.asset.json';

/** December 11: team chose Option B straight 6 × 6 checkerboard as the main set (earlier Scatter v7/v9 kept under More logo patterns); was scatter pattern with 2.5 in minimum logo clear space (v4/v5 files kept).
 * share.com, no box: white ground = navy letters + pink dot; yellow = navy letters (v7); sky = all-white TP/CDM/share.com letters, Bowl badge full colour (v9); navy = official white letters (team choice Dec 11).
 * 96 × 96 inches, no bleed until printer confirmation; not a production approval. */
export const SJB_STEP_REPEAT = {
  sizeLabel: '8 × 8 ft (96 × 96 in)', canvaUrl: 'https://www.canva.com/d/aWDqyiTsh2u0eQu', status: 'In progress · Not for release',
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
 * White/sky/yellow Canva files re-imported from v7 (Dec 11); navy stays the v5 import (logo unchanged). */
export const SJB_STEP_REPEAT_COLOURS = [
  { key: 'sky', canvaUrl: 'https://www.canva.com/d/wnHUPgwDeD2Hez9', name: 'Light blue', preview: skyJpg.url, files: colourFiles('sky', skySvg.url, skyPdf.url, skyJpg.url, skyZip.url) },
  { key: 'yellow', canvaUrl: 'https://www.canva.com/d/LcQ288kPjiHtQy3', name: 'Yellow', preview: yellowJpg.url, files: colourFiles('yellow', yellowSvg.url, yellowPdf.url, yellowJpg.url, yellowZip.url) },
  { key: 'navy', canvaUrl: 'https://www.canva.com/d/GPxCSUtU8Fi0wx6', name: 'Navy', preview: navyJpg.url, files: colourFiles('navy', navySvg.url, navyPdf.url, navyJpg.url, navyZip.url) },
] as const;
