import { useFollowSjbLang } from '@/lib/sjb-language';
import { Button, Badge } from '@/design-system/element';
import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useSessionUser } from '@/hooks/use-session-user';
import { useSjbShare } from '../SjbShare';
import { SjbAreaPage } from './SjbAreaPage';
import { SJB_SOCIAL_AREA_SECTIONS } from '@/lib/sjb-social-area';
import { SJB_TEAM_ANNOUNCE_POSTS, SJB_TEAM_ANNOUNCE_LIVE } from '@/lib/sjb-social-reveal';
import { TeamRevealSocials } from './TeamRevealSocials';
import { SocialFrameOverlays } from './SocialFrameOverlays';
import { SjbSocialAdSizes } from './SjbSocialAdSizes';
import { SjbLink } from '../SjbShare';
import { SJB_EL_GRAN_COMBO_CANVA, SJB_EL_GRAN_COMBO } from '@/lib/sjb-el-gran-combo';
import { SjbNotForRelease } from './SjbNotForRelease';
import { Download } from 'lucide-react';
import { SJB_MYKE_TOWERS_BILLBOARDS } from '@/lib/sjb-myke-towers';
import { SJB_MYKE_TOWERS } from '@/lib/sjb-myke-towers';
import { SocialArchive } from './SocialArchive';
import { TalentBannerBillboards } from './TalentBannerBillboards';
import { SJB_PERFORMER_SECTION_DATES, SJB_SOCIAL_UPLOAD_DATES, sjbLatestFirst } from '@/lib/sjb-latest-first';
import { SJB_TEAM_MATCHUP_STACKED, SJB_TEAM_MATCHUP_SIDE, SJB_TEAM_MATCHUP_RELEASE } from '@/lib/sjb-team-matchup';
import { SJB_TALENT_BANNER } from '@/lib/sjb-talent-banner';
import { SJB_PERFORMER_FRAME_LOOKS } from '@/lib/sjb-performer-frames';
import { SjbMobileTicketBanner } from './SjbMobileTicketBanner';
import { SJB_SELECTED_BILLBOARDS, selectedBillboardArtwork } from '@/lib/sjb-selected-billboards';
import { SJB_CHAMPIONS_COMPS, SJB_CHAMPIONS_COMPS_META } from '@/lib/sjb-champions-comps';
import { SJB_MVP_COMPS, SJB_MVP_COMPS_META } from '@/lib/sjb-mvp-comps';
import { SJB_IN_PRODUCTION_PLAYER_CARD_EXAMPLES, SJB_IN_PRODUCTION_SOCIALS } from '@/lib/sjb-in-production-socials';
import { SixWaysSocials } from './SixWaysSocials';
import { SJB_SIX_WAYS } from '@/lib/sjb-six-ways';
const COMP_GROUPS = [
  { block: SJB_IN_PRODUCTION_SOCIALS.champions, comps: SJB_CHAMPIONS_COMPS, canvaUrl: SJB_CHAMPIONS_COMPS_META.canvaUrl },
  { block: SJB_IN_PRODUCTION_SOCIALS.mvp, comps: SJB_MVP_COMPS, canvaUrl: SJB_MVP_COMPS_META.canvaUrl },
] as const;

