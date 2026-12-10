import { describe, expect, it } from 'vitest';
import { SJB_APPROVED_SHIRT } from '../sjb-approved-shirt';
import { SJB_WORKSTREAMS } from '../sjb-workstreams';
import { SJB_PUBLIC_DESIGNER_FILES } from '../sjb-designer-files';
import { SJB_SELECTABLE_ASSETS } from '../sjb-asset-selection';
import finalOriginal from '@/assets/sjb-approved-shirt/final-full.ai.asset.json';
import finalPreview from '@/assets/sjb-approved-shirt/final-full-preview.png.asset.json';

describe('Final supplied matchup shirt', () => {
  it('uses the December 10 final original and matching preview throughout the public registries', () => {
    expect(SJB_APPROVED_SHIRT.approved).toBe('2026-12-10');
    expect(SJB_APPROVED_SHIRT.original).toBe(finalOriginal.url);
    expect(SJB_APPROVED_SHIRT.preview).toBe(finalPreview.url);
    expect(finalOriginal.size).toBe(1142715);
    const work = SJB_WORKSTREAMS.find(entry => entry.id === 'matchup-tee');
    expect(work?.updated).toBe('2026-12-10');
    expect(work?.liveFile.url).toBe(finalOriginal.url);
    expect(work?.previews?.[0]?.url).toBe(finalPreview.url);
    const designer = SJB_PUBLIC_DESIGNER_FILES.find(entry => entry.id === 'approved-shirt');
    expect(designer?.image).toBe(finalPreview.url);
    expect(designer?.files.some(file => file.url === finalOriginal.url)).toBe(true);
    expect(SJB_SELECTABLE_ASSETS.find(entry => entry.id === 'approved-matchup-tee')?.url).toBe(finalOriginal.url);
  });
});