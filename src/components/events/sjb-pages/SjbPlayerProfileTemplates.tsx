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
    <p className="mt-3 text-sm text-muted-foreground">Distressed jersey player-card edition. Player portraits, names, numbers and sourced statistics still need to be supplied and cleared by the team.</p>
    <div className="mt-6 grid gap-6 md:grid-cols-2">
      {SJB_PLAYER_PROFILE_TEMPLATES.filter(t => t.teamId === teamId).map(t => <article key={t.id} className="min-w-0 overflow-hidden rounded-md border border-border bg-card">
        <a href={t.preview} target="_blank" rel="noreferrer" aria-label={`View ${t.format} player profile example`} className="flex h-[32rem] items-center justify-center bg-muted p-4 focus-visible:outline-2 focus-visible:outline-ring"><img src={t.preview} alt={`${teamId === 'south-alabama' ? 'South Alabama' : 'Fresno State'} distressed jersey ${t.format} trading-card sample with mesh, varsity stripes, stadium scene and pending player portrait`} loading="lazy" className="h-full max-w-full object-contain drop-shadow-xl" /></a>
        <div className="space-y-4 p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">{t.format === 'feed' ? 'Jersey · Feed portrait' : 'Jersey · Story'}</h3><Badge variant="outline">{t.width} × {t.height}</Badge></div>
          <div className="flex flex-wrap gap-2"><Button asChild><a href={t.source} download><Download aria-hidden />Layered PowerPoint</a></Button><Button asChild variant="outline"><a href={t.blank} download><Download aria-hidden />Blank SVG</a></Button><Button asChild variant="outline"><a href={t.example} download><Download aria-hidden />Example SVG</a></Button></div>
          <p className="text-xs leading-relaxed text-muted-foreground">Separate jersey mesh, distressed stripes, metallic frame, illustrative stadium, logo and live-text layers. Number 00 is a placeholder; fabric and foil are simulated. SVG text uses Geist; install it or outline before handoff. No real player or statistics are represented.</p>
        </div>
      </article>)}
    </div>
    {userId && !share && <div className="mt-5 border-l-2 border-primary pl-4"><Button asChild variant="outline"><a href={canva.url} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Earlier Canva concept</a></Button><p className="mt-2 text-sm text-muted-foreground">{canva.note} These earlier Canva drafts do not contain the jersey edition. Import the new layered PowerPoint into Canva to work from this version.</p></div>}
  </section>;
}