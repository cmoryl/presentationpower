import { describe, expect, it } from 'vitest';
import JSZip from 'jszip';
import { prepareBowlAssetZip, selectedBowlAssets, SJB_SELECTABLE_ASSETS } from '../sjb-asset-selection';

describe('Bowl selected asset ZIP', () => {
  it('includes only the selected vector and social image, in separate folders', async () => {
    const vector = SJB_SELECTABLE_ASSETS.find(a => a.group === 'Illustrator-extracts');
    const image = SJB_SELECTABLE_ASSETS.find(a => a.group === 'Social-set2');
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
  it('catalogue identifiers and archive paths cannot overwrite another asset', () => {
    expect(new Set(SJB_SELECTABLE_ASSETS.map(a => a.id)).size).toBe(SJB_SELECTABLE_ASSETS.length);
    expect(new Set(SJB_SELECTABLE_ASSETS.map(a => `${a.group}/${a.file}`)).size).toBe(SJB_SELECTABLE_ASSETS.length);
  });
});