import { describe, expect, it } from 'vitest';
import { sjbKickoffIn, SJB_TEAM_HOME_ZONE } from '@/components/events/sjb-pages/SjbTeamGameDay';

describe('team page kickoff times', () => {
  it('converts the announced kickoff to each campus time zone', () => {
    expect(sjbKickoffIn(SJB_TEAM_HOME_ZONE.away.zone)).toContain('6:30');
    expect(sjbKickoffIn(SJB_TEAM_HOME_ZONE.home.zone)).toContain('4:30');
    expect(sjbKickoffIn('America/New_York')).toContain('7:30');
    expect(sjbKickoffIn('America/New_York', 'es')).toContain('dic');
  });
});
