import { describe, expect, it } from 'vitest';
import { SJB_FEATHER_FLAG_SCENES } from '../sjb-feather-flag-scenes';
import { SJB_FEATHER_FLAGS } from '../sjb-feather-flags';
import { SJB_SELECTABLE_CORE_ASSETS } from '../sjb-asset-selection';
import { SJB_PUBLIC_DESIGNER_FILES } from '../sjb-designer-files';
import { SJB_WORKSTREAMS } from '../sjb-workstreams';

describe('Feather flag illustrative scenes', () => {
  it('shows three settings at the supplied 24.5 × 105.5 in flag size', () => {
    expect(SJB_FEATHER_FLAG_SCENES.scenes.map(s => s.id)).toEqual(['golden-hour', 'midday', 'blue-hour']);
    expect(SJB_FEATHER_FLAG_SCENES.sizeLabel).toBe('24.5 × 105.5 in each');
    expect(SJB_FEATHER_FLAG_SCENES.note.startsWith('Visualisation only')).toBe(true);
    expect(SJB_FEATHER_FLAG_SCENES.note).toContain('feather (beach) flags');
    expect(SJB_FEATHER_FLAG_SCENES.note).toContain('tapers back to the pole');
  });
  it('registers every scene as a separate picture and leaves the flag work in progress', () => {
    const work = SJB_WORKSTREAMS.find(w => w.id === 'feather-flags');
    expect(work?.status).toBe('in progress');
    expect(work?.previews?.map(p => p.url)).toEqual(SJB_FEATHER_FLAGS.map(f => f.image));
    for (const scene of SJB_FEATHER_FLAG_SCENES.scenes) {
      expect(SJB_SELECTABLE_CORE_ASSETS.some(a => a.url === scene.image && a.group === 'Feather-flag-scenes')).toBe(true);
      expect(SJB_PUBLIC_DESIGNER_FILES.some(f => f.files.some(a => a.url === scene.image))).toBe(true);
    }
  });
});
