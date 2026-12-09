import { describe, expect, it } from 'vitest';
import { SJB_TEAM_ANNOUNCE_POSTS, SJB_TEAM_ANNOUNCE_ARCHIVED_POSTS, SJB_TEAM_ANNOUNCE_LIVE } from '../sjb-social-reveal';
import { SJB_ASSET_INDEX } from '../sjb-asset-index';
import { sjbMasterAssets } from '../sjb-asset-selection';

describe('current team announcement Canva refresh', () => {
  it('uses all three current pages in order, preserving the five earlier snapshots separately', () => {
    expect(SJB_TEAM_ANNOUNCE_POSTS.map(post => post.page)).toEqual([1, 2, 3]);
    expect(SJB_TEAM_ANNOUNCE_ARCHIVED_POSTS).toHaveLength(5);
    for (const post of SJB_TEAM_ANNOUNCE_POSTS) {
      expect(SJB_TEAM_ANNOUNCE_ARCHIVED_POSTS.some(old => old.url === post.url)).toBe(false);
    }
  });
  it('projects the same refreshed public images into Master Assets', () => {
    expect(sjbMasterAssets().filter(asset => asset.group === 'Team-announcements').map(asset => asset.url)).toEqual(SJB_TEAM_ANNOUNCE_POSTS.map(post => post.url));
    for (const post of SJB_TEAM_ANNOUNCE_POSTS) {
      const asset = SJB_ASSET_INDEX.find(item => item.url === post.url);
      expect(asset?.public).toBe(true);
      expect(asset?.status).toBe('Current');
      expect(asset?.updated).toBe(SJB_TEAM_ANNOUNCE_LIVE.exportedAt);
    }
  });
});