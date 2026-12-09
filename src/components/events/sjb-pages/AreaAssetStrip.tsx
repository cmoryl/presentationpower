import { Link } from '@tanstack/react-router';
import { Button } from '@/design-system/element';
import { useSessionUser } from '@/hooks/use-session-user';
import { useSjbShare } from '../SjbShare';
import { useSjbIsAdmin } from '../SjbPrivateAssets';
import { bowlAssetsForAccess, type SjbAssetArea } from '@/lib/sjb-asset-index';
export interface AreaAssetStripProps { area: SjbAssetArea }
export function AreaAssetStrip({ area }: AreaAssetStripProps) {
  const user = useSessionUser(); const share = useSjbShare(); const admin = useSjbIsAdmin();
  const assets = bowlAssetsForAccess(Boolean(user), share, admin).filter(asset => asset.areas.includes(area));
  const counts = new Map<string, number>(); assets.forEach(asset => counts.set(asset.status, (counts.get(asset.status) ?? 0) + 1));
  return <div className="my-5 flex flex-wrap items-center gap-3 border-y border-border py-3 text-xs"><strong>Assets in this area</strong>{[...counts].map(([status, n]) => <span key={status}>{status} · {n}</span>)}<Button asChild variant="link" size="sm"><Link to={share ? '/share/san-juan-bowl/assets' : '/events/san-juan-bowl/assets'} search={{ area }}>Open in Master Assets</Link></Button></div>;
}