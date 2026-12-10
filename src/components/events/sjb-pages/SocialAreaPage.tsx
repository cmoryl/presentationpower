import { Button, Badge } from '@/design-system/element';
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
import { ArrowUpRight } from 'lucide-react';
import { SJB_MYKE_TOWERS_BILLBOARDS } from '@/lib/sjb-myke-towers';
import { SJB_MYKE_TOWERS } from '@/lib/sjb-myke-towers';
import { SocialArchive } from './SocialArchive';
import { TalentBannerBillboards } from './TalentBannerBillboards';
import { SJB_PERFORMER_SECTION_DATES, sjbLatestFirst } from '@/lib/sjb-latest-first';
import { SJB_TALENT_BANNER } from '@/lib/sjb-talent-banner';
import { SJB_PERFORMER_FRAME_LOOKS } from '@/lib/sjb-performer-frames';
import { SJB_SELECTED_BILLBOARDS, selectedBillboardArtwork } from '@/lib/sjb-selected-billboards';
export function SocialAreaPage() {
  const share = useSjbShare(); const user = useSessionUser();
  const talent = SJB_TALENT_BANNER.filter(s => s.lang === 'en' && s.kind === 'social');
  const recent = [
    ...SJB_TEAM_ANNOUNCE_POSTS.slice(0, 2).map(p => ({ key: p.key, image: p.url, title: p.nameEn, tag: 'Team reveal', ready: true, hash: 'ready-to-post' })),
    ...talent.slice(0, 2).map(t => ({ key: t.id, image: t.image, title: `Talent banner · ${t.label}`, tag: 'Performers', ready: true, hash: 'performers' })),
  ];
  const board = SJB_SELECTED_BILLBOARDS[0];
  const previews: Record<string, string> = {
    'ready-to-post': SJB_TEAM_ANNOUNCE_POSTS[0]?.url ?? '',
    'team-reveals': SJB_TEAM_ANNOUNCE_POSTS[1]?.url ?? SJB_TEAM_ANNOUNCE_POSTS[0]?.url ?? '',
    performers: talent[0]?.image ?? '',
    'frame-overlays': SJB_PERFORMER_FRAME_LOOKS[0]?.sizes[0]?.png ?? '',
    'new-ads': board ? selectedBillboardArtwork(board.id) : '',
  };
  const intro = <><div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-card p-4"><div><p className="font-semibold">New: every ad set in one simple page</p><p className="text-sm text-muted-foreground">Pick a set and language, then download the right size for posts, stories, billboards or ticket sites.</p></div><Button asChild size="sm"><SjbLink page="social-sets">See social sets</SjbLink></Button></div><section aria-labelledby="social-recent"><div className="mb-3 flex items-baseline justify-between gap-3"><h2 id="social-recent" className="text-lg font-semibold">Most recent</h2><p className="text-sm text-muted-foreground">Newest artwork first</p></div><ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">{recent.map(r => <li key={r.key}><a href={`#${r.hash}`} className="group block overflow-hidden rounded-md border border-border bg-card hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring"><span className="block aspect-square overflow-hidden bg-muted"><img src={r.image} alt={r.title} loading="lazy" className="h-full w-full object-cover" /></span><span className="block space-y-1 p-3"><span className="flex flex-wrap gap-1"><Badge variant="outline">{r.tag}</Badge>{!r.ready && <Badge variant="outline">Not for release</Badge>}</span><span className="block text-sm font-medium leading-snug">{r.title}</span></span></a></li>)}</ul></section></>;
  return <SjbAreaPage title="Socials" caption="Current artwork, reusable templates and preserved campaign archives" assetArea="Socials" intro={intro} navPreviews={previews} sections={SJB_SOCIAL_AREA_SECTIONS.map(section => ({ ...section, content:
    section.id === 'ready-to-post' ? <><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{SJB_TEAM_ANNOUNCE_POSTS.map(post => <article key={post.key} className="min-w-0 border border-border"><img src={post.url} alt={post.nameEn} className="aspect-square w-full object-contain" /><div className="space-y-3 p-3"><h3 className="text-sm font-semibold">{post.nameEn}</h3><Badge variant="outline">1080 × 1080</Badge><Button asChild variant="outline" size="sm"><a href={post.url} download={post.file}>PNG</a></Button>{user && !share && <Button asChild variant="link" size="sm"><a href={SJB_TEAM_ANNOUNCE_LIVE.canvaUrl}>Live Canva file</a></Button>}</div></article>)}</div><p className="mt-4 text-sm text-muted-foreground">Myke Towers artist approval is {SJB_MYKE_TOWERS.approvalRecorded ? 'recorded' : 'not recorded'}; all {SJB_MYKE_TOWERS_BILLBOARDS.length} halftime adaptations and assets are {SJB_MYKE_TOWERS.release.label} and remain outside Ready to post. Ticket reminders without recorded approval stay outside Ready to post.</p></> :
    section.id === 'team-reveals' ? <TeamRevealSocials /> :
    section.id === 'performers' ? <>{sjbLatestFirst(Object.entries(SJB_PERFORMER_SECTION_DATES).map(([id, updated]) => ({ id, updated }))).map(({ id }) => <TalentBannerBillboards key={id} language="all" set={id.startsWith("entertainment") ? "entertainment" : "talent"} {...(id.endsWith("ticketera") ? { kind: "ticketera" as const } : {})} />)}</> :
    section.id === 'frame-overlays' ? <SocialFrameOverlays hideCanva /> :
    section.id === 'new-ads' ? <SjbSocialAdSizes /> :
    <><div id="calendar" /><div id="development-imagery" /><SocialArchive /><div id="gift-certificates" className="mt-4"><p className="text-sm">Gift certificates now live in Print materials.</p>{user && !share && <Button asChild variant="link"><Link to="/events/san-juan-bowl/production" hash="gift-certificate-files">Open Print materials · Gift certificates</Link></Button>}</div></>
  }))} />;
}