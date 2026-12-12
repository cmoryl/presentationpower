import { describe, expect, it } from 'vitest';
import { SJB_SPONSORS } from './sjb-sponsors';

describe('Bowl sponsor downloads', () => {
  it('includes supplied Share.com vectors, PNG and public package alongside Ticketera', () => {
    expect(SJB_SPONSORS.map(sponsor => sponsor.name)).toEqual(['Ticketera', 'Share.com']);
    const share = SJB_SPONSORS.find(sponsor => sponsor.id === 'share-com');
    expect(share?.files.filter(file => file.file.endsWith('.svg'))).toHaveLength(7);
    expect(share?.files.filter(file => file.file.endsWith('.png'))).toHaveLength(1);
    expect(share?.package?.url).toMatch(/^\/__l5e\/assets-v1\/.+\.zip$/);
    expect(share?.files.every(file => file.url.startsWith('/__l5e/assets-v1/'))).toBe(true);
  });
  it('does not list shop. — it is not a Bowl sponsor (TransPerfect, December 12)', () => {
    expect(SJB_SPONSORS.some(sponsor => /shop/i.test(sponsor.name) || sponsor.id === 'shop')).toBe(false);
  });
  it('offers the full official share.com wordmark without removing the supplied originals', () => {
    const share = SJB_SPONSORS.find(sponsor => sponsor.id === 'share-com');
    expect(share?.files[0]?.file).toBe('share-com-official-wordmark.svg');
    expect(share?.files[0]?.ground).toBe('dark');
    expect(share?.files.some(file => file.file === 'share-logo_navy-pink-dot_transparent.svg')).toBe(true);
  });
});