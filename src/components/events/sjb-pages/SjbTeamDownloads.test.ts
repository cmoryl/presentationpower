import { describe, expect, it } from 'vitest';
import { sjbTeamDownloadShelf } from './SjbTeamDownloads';

describe('team download shelves', () => {
  it('puts each registry group on the shelf visitors look for', () => {
    expect(sjbTeamDownloadShelf('Team-player-card-templates')).toBe('Player cards & banners');
    expect(sjbTeamDownloadShelf('Team-player-social-banners')).toBe('Player cards & banners');
    expect(sjbTeamDownloadShelf('Team-fresno-action')).toBe('Player photos');
    expect(sjbTeamDownloadShelf('Team-logo-sources')).toBe('Logos & helmet');
    expect(sjbTeamDownloadShelf('Team-helmets')).toBe('Logos & helmet');
    expect(sjbTeamDownloadShelf('Tailgate-stage-final')).toBe('Matchup & event pieces');
    expect(sjbTeamDownloadShelf('Approved-apparel')).toBe('Matchup & event pieces');
  });
});
