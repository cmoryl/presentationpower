import { describe, expect, it } from 'vitest';
import { SJB_ASSET_INDEX, filterBowlAssets, bowlAssetsForAccess, newBowlDownloadName } from '../sjb-asset-index';
import { SJB_EVENT_AREAS } from '../event-registry';
import { SJB_RECENT_UPDATES } from '../sjb-recent-updates';
import { SJB_SCREEN_LOOPS } from '../sjb-screen-loops';
describe('Bowl asset organisation', () => {
  it('gives every indexed file a unique id, area and explicit lifecycle', () => {
    expect(SJB_ASSET_INDEX.length).toBeGreaterThan(3000);
    expect(new Set(SJB_ASSET_INDEX.map(a => a.id)).size).toBe(SJB_ASSET_INDEX.length);
    for (const asset of SJB_ASSET_INDEX) { expect(asset.areas.length).toBeGreaterThan(0); expect(asset.status.length).toBeGreaterThan(0); }
  });
  it('defaults to Current while retaining unclear labels visibly', () => {
    const results = filterBowlAssets(SJB_ASSET_INDEX);
    expect(results.length).toBeGreaterThan(0);
    expect(results.every(a => a.status === 'Current' || a.status === 'Unlabeled')).toBe(true);
    expect(filterBowlAssets(SJB_ASSET_INDEX, { showArchive: true }).length).toBeGreaterThan(results.length);
  });
  it('never exposes admin artwork or Canva edits through the public adapter', () => {
    expect(bowlAssetsForAccess(false, true).every(a => a.public && !a.adminOnly && !a.url.includes('canva.com'))).toBe(true);
  });
  it('parks calendar outside all menu and Recent update destinations', () => {
    expect(SJB_EVENT_AREAS.flatMap(a => a.tools).some(t => t.link.to === '/events/san-juan-bowl/social-calendar')).toBe(false);
    expect(SJB_RECENT_UPDATES.some(t => t.link?.to === '/events/san-juan-bowl/social-calendar')).toBe(false);
  });
  it('names only new downloads with the agreed fields', () => {
    expect(newBowlDownloadName('Tailgate', 'stage strip', 'A', 'EN', '20x240in', 'PDF')).toBe('sjb-tailgate-stage-strip-a-en-20x240in.pdf');
  });
  it('does not classify existing campaign screen videos as Main stage assets', () => {
    for (const loop of SJB_SCREEN_LOOPS) {
      const asset = SJB_ASSET_INDEX.find(item => item.url === loop.video);
      expect(asset).toBeDefined();
      expect(asset?.areas).toContain('Billboards');
      expect(asset?.areas).not.toContain('Main stage');
    }
  });
});