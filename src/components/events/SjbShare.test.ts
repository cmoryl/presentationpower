import { describe, expect, it } from 'vitest';
import { sjbPagePath } from './SjbShare';

describe('SjbPage destinations', () => {
  it('links the approved shirt directly in app and public contexts', () => {
    expect(sjbPagePath('tshirts', false)).toBe('/events/san-juan-bowl/tshirts');
    expect(sjbPagePath('tshirts', true)).toBe('/share/san-juan-bowl/tshirts');
  });
});
