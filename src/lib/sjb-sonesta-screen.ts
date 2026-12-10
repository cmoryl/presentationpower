import previousImage from '@/assets/sjb-sonesta-screen/matchup.png.asset.json';
import previousSvg from '@/assets/sjb-sonesta-screen/matchup.svg.asset.json';
import vsImage from '@/assets/sjb-sonesta-screen/vs-en.png.asset.json';

/** Sonesta is its own display brief, not a stadium or elevator size. */
export const SJB_SONESTA_SCREEN = {
  id: 'sonesta-screen', title: 'Sonesta hotel · Large screen', updated: '2026-12-10',
  width: 3840, height: 864, format: 'png',
  image: vsImage.url, filename: 'sjb-sonesta-screen-vs-en-3840x864',
  canvaId: 'DAHdXoMhC8c', canvaUrl: 'https://www.canva.com/design/DAHdXoMhC8c/view',
  /** Earlier welcome-burst design, kept so issued links keep working. */
  previous: { image: previousImage.url, svg: previousSvg.url, filename: 'sjb-sonesta-screen-matchup-en-3840x864' },
  svg: previousSvg.url,
  status: 'In progress · Not for release',
  note: 'VS screen in the current Side-by-Side team-matchup social look: Fresno State cardinal left, South Alabama navy jaguar print right, gold VS on a navy panel, unchanged dark-ground Bowl badge and supplied team logos — no player photos. Still image only; no video. Designer and hotel display approval pending.',
} as const;
