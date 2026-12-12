import { describe, expect, it } from 'vitest';
import { SJB_TEAM_TRIFOLD, sjbTeamTrifoldSheet } from '../sjb-team-trifold';
import { SJB_WORKSTREAMS } from '../sjb-workstreams';
import { indexedMasterAssets } from '../sjb-asset-index';
import { sjbMasterAssets } from '../sjb-asset-selection';
import { sjbTeamAssets } from '../sjb-team-assets';

describe('released team tri-fold', () => {
  it('is recorded as released on December 12 with its live Canva file and no VOID renders', () => {
    const work = SJB_WORKSTREAMS.find(w => w.id === 'team-trifold');
    expect(work).toMatchObject({ status: 'released', updated: '2026-12-12', liveFile: { url: 'https://www.canva.com/d/YKFk0h1REyThkc6' } });
    expect(work?.previews?.some(p => /void|private:/i.test(`${p.label} ${p.url}`))).toBe(false);
  });
  it('lists South Alabama first and gives each team its own sheet', () => {
    expect(SJB_TEAM_TRIFOLD.sheets.map(s => s.team)).toEqual(['south-alabama', 'fresno-state']);
    expect(sjbTeamTrifoldSheet('south-alabama')?.file).toContain('south-alabama');
    expect(sjbTeamTrifoldSheet('fresno-state')?.file).toContain('fresno-state');
  });
  it('offers each team sheet to signed-out and share visitors on that team page only', () => {
    const shared = indexedMasterAssets(sjbMasterAssets([], []), false, true);
    for (const [team, other] of [['south-alabama', 'fresno-state'], ['fresno-state', 'south-alabama']] as const) {
      const ids = sjbTeamAssets(team, shared, false).map(a => a.id);
      expect(ids).toContain(`team-trifold-${team}`);
      expect(ids).not.toContain(`team-trifold-${other}`);
    }
  });
});
