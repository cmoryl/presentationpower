import southPng from '@/assets/sjb-team-trifold/sjb-print-team-trifold-south-alabama-en-11x8.5in.png.asset.json';
import fresnoPng from '@/assets/sjb-team-trifold/sjb-print-team-trifold-fresno-state-en-11x8.5in.png.asset.json';
import southPreview from '@/assets/sjb-team-trifold/sjb-print-team-trifold-south-alabama-en-preview.jpg.asset.json';
import fresnoPreview from '@/assets/sjb-team-trifold/sjb-print-team-trifold-fresno-state-en-preview.jpg.asset.json';
import pdf from '@/assets/sjb-team-trifold/sjb-print-team-trifold-rosters-stats-en-11x8.5in.pdf.asset.json';
import pptx from '@/assets/sjb-team-trifold/sjb-print-team-trifold-rosters-stats-en-11x8.5in.pptx.asset.json';
import type { SjbTeamId } from './sjb-team-assets';

/**
 * Released team tri-fold (rosters + stats). Pictures and files are unchanged exports of the live Canva
 * master taken on the release date, with export metadata removed. South Alabama is listed first.
 */
export const SJB_TEAM_TRIFOLD = {
  id: 'team-trifold',
  title: 'Team tri-fold · Rosters & stats',
  released: '2026-12-12',
  size: '11 × 8.5 in · US Letter landscape · tri-fold',
  canva: { url: 'https://www.canva.com/d/YKFk0h1REyThkc6', title: 'SJB Tri-Fold · Rosters + Stats · 11x8.5 · LIVE MASTER', pages: 2 },
  pdf: { url: pdf.url, file: 'sjb-print-team-trifold-rosters-stats-en-11x8.5in.pdf', label: 'Both teams · PDF' },
  pptx: { url: pptx.url, file: 'sjb-print-team-trifold-rosters-stats-en-11x8.5in.pptx', label: 'Both teams · Editable PowerPoint' },
  sheets: [
    { team: 'south-alabama', name: 'South Alabama', page: 2, image: southPreview.url, png: southPng.url, file: 'sjb-print-team-trifold-south-alabama-en-11x8.5in.png', width: 3300, height: 2550 },
    { team: 'fresno-state', name: 'Fresno State', page: 1, image: fresnoPreview.url, png: fresnoPng.url, file: 'sjb-print-team-trifold-fresno-state-en-11x8.5in.png', width: 3300, height: 2550 },
  ] satisfies readonly { team: SjbTeamId; name: string; page: number; image: string; png: string; file: string; width: number; height: number }[],
  note: 'Released December 12. Exported unchanged from the live Canva master at 300 dpi; no bleed or crop marks are included.',
} as const;

export function sjbTeamTrifoldSheet(team: SjbTeamId) { return SJB_TEAM_TRIFOLD.sheets.find(sheet => sheet.team === team); }
