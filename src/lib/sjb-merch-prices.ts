import list1 from '@/assets/sjb-merch-refresh-20261214/sjb-merch-price-list-1-bilingual-816x1056.jpg.asset.json';
import list2 from '@/assets/sjb-merch-refresh-20261214/sjb-merch-price-list-2-bilingual-816x1056.jpg.asset.json';
import list3 from '@/assets/sjb-merch-refresh-20261214/sjb-merch-price-list-3-bilingual-816x1056.jpg.asset.json';
import list4 from '@/assets/sjb-merch-refresh-20261214/sjb-merch-price-list-4-bilingual-816x1056.jpg.asset.json';
import list5 from '@/assets/sjb-merch-refresh-20261214/sjb-merch-price-list-5-bilingual-816x1056.jpg.asset.json';
import list6 from '@/assets/sjb-merch-refresh-20261214/sjb-merch-price-list-6-bilingual-816x1056.jpg.asset.json';
import tags from '@/assets/sjb-merch-refresh-20261214/sjb-merch-price-tags-bilingual-3296x2272.jpg.asset.json';

/**
 * Merch Mercado prices: the one source for the price table, the register and the asset listing.
 * A price change is applied here, on the Canva list pages (1, 31–35) and on the item's own tag page together.
 */
export interface SjbMerchPrice { en: string; es: string; usd: number; isNew?: true }
export interface SjbMerchPriceSection { id: string; en: string; es: string; items: readonly SjbMerchPrice[] }

export const SJB_MERCH_PRICE_SECTIONS: readonly SjbMerchPriceSection[] = [
  { id: 'beach-essentials', en: 'Beach Essentials', es: 'Esenciales de playa', items: [
    { en: 'SPF Kit', es: 'Kit de protección solar', usd: 8 },
    { en: 'Beach Mesh Bag', es: 'Bolso de playa de malla', usd: 18 },
    { en: 'Water Bottle', es: 'Botella de agua', usd: 20 },
    { en: 'Cooling Towel', es: 'Toalla refrescante', usd: 35 },
  ] },
  { id: 'clothes', en: 'Clothes', es: 'Ropa', items: [
    { en: 'T-Shirt (Youth)', es: 'Camiseta (juvenil)', usd: 18 },
    { en: 'T-Shirt (Adult)', es: 'Camiseta (adulto)', usd: 25 },
    { en: 'Poncho', es: 'Poncho', usd: 12 },
    { en: 'Hoodie', es: 'Sudadera con capucha', usd: 42 },
  ] },
  { id: 'stadium-essentials', en: 'Stadium Essentials', es: 'Esenciales de estadio', items: [
    { en: 'Portable Fan', es: 'Abanico portátil', usd: 15 },
    { en: 'Stadium Cushion', es: 'Cojín de estadio', usd: 25 },
    { en: 'Stadium Aluminum Cup', es: 'Vaso de aluminio', usd: 8 },
    { en: 'Rally Towel', es: 'Toalla de ánimo', usd: 8 },
  ] },
  { id: 'accessories', en: 'Accessories', es: 'Accesorios', items: [
    { en: 'Legacy Hat EZA', es: 'Gorra Legacy EZA', usd: 35 },
    { en: 'Legacy Hat Rempa', es: 'Gorra Legacy Rempa', usd: 40 },
    { en: 'Umbrella', es: 'Sombrilla', usd: 15 },
    { en: 'Straw Hat', es: 'Sombrero de paja', usd: 15 },
    { en: 'Sunglasses', es: 'Gafas de sol', usd: 8 },
    { en: 'Tote Bag', es: 'Bolsa de tela', usd: 5 },
    { en: 'Sport Bag', es: 'Bolso deportivo', usd: 18 },
    { en: 'Enamel Pins', es: 'Pines de esmalte', usd: 6 },
    { en: 'Scarf', es: 'Bufanda', usd: 40 },
    { en: 'Visor', es: 'Visera', usd: 16 },
    { en: 'Souvenir Coin', es: 'Moneda de recuerdo', usd: 5, isNew: true },
  ] },
  { id: 'all-things-football', en: 'All Things Football', es: 'Todo fútbol', items: [
    { en: 'Football (Youth)', es: 'Balón (juvenil)', usd: 50 },
    { en: 'Football (Adult)', es: 'Balón (adulto)', usd: 50 },
    { en: 'Small Football Souvenir', es: 'Balón souvenir pequeño', usd: 19 },
    { en: 'Medium Football Souvenir', es: 'Balón souvenir mediano', usd: 24 },
    { en: 'Football Jersey', es: 'Camiseta de fútbol', usd: 48 },
    { en: 'Team T-Shirt', es: 'Camiseta del equipo', usd: 25 },
  ] },
];
export const SJB_MERCH_PRICE_COUNT = SJB_MERCH_PRICE_SECTIONS.reduce((n, s) => n + s.items.length, 0);

const LIST_SIZE = 'US Letter · 8.5 × 11 in';
const LIST_PAGES = [1, 31, 32, 33, 34, 35] as const;
export const SJB_MERCH_PRICING = {
  id: 'merch-mercado-pricing',
  title: 'Merch Mercado · Price Lists & Price Tags',
  titleEs: 'Merch Mercado · Listas de precios y etiquetas',
  updated: '2026-12-14',
  /** Expanded master selected December 14; public view only, never an edit link. */
  canva: { id: 'DAHdoPgBmXo', url: 'https://www.canva.com/design/DAHdoPgBmXo/view', title: 'San Juan Bowl 2026_Price Lists V2', pages: 35, sourceUpdatedAt: '2026-12-14T03:15:42Z' },
  pageMap: [
    { pages: '1, 31–35', label: 'Price lists', detail: `${LIST_SIZE}, six saved list variants; page 1 includes the souvenir coin` },
    { pages: '2–30', label: 'Item price tags', detail: '1920 × 1080 px each; 29 tags, including the souvenir coin on page 2' },
  ],
  newTagPages: '2',
  style: 'Latest expanded Canva master: six bilingual price-list variants and 29 item tags. Saved artwork is shown unchanged. JPG exports are RGB previews, not certified print masters.',
  lists: [list1, list2, list3, list4, list5, list6].map((p, i) => ({
    id: `merch-mercado-price-list-${i + 1}`, label: `Price list ${i + 1} · Lista de precios ${i + 1}`, image: p.url,
    file: p.original_filename, page: LIST_PAGES[i], width: 816, height: 1056, size: LIST_SIZE,
  })),
  tags: {
    id: 'merch-mercado-price-tags-sheet', label: 'Item price tags · Etiquetas de precio', image: tags.url,
    file: tags.original_filename, width: 3296, height: 2272, size: '29 tags · 1920 × 1080 px each',
  },
  tagSource: 'Canva pages 2–30 · 29 tags · 1920 × 1080 px each · Contact sheet of every tag; Souvenir Coin is page 2',
  rules: [
    'Expanded live master selected December 14: Souvenir Coin $5, Tote Bag $5 and Visor $16, matching page 1 and the individual tags.',
    'Adult T-shirt remains $25; Beach Mesh Bag remains $18. The expanded master has one Visor tag and one Beach Mesh Bag tag, not the two additional tags from the earlier file.',
    'The old table-style price lists remain retired. Saved list variants on pages 31–35 contain conflicting prices or earlier item coverage; reconcile them in Canva before print release.',
    'Any future price change is applied to the price data, the list pages and the matching tag together.',
  ],
} as const;
