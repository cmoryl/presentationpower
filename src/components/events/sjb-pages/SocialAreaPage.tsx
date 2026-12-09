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
export function SocialAreaPage() {
  const share = useSjbShare(); const user = useSessionUser();
  const hero = SJB_TEAM_ANNOUNCE_POSTS[0];
  return <SjbAreaPage title="Socials" caption="Current artwork, reusable templates and preserved campaign archives" assetArea="Socials" {...(hero ? { hero: { image: hero.url, label: hero.nameEn } } : {})} sections={SJB_SOCIAL_AREA_SECTIONS.map(section => ({ ...section, content:
    section.id === 'ready-to-post' ? <><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{SJB_TEAM_ANNOUNCE_POSTS.map(post => <article key={post.key} className="min-w-0 border border-border"><img src={post.url} alt={post.nameEn} className="aspect-square w-full object-contain" /><div className="space-y-3 p-3"><h3 className="text-sm font-semibold">{post.nameEn}</h3><Badge variant="outline">1080 × 1080</Badge><Button asChild variant="outline" size="sm"><a href={post.url} download={post.file}>PNG</a></Button>{user && !share && <Button asChild variant="link" size="sm"><a href={SJB_TEAM_ANNOUNCE_LIVE.canvaUrl}>Live Canva file</a></Button>}</div></article>)}</div><p className="mt-4 text-sm text-muted-foreground">Myke Towers artist approval is {SJB_MYKE_TOWERS.approvalRecorded ? 'recorded' : 'not recorded'}; all {SJB_MYKE_TOWERS_BILLBOARDS.length} halftime adaptations and assets are {SJB_MYKE_TOWERS.release.label} and remain outside Ready to post. Ticket reminders without recorded approval stay outside Ready to post.</p></> :
    section.id === 'team-reveals' ? <TeamRevealSocials /> :
    section.id === 'performers' ? <div className="grid gap-6 md:grid-cols-2">
      <article className="min-w-0 space-y-4 rounded-md border border-border p-5"><div className="flex aspect-square items-center justify-center bg-muted"><img src={SJB_EL_GRAN_COMBO_CANVA[0]?.previews[0]?.image} alt="El Gran Combo · Saved social artwork" className="h-full w-full object-contain" loading="lazy" /></div><div><h3 className="text-xl font-semibold">{SJB_EL_GRAN_COMBO.artist}</h3><p className="mt-1 text-sm text-muted-foreground">{SJB_EL_GRAN_COMBO.phase} · {SJB_EL_GRAN_COMBO.area}</p></div><Badge variant="outline">Artist approval required</Badge><Button asChild variant="outline"><Link to="/events/san-juan-bowl/tailgate" hash="el-gran-combo">Open performance section<ArrowUpRight aria-hidden /></Link></Button></article>
      <article className="min-w-0 space-y-4 rounded-md border border-border p-5"><div className="relative flex aspect-square items-center justify-center bg-muted"><img src={SJB_MYKE_TOWERS_BILLBOARDS[0]?.image} alt="Myke Towers · Halftime creative · In progress" className="h-full w-full object-contain" loading="lazy" /><SjbNotForRelease variant="overlay" /></div><div><h3 className="text-xl font-semibold">{SJB_MYKE_TOWERS.artist}</h3><p className="mt-1 text-sm text-muted-foreground">{SJB_MYKE_TOWERS.phase} performance</p></div><SjbNotForRelease label={SJB_MYKE_TOWERS.release.label} /><Button asChild variant="outline"><SjbLink page="billboards" hash="myke-towers-billboards">Open halftime creative<ArrowUpRight aria-hidden /></SjbLink></Button></article>
    </div> :
    section.id === 'frame-overlays' ? <SocialFrameOverlays hideCanva /> :
    section.id === 'new-ads' ? <SjbSocialAdSizes /> :
    <><div id="calendar" /><div id="development-imagery" /><p className="text-sm text-muted-foreground">Set 2, Set 3, Set 4, Light and Dark source campaigns and retired announcements are preserved in their existing registries; they are not current releases.</p>{!share && <Button asChild variant="outline" className="mt-4"><Link to="/events/san-juan-bowl/social-calendar">Calendar campaigns, parked for 2027</Link></Button>}<div id="gift-certificates" className="mt-4"><p className="text-sm">Gift certificates now live in Print materials.</p>{user && !share && <Button asChild variant="link"><Link to="/events/san-juan-bowl/production" hash="gift-certificate-files">Open Print materials · Gift certificates</Link></Button>}</div></>
  }))} />;
}