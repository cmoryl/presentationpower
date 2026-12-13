import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import after from '../../../docs/sjb-asset-audit-after.json';
import { SJB_ASSET_INDEX, classifyBowlAsset } from '../sjb-asset-index';
describe('evidence-only asset lifecycle', () => {
  it('never promotes a saved export, finished label or filename to approval', () => {
    expect(classifyBowlAsset('saved Canva file')).toBe('Unlabeled');
    expect(classifyBowlAsset('finished PNG')).toBe('Unlabeled');
    expect(classifyBowlAsset('active source')).toBe('Unlabeled');
    expect(classifyBowlAsset('not approved concept')).toBe('Test');
    expect(classifyBowlAsset('retired original')).toBe('Retired');
    expect(classifyBowlAsset('calendar picture')).toBe('Unlabeled');
  });
  it('requires evidence for applied labels and leaves review suggestions unapplied', () => {
    const unknown = after.assets.filter(asset => asset.status === 'Unlabeled');
    expect(unknown.length).toBe(after.after.unlabeled_after);
    expect(unknown.length).toBeGreaterThan(0);
    expect(after.assets.filter(asset => asset.status !== 'Unlabeled').every(asset => Boolean(asset.statusEvidence))).toBe(true);
    const indexed = new Map(SJB_ASSET_INDEX.map(asset => [asset.url, asset]));
    for (const asset of unknown) {
      expect(asset.statusEvidence).toBeNull();
      const row = indexed.get(asset.canonicalUrl);
      // A later owner decision may withdraw a file; nothing else may gain a label without evidence.
      if (row) expect(['Unlabeled', 'Retired']).toContain(row.status);
    }
  });
  it('exports the actual projected index for the offline source audit when requested', () => {
    expect(SJB_ASSET_INDEX.length).toBeGreaterThan(3000);
    const destination = process.env['SJB_AUDIT_OUTPUT'];
    if (destination?.startsWith('/tmp/')) writeFileSync(destination, JSON.stringify(SJB_ASSET_INDEX, null, 2));
  });
});
