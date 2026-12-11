import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import inventory from './sjb-pointer-inventory.json';

interface Pointer { url: string; original_filename: string; size: number; created_at: string }
describe('Bowl pointer inventory', () => {
  it('contains exactly the pointer files used by the full asset index', () => {
    const current = import.meta.glob<Pointer>([
      '../assets/sjb*/**/*.asset.json', '../assets/sjb*.asset.json', '../assets/san-juan-bowl/**/*.asset.json',
      '!../assets/sjb-canva/action-accent-portrait.png.asset.json', '!../assets/sjb-canva/action-accent-story.png.asset.json', '!../assets/sjb-canva/action-accent-tall.png.asset.json',
      '!../assets/sjb-canva/stadium-email-header.png.asset.json', '!../assets/sjb-canva/stadium-email-hero.png.asset.json', '!../assets/sjb-canva/stadium-email-signature.png.asset.json',
    ], { eager: true, import: 'default' });
    if (process.env['SJB_GENERATE_POINTER_INVENTORY'] === '1') {
      writeFileSync(new URL('./sjb-pointer-inventory.json', import.meta.url), JSON.stringify(current));
      return;
    }
    expect(Object.keys(current).length).toBeGreaterThan(4000);
    expect(inventory).toEqual(current);
  });
});
