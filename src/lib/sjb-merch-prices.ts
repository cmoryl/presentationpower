import list1 from '@/assets/sjb-merch/sjb-merch-mercado-price-list-1.jpg.asset.json';
import list2 from '@/assets/sjb-merch/sjb-merch-mercado-price-list-2.jpg.asset.json';
import list3 from '@/assets/sjb-merch/sjb-merch-mercado-price-list-3.jpg.asset.json';
import list4 from '@/assets/sjb-merch/sjb-merch-mercado-price-list-4.jpg.asset.json';
import tags from '@/assets/sjb-merch/sjb-merch-mercado-price-tags-sheet.jpg.asset.json';

/**
 * Merch Mercado prices: the one source for the price table, the register and the asset listing.
 * A price change is applied here, on the Canva list pages (1–4) and on the item's own tag page together.
 */
export interface SjbMerchPrice { en: string; es: string; usd: number; isNew?: true }
export interface SjbMerchPriceSection { id: string; en: string; es: string; items: readonly SjbMerchPrice[] }

export const SJB_MERCH_PRICE_SECTIONS: readonly SjbMerchPriceSection[] = [
  { id: 'beach-essentials', en: 'Beach Essentials', es: 'Esenciales de playa', items: [
    { en: 'SPF Kit', es: 'Kit de protección solar', usd: 8 },
    { en: 'Beach Mesh Bag', es: 'Bolso de playa de malla', usd: 18 },
    { en: 'Water Bottle', es: 'Botella de agua', usd: 20 },
    { en: 'Cooling Towel', es: 'Toalla refrescante', usd: 35 },
    { en: 'Cotton Twill Visor', es: 'Visera de algodón', usd: 16 },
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
    { en: 'Tote Bag', es: 'Bolsa de tela', usd: 12 },
    { en: 'Sport Bag', es: 'Bolso deportivo', usd: 18 },
    { en: 'Enamel Pins', es: 'Pines de esmalte', usd: 6 },
    { en: 'Scarf', es: 'Bufanda', usd: 40 },
    { en: 'Visor', es: 'Visera', usd: 18, isNew: true },
    { en: 'Mesh Bag', es: 'Bolsa de malla', usd: 18, isNew: true },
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
export const SJB_MERCH_PRICING = {
  id: 'merch-mercado-pricing',
  title: 'Merch Mercado · Price Lists & Price Tags',
  titleEs: 'Merch Mercado · Listas de precios y etiquetas',
  updated: '2026-12-12',
  /** Public view link (TransPerfect, 2026-12-12): shown to everyone, share pages included. */
  canva: { url: 'https://canva.link/4ol12nup4qiqt9z', title: 'San Juan Bowl 2026_Price Lists V2', pages: 34 },
  pageMap: [
    { pages: '1–4', label: 'Price lists', detail: `${LIST_SIZE}, layered images` },
    { pages: '5–34', label: 'Item price tags', detail: '1920 × 1080 px each, layered: background plate, name, Spanish name and price' },
  ],
  newTagPages: '33–34',
  style: 'Tag-style “giveaway card” look: cream burst paper, cyan halftone, navy frame with yellow pinstripe, Heading Now 31–38 Bold slanted, dimensional yellow prices. Every item is bilingual (English + Spanish). All layers at 3× print resolution.',
  lists: [list1, list2, list3, list4].map((p, i) => ({
    id: `merch-mercado-price-list-${i + 1}`, label: `Price list ${i + 1} · Lista de precios ${i + 1}`, image: p.url,
    file: `sjb-merch-mercado-price-list-${i + 1}.jpg`, page: i + 1, width: 1224, height: 1584, size: LIST_SIZE,
  })),
  tags: {
    id: 'merch-mercado-price-tags-sheet', label: 'Item price tags · Etiquetas de precio', image: tags.url,
    file: 'sjb-merch-mercado-price-tags-sheet.jpg', width: 3296, height: 2272, size: '30 tags · 1920 × 1080 px each',
  },
  rules: [
    'Adult T-shirt price confirmed at $25; all four lists and its tag are corrected.',
    'Visor and Mesh Bag ($18 each) added under Accessories, each with its own tag (Canva pages 33–34).',
    'The old table-style price lists are retired and no longer shown; the tag-style lists are the masters.',
    'Any future price change is applied to the price data, the list pages and the matching tag together.',
  ],
} as const;
