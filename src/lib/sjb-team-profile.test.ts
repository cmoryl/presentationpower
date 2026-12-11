import { describe, expect, it } from 'vitest';
import { SJB_TEAM_PROFILES } from './sjb-team-profile';

describe('Bowl team profiles', () => {
  it('South Alabama: left side, white helmet, white jersey, red pants', () => {
    const p = SJB_TEAM_PROFILES['south-alabama'];
    expect(p.layoutSide).toBe('Left');
    expect(p.uniform).toEqual({ helmet: 'White', jersey: 'White', pants: 'Red' });
  });
  it('Fresno State: right side, white helmet with sweater dog, red jersey, white pants', () => {
    const p = SJB_TEAM_PROFILES['fresno-state'];
    expect(p.layoutSide).toBe('Right');
    expect(p.uniform.helmet).toMatch(/^White .*sweater dog/);
    expect(p.uniform.jersey).toBe('Red');
    expect(p.uniform.pants).toBe('White');
  });
});

import { SJB_TEAM_HELMETS } from './sjb-team-helmets';
describe('Bowl team helmets', () => {
  it('each team page reads its own helmet picture', () => {
    expect(SJB_TEAM_HELMETS.find(h => h.team === 'home')?.url).toMatch(/helmet-fresno-state-gameday\.png$/);
    expect(SJB_TEAM_HELMETS.find(h => h.team === 'away')?.url).toMatch(/helmet-fresno-state\.png$/);
  });
});
