import original from '@/assets/sjb-approved-shirt/matchup-tee.ai.asset.json';
import preview from '@/assets/sjb-approved-shirt/preview.png.asset.json';

/** Only this issued design is public; earlier shirt comps remain private. */
export const SJB_APPROVED_SHIRT = {
  approved: '2026-12-08',
  title: 'Approved matchup T-shirt',
  original: original.url,
  preview: preview.url,
  filename: 'san-juan-bowl-approved-matchup-tee.ai',
  note: 'Design approved by TransPerfect on December 8, 2026. Supplied Illustrator artwork preserved unchanged; garment, ink and vendor print checks remain separate.',
} as const;