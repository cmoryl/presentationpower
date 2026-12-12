import { SJB_FOOTBALL_WAYFINDING, SJB_REGISTRATION_TABLE_WRAPS } from './sjb-event-signs';

export interface SjbTailgateSource {
  id: string;
  title: string;
  image: string;
  format: 'AI' | 'SVG' | 'PDF';
  url: string;
  filename: string;
  note: string;
}

/** Only sources already offered by Tailgate and its curated designer handoff. */
export const SJB_TAILGATE_SOURCES: readonly SjbTailgateSource[] = [
  ...[...SJB_FOOTBALL_WAYFINDING, ...SJB_REGISTRATION_TABLE_WRAPS.filter(piece => piece.supplied)].map(piece => ({ id: piece.file, title: piece.title, image: piece.png, format: 'PDF' as const, url: piece.pdf, filename: `${piece.file}.pdf`, note: 'Supplied PDF only · Native Illustrator source not supplied; editability has not been verified.' })),
  ...SJB_REGISTRATION_TABLE_WRAPS.filter(piece => !piece.supplied).map(piece => ({ id: piece.file, title: piece.title, image: piece.png, format: 'SVG' as const, url: piece.svg, filename: `${piece.file}.svg`, note: '30 × 30 in · Released December 12. Editable vector SVG with outlined supplied lettering; not a native AI master. Bleed and finishing set with the printer.' })),
];