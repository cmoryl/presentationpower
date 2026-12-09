import aliases from './sjb-asset-aliases.json';
const byUrl: Readonly<Record<string, string>> = aliases;
/** Byte-verified aliases only. Old immutable hosted files remain untouched. */
export function canonicalBowlUrl(url: string): string { return byUrl[url] ?? url; }
export function canonicalBowlPointers<T extends { url?: string; default?: { url?: string } }>(pointers: Record<string, T>): Record<string, T> {
  return Object.fromEntries(Object.entries(pointers).map(([key, pointer]) => [key, {
    ...pointer,
    ...(pointer.url ? { url: canonicalBowlUrl(pointer.url) } : {}),
    ...(pointer.default?.url ? { default: { ...pointer.default, url: canonicalBowlUrl(pointer.default.url) } } : {}),
  }]));
}
