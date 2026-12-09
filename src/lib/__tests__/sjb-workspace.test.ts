import { describe, expect, it } from 'vitest';
import { isBowlWorkspacePath } from '../sjb-workspace';

describe('standalone Bowl workspace', () => {
  it('uses Bowl-only chrome on its home and every app/share descendant', () => {
    for (const path of ['/events/san-juan-bowl', '/events/san-juan-bowl/brand-kit', '/events/san-juan-bowl/main-stage', '/share/san-juan-bowl', '/share/san-juan-bowl/assets']) {
      expect(isBowlWorkspacePath(path)).toBe(true);
    }
  });
  it('preserves Element chrome outside the exact Bowl namespace', () => {
    for (const path of ['/', '/events', '/events/next', '/events/san-juan-bowl-other', '/admin']) {
      expect(isBowlWorkspacePath(path)).toBe(false);
    }
  });
});