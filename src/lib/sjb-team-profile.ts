import type { SjbTeamId } from './sjb-team-assets';

/** Game-day uniforms and layout rules supplied by Chris (2026-12-10). Written descriptions only: never invent extra details. */
export interface SjbTeamProfile {
  layoutSide: 'Left' | 'Right';
  uniform: { helmet: string; jersey: string; pants: string };
  rules: readonly string[];
  otherTeam: SjbTeamId;
}
export const SJB_TEAM_PROFILES: Record<SjbTeamId, SjbTeamProfile> = {
  'south-alabama': {
    layoutSide: 'Left',
    uniform: { helmet: 'White', jersey: 'White', pants: 'Red' },
    rules: [
      'Always placed on the left in every matchup layout.',
      'Use the December 8 full Jaguars lockup as the primary mark; the Jaguar-only files are alternates.',
      'Point Guard lettering is baseball/softball only, never for football artwork.',
      'Do not extract Sun Belt or Adidas marks from the toolkit PDF.',
    ],
    otherTeam: 'fresno-state',
  },
  'fresno-state': {
    layoutSide: 'Right',
    uniform: { helmet: 'White with the red four-paw “sweater dog”', jersey: 'Red', pants: 'White' },
    rules: [
      'Always placed on the right in every matchup layout.',
      'The Bulldog always faces left. Never mirror or flip it.',
      'Use the December 8 full Bulldog file as the primary mark; DOG is a supplied alternate.',
      'Never substitute logos found on the web.',
    ],
    otherTeam: 'south-alabama',
  },
};
