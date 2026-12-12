import { describe, expect, it } from 'vitest';
import { SJB_PLAYER_PROFILE_TEMPLATES, SJB_PLAYER_PROFILE_CANVA } from '../sjb-player-profiles';

describe('team player profile templates', () => {
  for (const teamId of ['south-alabama', 'fresno-state'] as const) {
    it(`${teamId} has its own layered feed and Story sources`, () => {
      const rows = SJB_PLAYER_PROFILE_TEMPLATES.filter(t => t.teamId === teamId);
      expect(rows.map(t => [t.format, t.width, t.height])).toEqual([['feed', 1080, 1350], ['story', 1080, 1920]]);
      for (const row of rows) {
        expect(row.source).toContain(`${teamId}-${row.format}-en-1080x${row.height}.pptx`);
        expect(row.blank).toContain(`${teamId}-${row.format}-en-1080x${row.height}-blank.svg`);
        expect(row.example).toContain(`${teamId}-${row.format}-en-1080x${row.height}-example.svg`);
      }
    });
  }
  it('keeps each Canva draft assigned to its own team', () => {
    expect(SJB_PLAYER_PROFILE_CANVA['south-alabama'].url).toBe('https://www.canva.com/d/qov80oUloYguOPZ');
    expect(SJB_PLAYER_PROFILE_CANVA['fresno-state'].url).toBe('https://www.canva.com/d/JK9HHQP06cLoN9B');
  });
});
import { indexedMasterAssets } from '../sjb-asset-index';
import { sjbMasterAssets } from '../sjb-asset-selection';
import { sjbTeamAssets } from '../sjb-team-assets';
describe('withdrawn player profile templates', () => {
  it('never appear in either team page listing, signed in or shared', () => {
    for (const id of ['south-alabama', 'fresno-state'] as const) for (const staff of [true, false]) {
      const rows = sjbTeamAssets(id, indexedMasterAssets(sjbMasterAssets([], []), staff, !staff), staff);
      expect(rows.filter(a => /player-profile/i.test(a.url + a.file) || /Blank SVG|Layered PowerPoint|feed · Sample|story · Sample/.test(a.title))).toEqual([]);
    }
  });
});
