import { describe, expect, it } from 'vitest';
import { SJB_SONESTA_SCREEN } from '../sjb-sonesta-screen';
import { SJB_WORKSTREAMS } from '../sjb-workstreams';
import { SJB_SELECTABLE_CORE_ASSETS } from '../sjb-asset-selection';

describe('Sonesta hotel large screen', () => {
  it('uses the exact supplied 3840 × 864 pixel size', () => {
    expect([SJB_SONESTA_SCREEN.width, SJB_SONESTA_SCREEN.height]).toEqual([3840, 864]);
  });
  it('delivers still artwork only as selected', () => {
    expect(SJB_SONESTA_SCREEN.format).toBe('png');
    expect(SJB_SELECTABLE_CORE_ASSETS.filter(asset => asset.group === 'Sonesta-screen').map(asset => asset.file.split('.').pop())).toEqual(['png', 'svg']);
    expect(SJB_SONESTA_SCREEN.filename).toContain('3840x864');
    expect('video' in SJB_SONESTA_SCREEN).toBe(false);
  });
  it('keeps this new screen in review without changing released elevators', () => {
    expect(SJB_WORKSTREAMS.find(work => work.id === 'sonesta-screen')?.status).toBe('in progress');
    expect(SJB_WORKSTREAMS.find(work => work.id === 'hotel-elevators')?.status).toBe('released');
  });
});