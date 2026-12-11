import { describe, expect, it } from 'vitest';
import { SJB_STEP_REPEAT_OPTIONS } from '../sjb-step-repeat-options';

describe('Backdrop alternatives', () => {
  it('offers Pairs, Mirror and Shuffle in all four colours', () => {
    expect(SJB_STEP_REPEAT_OPTIONS.map(item => item.key)).toEqual(['scatter', 'pairs', 'mirror', 'shuffle', 'compact', 'south-alabama', 'fresno-state']);
    for (const item of SJB_STEP_REPEAT_OPTIONS) {
      expect(item.colours.map(colour => colour.key)).toEqual(['white', 'sky', 'yellow', 'navy']);
      for (const colour of item.colours) {
        expect(colour.files.map(file => file.label)).toEqual(['Editable SVG', 'Print PDF', 'ZIP']);
        expect(new Set(colour.files.map(file => file.url)).size).toBe(3);
      }
    }
  });
});