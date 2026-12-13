import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ExternalLink, ArrowUpRight } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/design-system/element';
import type { SjbTeamId } from '@/lib/sjb-team-assets';
import {
  SJB_PLAYER_CARD_CAPTION, SJB_PLAYER_CARD_TEMPLATES, SJB_PLAYER_SOCIAL_BANNERS, SJB_SOCIAL_BANNER_NOTE,
  SJB_TEAM_CARD_ASSETS, SJB_TEAM_CARD_CANVA, SJB_TEAM_CARD_NAMES, SJB_TEAM_CARD_ORDER, type SjbPlayerBannerFile, type SjbPlayerCardTemplate, sjbPlayerKey } from '@/lib/sjb-team-cards';

/** Enlarged viewer over one team's cards and banners: arrows, keyboard, thumbnails, download and live Canva link. */
function useTeamCardViewer(teamId: SjbTeamId, templatesOnly = false) {
  const items = useMemo(() => SJB_TEAM_CARD_ASSETS.filter(a => a.teamId === teamId && (!templatesOnly || a.template)), [teamId, templatesOnly]);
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
      <DialogDescription>{item.width} × {item.height} px · {(index ?? 0) + 1} of {items.length} </DialogDescription>
      <div className="relative flex min-h-0 flex-1 items-center justify-center bg-muted">
        <img key={item.url} src={item.url} alt={item.title} width={item.width} height={item.height} className="h-auto max-h-[58dvh] w-auto max-w-full object-contain" />
        <Button variant="secondary" size="icon" aria-label="Previous card" onClick={() => step(-1)} className="absolute left-2 top-1/2 size-11 -translate-y-1/2 shadow-md"><ChevronLeft aria-hidden /></Button>
        <Button variant="secondary" size="icon" aria-label="Next card" onClick={() => step(1)} className="absolute right-2 top-1/2 size-11 -translate-y-1/2 shadow-md"><ChevronRight aria-hidden /></Button>
      </div>
      <div role="group" aria-label="All cards for this team" className="flex shrink-0 gap-2 overflow-x-auto pb-1">{items.map((a, i) => <Button variant="ghost" key={a.url} type="button" aria-label={`Show ${a.title}`} aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)} className={`h-16 w-auto shrink-0 p-0 cursor-pointer overflow-hidden rounded-sm border-2 bg-muted focus-visible:outline-2 focus-visible:outline-ring ${i === index ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'}`}><img src={a.url} alt="" loading="lazy" className="h-full w-auto" /></Button>)}</div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <Button asChild size="sm"><a href={item.canvaUrl} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open live Canva file</a></Button>
        <Button asChild variant="outline" size="sm"><a href={item.url} download={item.file}><Download aria-hidden />Download JPG</a></Button>
      </div>
    </DialogContent>}
  </Dialog>;
  return { open, dialog };
}

function TemplateCard({ t, onOpen }: { t: SjbPlayerCardTemplate; onOpen: (url: string) => void }) {
  const team = SJB_TEAM_CARD_NAMES[t.teamId];
  return <figure className="min-w-0 shrink-0">
    <Button variant="ghost" type="button" onClick={() => onOpen(t.image)} aria-label={`View ${team} ${t.format} player card larger`} className="sjb-team-template block h-auto cursor-pointer overflow-hidden rounded-sm border border-border bg-muted p-0 focus-visible:outline-2 focus-visible:outline-ring">
      <img src={t.image} alt={`${team} player card template · ${t.format} ${t.ratio}`} width={t.width} height={t.height} loading="lazy" className="h-36 w-auto sm:h-72" /></Button>
    <figcaption className="mt-2 flex items-center justify-between gap-2 text-sm"><span><span className="block font-semibold">{t.format}<span className="hidden sm:inline"> · {t.ratio}</span></span><span className="hidden text-xs text-muted-foreground sm:block">{t.width} × {t.height}</span></span>
      <Button asChild variant="ghost" size="icon" className="size-11"><a href={t.image} download={t.file} aria-label={`Download ${team} ${t.format} player card JPG`} title="Download JPG"><Download aria-hidden /></a></Button></figcaption>
  </figure>;
}

