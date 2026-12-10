import original from '@/assets/sjb-approved-shirt/final-full.ai.asset.json';
import preview from '@/assets/sjb-approved-shirt/final-full-preview.png.asset.json';

/** Only this issued design is public; earlier shirt comps remain private. */
export const SJB_APPROVED_SHIRT = {
  approved: '2026-12-10',
  title: 'Final matchup T-shirt',
  original: original.url,
  preview: preview.url,
  filename: 'sjb-apparel-matchup-final-en-12x10p8in.ai',
  note: 'Final design supplied by TransPerfect on December 10, 2026. Original Illustrator artwork preserved unchanged; garment, ink and vendor print checks remain separate.',
} as const;