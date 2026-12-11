import type { SjbSelectableAsset } from './sjb-asset-selection';

export const SJB_ASSET_AREAS = ['Brand', 'Tailgate', 'Main stage', 'Creator Zone', 'Socials', 'Print', 'Signage', 'Event materials', 'Stadium', 'Billboards', 'Email', 'Credentials', 'Apparel', 'Ticketing'] as const;
export type SjbAssetArea = typeof SJB_ASSET_AREAS[number];
export const SJB_ASSET_STATUSES = ['Current', 'Test', 'In progress', 'Superseded', 'Retired', 'Reference', 'Parked', 'Unlabeled'] as const;
export type SjbAssetStatus = typeof SJB_ASSET_STATUSES[number];
export const SJB_ASSET_KINDS = ['artwork', 'vector graphic', 'live source', 'preview', 'reference', 'dimension drawing', 'video', 'digital ticket banner'] as const;
export type SjbAssetKind = typeof SJB_ASSET_KINDS[number];
export type SjbAssetLanguage = 'EN' | 'ES' | 'Bilingual' | 'none';
export interface SjbIndexedAsset {
  id: string; title: string; area: SjbAssetArea; areas: SjbAssetArea[]; kind: SjbAssetKind; status: SjbAssetStatus;
  language: SjbAssetLanguage; sizeLabel: string; formats: string[]; sourceLiveFile: string | null; updated: string | null;
  url: string; preview: string; file: string; paths: string[]; bytes: number | null; public: boolean; adminOnly: boolean;
  registered: boolean; unfiled?: boolean; original?: SjbSelectableAsset;
}
export interface SjbAssetFilters { area?: string; status?: string; kind?: string; language?: string; showArchive?: boolean }
export function filterBowlAssets(assets: readonly SjbIndexedAsset[], filters: SjbAssetFilters = {}) {
  return assets.filter(asset => !asset.unfiled && (filters.showArchive || asset.status === 'Current' || asset.status === 'Unlabeled') && (!filters.area || filters.area === 'all' || asset.areas.includes(filters.area as SjbAssetArea)) && (!filters.status || filters.status === 'all' || asset.status === filters.status) && (!filters.kind || filters.kind === 'all' || asset.kind === filters.kind) && (!filters.language || filters.language === 'all' || asset.language === filters.language));
}
