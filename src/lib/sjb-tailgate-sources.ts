import { SJB_TAILGATE_STAGE_SOURCE, SJB_TAILGATE_STAGE_PACKAGE } from './sjb-tailgate-stage';
import { SJB_TAILGATE_LIVE_LAYOUTS } from './sjb-tailgate-live-layouts';
import { SJB_TAILGATE_LIVE_FILE, SJB_TAILGATE_WHITE_BANNER, SJB_FOOTBALL_WAYFINDING, SJB_REGISTRATION_TABLE_WRAPS } from './sjb-event-signs';
import { SJB_VIP_HEADER } from './sjb-entrances';
import { SJB_TAILGATE_ENTRANCE_BANNER as EB } from './sjb-tailgate-entrance-banner';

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
  { id: EB.id, title: EB.title, image: EB.image, format: 'SVG', url: EB.svg, filename: `${EB.filename}.svg`, note: `${EB.status}. ${EB.note}` },
  { id: 'stage-original', title: 'Stage · Supplied Illustrator original', image: SJB_TAILGATE_STAGE_PACKAGE.elevation, format: 'AI', url: SJB_TAILGATE_STAGE_SOURCE.url, filename: 'tailgate-start.ai', note: 'Unchanged original, not a rebuilt master of the latest review sets.' },
  { id: 'banner-original', title: SJB_TAILGATE_LIVE_FILE.title, image: SJB_TAILGATE_LIVE_FILE.png, format: 'AI', url: SJB_TAILGATE_LIVE_FILE.ai, filename: 'tailgate_start2.ai', note: 'Unchanged native Illustrator source.' },
  ...SJB_TAILGATE_LIVE_LAYOUTS.map(piece => ({ id: piece.id, title: piece.label, image: piece.image, format: 'SVG' as const, url: piece.svg, filename: `${piece.id}.svg`, note: `${piece.wIn} × ${piece.hIn} in · Existing editable artwork; print face and finishing remain unconfirmed.` })),
  { id: SJB_VIP_HEADER.id, title: SJB_VIP_HEADER.label, image: SJB_VIP_HEADER.image, format: 'SVG', url: SJB_VIP_HEADER.svg, filename: 'sjb-vip-header-navy-en-es-192x36in-review.svg', note: 'In progress · Not for release. Editable SVG, not a native Illustrator master.' },
  { id: 'white-banner', title: SJB_TAILGATE_WHITE_BANNER.title, image: SJB_TAILGATE_WHITE_BANNER.png, format: 'SVG', url: SJB_TAILGATE_WHITE_BANNER.svg, filename: `${SJB_TAILGATE_WHITE_BANNER.file}.svg`, note: 'Test review · Not for print release. Original dark banner retained separately.' },
  ...[...SJB_FOOTBALL_WAYFINDING, ...SJB_REGISTRATION_TABLE_WRAPS.filter(piece => piece.supplied)].map(piece => ({ id: piece.file, title: piece.title, image: piece.png, format: 'PDF' as const, url: piece.pdf, filename: `${piece.file}.pdf`, note: 'Supplied PDF only · Native Illustrator source not supplied; editability has not been verified.' })),
  ...SJB_REGISTRATION_TABLE_WRAPS.filter(piece => !piece.supplied).map(piece => ({ id: piece.file, title: piece.title, image: piece.png, format: 'SVG' as const, url: piece.svg, filename: `${piece.file}.svg`, note: '30 × 30 in · In progress · Not for release. Editable vector SVG with outlined supplied lettering; not a native AI master. Bleed and finishing unconfirmed.' })),
];