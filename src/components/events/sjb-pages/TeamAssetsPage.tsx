import { useFollowSjbLang } from '@/lib/sjb-language';
import { useState, type CSSProperties } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import { Badge, Button } from '@/design-system/element';
import { useSessionUser } from '@/hooks/use-session-user';
import { SjbShell, SjbLink, useSjbShare } from '../SjbShare';
import { SJB_EVENT, SJB_LOGOS } from '@/lib/san-juan-bowl';
import { sjbTeam, sjbTeamAssets, type SjbTeamId } from '@/lib/sjb-team-assets';
import { SJB_TEAM_LOGO_LIBRARY, SJB_TEAM_UNIVERSITY_GUIDE } from '@/lib/sjb-team-logo-sources';
import { sjbMasterAssets } from '@/lib/sjb-asset-selection';
import { indexedMasterAssets } from '@/lib/sjb-asset-index';
import { set5RemovalsOptions } from '@/lib/sjb-set5-availability';
import { masterAssetRemovalsOptions } from '@/lib/sjb-master-asset-availability';
import { SJB_SOCIAL_SETS } from '@/lib/sjb-social-sets';
import { SJB_APPROVED_SHIRT } from '@/lib/sjb-approved-shirt';
import { SjbTeamDownloads } from './SjbTeamDownloads';
import { SjbNotForRelease } from './SjbNotForRelease';
import { TeamBillboards } from './TeamBillboards';
import { SjbTeamGameDay } from './SjbTeamGameDay';
import { SjbTeamSectionNav } from './SjbTeamSectionNav';
import { SjbPlayerCardTemplates, SjbPlayerSocialBanners } from './SjbTeamCards';
import { SJB_TEAM_CARD_URLS } from '@/lib/sjb-team-cards';
import { SJB_TEAM_PAGE_HEROES } from '@/lib/sjb-team-page-heroes';
import { SjbLayeredHero } from '../SjbLayeredHero';
import { SJB_TEAM_PROFILES } from '@/lib/sjb-team-profile';
import { SJB_TEAM_HELMETS, SJB_TEAM_HELMET_NOTE } from '@/lib/sjb-team-helmets';
import { SJB_TEAM_TRIFOLD, sjbTeamTrifoldSheet } from '@/lib/sjb-team-trifold';
import { PlanZoomFrame } from '@/components/events/PlanZoomFrame';

