import { describe, expect, it } from 'vitest';
import { SJB_CANVA_GALLERY } from '@/lib/sjb-canva-gallery';
import { sjbIllustratorMaster, sjbIllustratorMasterIds } from '@/lib/sjb-illustrator-masters';

describe('Bowl social Illustrator packages', () => {
  const socials = SJB_CANVA_GALLERY.filter(d => !d.format?.startsWith('email'));

  it('every saved non-email social has an editable Illustrator package', () => {
    const missing = socials.filter(d => d.status === 'saved' && !sjbIllustratorMaster(d.id)).map(d => d.id);
    expect(missing).toEqual([]);
  });

  it('packages exist only for gallery designs and the sixteen performer campaign designs', () => {
    const ids = new Set(SJB_CANVA_GALLERY.map(d => d.id));
    // Performer campaign packages stay saved while their designs sit outside the social gallery.
    const performer = ['DAHcrvCO2xU', 'DAHctmHxKwc', 'DAHcyktT4bA', 'DAHcyt-6Qy4', 'DAHdKQUr9hs', 'DAHdL-wOhdA', 'DAHdL0OfcGw', 'DAHdL1GNliI', 'DAHdL2Ij0Wg', 'DAHdL6LXOU8', 'DAHdL8RoXZo', 'DAHdL94OE6Y', 'DAHdL9w7Xb8', 'DAHdLyR18YA', 'DAHdLynN9q0', 'DAHdLzKyrsI'];
    expect(sjbIllustratorMasterIds().filter(id => !ids.has(id)).sort()).toEqual([...performer].sort());
  });
});
