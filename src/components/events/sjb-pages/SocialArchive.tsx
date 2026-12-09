import { Link } from '@tanstack/react-router';
import { Badge, Button } from '@/design-system/element';
import { SJB_SOCIAL_ARCHIVE } from '@/lib/sjb-social-archive';
import { useSessionUser } from '@/hooks/use-session-user';
import { useSjbShare } from '../SjbShare';
export interface SocialArchiveProps { children?: never }
export function SocialArchive(_props: SocialArchiveProps) {
  const user = useSessionUser(); const share = useSjbShare();
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {SJB_SOCIAL_ARCHIVE.map(card => <article key={card.id} className="min-w-0 rounded-md border border-border p-4">
      <h3 className="font-semibold">{card.title}</h3><Badge variant="outline" className="my-2">{card.status}</Badge><p className="text-sm text-muted-foreground">{card.images.length} preserved pictures</p>
      {user && !share && <details className="mt-3"><summary className="cursor-pointer text-sm">View archived pictures</summary><div className="mt-3 grid grid-cols-2 gap-2">{card.images.map((image, n) => <figure key={`${image.url}:${n}`}><img src={image.url} alt={image.title} loading="lazy" className="aspect-square w-full object-contain bg-muted" /><figcaption className="mt-1 text-xs">{image.title}</figcaption></figure>)}</div></details>}
    </article>)}
    <article className="min-w-0 rounded-md border border-border p-4"><h3 className="font-semibold">Calendar campaigns · parked for 2027</h3><Badge variant="outline" className="my-2">Parked</Badge>{!share && <Button asChild variant="outline" size="sm" className="max-w-full whitespace-normal"><Link to="/events/san-juan-bowl/social-calendar">Open parked calendar</Link></Button>}</article>
  </div>;
}