export interface TeamAssetsPageProps { teamId: SjbTeamId }
export function TeamAssetsPage({ teamId }: TeamAssetsPageProps) {
  const share = useSjbShare();
  const userId = useSessionUser();
  const staff = Boolean(userId) && !share;
  const { data: removedSet5 } = useSuspenseQuery(set5RemovalsOptions);
  const { data: removedMaster } = useSuspenseQuery(masterAssetRemovalsOptions);
  const { facts, side } = sjbTeam(teamId);
  const hero = SJB_TEAM_PAGE_HEROES[teamId];
  const [lang, setLang] = useState<'EN' | 'ES'>('EN');
  useFollowSjbLang(site => setLang(site === 'es' ? 'ES' : 'EN'));
  const catalogue = sjbMasterAssets(removedSet5, removedMaster);
  const assets = sjbTeamAssets(teamId, indexedMasterAssets(catalogue, staff, share).filter(a => !removedMaster.includes(a.id)), staff);
  const removedUrls = new Set(sjbMasterAssets(removedSet5).filter(a => removedMaster.includes(a.id)).map(a => a.url));
  const marks = SJB_TEAM_LOGO_LIBRARY.filter(m => m.team === side).map(m => ({ ...m, files: m.files.filter(f => !removedUrls.has(f.url)) })).filter(m => m.files.length > 0);
  const images = assets.filter(a => /action|player/i.test(`${a.title} ${a.file}`) && !SJB_TEAM_CARD_URLS.has(a.url));
  const socials = assets.filter(a => a.areas.some(area => ['Socials', 'Billboards', 'Email'].includes(area)) && !images.includes(a) && !/logo/i.test(a.id) && !SJB_TEAM_CARD_URLS.has(a.url));
  const visibleSocials = socials.filter(a => a.language === lang || a.language === 'Bilingual' || a.language === 'none');
  const downloads = assets.map(a => a.original ?? { id: a.id, label: a.title, file: a.file, url: a.url, preview: a.preview, group: a.area, source: 'Existing team asset registry', note: a.status });
  const toolkit = side === 'away' ? SJB_EVENT.away.brandGuide : null;
  const profile = SJB_TEAM_PROFILES[teamId];
  const other = sjbTeam(profile.otherTeam).facts;
  const helmet = SJB_TEAM_HELMETS.find(h => h.team === side);
  const trifold = sjbTeamTrifoldSheet(teamId);
  const colours: readonly { name: string; pms: string; hex: string | null }[] = facts.colors;
  const teamInk = { '--team-a': colours[0]?.hex ?? 'var(--sjb-navy)', '--team-b': colours[1]?.hex ?? 'var(--sjb-navy)' } as CSSProperties;
  const scoreboard = [['Kickoff', SJB_EVENT.localKickoffLabel], ['Date', SJB_EVENT.datesLabel], ['Venue', SJB_EVENT.venue], ['Side in every layout', profile.layoutSide]] as const;
  const sectionClass = 'sjb-team-section scroll-mt-28 border-t border-border py-10 sm:py-12';
  const cards = (rows: typeof assets, compact = false) => <div data-compact={compact || undefined} className={compact ? "mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5" : "mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}>{rows.map(a => <article key={a.url} className="sjb-team-asset min-w-0 overflow-hidden rounded-md border border-border bg-card">
    {a.preview && <div className={`flex items-center justify-center bg-muted ${compact ? "aspect-[3/2] p-1.5" : "aspect-[4/3] p-3"}`}><img src={a.preview} alt={a.title.replace(/SJB/g, 'San Juan Bowl')} loading="lazy" className="max-h-full max-w-full object-contain" /></div>}
    <div className={compact ? "space-y-1.5 p-2.5" : "space-y-3 p-4"}>{!compact && <Badge variant="outline">{a.language === 'none' ? a.formats.join(' / ').toUpperCase() : a.language}</Badge>}<h3 className={compact ? "text-xs font-semibold leading-snug" : "text-base font-semibold"}>{a.title.replace(/SJB/g, 'San Juan Bowl')}</h3>{a.status === 'In progress' && <SjbNotForRelease />}<p className={compact ? "text-xs text-muted-foreground" : "text-sm text-muted-foreground"}>{compact ? `${a.formats.join(' / ').toUpperCase()} · ${a.sizeLabel}` : a.sizeLabel}</p><Button asChild variant="outline" size="sm" className={compact ? "h-8 px-2 text-xs" : undefined}><a href={a.url} download={a.file} aria-label={`Download ${a.title.replace(/SJB/g, 'San Juan Bowl')}`}><Download aria-hidden />Download</a></Button></div>
  </article>)}</div>;
  return <SjbShell><div data-sjb-team-hero className="sjb-team-hero-bleed relative overflow-hidden"><SjbNotForRelease variant="overlay" className="static! shadow-none!" /><SjbLayeredHero layers={hero.layers} teamLogo={hero.layers.teamLogoSrc} bowlLogo={SJB_LOGOS.find(l => l.id === 'dark')?.svg ?? ''} date={SJB_EVENT.datesLabel} venue={`${SJB_EVENT.venue} · ${SJB_EVENT.city}`} label={`${facts.name} ${facts.mascot} · ${SJB_EVENT.datesLabel} · ${SJB_EVENT.venue}`} /></div><main data-sjb-team-page={teamId} style={teamInk} className="sjb-team-page mx-auto max-w-6xl px-4 pb-10 sm:px-6">
    <header id="team-top" className="sjb-team-header sjb-team-dark sjb-team-bleed scroll-mt-48 pt-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <SjbLink page={share ? 'kit' : 'event'} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground hover:underline max-md:hidden">← {share ? 'Bowl brand kit' : 'Bowl overview'}</SjbLink>
        <nav aria-label="Choose team" className="sjb-team-switch flex min-w-0 max-w-full">
          {(['south-alabama', 'fresno-state'] as const).map(id => {
            const team = sjbTeam(id).facts;
            return <SjbLink key={id} page={id} aria-current={id === teamId ? 'page' : undefined} className="sjb-team-switch-tab" style={{ '--tab-team': team.colors[1]?.hex ?? team.colors[0]?.hex ?? 'var(--sjb-gold)' } as CSSProperties}>
              <span className="sjb-team-switch-logo"><img src={team.logo.url} alt="" /></span>
              <span className="min-w-0"><span className="sjb-team-switch-meta">{team.conference}</span><span className="sjb-team-switch-name">{team.name}</span></span>
            </SjbLink>;
          })}
        </nav>
      </div>
      <div className="sjb-team-identity flex flex-wrap items-end justify-between gap-5 pt-6 sm:pt-8"><div className="flex min-w-0 items-center gap-4 sm:gap-6"><span className="sjb-team-logo-chip flex h-20 w-24 shrink-0 items-center justify-center p-2 sm:h-28 sm:w-32"><img src={facts.logo.url} alt={`${facts.name} official supplied logo`} className="max-h-full max-w-full object-contain" /></span><div className="min-w-0"><p className="sjb-team-eyebrow mb-2">{facts.conference} · {side === 'away' ? 'Away team' : 'Home team'}</p><h1 className="text-5xl font-bold sm:text-7xl">{facts.name} <span className="sjb-team-mascot">{facts.mascot}</span></h1></div></div><div className="flex flex-wrap gap-2"><Button asChild size="lg"><a href="#social-banners">Player banners<ArrowRight aria-hidden /></a></Button><Button asChild size="lg" variant="outline"><a href="#game-day">Game day<ArrowRight aria-hidden /></a></Button></div></div>
      <dl className="sjb-team-scoreboard mt-6 grid grid-cols-2 lg:grid-cols-4">{scoreboard.map(([k, v]) => <div key={k} className="min-w-0 px-4 py-4"><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <div aria-hidden className="sjb-team-stripe" />
    </header>
    <SjbTeamSectionNav teamName={facts.name} />
    <section id="overview" className={sectionClass}><h2 className="text-2xl font-bold">At a glance</h2>
      <dl className="sjb-team-facts mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{[['Conference', facts.conference], ['Game', `${SJB_EVENT.matchupLabel}`], ['Opponent', `${other.name} ${other.mascot}`], ['Kickoff', `${SJB_EVENT.datesLabel} · ${SJB_EVENT.localKickoffLabel}`], ['Venue', `${SJB_EVENT.venue}, ${SJB_EVENT.city}`], ['Side in every layout', profile.layoutSide]].map(([k, v]) => <div key={k} className="sjb-team-fact min-w-0 p-4"><dt className="text-xs font-medium uppercase text-muted-foreground">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>)}</dl>
      <h3 className="mt-8 text-lg font-semibold">Team colours</h3>
      <ul className="sjb-team-swatches mt-3 grid grid-cols-3 gap-3">{[...colours, { name: 'White', pms: '', hex: '#FFFFFF' }].map(c => <li key={c.name} className="min-w-0 overflow-hidden rounded-md border border-border bg-card"><span aria-hidden className="block h-20 sm:h-28" style={c.hex ? { background: c.hex } : undefined} /><div className="min-w-0 p-3 text-sm"><p className="font-semibold">{c.name}</p><p className="break-words text-muted-foreground">{[c.pms, c.hex ?? 'HEX not supplied'].filter(Boolean).join(' · ')}</p></div></li>)}</ul>
    </section>
    <SjbTeamGameDay side={side} teamName={facts.name} className={sectionClass} />
    <section id="uniform" className={sectionClass}><h2 className="text-2xl font-bold">Game-day look</h2><p className="mt-2 text-muted-foreground">Every player, helmet or uniform drawing of {facts.name} must match this.</p>
      <div className="mt-5 grid items-center gap-6 md:grid-cols-[minmax(0,18rem)_1fr]">{helmet && <figure className="sjb-team-dark sjb-team-panel rounded-md p-5"><img src={helmet.url} alt={helmet.nameEn} loading="lazy" className="mx-auto aspect-square w-full max-w-64 object-contain" /><figcaption className="mt-2 text-xs text-muted-foreground">{SJB_TEAM_HELMET_NOTE}</figcaption><Button asChild variant="outline" size="sm" className="mt-3"><a href={helmet.url} download={helmet.file}><Download aria-hidden />Helmet PNG</a></Button></figure>}
        <div><dl className="divide-y divide-border border-y border-border">{([['Helmet', profile.uniform.helmet], ['Jersey', profile.uniform.jersey], ['Pants', profile.uniform.pants]] as const).map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-3"><dt className="font-medium text-muted-foreground">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}</dl>
        <h3 className="mt-6 font-semibold">Design rules</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{profile.rules.map(r => <li key={r}>{r}</li>)}</ul></div></div>
    </section>
    <section id="marks" className={sectionClass}><h2 className="text-2xl font-bold">Official team marks</h2><div className="mt-5 grid gap-5 sm:grid-cols-2">{marks.map(m => <article key={m.id} className="sjb-team-asset rounded-md border border-border bg-card p-5"><img src={m.preview} alt={m.nameEn} loading="lazy" className="mx-auto h-40 w-full object-contain" /><h3 className="mt-4 font-semibold">{m.primary ? 'Primary mark' : 'Supplied alternate'}</h3><div className="mt-3 flex flex-wrap gap-2">{m.files.map(f => <Button key={f.url} asChild variant="outline" size="sm"><a href={f.url} download={f.filename}><Download aria-hidden />{f.format}</a></Button>)}</div></article>)}</div>
      {toolkit && <Button asChild variant="outline" className="mt-5"><a href={toolkit.url} download={toolkit.filename}><Download aria-hidden />{toolkit.title} · {toolkit.pages} pages</a></Button>}
      {staff && side === 'away' && <Button asChild variant="outline" className="mt-3"><a href={SJB_TEAM_UNIVERSITY_GUIDE.url} download={SJB_TEAM_UNIVERSITY_GUIDE.filename}><Download aria-hidden />Institutional brand guide · Staff only</a></Button>}
    </section>
    <SjbPlayerCardTemplates teamId={teamId} className={sectionClass} />
    <SjbPlayerSocialBanners teamId={teamId} className={sectionClass} />
    <section id="imagery" className={sectionClass}><h2 className="text-2xl font-bold">Approved-source player imagery</h2>{images.length ? cards(images, true) : <p className="mt-4 text-muted-foreground">The player imagery used in the team campaign comes from the supplied athletics toolkit. No standalone player-photo download is registered.</p>}</section>
    <section id="socials" className={sectionClass}><div className="flex flex-wrap items-center justify-between gap-4"><h2 className="text-2xl font-bold">Team socials & ads</h2><div role="group" aria-label="Artwork language" className="flex gap-2">{(['EN','ES'] as const).map(l => <Button key={l} size="sm" variant={l === lang ? 'default' : 'outline'} aria-pressed={l === lang} onClick={() => setLang(l)}>{l}</Button>)}</div></div>{visibleSocials.length ? cards(visibleSocials) : <p className="mt-4 text-muted-foreground">{lang === 'ES' ? 'No hay archivos separados del equipo en español. Los conjuntos compartidos del enfrentamiento están enlazados abajo.' : `No separate ${lang} team-only files are registered. Shared matchup sets are linked below.`}</p>}<div className="mt-8"><TeamBillboards language={lang.toLowerCase()} excludedUrls={removedUrls} /></div></section>
    <section id="matchup" className={sectionClass}><h2 className="text-2xl font-bold">Matchup pieces</h2><p className="mt-2 text-muted-foreground">{SJB_EVENT.matchupLabel} · {SJB_EVENT.datesLabel}</p><div className="mt-5 grid gap-4 sm:grid-cols-2">
      <SjbLink page="social" hash="team-reveal" className="sjb-team-link-tile flex min-h-16 items-center justify-between gap-3 px-4 py-3 font-semibold">Team reveal<ArrowRight aria-hidden className="size-4" /></SjbLink>
      <SjbLink page="billboards" className="sjb-team-link-tile flex min-h-16 items-center justify-between gap-3 px-4 py-3 font-semibold">VS & digital billboards<ArrowRight aria-hidden className="size-4" /></SjbLink>
      <SjbLink page="tshirts" className="sjb-team-link-tile flex min-h-16 items-center justify-between gap-3 px-4 py-3 font-semibold">{SJB_APPROVED_SHIRT.title}<ArrowRight aria-hidden className="size-4" /></SjbLink>
      <SjbLink page="social-sets" className="sjb-team-link-tile flex min-h-16 items-center justify-between gap-3 px-4 py-3 font-semibold">Social sets · EN / ES<ArrowRight aria-hidden className="size-4" /></SjbLink>
    </div>{trifold && <article id="team-trifold" className="sjb-team-asset mt-6 grid scroll-mt-28 gap-5 overflow-hidden rounded-md border border-border bg-card p-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:p-5">
      <PlanZoomFrame controls="above" label={`${facts.name} · ${SJB_TEAM_TRIFOLD.title}`}><img src={trifold.image} alt={`${facts.name} team tri-fold with the 2026 roster and stats`} width={1650} height={1275} loading="lazy" className="h-auto w-full" /></PlanZoomFrame>
      <div className="min-w-0 space-y-3"><Badge variant="outline">Released · {SJB_TEAM_TRIFOLD.released}</Badge><h3>{SJB_TEAM_TRIFOLD.title}</h3><p className="text-sm text-muted-foreground">{SJB_TEAM_TRIFOLD.size}. {SJB_TEAM_TRIFOLD.note}</p>
        <div className="flex flex-wrap gap-2">
          <Button asChild size="sm"><a href={SJB_TEAM_TRIFOLD.canva.url} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden />Live Canva file</a></Button>
          <Button asChild variant="outline" size="sm"><a href={trifold.png} download={trifold.file}><Download aria-hidden />{facts.name} · PNG</a></Button>
          <Button asChild variant="outline" size="sm"><a href={SJB_TEAM_TRIFOLD.pdf.url} download={SJB_TEAM_TRIFOLD.pdf.file}><Download aria-hidden />{SJB_TEAM_TRIFOLD.pdf.label}</a></Button>
          <Button asChild variant="outline" size="sm"><a href={SJB_TEAM_TRIFOLD.pptx.url} download={SJB_TEAM_TRIFOLD.pptx.file}><Download aria-hidden />{SJB_TEAM_TRIFOLD.pptx.label}</a></Button>
        </div></div>
    </article>}{<div className="mt-5 grid gap-4 sm:grid-cols-2">{SJB_SOCIAL_SETS.filter(s => s.id.startsWith('team-matchup') && (s.released || staff)).map(s => <article key={s.id} className="overflow-hidden rounded-md border border-border"><img src={s.items.find(item => item.lang === lang.toLowerCase())?.image ?? s.cover} alt={s.title} loading="lazy" className="h-52 w-full object-contain bg-muted" /><div className="space-y-3 p-4"><h3 className="font-semibold">{s.title}</h3>{s.released ? <p><Badge variant="outline">{s.statusLabel}</Badge></p> : <SjbNotForRelease />}<SjbLink page="social-sets" hash={`set-${s.id}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline">Open full set<ArrowRight aria-hidden className="size-4" /></SjbLink></div></article>)}</div>}</section>
    <section id="downloads" className={sectionClass}><h2 className="text-2xl font-bold">Downloads</h2><p className="mb-6 mt-2 text-muted-foreground">Every {facts.name} file in one place. Tick the ones you need for a single ZIP, or download them one by one.</p><SjbTeamDownloads teamName={facts.name} rows={assets.map((a, i) => ({ asset: downloads[i]!, sizeLabel: a.sizeLabel }))} /></section>
    <aside className="border-l-4 border-primary bg-muted p-5"><h2 className="font-semibold">Approval notes</h2><ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-muted-foreground"><li>Team logo use approval not recorded.</li><li>Player-photo use is approved-source but composited, to be confirmed with each school.</li></ul></aside>
    <SjbLink page={profile.otherTeam} className="sjb-team-dark sjb-team-opponent mt-8 flex items-center justify-between gap-4 rounded-md p-5 sm:p-7"><span className="flex min-w-0 items-center gap-4 sm:gap-6"><span className="sjb-team-logo-chip flex h-16 w-20 shrink-0 items-center justify-center p-2 sm:h-20 sm:w-24"><img src={other.logo.url} alt="" className="max-h-full max-w-full object-contain" /></span><span className="min-w-0"><span className="sjb-team-eyebrow block">Up next · the opponent</span><span className="sjb-team-display mt-1 block text-3xl sm:text-4xl">{other.name} {other.mascot}</span></span></span><ArrowRight aria-hidden className="size-6 shrink-0" /></SjbLink>
  </main></SjbShell>;
}
