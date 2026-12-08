import { describe, expect, it } from 'vitest';
import JSZip from 'jszip';
import { groupSjbArtwork, prepareBowlAssetZip, selectedBowlAssets, sjbMasterAssets, SJB_SELECTABLE_ASSETS } from '../sjb-asset-selection';
import { SJB_RECENT_CANVA } from '../sjb-recent-canva';
import { SJB_SET5_ASSETS } from '../sjb-set5-assets';
import { SJB_SELECTED_BILLBOARDS } from '../sjb-selected-billboards';
import { SJB_EMAIL_BANNERS } from '../sjb-email-banners';
import { SJB_VARSITY_TEMPLATES } from '../sjb-social-varsity';
import { SJB_APPROVED_SHIRT } from '../sjb-approved-shirt';

describe('Bowl selected asset ZIP', () => {
  it('includes the approved shirt original without publishing earlier private shirt comps', () => {
    const shirts = SJB_SELECTABLE_ASSETS.filter(asset => asset.group === 'Approved-apparel');
    expect(shirts).toHaveLength(1);
    expect(shirts[0]?.url).toBe(SJB_APPROVED_SHIRT.original);
    expect(shirts[0]?.preview).toBe(SJB_APPROVED_SHIRT.preview);
    expect(SJB_SELECTABLE_ASSETS.some(asset => asset.url.startsWith('private:sjb-comps/'))).toBe(false);
  });
  it('includes only the selected vector and social image, in separate folders', async () => {
    const vector = SJB_SELECTABLE_ASSETS.find(a => a.group === 'Illustrator-extracts');
    const image = SJB_SELECTABLE_ASSETS.find(a => a.group === 'Social-light');
    if (!vector || !image) throw new Error('Expected vector and social assets.');
    const svg = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0L1 1"/></svg>');
    const png = new Uint8Array(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=', 'base64'));
    const blob = await prepareBowlAssetZip([vector.id, image.id], { fetchFile: async url => url === vector.url ? svg : png });
    const zip = await JSZip.loadAsync(await blob.arrayBuffer());
    const entries = Object.keys(zip.files).filter(n => !zip.files[n]?.dir);
    expect(entries.sort()).toEqual([`${vector.group}/${vector.file}`, `${image.group}/${image.file}`, 'README.txt', 'manifest.json'].sort());
    expect(await zip.file(`${vector.group}/${vector.file}`)?.async('string')).toBe(new TextDecoder().decode(svg));
    const manifest = JSON.parse(await zip.file('manifest.json')?.async('string') ?? '[]') as { id: string }[];
    expect(manifest.map(a => a.id)).toEqual([vector.id, image.id]);
  });
  it('deduplicates asset selections', () => {
    const asset = SJB_SELECTABLE_ASSETS[0];
    if (!asset) throw new Error('Missing original.');
    expect(selectedBowlAssets([asset.id, asset.id])).toHaveLength(1);
  });
  it('rejects empty and unregistered selections', async () => {
    await expect(prepareBowlAssetZip([])).rejects.toThrow('Select at least one asset');
    await expect(prepareBowlAssetZip(['unregistered'])).rejects.toThrow();
  });
  it('does not create a partial ZIP when one selected download fails', async () => {
    const asset = SJB_SELECTABLE_ASSETS[0];
    if (!asset) throw new Error('Missing original.');
    await expect(prepareBowlAssetZip([asset.id], { fetchFile: async () => { throw new Error('Unavailable'); } })).rejects.toThrow('Unavailable');
  });
  it('includes the six public unstamped giveaway sources without print or redemption files', () => {
    const sources = SJB_SELECTABLE_ASSETS.filter(asset => asset.group === 'Marketing-gift-sources');
    expect(sources).toHaveLength(6);
    expect(sources.every(asset => asset.file.endsWith('.svg') && asset.preview.endsWith('.png'))).toBe(true);
    expect(sources.map(asset => asset.file).sort()).toEqual([
      'SJB-Gift-Certificate-EN-25-Layered.svg', 'SJB-Gift-Certificate-EN-50-Layered.svg', 'SJB-Gift-Certificate-EN-Layered.svg',
      'SJB-Gift-Certificate-ES-25-Layered.svg', 'SJB-Gift-Certificate-ES-50-Layered.svg', 'SJB-Gift-Certificate-ES-Layered.svg',
    ].sort());
    expect(sources.every(asset => !/print|redemption|booth.*log/i.test(asset.file))).toBe(true);
  });
  it('includes nine individual Varsity PSD packages plus the complete active set, with no withdrawn VS package', () => {
    const sources = SJB_SELECTABLE_ASSETS.filter(asset => asset.group === 'Marketing-varsity-sources');
    expect(sources).toHaveLength(10);
    for (const template of SJB_VARSITY_TEMPLATES) expect(sources.some(asset => asset.url === template.psdUrl && asset.preview === template.url)).toBe(true);
    expect(sources.some(asset => /VS-Teams|Teams Announced · VS/i.test(`${asset.file} ${asset.label}`))).toBe(false);
  });
  it('includes only active recent marketing pages as cleaned flattened downloads, never Canva edit links', () => {
    const pages = SJB_RECENT_CANVA.flatMap(design => design.pages);
    const assets = SJB_SELECTABLE_ASSETS.filter(asset => asset.group.startsWith('Marketing-DAH'));
    expect(assets).toHaveLength(pages.length);
    expect(assets.every(asset => asset.file.endsWith('.png') && asset.url === asset.preview && asset.url.startsWith('/__l5e/'))).toBe(true);
    expect(assets.every(asset => !asset.url.includes('canva.'))).toBe(true);
  });
  it('includes exactly the seven selected billboards and twelve current email banners', () => {
    const billboards = SJB_SELECTABLE_ASSETS.filter(asset => asset.group === 'Marketing-selected-billboards');
    const emails = SJB_SELECTABLE_ASSETS.filter(asset => asset.group === 'Marketing-email-banners');
    expect(billboards).toHaveLength(SJB_SELECTED_BILLBOARDS.length);
    expect(billboards.map(asset => asset.id)).toEqual(SJB_SELECTED_BILLBOARDS.map(board => `selected-billboard-${board.id}`));
    expect(billboards.every(asset => asset.file.endsWith('.png') && asset.url === asset.preview)).toBe(true);
    expect(emails).toHaveLength(SJB_EMAIL_BANNERS.length);
    expect(emails.map(asset => asset.file)).toEqual(SJB_EMAIL_BANNERS.map(banner => banner.download));
  });
  it('includes twelve team-logo originals as six grouped artworks with the general guide excluded', () => {
    const sources = SJB_SELECTABLE_ASSETS.filter(asset => asset.group === 'Team-logo-sources');
    expect(sources).toHaveLength(12);
    expect(groupSjbArtwork(sources)).toHaveLength(6);
    expect(sources.filter(asset => asset.id.startsWith('team-logo-legacy-')).map(asset => asset.file)).toEqual(['fs.png', 'ja.png']);
    expect(sources.every(asset => !asset.file.includes('brand-guidelines'))).toBe(true);
  });
  it('includes the Chris-approved Myke Towers source as one public unchanged JPEG', () => {
    const sources = SJB_SELECTABLE_ASSETS.filter(asset => asset.group === 'Marketing-myke-towers' && asset.id === 'myke-towers-halftime-source');
    expect(sources).toHaveLength(1);
    expect(sources[0]?.file).toBe('myke-towers-halftime-original.jpeg');
    expect(sources[0]?.url).toBe(sources[0]?.preview);
    expect(sources[0]?.note).toContain('explicitly approved public source downloads');
  });
  it('includes the unchanged performer source plus all four approved halftime billboard PNGs', () => {
    const sources = SJB_SELECTABLE_ASSETS.filter(asset => asset.group === 'Marketing-myke-towers');
    expect(sources).toHaveLength(5);
    expect(sources.filter(asset => asset.id.startsWith('myke-towers-billboard-'))).toHaveLength(4);
    expect(sources.every(asset => asset.url === asset.preview && asset.url.startsWith('/__l5e/'))).toBe(true);
  });
  it('keeps Set 5 deletions out of both browsing and custom ZIP selection', () => {
    const removed = SJB_SET5_ASSETS[0];
    if (!removed) throw new Error('Expected Set 5 artwork.');
    const assets = sjbMasterAssets([removed.id]);
    expect(assets.some(asset => asset.id === `set5-${removed.id}`)).toBe(false);
    expect(selectedBowlAssets([`set5-${removed.id}`], assets)).toEqual([]);
    expect(assets.filter(asset => asset.group === 'Marketing-set5').length).toBeGreaterThan(SJB_SET5_ASSETS.length - 1);
  });
  it('catalogue identifiers, previews and archive paths are complete and unique', () => {
    expect(new Set(SJB_SELECTABLE_ASSETS.map(a => a.id)).size).toBe(SJB_SELECTABLE_ASSETS.length);
    expect(new Set(SJB_SELECTABLE_ASSETS.map(a => `${a.group}/${a.file}`)).size).toBe(SJB_SELECTABLE_ASSETS.length);
    expect(SJB_SELECTABLE_ASSETS.every(asset => Boolean(asset.url && asset.preview))).toBe(true);
  });
});

describe('Bowl matching-artwork gallery groups', () => {
  it('condenses all 134 repeated previews without losing a downloadable file', () => {
    const grouped = groupSjbArtwork(SJB_SELECTABLE_ASSETS);
    expect(grouped).toHaveLength(SJB_SELECTABLE_ASSETS.length - 134);
    expect(grouped.flatMap(item => item.assets.map(asset => asset.id)).sort()).toEqual(SJB_SELECTABLE_ASSETS.map(asset => asset.id).sort());
    expect(new Set(grouped.flatMap(item => item.assets.map(asset => asset.id))).size).toBe(SJB_SELECTABLE_ASSETS.length);
  });
  it('keeps native, enlarged and vector versions under their matching Set 5 preview', () => {
    const match = groupSjbArtwork(SJB_SELECTABLE_ASSETS).find(item => item.primary.id === 'set5-motion-effects-leather-hero-front-wrap.png');
    expect(match?.assets.map(asset => asset.file).sort()).toEqual([
      'leather-hero-front-wrap.png', 'leather-hero-front-wrap.svg', 'navy-hero-front-wrap.png', 'navy-hero-front-wrap.svg',
    ].sort());
  });
  it('combines both white-frame resolutions while retaining both PNG downloads', () => {
    const match = groupSjbArtwork(SJB_SELECTABLE_ASSETS).find(item => item.primary.id === 'frames/SJB-Frame-White-1080x1080.png');
    expect(match?.assets.map(asset => asset.file)).toEqual(['SJB-Frame-White-1080x1080.png', 'SJB-Frame-White-1080x1080@2x.png']);
  });
  it('keeps the active Light shield in its own collection without retired-set aliases', () => {
    const light = SJB_SELECTABLE_ASSETS.filter(asset => asset.group === 'Social-light');
    expect(groupSjbArtwork(light).find(item => item.primary.id === 'light/light-bowl-shield.png')?.assets).toHaveLength(1);
    expect(SJB_SELECTABLE_ASSETS.some(asset => /^Social-set[234]$/.test(asset.group))).toBe(false);
  });
});