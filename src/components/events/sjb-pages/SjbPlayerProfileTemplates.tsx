import { Download, ExternalLink } from 'lucide-react';
import { Badge, Button } from '@/design-system/element';
import { useSessionUser } from '@/hooks/use-session-user';
import type { SjbTeamId } from '@/lib/sjb-team-assets';
import { SJB_PLAYER_PROFILE_TEMPLATES, SJB_PLAYER_PROFILE_CANVA } from '@/lib/sjb-player-profiles';
import { useSjbShare } from '../SjbShare';
import { SjbNotForRelease } from './SjbNotForRelease';

export interface SjbPlayerProfileTemplatesProps { teamId: SjbTeamId; className?: string }
export function SjbPlayerProfileTemplates({ teamId, className }: SjbPlayerProfileTemplatesProps) {
  const userId = useSessionUser();
  const share = useSjbShare();
  const canva = SJB_PLAYER_PROFILE_CANVA[teamId];
  return <section id="player-profiles" className={className}>
    <h2 className="text-2xl font-bold">Player profile templates</h2>
    <div className="mt-3"><SjbNotForRelease /></div>
    <p className="mt-3 text-sm text-muted-foreground">Blank templates and sample layouts. Player portraits, names, numbers and sourced statistics still need to be supplied and cleared by the team.</p>
    <div className="mt-6 grid gap-6 md:grid-cols-2">
      {SJB_PLAYER_PROFILE_TEMPLATES.filter(t => t.teamId === teamId).map(t => <article key={t.id} className="min-w-0 overflow-hidden rounded-md border border-border bg-card">
        <a href={t.preview} target="_blank" rel="noreferrer" aria-label={`View ${t.format} player profile example`} className="flex h-96 items-center justify-center bg-muted p-4 focus-visible:outline-2 focus-visible:outline-ring"><img src={t.preview} alt={`${teamId === 'south-alabama' ? 'South Alabama' : 'Fresno State'} ${t.format} player profile sample with empty photo and statistics fields`} loading="lazy" className="h-full max-w-full object-contain" /></a>
        <div className="space-y-4 p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">{t.format === 'feed' ? 'Feed portrait' : 'Story'}</h3><Badge variant="outline">{t.width} × {t.height}</Badge></div>
          <div className="flex flex-wrap gap-2"><Button asChild><a href={t.source} download><Download aria-hidden />Layered PowerPoint</a></Button><Button asChild variant="outline"><a href={t.blank} download><Download aria-hidden />Blank SVG</a></Button><Button asChild variant="outline"><a href={t.example} download><Download aria-hidden />Example SVG</a></Button></div>
          <p className="text-xs leading-relaxed text-muted-foreground">Separate text, photo placeholder, logo and graphic layers. SVG text uses Geist; install it or outline text before handoff. No real player or statistics are represented.</p>
        </div>
      </article>)}
    </div>
    {userId && !share && <div className="mt-5 border-l-2 border-primary pl-4"><Button asChild variant="outline"><a href={canva.url} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Canva concept draft</a></Button><p className="mt-2 text-sm text-muted-foreground">{canva.note} Canva drafts are separate from the layered download layouts and are not release-ready masters.</p></div>}
  </section>;
}