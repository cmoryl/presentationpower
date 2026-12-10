import vector from '@/assets/sjb-brand-burst/sjb-burst.svg.asset.json';
import transparent from '@/assets/sjb-brand-burst/sjb-burst-transparent.png.asset.json';
import onNavy from '@/assets/sjb-brand-burst/sjb-burst-on-navy.png.asset.json';

/**
 * Reusable Bowl graphic device: the comic-style burst supplied December 10, 2026.
 * The published vector keeps every drawn shape but carries no embedded provenance record.
 */
export const SJB_BURST = {
  id: 'brand-burst',
  supplied: '2026-12-10',
  title: 'Comic burst · Reusable graphic device',
  svgUrl: vector.url,
  transparentPng: transparent.url,
  onNavyPng: onNavy.url,
  preview: transparent.url,
  filename: 'sjb-burst.svg',
  width: 1448,
  height: 1086,
  layers: ['White #FAFAFA', 'Yellow #FDCC00', 'Navy #061E46', 'Sky blue #18A5F0', 'Sky-blue halftone dots'],
  note: 'Reusable comic-style burst supplied by TransPerfect on December 10, 2026. Editable vector with transparent background and four colour layers plus halftone dots; the embedded provenance record was removed from the published copy. A graphic device, not a logo: approved marks, clear space and colour rules are unchanged, and no campaign or print approval is implied.',
} as const;
