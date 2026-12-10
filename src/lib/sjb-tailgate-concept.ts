import live from '@/assets/sjb-tailgate-concept/live.ai.asset.json';
import cover from '@/assets/sjb-tailgate-concept/sjb-tailgate-concept-cover.jpg.asset.json';
import vip from '@/assets/sjb-tailgate-concept/sjb-tailgate-concept-vip-entrance.jpg.asset.json';
import portal from '@/assets/sjb-tailgate-concept/sjb-tailgate-concept-entrance-portal.jpg.asset.json';
import portalLoc from '@/assets/sjb-tailgate-concept/sjb-tailgate-concept-entrance-portal-location.jpg.asset.json';
import wall from '@/assets/sjb-tailgate-concept/sjb-tailgate-concept-photo-wall.jpg.asset.json';
import wallLoc from '@/assets/sjb-tailgate-concept/sjb-tailgate-concept-photo-wall-location.jpg.asset.json';
import stageCover from '@/assets/sjb-tailgate-concept/sjb-tailgate-concept-stage-cover.jpg.asset.json';
import stage from '@/assets/sjb-tailgate-concept/sjb-tailgate-concept-stage.jpg.asset.json';

/** TransPerfect's running "Rotulación" concept live file for Plaza de la Independencia. Replace the file and pages together as finals arrive. */
export const SJB_TAILGATE_CONCEPT = {
  title: 'Tailgate concept renderings · Rotulación',
  updated: '2026-12-10',
  liveFile: { url: live.url, filename: 'sjb-tailgate-concept-rotulacion-live.ai', label: 'Live Illustrator file · full_new.ai (8 pages)' },
  status: 'Concept · Not for print',
  note: 'TransPerfect concept boards showing each piece in place with people for scale. Page previews are exported unchanged from the live file; sizes shown are the supplied measurements, not printer-confirmed bleed or finishing.',
  pages: [
    { id: 'cover', label: 'Rotulación · Plaza de la Independencia', image: cover.url },
    { id: 'vip-entrance', label: 'VIP entrance · 12 ft portal and 7 ft 6 in × 3 ft barrier', image: vip.url },
    { id: 'entrance-portal', label: 'Stadium entrance portal · 42 × 13 ft WELCOME', image: portal.url },
    { id: 'entrance-portal-location', label: 'Stadium entrance portal · Location', image: portalLoc.url },
    { id: 'photo-wall', label: 'Entry photo-op wall · 20 × 12 ft', image: wall.url },
    { id: 'photo-wall-location', label: 'Entry photo-op wall · Location', image: wallLoc.url },
    { id: 'stage-cover', label: 'Stage', image: stageCover.url },
    { id: 'stage', label: 'Stage · 7 ft badge prop, 20 ft pennants and stage front', image: stage.url },
  ],
} as const;
