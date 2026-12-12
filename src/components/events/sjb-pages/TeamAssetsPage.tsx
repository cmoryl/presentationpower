import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowRight, Download } from 'lucide-react';
import { Badge, Button } from '@/design-system/element';
import { useSessionUser } from '@/hooks/use-session-user';
import { SjbShell, SjbLink, useSjbShare } from '../SjbShare';
import { SJB_EVENT } from '@/lib/san-juan-bowl';
import { sjbTeam, sjbTeamAssets, type SjbTeamId } from '@/lib/sjb-team-assets';
import { SJB_TEAM_LOGO_LIBRARY, SJB_TEAM_UNIVERSITY_GUIDE } from '@/lib/sjb-team-logo-sources';
import { sjbMasterAssets } from '@/lib/sjb-asset-selection';
import { indexedMasterAssets } from '@/lib/sjb-asset-index';
import { set5RemovalsOptions } from '@/lib/sjb-set5-availability';
import { masterAssetRemovalsOptions } from '@/lib/sjb-master-asset-availability';
import { SJB_SOCIAL_SETS } from '@/lib/sjb-social-sets';
import { SJB_APPROVED_SHIRT } from '@/lib/sjb-approved-shirt';
import { AssetSelectionProvider, AssetSelect } from './AssetSelection';
import { SjbNotForRelease } from './SjbNotForRelease';
import { TeamBillboards } from './TeamBillboards';
import { SjbTeamGameDay } from './SjbTeamGameDay';
import { SjbTeamSectionNav } from './SjbTeamSectionNav';
import { SjbPlayerCardTemplates, SjbPlayerSocialBanners } from './SjbTeamCards';
import { SJB_TEAM_CARD_URLS } from '@/lib/sjb-team-cards';
import { SJB_TEAM_PAGE_HEROES } from '@/lib/sjb-team-page-heroes';
import { SJB_TEAM_PROFILES } from '@/lib/sjb-team-profile';
import { SJB_TEAM_HELMETS, SJB_TEAM_HELMET_NOTE } from '@/lib/sjb-team-helmets';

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
  const colours: readonly { name: string; pms: string; hex: string | null }[] = facts.colors;
  const sectionClass = 'sjb-team-section scroll-mt-28 border-t border-border py-10 sm:py-12';
  const cards = (rows: typeof assets) => <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{rows.map(a => <article key={a.url} className="min-w-0 overflow-hidden rounded-md border border-border bg-card">
    {a.preview && <div className="flex aspect-[4/3] items-center justify-center bg-muted p-3"><img src={a.preview} alt={a.title.replace(/SJB/g, 'San Juan Bowl')} loading="lazy" className="max-h-full max-w-full object-contain" /></div>}
    <div className="space-y-3 p-4"><Badge variant="outline">{a.language === 'none' ? a.formats.join(' / ').toUpperCase() : a.language}</Badge><h3 className="text-base font-semibold">{a.title.replace(/SJB/g, 'San Juan Bowl')}</h3>{a.status === 'In progress' && <SjbNotForRelease />}<p className="text-sm text-muted-foreground">{a.sizeLabel}</p><Button asChild variant="outline" size="sm"><a href={a.url} download={a.file}><Download aria-hidden />Download</a></Button></div>
  </article>)}</div>;
  return <SjbShell><main data-sjb-team-page={teamId} className="sjb-team-page mx-auto max-w-6xl px-4 py-6 sm:px-6">
    <header id="team-top" className="sjb-team-header scroll-mt-48">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <SjbLink page={share ? 'kit' : 'event'} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">← {share ? 'Bowl brand kit' : 'Bowl overview'}</SjbLink>
        <nav aria-label="Choose team" className="flex min-w-0 gap-2">
          {(['south-alabama', 'fresno-state'] as const).map(id => {
            const team = sjbTeam(id).facts;
            return <Button asChild key={id} variant={id === teamId ? 'default' : 'outline'} className="min-h-11 h-auto px-3 py-2 text-sm">
              <SjbLink page={id} aria-current={id === teamId ? 'page' : undefined}><img src={team.logo.url} alt="" className="h-6 w-7 shrink-0 object-contain" /><span>{team.name}</span></SjbLink>
            </Button>;
          })}
        </nav>
      </div>
      <div className="sjb-team-artwork relative overflow-hidden bg-muted"><SjbNotForRelease variant="overlay" className="static! shadow-none!" /><img src={hero.src} width={hero.width} height={hero.height} alt={`${facts.name} ${facts.mascot} · ${SJB_EVENT.datesLabel} · ${SJB_EVENT.venue}`} className="aspect-[2880/1237] w-full object-cover" /></div>
      <div className="sjb-team-identity flex flex-wrap items-center justify-between gap-5 py-6 sm:py-8"><div className="flex min-w-0 items-center gap-4"><img src={facts.logo.url} alt={`${facts.name} official supplied logo`} className="h-16 w-20 shrink-0 object-contain sm:h-20 sm:w-24" /><div className="min-w-0"><p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">{facts.conference} · {facts.mascot}</p><h1 className="text-3xl font-bold sm:text-4xl">{facts.name}</h1></div></div><div className="flex flex-wrap gap-2"><Button asChild><a href="#social-banners">Player banners<ArrowRight aria-hidden /></a></Button><Button asChild variant="outline"><a href="#game-day">Game day<ArrowRight aria-hidden /></a></Button></div></div>
    </header>
    <SjbTeamSectionNav teamName={facts.name} />
    <section id="overview" className={sectionClass}><h2 className="text-2xl font-bold">At a glance</h2>
      <dl className="sjb-team-facts mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">{[['Conference', facts.conference], ['Side in every layout', profile.layoutSide], ['Game', `${SJB_EVENT.matchupLabel}`], ['Kickoff', `${SJB_EVENT.datesLabel} · ${SJB_EVENT.localKickoffLabel}`], ['Venue', `${SJB_EVENT.venue}, ${SJB_EVENT.city}`], ['Opponent', `${other.name} ${other.mascot}`]].map(([k, v]) => <div key={k} className="min-w-0 border-b border-border pb-4"><dt className="text-xs font-medium uppercase text-muted-foreground">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>)}</dl>
      <h3 className="mt-8 text-lg font-semibold">Team colours</h3>
      <ul className="mt-3 grid gap-4 sm:grid-cols-3">{colours.map(c => <li key={c.name} className="flex items-center gap-3 rounded-md border border-border p-3"><span aria-hidden className="size-12 shrink-0 rounded-sm border border-border" style={c.hex ? { background: c.hex } : undefined} /><div className="min-w-0 text-sm"><p className="font-semibold">{c.name}</p><p className="text-muted-foreground">{c.pms}{c.hex ? ` · ${c.hex}` : ' · HEX not supplied'}</p></div></li>)}<li className="flex items-center gap-3 rounded-md border border-border p-3"><span aria-hidden className="size-12 shrink-0 rounded-sm border border-border bg-white" /><div className="text-sm"><p className="font-semibold">White</p><p className="text-muted-foreground">#FFFFFF</p></div></li></ul>
    </section>
    <SjbTeamGameDay side={side} teamName={facts.name} className={sectionClass} />
    <section id="uniform" className={sectionClass}><h2 className="text-2xl font-bold">Game-day look</h2><p className="mt-2 text-muted-foreground">Every player, helmet or uniform drawing of {facts.name} must match this.</p>
      <div className="mt-5 grid items-center gap-6 md:grid-cols-[minmax(0,18rem)_1fr]">{helmet && <figure className="rounded-md bg-muted p-4"><img src={helmet.url} alt={helmet.nameEn} loading="lazy" className="mx-auto aspect-square w-full max-w-64 object-contain" /><figcaption className="mt-2 text-xs text-muted-foreground">{SJB_TEAM_HELMET_NOTE}</figcaption><Button asChild variant="outline" size="sm" className="mt-3"><a href={helmet.url} download={helmet.file}><Download aria-hidden />Helmet PNG</a></Button></figure>}
        <div><dl className="divide-y divide-border border-y border-border">{([['Helmet', profile.uniform.helmet], ['Jersey', profile.uniform.jersey], ['Pants', profile.uniform.pants]] as const).map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-3"><dt className="font-medium text-muted-foreground">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}</dl>
        <h3 className="mt-6 font-semibold">Design rules</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{profile.rules.map(r => <li key={r}>{r}</li>)}</ul></div></div>
    </section>
    <section id="marks" className={sectionClass}><h2 className="text-2xl font-bold">Official team marks</h2><div className="mt-5 grid gap-5 sm:grid-cols-2">{marks.map(m => <article key={m.id} className="rounded-md border border-border p-5"><img src={m.preview} alt={m.nameEn} loading="lazy" className="mx-auto h-40 w-full object-contain" /><h3 className="mt-4 font-semibold">{m.primary ? 'Primary mark' : 'Supplied alternate'}</h3><div className="mt-3 flex flex-wrap gap-2">{m.files.map(f => <Button key={f.url} asChild variant="outline" size="sm"><a href={f.url} download={f.filename}><Download aria-hidden />{f.format}</a></Button>)}</div></article>)}</div>
      {toolkit && <Button asChild variant="outline" className="mt-5"><a href={toolkit.url} download={toolkit.filename}><Download aria-hidden />{toolkit.title} · {toolkit.pages} pages</a></Button>}
      {staff && side === 'away' && <Button asChild variant="outline" className="mt-3"><a href={SJB_TEAM_UNIVERSITY_GUIDE.url} download={SJB_TEAM_UNIVERSITY_GUIDE.filename}><Download aria-hidden />Institutional brand guide · Staff only</a></Button>}
    </section>
    <SjbPlayerCardTemplates teamId={teamId} className={sectionClass} />
    <SjbPlayerSocialBanners teamId={teamId} className={sectionClass} />
    <section id="imagery" className={sectionClass}><h2 className="text-2xl font-bold">Approved-source player imagery</h2>{images.length ? cards(images) : <p className="mt-4 text-muted-foreground">The player imagery used in the team campaign comes from the supplied athletics toolkit. No standalone player-photo download is registered.</p>}</section>
    <section id="socials" className={sectionClass}><div className="flex flex-wrap items-center justify-between gap-4"><h2 className="text-2xl font-bold">Team socials & ads</h2><div role="group" aria-label="Artwork language" className="flex gap-2">{(['EN','ES'] as const).map(l => <Button key={l} size="sm" variant={l === lang ? 'default' : 'outline'} aria-pressed={l === lang} onClick={() => setLang(l)}>{l}</Button>)}</div></div>{visibleSocials.length ? cards(visibleSocials) : <p className="mt-4 text-muted-foreground">No separate {lang} team-only files are registered. Shared matchup sets are linked below.</p>}<div className="mt-8"><TeamBillboards language={lang.toLowerCase()} excludedUrls={removedUrls} /></div></section>
    <section id="matchup" className={sectionClass}><h2 className="text-2xl font-bold">Matchup pieces</h2><p className="mt-2 text-muted-foreground">{SJB_EVENT.matchupLabel} · {SJB_EVENT.datesLabel}</p><div className="mt-5 grid gap-4 sm:grid-cols-2">
      <SjbLink page="social" hash="team-reveal" className="flex min-h-16 items-center justify-between border-b border-border py-3 font-semibold">Team reveal<ArrowRight aria-hidden className="size-4" /></SjbLink>
      <SjbLink page="billboards" className="flex min-h-16 items-center justify-between border-b border-border py-3 font-semibold">VS & digital billboards<ArrowRight aria-hidden className="size-4" /></SjbLink>
      <SjbLink page="tshirts" className="flex min-h-16 items-center justify-between border-b border-border py-3 font-semibold">{SJB_APPROVED_SHIRT.title}<ArrowRight aria-hidden className="size-4" /></SjbLink>
      <SjbLink page="social-sets" className="flex min-h-16 items-center justify-between border-b border-border py-3 font-semibold">Social sets · EN / ES<ArrowRight aria-hidden className="size-4" /></SjbLink>
      {staff && <Link to="/events/san-juan-bowl/production" hash="team-trifold" preload="intent" className="flex min-h-16 items-center justify-between border-b border-border py-3 font-semibold">Team tri-fold · Internal review<ArrowRight aria-hidden className="size-4" /></Link>}
    </div>{staff && <div className="mt-5 grid gap-4 sm:grid-cols-2">{SJB_SOCIAL_SETS.filter(s => s.id.startsWith('team-matchup')).map(s => <article key={s.id} className="overflow-hidden rounded-md border border-border"><img src={s.cover} alt={s.title} loading="lazy" className="h-52 w-full object-contain bg-muted" /><div className="space-y-3 p-4"><h3 className="font-semibold">{s.title}</h3><SjbNotForRelease /><SjbLink page="social-sets" hash={`set-${s.id}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline">Open full set<ArrowRight aria-hidden className="size-4" /></SjbLink></div></article>)}</div>}</section>
    <section id="downloads" className={sectionClass}><h2 className="mb-5 text-2xl font-bold">Downloads</h2><AssetSelectionProvider assets={downloads}><div className="divide-y divide-border">{downloads.map(a => <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-4"><div className="min-w-0"><h3 className="break-words text-sm font-semibold">{a.label.replace(/SJB/g,'San Juan Bowl')}</h3><AssetSelect id={a.id} label={a.label.replace(/SJB/g,'San Juan Bowl')} /></div><Button asChild variant="outline" size="sm"><a href={a.url} download={a.file}><Download aria-hidden />Download</a></Button></div>)}</div></AssetSelectionProvider></section>
    <aside className="border-l-4 border-primary bg-muted p-5"><h2 className="font-semibold">Approval notes</h2><ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-muted-foreground"><li>Team logo use approval not recorded.</li><li>Player-photo use is approved-source but composited, to be confirmed with each school.</li></ul></aside>
    <SjbLink page={profile.otherTeam} className="mt-8 flex items-center justify-between gap-4 rounded-md border border-border p-5 hover:bg-muted"><span className="flex items-center gap-4"><img src={other.logo.url} alt="" className="h-14 w-16 object-contain" /><span><span className="block text-sm text-muted-foreground">Opponent</span><span className="block text-lg font-semibold">{other.name} {other.mascot} team page</span></span></span><ArrowRight aria-hidden className="size-5" /></SjbLink>
  </main></SjbShell>;
}
