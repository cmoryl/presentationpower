import { describe, expect, it } from 'vitest';
import { SJB_MERCH_PRICE_COUNT, SJB_MERCH_PRICE_SECTIONS, SJB_MERCH_PRICING } from '../sjb-merch-prices';
import { SJB_WORKSTREAMS } from '../sjb-workstreams';
import { SJB_TAILGATE_SECTIONS } from '../sjb-tailgate-area';

const item = (name: string) => SJB_MERCH_PRICE_SECTIONS.flatMap(s => s.items.map(i => ({ ...i, section: s.en }))).filter(i => i.en === name);

describe('Merch Mercado prices', () => {
  it('prices the adult T-shirt at the confirmed $25', () => {
    expect(item('T-Shirt (Adult)')).toEqual([expect.objectContaining({ usd: 25, es: 'Camiseta (adulto)', section: 'Clothes' })]);
  });
  it('lists the new Visor and Mesh Bag under Accessories at $18 each', () => {
    for (const name of ['Visor', 'Mesh Bag']) expect(item(name)).toEqual([expect.objectContaining({ usd: 18, isNew: true, section: 'Accessories' })]);
    expect(SJB_MERCH_PRICING.newTagPages).toBe('33–34');
  });
  it('has one tag page per priced item after the four list pages', () => {
    expect(SJB_MERCH_PRICE_COUNT).toBe(30);
    expect(SJB_MERCH_PRICING.lists).toHaveLength(4);
    expect(SJB_MERCH_PRICING.lists.length + SJB_MERCH_PRICE_COUNT).toBe(SJB_MERCH_PRICING.canva.pages);
  });
  it('gives every section and item a Spanish name and a whole-dollar price', () => {
    for (const s of SJB_MERCH_PRICE_SECTIONS) {
      expect(s.es.trim()).not.toBe('');
      for (const i of s.items) { expect(i.es.trim()).not.toBe(''); expect(Number.isInteger(i.usd) && i.usd > 0).toBe(true); }
    }
  });
  it('records the pricing set as updated on December 12 with its public Canva link, in the Tailgate area', () => {
    const work = SJB_WORKSTREAMS.find(w => w.id === 'merch-mercado-pricing');
    expect(work).toMatchObject({ status: 'live', updated: '2026-12-12', liveFile: { url: 'https://canva.link/4ol12nup4qiqt9z' } });
    expect(SJB_TAILGATE_SECTIONS.some(s => s.id === 'merch-mercado')).toBe(true);
  });
});

import { bowlAssetsForAccess } from "@/lib/sjb-asset-index";
import { readFileSync } from "node:fs";

describe("old table-style price sheet", () => {
  it("is listed for nobody", () => {
    for (const [signedIn, share, admin] of [[true, false, true], [true, false, false], [false, true, false]] as const)
      expect(bowlAssetsForAccess(signedIn, share, admin).filter((a) => /merch-mart-prices/.test(a.url))).toHaveLength(0);
  });
  it("is not shown on the merchandise page", () => {
    expect(readFileSync("src/components/events/sjb-merch/SjbMerchPages.tsx", "utf8")).not.toMatch(/merch-mart-prices/);
  });
});