export function SocialAreaPage() {
  const share = useSjbShare(); const user = useSessionUser();
  const [language, setLanguage] = useState<'en' | 'es'>('en');
  useFollowSjbLang(setLanguage);
  const matchup = [...SJB_TEAM_MATCHUP_STACKED, ...SJB_TEAM_MATCHUP_SIDE].filter(item => item.kind === 'social');
  const talent = SJB_TALENT_BANNER.filter(s => s.lang === language && s.kind === 'social');
  const recent = sjbLatestFirst([
    ...[SJB_TEAM_MATCHUP_STACKED, SJB_TEAM_MATCHUP_SIDE].flatMap((set, index) => set.filter(item => item.lang === language && item.w === 1080 && item.h === 1350).map(item => ({ id: item.id, updated: SJB_SOCIAL_UPLOAD_DATES.matchup, key: item.id, image: item.image, title: `Team matchup · ${index === 0 ? 'Stacked' : 'Side-by-side'}`, tag: 'Team matchup', ready: false, hash: 'latest-uploads' }))),
    ...SJB_TEAM_ANNOUNCE_POSTS.slice(0, 2).map(p => ({ id: p.key, updated: SJB_SOCIAL_UPLOAD_DATES.announcement, key: p.key, image: p.url, title: p.nameEn, tag: 'Team reveal', ready: true, hash: 'ready-to-post' })),
    ...talent.slice(0, 2).map(t => ({ id: t.id, updated: SJB_SOCIAL_UPLOAD_DATES.performers, key: t.id, image: t.image, title: `Talent banner · ${t.label}`, tag: 'Performers', ready: false, hash: 'performers' })),
  ]).slice(0, 4);
  const board = SJB_SELECTED_BILLBOARDS.find(item => item.lang === language) ?? SJB_SELECTED_BILLBOARDS[0];
  const previews: Record<string, string> = {
    'latest-uploads': matchup.find(item => item.lang === language && item.h === 1350)?.image ?? '',
    [SJB_SIX_WAYS.id]: SJB_SIX_WAYS.formats[0].previews.find(p => p.lang === language)?.url ?? '',
    'ready-to-post': SJB_TEAM_ANNOUNCE_POSTS[0]?.url ?? '',
    'team-reveals': SJB_TEAM_ANNOUNCE_POSTS[1]?.url ?? SJB_TEAM_ANNOUNCE_POSTS[0]?.url ?? '',
    performers: talent[0]?.image ?? '',
    'frame-overlays': SJB_PERFORMER_FRAME_LOOKS[0]?.sizes[0]?.png ?? '',
    'new-ads': board ? selectedBillboardArtwork(board.id) : '',
  };
  const intro = <><section aria-labelledby="social-recent"><div className="mb-3 flex flex-wrap items-baseline justify-between gap-3"><h2 id="social-recent" className="text-lg font-semibold">Most recent</h2><Button asChild size="sm" variant="outline"><SjbLink page="social-sets">All social sets</SjbLink></Button></div><ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">{recent.map(r => <li key={r.key}><a href={`#${r.hash}`} className="group block overflow-hidden rounded-md border border-border bg-card hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring"><span className="block aspect-[4/5] overflow-hidden bg-muted"><img src={r.image} alt={r.title} loading="lazy" className="h-full w-full object-contain" /></span><span className="block space-y-1 p-3"><span className="flex flex-wrap gap-1"><Badge variant="outline">{r.tag}</Badge>{!r.ready && <Badge variant="outline">Not for release</Badge>}</span><span className="block text-sm font-medium leading-snug">{r.title}</span><time dateTime={r.updated} className="block text-xs text-muted-foreground">Updated {r.updated}</time></span></a></li>)}</ul></section></>;
  return <SjbAreaPage title="Socials" caption="Current artwork, reusable templates and preserved campaign archives" assetArea="Socials" browseVariant="artwork" intro={intro} navPreviews={previews} sections={SJB_SOCIAL_AREA_SECTIONS.map(section => ({ ...section, content:
    section.id === 'latest-uploads' ? <><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-muted-foreground">Updated {SJB_SOCIAL_UPLOAD_DATES.matchup} · 16 PNGs · Two looks, four sizes, English and Spanish</p><div role="group" aria-label="Latest uploads language" className="flex gap-2">{(['en', 'es'] as const).map(lang => <Button key={lang} size="sm" variant={language === lang ? 'default' : 'outline'} aria-pressed={language === lang} onClick={() => setLanguage(lang)}>{lang === 'en' ? 'English' : 'Español'}</Button>)}</div></div><p role="status" className="mb-4 border-l-4 border-primary bg-muted p-3 text-sm font-medium">{SJB_TEAM_MATCHUP_RELEASE.label}</p>{[SJB_TEAM_MATCHUP_STACKED, SJB_TEAM_MATCHUP_SIDE].map((set, index) => <section key={index} className="mb-6" aria-label={index === 0 ? 'Stacked team matchup' : 'Side-by-side team matchup'}><h3 className="mb-3 text-lg font-semibold">{index === 0 ? 'Stacked' : 'Side-by-side'}</h3><ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">{set.filter(item => item.kind === 'social' && item.lang === language).map(item => <li key={item.id} className="flex min-w-0 flex-col rounded-md border border-border bg-card"><a href={item.image} target="_blank" rel="noopener noreferrer" aria-label={`Open ${index === 0 ? 'stacked' : 'side-by-side'} ${item.label}`} className="flex aspect-[4/5] items-center justify-center bg-muted p-2"><img src={item.image} alt={item.label} loading="lazy" className="max-h-full max-w-full object-contain" /></a><div className="flex flex-1 flex-col gap-2 p-3"><p className="text-sm font-medium">{item.label}</p><Button asChild size="sm" variant="outline" className="mt-auto"><a href={item.image} download={item.download}><Download />PNG</a></Button><Button asChild size="sm" variant="link"><a href={item.edit} target="_blank" rel="noopener noreferrer">Live Canva file</a></Button></div></li>)}</ul></section>)}</> :
    section.id === SJB_SIX_WAYS.id ? <SixWaysSocials language={language} showCanva={Boolean(user) && !share} /> :
    section.id === 'ready-to-post' ? <><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{SJB_TEAM_ANNOUNCE_POSTS.map(post => <article key={post.key} className="min-w-0 border border-border"><img src={post.url} alt={post.nameEn} className="aspect-square w-full object-contain" /><div className="space-y-3 p-3"><h3 className="text-sm font-semibold">{post.nameEn}</h3><Badge variant="outline">1080 × 1080</Badge><Button asChild variant="outline" size="sm"><a href={post.url} download={post.file}>PNG</a></Button>{user && !share && <Button asChild variant="link" size="sm"><a href={SJB_TEAM_ANNOUNCE_LIVE.canvaUrl}>Live Canva file</a></Button>}</div></article>)}</div><p className="mt-4 text-sm text-muted-foreground">Myke Towers artist approval is {SJB_MYKE_TOWERS.approvalRecorded ? 'recorded' : 'not recorded'}; all {SJB_MYKE_TOWERS_BILLBOARDS.length} halftime adaptations and assets are {SJB_MYKE_TOWERS.release.label} and remain outside Ready to post. Ticket reminders without recorded approval stay outside Ready to post.</p></> :
    section.id === SJB_IN_PRODUCTION_SOCIALS.id ? <div>
      <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{SJB_IN_PRODUCTION_SOCIALS.note}</p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{SJB_IN_PRODUCTION_SOCIALS.items.map(item => <li key={item.id} className="flex min-h-44 flex-col rounded-md border border-border bg-card p-4"><Badge variant="outline" className="self-start">In progress</Badge><h3 className="mt-4 text-base font-semibold">{item.title}</h3><p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p><p className="mt-4 border-t border-border pt-3 text-xs font-medium text-muted-foreground">{'anchor' in item ? <a href={`#${item.anchor}`} className="text-foreground underline underline-offset-4">{item.anchorLabel}</a> : 'Preview to follow'}</p></li>)}</ul>
      {COMP_GROUPS.map(group => <section key={group.block.id} id={group.block.id} aria-labelledby={`${group.block.id}-title`} className="mt-8 scroll-mt-32 border-t border-border pt-6">
        <div className="flex flex-wrap items-center gap-2"><h3 id={`${group.block.id}-title`} className="text-xl font-semibold">{group.block.title}</h3><Badge variant="outline">Not for release</Badge></div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{group.block.note}</p>
        {user && !share && <Button asChild variant="link" size="sm" className="mt-1 px-0"><a href={group.canvaUrl} target="_blank" rel="noopener noreferrer">Live Canva file</a></Button>}
        <ul className="mt-5 grid gap-4 xl:grid-cols-2">{group.block.items.map(item => <li key={item.id} className="min-w-0 rounded-md border border-border bg-card p-4">
          <h4 className="text-base font-semibold">{item.title}</h4>
          {[language, language === 'en' ? 'es' : 'en'].map(lang => <div key={lang} className="mt-4 border-t border-border pt-4">
            <p className="text-sm font-medium">{lang === 'en' ? 'English' : 'Español'}</p>
            <div className="mt-3 grid grid-cols-3 items-start gap-3">{group.comps.filter(comp => comp.teamId === item.id && comp.lang === lang).map(comp => <figure key={comp.id} className="min-w-0">
              <a href={comp.image} target="_blank" rel="noopener noreferrer" aria-label={`Open ${item.title} ${comp.format} ${lang === 'en' ? 'English' : 'Spanish'} comp`} className="block bg-muted p-1 focus-visible:outline-2 focus-visible:outline-ring"><img src={comp.preview} alt={`${item.title} · ${comp.format} ${comp.ratio} · ${lang === 'en' ? 'English' : 'Spanish'} comp`} width={comp.width} height={comp.height} loading="lazy" className="h-auto w-full object-contain" /></a>
              <figcaption className="mt-2 text-xs"><span className="block font-medium">{comp.format} · {comp.ratio}</span><span className="text-muted-foreground">{comp.width} × {comp.height}</span></figcaption>
            </figure>)}</div>
          </div>)}
        </li>)}</ul>
      </section>)}
      <section id={SJB_IN_PRODUCTION_SOCIALS.playerCards.id} aria-labelledby={`${SJB_IN_PRODUCTION_SOCIALS.playerCards.id}-title`} className="mt-8 scroll-mt-32 border-t border-border pt-6">
        <h3 id={`${SJB_IN_PRODUCTION_SOCIALS.playerCards.id}-title`} className="text-xl font-semibold">{SJB_IN_PRODUCTION_SOCIALS.playerCards.title}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{SJB_IN_PRODUCTION_SOCIALS.playerCards.note}</p>
        <p className="mt-2 max-w-3xl text-sm font-medium leading-relaxed">{SJB_IN_PRODUCTION_SOCIALS.playerCards.exampleNote}</p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">{SJB_IN_PRODUCTION_SOCIALS.playerCards.items.map(item => <li key={item.id} className="flex min-h-44 flex-col rounded-md border border-border bg-card p-4">
          <Badge variant="outline" className="self-start">In progress</Badge>
          <h4 className="mt-4 text-base font-semibold">{item.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
          <div className="mt-4 grid grid-cols-2 items-start gap-3 border-t border-border pt-4">{SJB_IN_PRODUCTION_PLAYER_CARD_EXAMPLES.filter(card => card.teamId === item.id).map(card => <figure key={card.id} className="min-w-0">
            <a href={card.image} target="_blank" rel="noopener noreferrer" aria-label={`Open ${item.title} ${card.format} example`} className="block bg-muted p-1 focus-visible:outline-2 focus-visible:outline-ring"><img src={card.image} alt={`${item.title} · ${card.format} ${card.ratio} example`} width={card.width} height={card.height} loading="lazy" className="h-auto w-full object-contain" /></a>
            <figcaption className="mt-2 text-xs"><span className="block font-medium">{card.format} · {card.ratio}</span><span className="text-muted-foreground">{card.width} × {card.height}</span></figcaption>
          </figure>)}</div>
          <p className="mt-4 border-t border-border pt-3 text-xs font-medium text-muted-foreground">Preview to follow</p>
        </li>)}</ul>
      </section>
    </div> :
    section.id === 'team-reveals' ? <TeamRevealSocials /> :
    section.id === 'performers' ? <><SjbMobileTicketBanner />{sjbLatestFirst(Object.entries(SJB_PERFORMER_SECTION_DATES).map(([id, updated]) => ({ id, updated }))).map(({ id }) => <TalentBannerBillboards key={id} language="all" set={id.startsWith("entertainment") ? "entertainment" : "talent"} {...(id.endsWith("ticketera") ? { kind: "ticketera" as const } : {})} />)}</> :
    section.id === 'frame-overlays' ? <SocialFrameOverlays hideCanva /> :
    section.id === 'new-ads' ? <SjbSocialAdSizes /> :
    <><div id="calendar" /><div id="development-imagery" /><SocialArchive /><div id="gift-certificates" className="mt-4"><p className="text-sm">Gift certificates now live in Print materials.</p>{user && !share && <Button asChild variant="link"><Link to="/events/san-juan-bowl/production" hash="gift-certificate-files">Open Print materials · Gift certificates</Link></Button>}</div></>
  }))} />;
}