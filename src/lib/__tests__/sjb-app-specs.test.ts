import { describe, expect, it } from 'vitest';
import { SJB_APP_SPECS, validSjbAppOutput } from '../sjb-app-specs';

describe('Bowl app outputs', () => {
  it('has only the two requested sizes', () => {
    expect(SJB_APP_SPECS.map(({ width, height }) => [width, height])).toEqual([[800, 512], [430, 932]]);
    expect(validSjbAppOutput('cover-photo', { width: 800, height: 512, format: 'png', bytes: 200_000 })).toBe(true);
    expect(validSjbAppOutput('cover-photo', { width: 800, height: 513, format: 'png', bytes: 200_000 })).toBe(false);
  });
  it('requires splash JPG or PNG strictly smaller than 750 KB', () => {
    for (const format of ['jpg', 'png']) expect(validSjbAppOutput('splash-screen', { width: 430, height: 932, format, bytes: 749_999 })).toBe(true);
    expect(validSjbAppOutput('splash-screen', { width: 430, height: 932, format: 'png', bytes: 750_000 })).toBe(false);
    expect(validSjbAppOutput('splash-screen', { width: 430, height: 932, format: 'webp', bytes: 100_000 })).toBe(false);
    expect(validSjbAppOutput('splash-screen', { width: 932, height: 430, format: 'png', bytes: 100_000 })).toBe(false);
  });
});