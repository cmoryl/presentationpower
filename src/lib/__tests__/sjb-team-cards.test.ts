import { describe, expect, it } from 'vitest';
import { SJB_PLAYER_CARD_TEMPLATES, SJB_PLAYER_SOCIAL_BANNERS, SJB_TEAM_CARD_ASSETS, SJB_TEAM_CARD_CANVA, SJB_TEAM_CARD_ORDER, sjbPlayerKey } from '../sjb-team-cards';
import { SJB_ASSET_INDEX, indexedMasterAssets } from '../sjb-asset-index';
import { sjbMasterAssets } from '../sjb-asset-selection';
import { sjbTeamAssets } from '../sjb-team-assets';

describe('team player cards and social banners', () => {
  it('lists South Alabama first and gives each team its own live Canva file', () => {
    expect(SJB_TEAM_CARD_ORDER).toEqual(['south-alabama', 'fresno-state']);
    expect(SJB_TEAM_CARD_CANVA['south-alabama']).toBe('https://www.canva.com/d/-BfJcPs2JJpBXt9');
    expect(SJB_TEAM_CARD_CANVA['fresno-state']).toBe('https://www.canva.com/d/cU8d4q4M5QgRRfD');
  });
  for (const [teamId, slug] of [['south-alabama', 'southalabama'], ['fresno-state', 'fresnostate']] as const) {
    it(`${teamId} has Feed, Square and Story cards under their supplied names`, () => {
      const rows = SJB_PLAYER_CARD_TEMPLATES.filter(t => t.teamId === teamId);
      expect(rows.map(t => [t.ratio, t.width, t.height])).toEqual([['4:5', 1080, 1350], ['1:1', 1080, 1080], ['9:16', 1080, 1920]]);
      for (const t of rows) {
        expect(t.file).toBe(`sjb-team-${slug}-playercard-${t.format.toLowerCase()}-en-${t.width}x${t.height}.jpg`);
        expect(t.image.endsWith(t.file)).toBe(true);
        expect(t.canvaUrl).toBe(SJB_TEAM_CARD_CANVA[teamId]);
      }
    });
  }
  it('has #4 Bishop Davenport, QB for South Alabama and four Fresno State players in the supplied order', () => {
    const [p, ...rest] = SJB_PLAYER_SOCIAL_BANNERS['south-alabama'];
    expect(rest).toHaveLength(16);
    expect(rest.every(r => r.review?.includes('without a player photo'))).toBe(true);
    expect([p?.number, p?.name, p?.position]).toEqual([4, 'Bishop Davenport', 'QB']);
    expect(p?.squareImg.file).toBe('sjb-team-southalabama-socialbanner-04-davenport-square-en-1080x1080.jpg');
    expect(p?.storyImg.file).toBe('sjb-team-southalabama-socialbanner-04-davenport-story-en-1080x1920.jpg');
    const fresno = SJB_PLAYER_SOCIAL_BANNERS['fresno-state'];
    expect(fresno.map(f => [f.number, f.name, f.position])).toEqual([[7, 'Jayden Mandal', 'QB'], [5, 'Josiah Freeman', 'WR'], [6, 'Bryson Donelson', 'RB'], [11, 'Dylan Hampsten', 'DL'], [2, 'Rayshon Luke', 'RB'], [0, 'Ezekiel Avit', 'WR'], [87, 'Jake Appleget', 'TE'], [5, 'Simeon Harris', 'NKL'], [3, 'Khristian Martin', 'QB'], [1, 'Jahlil McClain', 'WR'], [1, "K'vion Thunderbird", 'LB'], [24, 'Julius Gillick', 'RB'], [27, 'Gerayas Grimes', 'DB'], [35, 'Tytus Khajavi', 'LB'], [38, 'Manaki Watanabe', 'K'], [41, 'Nick Verdugo', 'P'], [10, "Jordan Malau'ulu", 'WR']]);
    const luke = fresno.find(f => f.number === 2);
    expect(luke?.canvaUrl).toBe('https://www.canva.com/d/PwdLrmxxo6PccX4');
    expect(luke?.review).toContain('496 yards, 5.2 per carry, 3 TD');
    for (const f of fresno) {
      const slug = `${String(f.number).padStart(2, '0')}-${f.name.split(' ')[1]!.toLowerCase().replace(/[^a-z]/g, '')}`;
      expect(f.squareImg.file).toBe(`sjb-team-fresnostate-socialbanner-${slug}-square-en-1080x1080.jpg`);
      expect(f.storyImg.file).toBe(`sjb-team-fresnostate-socialbanner-${slug}-story-en-1080x1920.jpg`);
    }
  });
  it('keeps asset ids and player anchors unique when two players share a number', () => {
    const ids = SJB_TEAM_CARD_ASSETS.map(a => a.id);
    expect(new Set(ids).size).toBe(ids.length);
    const keys = SJB_PLAYER_SOCIAL_BANNERS['fresno-state'].map(sjbPlayerKey);
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys).toContain('05');
    expect(keys).toContain('05-harris');
    expect(keys).toContain('01-mcclain');
    expect(keys).toContain('01-thunderbird');
    const sa = SJB_PLAYER_SOCIAL_BANNERS['south-alabama'].map(sjbPlayerKey);
    expect(new Set(sa).size).toBe(sa.length);
    expect(sa).toContain('02-henderson');
    expect(sa).toContain('02-jonesthomas');
  });
  it('covers every player in the tri-fold stats tables for both teams', () => {
    expect(SJB_PLAYER_SOCIAL_BANNERS['south-alabama'].map(p => p.name)).toEqual(['Bishop Davenport', 'PJ Martin', 'Anthony Eager', 'Jayvon Henderson', 'Jeremiah Jones-Thomas', 'Keenan Phillips', 'Jared Hollins', 'Trae Stevenson', 'Brendan Jenkins', 'Mase Lewis', "Trae'von Dunbar", 'Damyrion Darby', 'Xavious Anderson Jr.', 'Davis Little', 'Dylan Freebury', 'Aleksi Pulkkinen', 'Jordan Williams']);
    expect(SJB_PLAYER_SOCIAL_BANNERS['fresno-state']).toHaveLength(17);
  });
  it('registers all 74 images, supplied ones as Current and template-built ones as In progress, with their live Canva source, on team pages and share', () => {
    expect(SJB_TEAM_CARD_ASSETS).toHaveLength(74);
    const pub = indexedMasterAssets(sjbMasterAssets(), false, true);
    for (const c of SJB_TEAM_CARD_ASSETS) {
      const row = SJB_ASSET_INDEX.find(a => a.url === c.url);
      expect(row?.status, c.file).toBe(c.review ? 'In progress' : 'Current');
      expect(row?.sourceLiveFile, c.file).toBe(`Live Canva file · ${c.canvaUrl}`);
      expect(row?.areas.includes('Print'), c.file).toBe(c.template);
      expect(sjbTeamAssets(c.teamId, pub, false).some(a => a.url === c.url), c.file).toBe(!c.review);
      expect(sjbTeamAssets(c.teamId === 'south-alabama' ? 'fresno-state' : 'south-alabama', pub, false).some(a => a.url === c.url), c.file).toBe(false);
    }
  });
  it('places every listed player in the offense, defense or special teams group', async () => {
    const { sjbPlayerGroup } = await import('@/components/events/sjb-pages/SjbTeamCards');
    for (const p of Object.values(SJB_PLAYER_SOCIAL_BANNERS).flat()) expect(sjbPlayerGroup(p.position), `${p.name} ${p.position}`).not.toBeNull();
    expect(sjbPlayerGroup('QB')).toBe('offense');
    expect(sjbPlayerGroup('LB')).toBe('defense');
    expect(sjbPlayerGroup('K')).toBe('special');
  });
});