export interface SjbPlayerCardTemplatesProps { teamId: SjbTeamId; className?: string }
/** Designer's live Canva player-card templates for one team: Feed, Square and Story at true proportions. */
export function SjbPlayerCardTemplates({ teamId, className }: SjbPlayerCardTemplatesProps) {
  const viewer = useTeamCardViewer(teamId, true);
  return <section id="player-card-templates" className={className}>
    <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-bold">Player card templates</h2>
      <Button asChild size="sm" className="min-h-11"><a href={SJB_TEAM_CARD_CANVA[teamId]} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open live Canva file</a></Button></div>
    <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{SJB_PLAYER_CARD_CAPTION}</p>
    <div className="sjb-team-dark sjb-team-panel sjb-team-stage mt-5 flex flex-wrap items-end justify-center gap-x-3 gap-y-5 rounded-md p-4 sm:gap-x-8 sm:p-8">{SJB_PLAYER_CARD_TEMPLATES.filter(t => t.teamId === teamId).map(t => <TemplateCard key={t.id} t={t} onOpen={viewer.open} />)}</div>
    {viewer.dialog}
  </section>;
}

const PLAYER_GROUPS = [['all', 'All'], ['offense', 'Offense'], ['defense', 'Defense'], ['special', 'Special teams']] as const;
type PlayerGroup = typeof PLAYER_GROUPS[number][0];
/** Unit a listed position belongs to; anything unrecognised stays visible under All only. */
export function sjbPlayerGroup(position: string): Exclude<PlayerGroup, 'all'> | null {
  if (/^(QB|RB|WR|TE|OL)$/.test(position)) return 'offense';
  if (/^(DL|LB|DB|CB|S|NKL)$/.test(position)) return 'defense';
  if (/^(K|P)$/.test(position)) return 'special';
  return null;
}
const PLAYERS_SHOWN_FIRST = 10;

function BannerFigure({ img, label, width, height, alt }: { img: SjbPlayerBannerFile; label: string; width: number; height: number; alt: string }) {
  return <figure className="flex min-w-0 flex-col items-center">
    <img key={img.url} src={img.url} alt={alt} width={width} height={height} className="h-auto max-h-[52dvh] w-auto max-w-full bg-muted object-contain" />
    <figcaption className="mt-2 flex w-full flex-wrap items-center justify-between gap-2"><span className="text-sm font-medium">{label} · {width} × {height}</span>
      <Button asChild variant="outline" size="sm" className="min-h-11"><a href={img.url} download={img.file} aria-label={`Download ${alt} JPG`}><Download aria-hidden />Download</a></Button></figcaption>
  </figure>;
}

