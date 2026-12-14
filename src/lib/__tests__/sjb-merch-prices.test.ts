import { describe, expect, it } from 'vitest';
import { SJB_MERCH_PRICE_COUNT, SJB_MERCH_PRICE_SECTIONS, SJB_MERCH_PRICING } from '../sjb-merch-prices';
import { SJB_WORKSTREAMS } from '../sjb-workstreams';
import { SJB_TAILGATE_SECTIONS } from '../sjb-tailgate-area';

const item = (name: string) => SJB_MERCH_PRICE_SECTIONS.flatMap(s => s.items.map(i => ({ ...i, section: s.en }))).filter(i => i.en === name);

describe('Merch Mercado prices', () => {
  it('prices the adult T-shirt at the confirmed $25', () => {
    expect(item('T-Shirt (Adult)')).toEqual([expect.objectContaining({ usd: 25, es: 'Camiseta (adulto)', section: 'Clothes' })]);
  });
  it('matches the expanded master Visor tag at $16 without duplicating its earlier variants', () => {
    expect(item('Visor')).toEqual([expect.objectContaining({ usd: 16, section: 'Accessories' })]);
    expect(item('Cotton Twill Visor')).toEqual([]);
    expect(item('Mesh Bag')).toEqual([]);
  });
  it('adds the souvenir coin at $5 from Canva page 2', () => {
    expect(item('Souvenir Coin')).toEqual([expect.objectContaining({ usd: 5, section: 'Accessories' })]);
    expect(SJB_MERCH_PRICING.newTagPages).toBe('2');
  });
  it('matches the expanded master Tote Bag tag at $5', () => {
    expect(item('Tote Bag')).toEqual([expect.objectContaining({ usd: 5 })]);
  });
  it('keeps Beach Mesh Bag at $18', () => {
    expect(item('Beach Mesh Bag')).toEqual([expect.objectContaining({ usd: 18 })]);
  });
  it('has one tag per priced item and six actual list pages', () => {
    expect(SJB_MERCH_PRICE_COUNT).toBe(29);
    expect(SJB_MERCH_PRICING.lists.map(list => list.page)).toEqual([1, 31, 32, 33, 34, 35]);
    expect(SJB_MERCH_PRICING.lists.length + SJB_MERCH_PRICE_COUNT).toBe(SJB_MERCH_PRICING.canva.pages);
  });
  it('gives every section and item a Spanish name and a whole-dollar price', () => {
    for (const s of SJB_MERCH_PRICE_SECTIONS) {
      expect(s.es.trim()).not.toBe('');
      for (const i of s.items) { expect(i.es.trim()).not.toBe(''); expect(Number.isInteger(i.usd) && i.usd > 0).toBe(true); }
    }
  });
  it('records the expanded master with its public view link and unresolved list discrepancies', () => {
    const work = SJB_WORKSTREAMS.find(w => w.id === 'merch-mercado-pricing');
    expect(work).toMatchObject({ status: 'live', updated: '2026-12-14', liveFile: { url: 'https://www.canva.com/design/DAHdoPgBmXo/view' } });
    expect(work?.previews).toHaveLength(7);
    expect(work?.open).toHaveLength(1);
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
