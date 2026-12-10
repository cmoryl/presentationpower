import image from '@/assets/sjb-sonesta-screen/matchup.png.asset.json';
import svg from '@/assets/sjb-sonesta-screen/matchup.svg.asset.json';

/** Sonesta is its own display brief, not a stadium or elevator size. */
export const SJB_SONESTA_SCREEN = {
  id: 'sonesta-screen', title: 'Sonesta hotel · Large screen', updated: '2026-12-10',
  width: 3840, height: 864, format: 'png',
  image: image.url, svg: svg.url, filename: 'sjb-sonesta-screen-matchup-en-3840x864',
  status: 'In progress · Not for release',
  note: 'Screen artwork review using the supplied burst, unchanged dark-ground Bowl badge and supplied team logos. Fresno State left; South Alabama right. Still image only, as requested; no video included. Designer and hotel display approval pending.',
} as const;