export interface SjbPlayerSocialBannersProps { teamId: SjbTeamId; className?: string }
/** Player social banners: a compact player grid; each player opens with Square and Story side by side. */
export function SjbPlayerSocialBanners({ teamId, className }: SjbPlayerSocialBannersProps) {
  const players = SJB_PLAYER_SOCIAL_BANNERS[teamId];
  const team = SJB_TEAM_CARD_NAMES[teamId];
  const [group, setGroup] = useState<PlayerGroup>('all');
  const [showAll, setShowAll] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const listed = useMemo(() => group === 'all' ? players : players.filter(p => sjbPlayerGroup(p.position) === group), [players, group]);
  const visible = showAll ? listed : listed.slice(0, PLAYERS_SHOWN_FIRST);
  const openIndex = openKey === null ? -1 : listed.findIndex(p => sjbPlayerKey(p) === openKey);
  const current = openIndex >= 0 ? listed[openIndex] : undefined;
  const step = useCallback((by: number) => setOpenKey(k => { const i = listed.findIndex(p => sjbPlayerKey(p) === k); const next = listed[(i + by + listed.length) % listed.length]; return i < 0 || !next ? k : sjbPlayerKey(next); }), [listed]);
  useEffect(() => {
    // A shared link to one player opens that player straight away.
    const key = window.location.hash.startsWith('#player-') ? window.location.hash.slice('#player-'.length) : '';
    if (key && players.some(p => sjbPlayerKey(p) === key)) { setShowAll(true); setOpenKey(key); }
  }, [players]);
  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, step]);
  return <section id="social-banners" className={className}>
    <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-2xl font-bold">Social banners — players</h2>
      {players.length > 0 && <p className="mt-2 text-sm text-muted-foreground">{players.length} {players.length === 1 ? 'player' : 'players'} · Square 1:1 / Story 9:16</p>}</div>
      {players.length > PLAYERS_SHOWN_FIRST / 2 && <div role="group" aria-label="Show players by unit" className="sjb-team-player-filters flex flex-wrap gap-1 border-b border-border">{PLAYER_GROUPS.map(([id, label]) => <Button key={id} size="sm" className="min-h-11 rounded-none" variant="ghost" aria-pressed={id === group} onClick={() => { setGroup(id); setShowAll(false); }}>{label}</Button>)}</div>}</div>
    {players.length === 0 ? <p className="mt-4 text-muted-foreground">{team} player banners to follow.</p> : <>
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{visible.map(p => <li key={sjbPlayerKey(p)} id={`player-${sjbPlayerKey(p)}`} className="min-w-0 scroll-mt-48">
        <Button variant="ghost" type="button" onClick={() => setOpenKey(sjbPlayerKey(p))} aria-label={`View #${p.number} ${p.name}, ${p.position}: square and Story banners`} className="sjb-team-player-tile group block h-auto w-full cursor-pointer overflow-hidden rounded-md p-0 text-left whitespace-normal focus-visible:outline-2 focus-visible:outline-ring">
          <span className="sjb-team-player-art block overflow-hidden"><img src={p.squareImg.url} alt="" width={1080} height={1080} loading="lazy" className="aspect-square w-full object-cover" /></span>
          <span className="flex items-center gap-2 px-2.5 py-3 sm:gap-3 sm:px-3"><span aria-hidden className="sjb-team-display sjb-team-player-number shrink-0">{p.number}</span><span className="min-w-0 flex-1"><span className="block text-sm leading-5 font-semibold max-sm:line-clamp-2 sm:truncate">{p.name}</span><span className="sjb-team-player-meta block truncate text-xs">{p.position}{p.review ? ' · Awaiting review' : <span className="max-sm:hidden"> · Square + Story</span>}</span></span><ArrowUpRight aria-hidden className="sjb-team-player-arrow size-4 shrink-0" /></span>
        </Button></li>)}</ul>
      {listed.length === 0 && <p className="mt-4 text-muted-foreground">No {team} players listed in this group yet.</p>}
      {listed.length > PLAYERS_SHOWN_FIRST && <Button variant="outline" className="mt-4 min-h-11" aria-expanded={showAll} onClick={() => setShowAll(v => !v)}>{showAll ? 'Show fewer players' : `Show all ${listed.length} players`}</Button>}
    </>}
    <p className="mt-5 border-l-2 border-primary pl-3 text-sm text-muted-foreground">{SJB_SOCIAL_BANNER_NOTE}</p>
    <Dialog open={Boolean(current)} onOpenChange={o => { if (!o) setOpenKey(null); }}>
      {current && <DialogContent data-player-banner-viewer className="flex max-h-[96dvh] w-[calc(100vw-1rem)] max-w-4xl flex-col gap-3 overflow-y-auto p-4 sm:p-6">
        <DialogTitle className="pr-8 text-base sm:text-lg">#{current.number} {current.name} · {current.position}</DialogTitle>
        <DialogDescription>{team} · {openIndex + 1} of {listed.length}{current.review ? ` · ${current.review}` : ''}</DialogDescription>
        <div className="grid grid-cols-[16fr_9fr] items-start gap-3 sm:gap-6">
          <BannerFigure img={current.squareImg} label="Square 1:1" width={1080} height={1080} alt={`${team} #${current.number} ${current.name} square social banner`} />
          <BannerFigure img={current.storyImg} label="Story 9:16" width={1080} height={1920} alt={`${team} #${current.number} ${current.name} Story social banner`} />
        </div>
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
          <Button asChild size="sm" className="min-h-11"><a href={current.canvaUrl ?? SJB_TEAM_CARD_CANVA[teamId]} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Edit in Canva</a></Button>
          {listed.length > 1 && <div className="flex gap-2"><Button variant="outline" size="sm" className="min-h-11" onClick={() => step(-1)}><ChevronLeft aria-hidden />Previous player</Button><Button variant="outline" size="sm" className="min-h-11" onClick={() => step(1)}>Next player<ChevronRight aria-hidden /></Button></div>}
        </div>
      </DialogContent>}
    </Dialog>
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
