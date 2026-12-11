import { Link } from '@tanstack/react-router';
import { Button } from '@/design-system/element';
import { useSjbShare } from '../SjbShare';
import { SJB_ASSET_STATUSES, filterBowlAssets, type SjbAssetArea } from '@/lib/sjb-asset-shared';
import { useAreaAssets } from './useAreaAssets';
import { Badge } from '@/design-system/element';
import { SjbNotForRelease } from './SjbNotForRelease';
export interface AreaAssetStripProps { area: SjbAssetArea }
export function AreaAssetStrip({ area }: AreaAssetStripProps) {
  const share = useSjbShare();
  const assets = useAreaAssets(area).filter(asset => asset.areas.includes(area));
  const counts = new Map<string, number>(); assets.forEach(asset => counts.set(asset.status, (counts.get(asset.status) ?? 0) + 1));
  const pictures = filterBowlAssets(assets).filter(asset => asset.preview && asset.kind !== 'live source').slice(0, 12);
  return <section aria-label="Assets in this area" className="my-5 border-y border-border py-3">
    <div className="flex flex-wrap items-center gap-3 text-xs"><strong>Assets in this area</strong>{SJB_ASSET_STATUSES.filter(status => counts.has(status)).map(status => <span key={status}>{status} · {counts.get(status)}</span>)}<Button asChild variant="link" size="sm"><Link to={share ? '/share/san-juan-bowl/assets' : '/events/san-juan-bowl/assets'} search={{ area }}>Open in Master Assets</Link></Button></div>
    {pictures.length > 0 && <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">{pictures.map(asset => <figure key={asset.id} className="min-w-0"><div className="relative flex aspect-square items-center justify-center bg-muted"><img src={asset.preview} alt={asset.title} loading="lazy" className="h-full w-full object-contain" />{asset.status === 'In progress' && <SjbNotForRelease variant="overlay" />}</div><figcaption className="mt-2 break-words text-xs">{asset.title}<Badge variant="outline" className="mt-1">{asset.status}</Badge></figcaption></figure>)}</div>}
  </section>;
}
