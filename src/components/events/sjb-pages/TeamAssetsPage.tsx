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

export interface TeamAssetsPageProps { teamId: SjbTeamId }
export function TeamAssetsPage({ teamId }: TeamAssetsPageProps) {
  const share = useSjbShare();
  const userId = useSessionUser();
  const staff = Boolean(userId) && !share;
  const { data: removedSet5 } = useSuspenseQuery(set5RemovalsOptions);
  const { data: removedMaster } = useSuspenseQuery(masterAssetRemovalsOptions);
  const { facts, side, plate } = sjbTeam(teamId);
  const [lang, setLang] = useState<'EN' | 'ES'>('EN');
  const catalogue = sjbMasterAssets(removedSet5, removedMaster);
  const assets = sjbTeamAssets(teamId, indexedMasterAssets(catalogue, staff, share).filter(a => !removedMaster.includes(a.id)), staff);
  const removedUrls = new Set(sjbMasterAssets(removedSet5).filter(a => removedMaster.includes(a.id)).map(a => a.url));
  const marks = SJB_TEAM_LOGO_LIBRARY.filter(m => m.team === side).map(m => ({ ...m, files: m.files.filter(f => !removedUrls.has(f.url)) })).filter(m => m.files.length > 0);
  const images = assets.filter(a => /action|player/i.test(`${a.title} ${a.file}`));
  const socials = assets.filter(a => a.areas.some(area => ['Socials', 'Billboards', 'Email'].includes(area)) && !images.includes(a) && !/logo/i.test(a.id));
  const visibleSocials = socials.filter(a => a.language === lang || a.language === 'Bilingual' || a.language === 'none');
  const downloads = assets.map(a => a.original ?? { id: a.id, label: a.title, file: a.file, url: a.url, preview: a.preview, group: a.area, source: 'Existing team asset registry', note: a.status });
  const toolkit = side === 'away' ? SJB_EVENT.away.brandGuide : null;
  const sectionClass = 'scroll-mt-28 border-t border-border py-8';
  const cards = (rows: typeof assets) => <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{rows.map(a => <article key={a.url} className="min-w-0 overflow-hidden rounded-md border border-border bg-card">
    {a.preview && <div className="flex aspect-[4/3] items-center justify-center bg-muted p-3"><img src={a.preview} alt={a.title.replace(/SJB/g, 'San Juan Bowl')} loading="lazy" className="max-h-full max-w-full object-contain" /></div>}
    <div className="space-y-3 p-4"><Badge variant="outline">{a.language === 'none' ? a.formats.join(' / ').toUpperCase() : a.language}</Badge><h3 className="text-base font-semibold">{a.title.replace(/SJB/g, 'San Juan Bowl')}</h3>{a.status === 'In progress' && <SjbNotForRelease />}<p className="text-sm text-muted-foreground">{a.sizeLabel}</p><Button asChild variant="outline" size="sm"><a href={a.url} download={a.file}><Download aria-hidden />Download</a></Button></div>
  </article>)}</div>;
  return <SjbShell><main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <header>
      {plate && <div className="relative overflow-hidden rounded-md bg-muted"><img src={plate.src} alt={`${facts.name} ${facts.mascot} · campaign key art`} className="aspect-[2880/1237] w-full object-cover object-right" /><SjbNotForRelease variant="overlay" /></div>}
      <div className="flex items-center gap-5 py-6"><img src={facts.logo.url} alt={`${facts.name} official supplied logo`} className="h-24 w-28 object-contain" /><div className="min-w-0"><p className="text-sm font-medium text-muted-foreground">{facts.conference}</p><h1 className="text-3xl font-bold sm:text-4xl">{facts.name}</h1><p className="text-xl text-muted-foreground">{facts.mascot}</p></div></div>
      <nav aria-label="Team sections" className="flex flex-wrap gap-x-6 gap-y-1 border-y border-border py-2">{[['marks','Official marks'],['imagery','Player imagery'],['socials','Socials & ads'],['matchup','Matchup pieces'],['downloads','Downloads']].map(([id,title]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm font-medium hover:underline focus-visible:outline-2 focus-visible:outline-ring">{title}</a>)}</nav>
    </header>
    <section id="marks" className={sectionClass}><h2 className="text-2xl font-bold">Official team marks</h2><div className="mt-5 grid gap-5 sm:grid-cols-2">{marks.map(m => <article key={m.id} className="rounded-md border border-border p-5"><img src={m.preview} alt={m.nameEn} loading="lazy" className="mx-auto h-40 w-full object-contain" /><h3 className="mt-4 font-semibold">{m.primary ? 'Primary mark' : 'Supplied alternate'}</h3><div className="mt-3 flex flex-wrap gap-2">{m.files.map(f => <Button key={f.url} asChild variant="outline" size="sm"><a href={f.url} download={f.filename}><Download aria-hidden />{f.format}</a></Button>)}</div></article>)}</div>
      {toolkit && <Button asChild variant="outline" className="mt-5"><a href={toolkit.url} download={toolkit.filename}><Download aria-hidden />{toolkit.title} · {toolkit.pages} pages</a></Button>}
      {staff && side === 'away' && <Button asChild variant="outline" className="mt-3"><a href={SJB_TEAM_UNIVERSITY_GUIDE.url} download={SJB_TEAM_UNIVERSITY_GUIDE.filename}><Download aria-hidden />Institutional brand guide · Staff only</a></Button>}
    </section>
    <section id="imagery" className={sectionClass}><h2 className="text-2xl font-bold">Approved-source player imagery</h2>{images.length ? cards(images) : <p className="mt-4 text-muted-foreground">The player imagery used in the team campaign comes from the supplied athletics toolkit. No standalone player-photo download is registered.</p>}</section>
    <section id="socials" className={sectionClass}><div className="flex flex-wrap items-center justify-between gap-4"><h2 className="text-2xl font-bold">Team socials & ads</h2><div role="group" aria-label="Artwork language" className="flex gap-2">{(['EN','ES'] as const).map(l => <Button key={l} size="sm" variant={l === lang ? 'default' : 'outline'} aria-pressed={l === lang} onClick={() => setLang(l)}>{l}</Button>)}</div></div>{visibleSocials.length ? cards(visibleSocials) : <p className="mt-4 text-muted-foreground">No separate {lang} team-only files are registered. Shared matchup sets are linked below.</p>}<div className="mt-8"><TeamBillboards language={lang.toLowerCase()} excludedUrls={removedUrls} /></div></section>
    <section id="matchup" className={sectionClass}><h2 className="text-2xl font-bold">Matchup pieces</h2><p className="mt-2 text-muted-foreground">{SJB_EVENT.matchupLabel} · {SJB_EVENT.datesLabel}</p><div className="mt-5 grid gap-4 sm:grid-cols-2">
      <SjbLink page="social" hash="team-reveal" className="flex min-h-16 items-center justify-between border-b border-border py-3 font-semibold">Team reveal<ArrowRight aria-hidden className="size-4" /></SjbLink>
      <SjbLink page="billboards" className="flex min-h-16 items-center justify-between border-b border-border py-3 font-semibold">VS & digital billboards<ArrowRight aria-hidden className="size-4" /></SjbLink>
      <SjbLink page="designers" hash="approved-shirt" className="flex min-h-16 items-center justify-between border-b border-border py-3 font-semibold">{SJB_APPROVED_SHIRT.title}<ArrowRight aria-hidden className="size-4" /></SjbLink>
      <SjbLink page="social-sets" className="flex min-h-16 items-center justify-between border-b border-border py-3 font-semibold">Social sets · EN / ES<ArrowRight aria-hidden className="size-4" /></SjbLink>
      {staff && <Link to="/events/san-juan-bowl/production" hash="team-trifold" className="flex min-h-16 items-center justify-between border-b border-border py-3 font-semibold">Team tri-fold · Internal review<ArrowRight aria-hidden className="size-4" /></Link>}
    </div>{staff && <div className="mt-5 grid gap-4 sm:grid-cols-2">{SJB_SOCIAL_SETS.filter(s => s.id.startsWith('team-matchup')).map(s => <article key={s.id} className="overflow-hidden rounded-md border border-border"><img src={s.cover} alt={s.title} loading="lazy" className="h-52 w-full object-contain bg-muted" /><div className="space-y-3 p-4"><h3 className="font-semibold">{s.title}</h3><SjbNotForRelease /><SjbLink page="social-sets" hash={`set-${s.id}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline">Open full set<ArrowRight aria-hidden className="size-4" /></SjbLink></div></article>)}</div>}</section>
    <section id="downloads" className={sectionClass}><h2 className="mb-5 text-2xl font-bold">Downloads</h2><AssetSelectionProvider assets={downloads}><div className="divide-y divide-border">{downloads.map(a => <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-4"><div className="min-w-0"><h3 className="break-words text-sm font-semibold">{a.label.replace(/SJB/g,'San Juan Bowl')}</h3><AssetSelect id={a.id} label={a.label.replace(/SJB/g,'San Juan Bowl')} /></div><Button asChild variant="outline" size="sm"><a href={a.url} download={a.file}><Download aria-hidden />Download</a></Button></div>)}</div></AssetSelectionProvider></section>
    <aside className="border-l-4 border-primary bg-muted p-5"><h2 className="font-semibold">Approval notes</h2><ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-muted-foreground"><li>Team logo use approval not recorded.</li><li>Player-photo use is approved-source but composited, to be confirmed with each school.</li></ul></aside>
  </main></SjbShell>;
}
