import { Download, ExternalLink } from 'lucide-react';
import { Badge, Button } from '@/design-system/element';
import type { SjbTeamId } from '@/lib/sjb-team-assets';
import {
  SJB_PLAYER_CARD_CAPTION, SJB_PLAYER_CARD_TEMPLATES, SJB_PLAYER_SOCIAL_BANNERS, SJB_SOCIAL_BANNER_NOTE,
  SJB_TEAM_CARD_CANVA, SJB_TEAM_CARD_NAMES, SJB_TEAM_CARD_ORDER, type SjbPlayerBannerFile, type SjbPlayerCardTemplate,
} from '@/lib/sjb-team-cards';

function TemplateCard({ t }: { t: SjbPlayerCardTemplate }) {
  const team = SJB_TEAM_CARD_NAMES[t.teamId];
  return <article className="min-w-0 overflow-hidden rounded-md border border-border bg-card">
    <div className="bg-muted p-3"><img src={t.image} alt={`${team} player card template · ${t.format} ${t.ratio}`} width={t.width} height={t.height} loading="lazy" className="mx-auto h-auto w-full" style={{ aspectRatio: `${t.width} / ${t.height}` }} /></div>
    <div className="space-y-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">{t.format} · {t.ratio}</h3><Badge variant="outline">{t.width} × {t.height}</Badge></div>
      <div className="flex flex-wrap gap-2">
        <Button asChild size="sm"><a href={t.canvaUrl} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open live Canva file</a></Button>
        <Button asChild variant="outline" size="sm"><a href={t.image} download={t.file} aria-label={`Download ${team} ${t.format} player card JPG`}><Download aria-hidden />Download JPG</a></Button>
      </div>
    </div>
  </article>;
}

export interface SjbPlayerCardTemplatesProps { teamId: SjbTeamId; className?: string }
/** Designer's live Canva player-card templates for one team: Feed, Square and Story at true proportions. */
export function SjbPlayerCardTemplates({ teamId, className }: SjbPlayerCardTemplatesProps) {
  return <section id="player-card-templates" className={className}>
    <h2 className="text-2xl font-bold">Player card templates</h2>
    <p className="mt-2 text-sm text-muted-foreground">{SJB_PLAYER_CARD_CAPTION}</p>
    <div className="mt-5 grid items-start gap-5 sm:grid-cols-3">{SJB_PLAYER_CARD_TEMPLATES.filter(t => t.teamId === teamId).map(t => <TemplateCard key={t.id} t={t} />)}</div>
  </section>;
}

function BannerFigure({ img, label, width, height, alt }: { img: SjbPlayerBannerFile; label: string; width: number; height: number; alt: string }) {
  return <figure className="min-w-0">
    <div className="bg-muted p-3"><img src={img.url} alt={alt} width={width} height={height} loading="lazy" className="mx-auto h-auto w-full" style={{ aspectRatio: `${width} / ${height}` }} /></div>
    <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2"><span className="text-sm font-medium">{label} · {width} × {height}</span>
      <Button asChild variant="outline" size="sm"><a href={img.url} download={img.file} aria-label={`Download ${alt} JPG`}><Download aria-hidden />Download</a></Button></figcaption>
  </figure>;
}

export interface SjbPlayerSocialBannersProps { teamId: SjbTeamId; className?: string }
/** Player social banners: one row per player, Square and Story side by side. */
export function SjbPlayerSocialBanners({ teamId, className }: SjbPlayerSocialBannersProps) {
  const players = SJB_PLAYER_SOCIAL_BANNERS[teamId];
  const team = SJB_TEAM_CARD_NAMES[teamId];
  return <section id="social-banners" className={className}>
    <h2 className="text-2xl font-bold">Social banners — players</h2>
    {players.length === 0 ? <p className="mt-4 text-muted-foreground">{team} player banners to follow.</p> : <div className="mt-5 divide-y divide-border border-y border-border">{players.map(p => <article key={p.number} className="py-6">
      <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-lg font-semibold">#{p.number} {p.name} · {p.position}</h3>
        <Button asChild size="sm"><a href={SJB_TEAM_CARD_CANVA[teamId]} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Edit in Canva</a></Button></div>
      <div className="mt-4 grid max-w-3xl grid-cols-[16fr_9fr] items-start gap-4 sm:gap-6">
        <BannerFigure img={p.squareImg} label="Square 1:1" width={1080} height={1080} alt={`${team} #${p.number} ${p.name} square social banner`} />
        <BannerFigure img={p.storyImg} label="Story 9:16" width={1080} height={1920} alt={`${team} #${p.number} ${p.name} Story social banner`} />
      </div>
    </article>)}</div>}
    <p className="mt-4 border-l-2 border-primary pl-3 text-sm text-muted-foreground">{SJB_SOCIAL_BANNER_NOTE}</p>
  </section>;
}

/** Production register view: both teams side by side, South Alabama left and Fresno State right. */
export function SjbPlayerCardTemplatesProduction() {
  return <section id="player-card-templates" aria-labelledby="player-card-templates-heading" className="mt-10 scroll-mt-48">
    <h2 id="player-card-templates-heading" className="border-b border-border pb-3 text-2xl font-semibold">Player card templates</h2>
    <p className="mt-3 text-sm text-muted-foreground">{SJB_PLAYER_CARD_CAPTION}</p>
    <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-8">{SJB_TEAM_CARD_ORDER.map(teamId => <div key={teamId} className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-lg font-semibold">{SJB_TEAM_CARD_NAMES[teamId]}</h3>
        <Button asChild size="sm"><a href={SJB_TEAM_CARD_CANVA[teamId]} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open live Canva file</a></Button></div>
      <div className="mt-4 grid grid-cols-3 items-start gap-2 sm:gap-3">{SJB_PLAYER_CARD_TEMPLATES.filter(t => t.teamId === teamId).map(t => <figure key={t.id} className="min-w-0">
        <a href={t.image} download={t.file} aria-label={`Download ${SJB_TEAM_CARD_NAMES[teamId]} ${t.format} player card JPG`} className="block bg-muted p-1 focus-visible:outline-2 focus-visible:outline-ring"><img src={t.image} alt={`${SJB_TEAM_CARD_NAMES[teamId]} player card template · ${t.format} ${t.ratio}`} width={t.width} height={t.height} loading="lazy" className="h-auto w-full" style={{ aspectRatio: `${t.width} / ${t.height}` }} /></a>
        <figcaption className="mt-2 text-xs"><span className="block font-medium">{t.format} · {t.ratio}</span><span className="text-muted-foreground">{t.width} × {t.height}</span></figcaption>
      </figure>)}</div>
    </div>)}</div>
  </section>;
}
