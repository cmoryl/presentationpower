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
