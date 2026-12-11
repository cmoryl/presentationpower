import { describe, expect, it } from 'vitest';
import { SJB_EVENT } from './san-juan-bowl';
import { sjbTeam, sjbTeamAssets, SJB_TEAM_IDS } from './sjb-team-assets';
import type { SjbIndexedAsset } from './sjb-asset-index';
const asset = (title: string, patch: Partial<SjbIndexedAsset> = {}): SjbIndexedAsset => ({ id: title, title, area: 'Socials', areas: ['Socials'], kind: 'artwork', status: 'Current', language: 'EN', sizeLabel: '', formats: ['png'], sourceLiveFile: null, updated: null, url: `/downloads/${title}.png`, preview: '', file: `${title}.png`, paths: [], bytes: 1, public: true, adminOnly: false, registered: true, ...patch });
describe('single-team projections', () => {
  it('lists South Alabama before Fresno State', () => expect(SJB_TEAM_IDS).toEqual(['south-alabama','fresno-state']));
  it('reads Jaguars and Bulldogs from the event authority', () => { expect(sjbTeam('south-alabama').facts).toBe(SJB_EVENT.away); expect(sjbTeam('fresno-state').facts).toBe(SJB_EVENT.home); });
  it('never includes the other team standalone files', () => expect(sjbTeamAssets('south-alabama',[asset('South Alabama'), asset('Fresno State')],true).map(a => a.title)).toEqual(['South Alabama']));
  it('withholds in-progress files from public visitors', () => expect(sjbTeamAssets('south-alabama',[asset('South Alabama',{ status: 'In progress' })],false)).toEqual([]));
  it('allows existing in-progress review files only in the signed-in view', () => expect(sjbTeamAssets('south-alabama',[asset('South Alabama',{ status: 'In progress' })],true)).toHaveLength(1));
  it('withholds admin-only and internal path entries even signed in', () => expect(sjbTeamAssets('south-alabama',[asset('South Alabama',{adminOnly: true}),asset('South Alabama',{url: 'private:original'}),asset('South Alabama',{url:'https://dropbox.com/original'})],true)).toEqual([]));
});
