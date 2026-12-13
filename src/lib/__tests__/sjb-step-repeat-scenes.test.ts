import { describe, expect, it } from 'vitest';
import { SJB_STEP_REPEAT_SCENES } from '../sjb-step-repeat-scenes';
import { SJB_STEP_REPEAT } from '../sjb-step-repeat';
import { SJB_SELECTABLE_CORE_ASSETS } from '../sjb-asset-selection';
import { SJB_PUBLIC_DESIGNER_FILES } from '../sjb-designer-files';
import { SJB_WORKSTREAMS } from '../sjb-workstreams';

describe('Step-and-repeat illustrative scenes', () => {
  it('covers the four current colours at the existing eight-foot square size', () => {
    expect(SJB_STEP_REPEAT_SCENES.scenes.map(s => s.colour)).toEqual(['white', 'sky', 'yellow', 'navy']);
    expect(SJB_STEP_REPEAT_SCENES.sizeLabel).toBe(SJB_STEP_REPEAT.sizeLabel);
  });
  it('keeps artwork unreleased and registers every scene as a separate downloadable picture', () => {
    expect(SJB_STEP_REPEAT.status).toBe('In progress · Not for release');
    expect(SJB_WORKSTREAMS.find(w => w.id === 'step-repeat')?.status).toBe('in progress');
    for (const scene of SJB_STEP_REPEAT_SCENES.scenes) {
      expect(SJB_SELECTABLE_CORE_ASSETS.some(a => a.url === scene.image && a.group === 'Step-repeat-scenes')).toBe(true);
      expect(SJB_PUBLIC_DESIGNER_FILES.some(f => f.files.some(a => a.url === scene.image))).toBe(true);
      expect(SJB_WORKSTREAMS.find(w => w.id === 'step-repeat')?.links?.some(a => a.url === scene.image)).toBe(true);
    }
  });
});