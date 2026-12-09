import { useState } from 'react';
import { Badge, Button } from '@/design-system/element';
import { unfiledBowlAssets } from '@/lib/sjb-asset-index';
import { useSessionUser } from '@/hooks/use-session-user';
import { useSjbIsAdmin } from '../SjbPrivateAssets';
import { useSjbShare } from '../SjbShare';
export interface UnfiledAssetsProps { area: string }
export function UnfiledAssets({ area }: UnfiledAssetsProps) {
  const user = useSessionUser(); const share = useSjbShare(); const admin = useSjbIsAdmin();
  const [limit, setLimit] = useState(60);
  const rows = unfiledBowlAssets(Boolean(user), share, admin).filter(asset => area === 'all' || asset.areas.includes(area as typeof asset.area));
  return <section aria-labelledby="unfiled-heading" className="my-6"><h2 id="unfiled-heading" className="text-2xl font-bold">Unfiled</h2><p className="my-3 text-sm text-muted-foreground">{rows.length} source-reference findings · Internal review only · Files preserved, no release decision.</p><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{rows.slice(0, limit).map(asset => <article key={asset.id} className="min-w-0 rounded-md border border-border p-4">
    {asset.preview && asset.area !== 'Credentials' && <img src={asset.preview} alt={asset.title} loading="lazy" className="mb-3 aspect-square w-full object-contain bg-muted" />}
    <Badge variant="outline">{asset.status}</Badge><h3 className="mt-2 break-words text-sm font-semibold">{asset.title}</h3><p className="mt-1 break-words text-xs text-muted-foreground">{asset.file}</p><p className="mt-2 text-xs text-muted-foreground">{asset.area}</p>
  </article>)}</div>{rows.length > limit && <Button variant="outline" className="mt-4" onClick={() => setLimit(value => value + 60)}>Show 60 more</Button>}</section>;
}
