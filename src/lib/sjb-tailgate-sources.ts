import { SJB_TAILGATE_LIVE_FILE, SJB_TAILGATE_WHITE_BANNER, SJB_FOOTBALL_WAYFINDING, SJB_REGISTRATION_TABLE_WRAPS } from './sjb-event-signs';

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
  { id: 'banner-original', title: SJB_TAILGATE_LIVE_FILE.title, image: SJB_TAILGATE_LIVE_FILE.png, format: 'AI', url: SJB_TAILGATE_LIVE_FILE.ai, filename: 'tailgate_start2.ai', note: 'Unchanged native Illustrator source.' },
  { id: 'white-banner', title: SJB_TAILGATE_WHITE_BANNER.title, image: SJB_TAILGATE_WHITE_BANNER.png, format: 'SVG', url: SJB_TAILGATE_WHITE_BANNER.svg, filename: `${SJB_TAILGATE_WHITE_BANNER.file}.svg`, note: 'Test review · Not for print release. Original dark banner retained separately.' },
  ...[...SJB_FOOTBALL_WAYFINDING, ...SJB_REGISTRATION_TABLE_WRAPS.filter(piece => piece.supplied)].map(piece => ({ id: piece.file, title: piece.title, image: piece.png, format: 'PDF' as const, url: piece.pdf, filename: `${piece.file}.pdf`, note: 'Supplied PDF only · Native Illustrator source not supplied; editability has not been verified.' })),
  ...SJB_REGISTRATION_TABLE_WRAPS.filter(piece => !piece.supplied).map(piece => ({ id: piece.file, title: piece.title, image: piece.png, format: 'SVG' as const, url: piece.svg, filename: `${piece.file}.svg`, note: '30 × 30 in · In progress · Not for release. Editable vector SVG with outlined supplied lettering; not a native AI master. Bleed and finishing unconfirmed.' })),
];