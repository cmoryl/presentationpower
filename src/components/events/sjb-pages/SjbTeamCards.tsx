import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Download, ExternalLink, Maximize2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Badge, Button } from '@/design-system/element';
import type { SjbTeamId } from '@/lib/sjb-team-assets';
import {
  SJB_PLAYER_CARD_CAPTION, SJB_PLAYER_CARD_TEMPLATES, SJB_PLAYER_SOCIAL_BANNERS, SJB_SOCIAL_BANNER_NOTE,
  SJB_TEAM_CARD_ASSETS, SJB_TEAM_CARD_CANVA, SJB_TEAM_CARD_NAMES, SJB_TEAM_CARD_ORDER, type SjbPlayerBannerFile, type SjbPlayerCardTemplate, sjbPlayerKey } from '@/lib/sjb-team-cards';

/** Enlarged viewer over one team's cards and banners: arrows, keyboard, thumbnails, download and live Canva link. */
function useTeamCardViewer(teamId: SjbTeamId) {
  const items = useMemo(() => SJB_TEAM_CARD_ASSETS.filter(a => a.teamId === teamId), [teamId]);
  const [index, setIndex] = useState<number | null>(null);
  const open = useCallback((url: string) => { const i = items.findIndex(a => a.url === url); if (i >= 0) setIndex(i); }, [items]);
  const step = useCallback((by: number) => setIndex(i => i === null ? i : (i + by + items.length) % items.length), [items.length]);
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, step]);
  const item = index === null ? undefined : items[index];
  const dialog = <Dialog open={Boolean(item)} onOpenChange={o => { if (!o) setIndex(null); }}>
    {item && <DialogContent data-team-card-viewer className="flex max-h-[96dvh] w-[calc(100vw-1rem)] max-w-5xl flex-col gap-3 p-4 sm:p-6">
      <DialogTitle className="pr-8 text-base sm:text-lg">{item.title}</DialogTitle>
      <DialogDescription>{item.width} × {item.height} px · {(index ?? 0) + 1} of {items.length} · Use the arrows or ← → keys to browse.</DialogDescription>
      <div className="relative flex min-h-0 flex-1 items-center justify-center bg-muted">
        <img key={item.url} src={item.url} alt={item.title} width={item.width} height={item.height} className="h-auto max-h-[58dvh] w-auto max-w-full object-contain" />
        <Button variant="secondary" size="icon" aria-label="Previous card" onClick={() => step(-1)} className="absolute left-2 top-1/2 size-11 -translate-y-1/2 shadow-md"><ChevronLeft aria-hidden /></Button>
        <Button variant="secondary" size="icon" aria-label="Next card" onClick={() => step(1)} className="absolute right-2 top-1/2 size-11 -translate-y-1/2 shadow-md"><ChevronRight aria-hidden /></Button>
      </div>
      <div role="group" aria-label="All cards for this team" className="flex shrink-0 gap-2 overflow-x-auto pb-1">{items.map((a, i) => <button key={a.url} type="button" aria-label={`Show ${a.title}`} aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)} className={`h-16 shrink-0 cursor-pointer overflow-hidden rounded-sm border-2 bg-muted focus-visible:outline-2 focus-visible:outline-ring ${i === index ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'}`}><img src={a.url} alt="" loading="lazy" className="h-full w-auto" /></button>)}</div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <Button asChild size="sm"><a href={item.canvaUrl} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open live Canva file</a></Button>
        <Button asChild variant="outline" size="sm"><a href={item.url} download={item.file}><Download aria-hidden />Download JPG</a></Button>
      </div>
    </DialogContent>}
  </Dialog>;
  return { open, dialog };
}

function ViewButton({ onOpen, label, children }: { onOpen: () => void; label: string; children: ReactNode }) {
  return <button type="button" onClick={onOpen} aria-label={label} className="group relative block w-full cursor-pointer bg-muted p-3 focus-visible:outline-2 focus-visible:outline-ring">
    {children}
    <span aria-hidden className="pointer-events-none absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-background/90 text-foreground opacity-80 shadow-md transition-opacity group-hover:opacity-100"><Maximize2 className="size-4" /></span>
  </button>;
}

