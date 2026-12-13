import { describe, expect, it } from 'vitest';
import { SJB_ASSET_AREAS } from '../sjb-asset-shared';
import { SJB_ASSET_INDEX, filterBowlAssets, bowlAssetsForAccess, indexedMasterAssets, unfiledBowlAssets, newBowlDownloadName } from '../sjb-asset-index';
import { SJB_EVENT_AREAS } from '../event-registry';
import { SJB_RECENT_UPDATES } from '../sjb-recent-updates';
import { SJB_SCREEN_LOOPS } from '../sjb-screen-loops';
import { sjbMasterAssets } from '../sjb-asset-selection';
import { SJB_FOOTBALL_WAYFINDING, SJB_TAILGATE_LIVE_FILE, SJB_TAILGATE_WHITE_BANNER, SJB_REGISTRATION_TABLE_WRAPS } from '../sjb-event-signs';
import { SJB_FEATHER_FLAGS } from '../sjb-feather-flags';
import { SJB_TAILGATE_SOURCES } from '../sjb-tailgate-sources';
import { SJB_DESIGNER_FILES } from '../sjb-designer-files';
describe('Bowl asset organisation', () => {
  it('keeps the empty-front container hero archived after the merchandise-display replacement', () => {
    const old = SJB_ASSET_INDEX.filter(asset => asset.url.includes('sjb-hero-merch-mercado-container-burst-sided-en-2880x1237'));
    expect(old.length).toBeGreaterThan(0);
    expect(old.every(asset => asset.status === 'Retired')).toBe(true);
    expect(filterBowlAssets(SJB_ASSET_INDEX).some(asset => asset.url.includes('sjb-hero-merch-mercado-container-burst-sided-en-2880x1237'))).toBe(false);
  });
  it('keeps the sparse two-table container hero archived after the fully staged replacement', () => {
    const old = SJB_ASSET_INDEX.filter(asset => asset.url.includes('sjb-hero-merch-mercado-container-market-en-2880x1237'));
    expect(old.length).toBeGreaterThan(0);
    expect(old.every(asset => asset.status === 'Retired')).toBe(true);
    expect(filterBowlAssets(SJB_ASSET_INDEX).some(asset => asset.url.includes('sjb-hero-merch-mercado-container-market-en-2880x1237'))).toBe(false);
  });
  it('keeps Unfiled hidden by default and out of every visitor catalogue', () => {
    expect(unfiledBowlAssets(false, false, false)).toEqual([]);
    expect(unfiledBowlAssets(true, true, true)).toEqual([]);
    expect(unfiledBowlAssets(true, false, false)).toEqual([]);
    expect(unfiledBowlAssets(true, false, true).length).toBeGreaterThan(0);
    expect(filterBowlAssets(SJB_ASSET_INDEX, { showArchive: true }).some(asset => asset.unfiled)).toBe(false);
  });

  it('keeps public area galleries within the curated catalogue and applies removals', () => {
    const catalogue = sjbMasterAssets(); const first = catalogue[0];
    expect(first).toBeDefined(); if (!first) return;
    const rows = indexedMasterAssets(catalogue.filter(asset => asset.id !== first.id), false, true);
    expect(rows.some(asset => asset.id === first.id)).toBe(false);
    expect(rows.every(asset => catalogue.some(original => original.url === asset.url))).toBe(true);
    expect(rows.some(asset => asset.area === 'Credentials')).toBe(false);
  });

  it('includes all three updated football signs and all three full flag PDFs in the public current gallery', () => {
    const catalogue = sjbMasterAssets();
    const visible = filterBowlAssets(bowlAssetsForAccess(false, true));
    expect(SJB_FOOTBALL_WAYFINDING).toHaveLength(3);
    expect(SJB_FEATHER_FLAGS).toHaveLength(3);
    for (const url of [...SJB_FOOTBALL_WAYFINDING.map(sign => sign.pdf), ...SJB_FEATHER_FLAGS.map(flag => flag.pdf), ...SJB_REGISTRATION_TABLE_WRAPS.filter(wrap => wrap.supplied).map(wrap => wrap.pdf)]) {
      expect(catalogue.some(asset => asset.url === url)).toBe(true);
      expect(visible.find(asset => asset.url === url)?.areas).toContain('Signage');
    }
  });
  it('lists the two released diagonal styles as current beside the three supplied originals', () => {
    expect(SJB_REGISTRATION_TABLE_WRAPS).toHaveLength(5);
    const reviews = SJB_REGISTRATION_TABLE_WRAPS.filter(face => !face.supplied);
    expect(reviews.map(face => face.colour)).toEqual(['sky', 'gold']);
    expect(SJB_REGISTRATION_TABLE_WRAPS.filter(face => face.supplied)).toHaveLength(3);
    for (const face of reviews) {
      expect(face.wIn).toBe(30); expect(face.hIn).toBe(30);
      expect(face.svg).toMatch(/\/table-wrap-side-cube-registration-(sky|gold)-diagonal-review\.svg$/);
      expect(face.status).toBe('Released · December 12, 2026');
      expect(SJB_ASSET_INDEX.find(asset => asset.url === face.pdf)?.status).toBe('Current');
      expect(sjbMasterAssets().some(asset => asset.url === face.svg)).toBe(true);
    }
  });
  it('unlists both unused Tailgate / Portón banners everywhere (TransPerfect, December 12)', () => {
    const urls = [SJB_TAILGATE_LIVE_FILE.png, SJB_TAILGATE_LIVE_FILE.ai, SJB_TAILGATE_WHITE_BANNER.pdf, SJB_TAILGATE_WHITE_BANNER.svg, SJB_TAILGATE_WHITE_BANNER.png];
    for (const url of urls) {
      for (const row of SJB_ASSET_INDEX.filter(asset => asset.url === url)) expect(row.status).toBe('Retired');
      expect(filterBowlAssets(bowlAssetsForAccess(true, false, true)).some(asset => asset.url === url)).toBe(false);
      expect(sjbMasterAssets().some(asset => asset.url === url)).toBe(false);
      expect(SJB_TAILGATE_SOURCES.some(source => source.url === url)).toBe(false);
      expect(SJB_DESIGNER_FILES.flatMap(file => file.files).some(link => link.url === url)).toBe(false);
    }
  });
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
  it('files existing campaign screen videos under Billboards and uses no Main stage area', () => {
    for (const loop of SJB_SCREEN_LOOPS) {
      const asset = SJB_ASSET_INDEX.find(item => item.url === loop.video);
      expect(asset).toBeDefined();
      expect(asset?.areas).toContain('Billboards');
      expect(asset?.areas).not.toContain('Main stage');
    }
    expect(SJB_ASSET_AREAS as readonly string[]).not.toContain('Main stage');
    {
    }
  });
});