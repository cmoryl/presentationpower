import svg from '@/assets/sjb-tailgate-entrance/sjb-tailgate-entrance-navy-gold-en-es-480x48in-review.svg.asset.json';
import pdf from '@/assets/sjb-tailgate-entrance/sjb-tailgate-entrance-navy-gold-en-es-480x48in-review.pdf.asset.json';
import png from '@/assets/sjb-tailgate-entrance/sjb-tailgate-entrance-navy-gold-en-es-480x48in-review.png.asset.json';
import zip from '@/assets/sjb-tailgate-entrance/sjb-tailgate-entrance-navy-gold-en-es-480x48in-review.zip.asset.json';
import { SJB_TAILGATE_DIMENSIONS } from './sjb-tailgate-dimensions';

export const SJB_TAILGATE_ENTRANCE_BANNER = {
  id: 'tailgate-entrance-designed-banner',
  label: 'TAILGATE/PORTÓN · Navy and gold entrance banner',
  title: 'TAILGATE/PORTÓN · Navy and gold entrance banner',
  wIn: SJB_TAILGATE_DIMENSIONS.stadiumEntry.headerWidthIn,
  hIn: SJB_TAILGATE_DIMENSIONS.stadiumEntry.headerHeightIn,
  updated: '2026-12-10', tier: 2, scale: '1:10',
  status: 'In progress · Not for release',
  svg: svg.url, pdf: pdf.url, image: png.url, zip: zip.url,
  filename: 'sjb-tailgate-entrance-navy-gold-en-es-480x48in-review',
  note: '40 × 4 ft entrance header, 1:10 working file (48 × 4.8 in). Symmetric navy/gold vector texture and hard gold lettering offset, with the original Bowl logos unchanged at both ends. TAILGATE/PORTÓN is live Squada One text on its own layer; edit both the face and offset text together. No embedded pictures, gradients or glow. Editable SVG opens in Illustrator; this is not a native AI master. Earlier supplied header remains unchanged. Bleed, finishing and printer proof require confirmation.',
} as const;