function TemplateCard({ t, onOpen }: { t: SjbPlayerCardTemplate; onOpen: (url: string) => void }) {
  const team = SJB_TEAM_CARD_NAMES[t.teamId];
  return <article className="min-w-0 overflow-hidden rounded-md border border-border bg-card">
    <ViewButton onOpen={() => onOpen(t.image)} label={`View ${team} ${t.format} player card larger`}><img src={t.image} alt={`${team} player card template · ${t.format} ${t.ratio}`} width={t.width} height={t.height} loading="lazy" className="mx-auto h-auto w-full" style={{ aspectRatio: `${t.width} / ${t.height}` }} /></ViewButton>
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
  const viewer = useTeamCardViewer(teamId);
  return <section id="player-card-templates" className={className}>
    <h2 className="text-2xl font-bold">Player card templates</h2>
    <p className="mt-2 text-sm text-muted-foreground">{SJB_PLAYER_CARD_CAPTION} Select a card to view it larger.</p>
    <div className="mt-5 grid items-start gap-5 sm:grid-cols-3">{SJB_PLAYER_CARD_TEMPLATES.filter(t => t.teamId === teamId).map(t => <TemplateCard key={t.id} t={t} onOpen={viewer.open} />)}</div>
    {viewer.dialog}
  </section>;
}

function BannerFigure({ img, label, width, height, alt, onOpen }: { img: SjbPlayerBannerFile; label: string; width: number; height: number; alt: string; onOpen: (url: string) => void }) {
  return <figure className="min-w-0">
    <ViewButton onOpen={() => onOpen(img.url)} label={`View ${alt} larger`}><img src={img.url} alt={alt} width={width} height={height} loading="lazy" className="mx-auto h-auto w-full" style={{ aspectRatio: `${width} / ${height}` }} /></ViewButton>
    <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2"><span className="text-sm font-medium">{label} · {width} × {height}</span>
      <Button asChild variant="outline" size="sm"><a href={img.url} download={img.file} aria-label={`Download ${alt} JPG`}><Download aria-hidden />Download</a></Button></figcaption>
  </figure>;
}

export interface SjbPlayerSocialBannersProps { teamId: SjbTeamId; className?: string }
/** Player social banners: one row per player, Square and Story side by side. */
export function SjbPlayerSocialBanners({ teamId, className }: SjbPlayerSocialBannersProps) {
  const players = SJB_PLAYER_SOCIAL_BANNERS[teamId];
  const team = SJB_TEAM_CARD_NAMES[teamId];
  const viewer = useTeamCardViewer(teamId);
  return <section id="social-banners" className={className}>
    <h2 className="text-2xl font-bold">Social banners — players</h2>
    {players.length > 0 && <nav aria-label={`${team} players`} className="mt-4 flex flex-wrap gap-2">{players.map(p => <Button asChild key={sjbPlayerKey(p)} variant="outline" size="sm" className="min-h-11"><a href={`#player-${sjbPlayerKey(p)}`}>#{p.number} {p.name} · {p.position}</a></Button>)}</nav>}
    {players.length === 0 ? <p className="mt-4 text-muted-foreground">{team} player banners to follow.</p> : <div className="mt-5 divide-y divide-border border-y border-border">{players.map(p => <article key={sjbPlayerKey(p)} id={`player-${sjbPlayerKey(p)}`} className="scroll-mt-48 py-6">
      <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-lg font-semibold">#{p.number} {p.name} · {p.position}</h3>
        <Button asChild size="sm"><a href={p.canvaUrl ?? SJB_TEAM_CARD_CANVA[teamId]} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Edit in Canva</a></Button></div>
      {p.review && <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"><Badge variant="outline">Awaiting review</Badge>{p.review}</p>}
      <div className="mt-4 grid max-w-3xl grid-cols-[16fr_9fr] items-start gap-4 sm:gap-6">
        <BannerFigure img={p.squareImg} label="Square 1:1" width={1080} height={1080} alt={`${team} #${p.number} ${p.name} square social banner`} onOpen={viewer.open} />
        <BannerFigure img={p.storyImg} label="Story 9:16" width={1080} height={1920} alt={`${team} #${p.number} ${p.name} Story social banner`} onOpen={viewer.open} />
      </div>
    </article>)}</div>}
    <p className="mt-4 border-l-2 border-primary pl-3 text-sm text-muted-foreground">{SJB_SOCIAL_BANNER_NOTE}</p>
    {viewer.dialog}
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
