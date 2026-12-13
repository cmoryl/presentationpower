import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ChevronLeft, ChevronRight, CalendarDays, Download, Flag, Images, Layers, Palette, Shirt, Swords, Users, LayoutGrid } from 'lucide-react';
import { Button } from '@/design-system/element';

const SECTIONS = [
  ['overview', 'At a glance', LayoutGrid], ['game-day', 'Game day', CalendarDays], ['uniform', 'Game-day look', Shirt],
  ['marks', 'Official marks', Flag], ['player-card-templates', 'Player cards', Layers], ['social-banners', 'Social banners', Users], ['imagery', 'Player imagery', Images], ['socials', 'Socials & ads', Palette],
  ['matchup', 'Matchup pieces', Swords], ['downloads', 'Downloads', Download],
] as const;

export interface SjbTeamSectionNavProps { teamName: string }

/** Sticky local navigation measures the Bowl menu above it, including share headers. */
export function SjbTeamSectionNav({ teamName }: SjbTeamSectionNavProps) {
  const bar = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string>('overview');
  const [edges, setEdges] = useState({ left: false, right: false });
  const [top, setTop] = useState(0);

  useEffect(() => {
    const nav = bar.current;
    const scroller = row.current;
    if (!nav || !scroller) return;
    const targets = SECTIONS.flatMap(([id]) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    const previousMargins = targets.map(element => element.style.scrollMarginTop);
    let frame = 0;
    const update = () => {
      frame = 0;
      const shareHeader = document.querySelector<HTMLElement>('[data-sjb-share-header]');
      const appHeader = document.querySelector<HTMLElement>('[data-app-shell] > header');
      const siteNav = document.querySelector<HTMLElement>('.sjb-site-nav');
      // Only headers that are actually pinned push this bar down: on phones the Bowl menu scrolls away
      // (the bottom bar takes over), so the section strip sits at the very top of the screen.
      const pinned = (element: HTMLElement | null) => {
        if (!element) return 0;
        const position = getComputedStyle(element).position;
        const stuck = position === 'sticky' || position === 'fixed' || Boolean(element.querySelector('.sjb-site-nav--stuck')) || element.classList.contains('sjb-site-nav--stuck');
        return stuck || !window.matchMedia('(max-width: 47.99rem)').matches ? element.getBoundingClientRect().height : 0;
      };
      const offset = shareHeader ? pinned(shareHeader) : pinned(appHeader) + pinned(siteNav);
      setTop(offset);
      const clearance = offset + nav.getBoundingClientRect().height + 16;
      let current = targets[0]?.id ?? 'overview';
      for (const target of targets) {
        target.style.scrollMarginTop = `${clearance}px`;
        // A small reading zone absorbs sticky-row height changes during a jump.
        if (target.getBoundingClientRect().top <= clearance + 48) current = target.id;
      }
      setActive(current);
      setEdges({ left: scroller.scrollLeft > 2, right: scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 2 });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(nav);
    for (const selector of ['[data-sjb-share-header]', '[data-app-shell] > header', '.sjb-site-nav']) {
      const element = document.querySelector(selector);
      if (element) observer.observe(element);
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    scroller.addEventListener('scroll', schedule, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      scroller.removeEventListener('scroll', schedule);
      targets.forEach((target, index) => { target.style.scrollMarginTop = previousMargins[index] ?? ''; });
    };
  }, [teamName]);

  useEffect(() => {
    const scroller = row.current;
    const link = scroller?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!scroller || !link) return;
    const box = link.getBoundingClientRect();
    const visible = scroller.getBoundingClientRect();
    if (box.left < visible.left) scroller.scrollLeft += box.left - visible.left - 8;
    else if (box.right > visible.right) scroller.scrollLeft += box.right - visible.right + 8;
  }, [active]);

  const browse = (direction: number) => {
    const scroller = row.current;
    if (!scroller) return;
    scroller.scrollBy({
      left: direction * scroller.clientWidth * 0.75,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  return <nav ref={bar} aria-label="Team sections" style={{ top }} data-more-left={edges.left ? "" : undefined} data-more-right={edges.right ? "" : undefined} className="sjb-team-nav sticky z-10 -mx-4 flex items-center border-y border-border bg-background px-2 shadow-sm sm:-mx-6 sm:px-4">
    {edges.left && <Button variant="ghost" size="icon" aria-label="Previous team sections" title="Previous team sections" className="sjb-team-nav-arrow shrink-0" onClick={() => browse(-1)}><ChevronLeft aria-hidden /></Button>}
    <div ref={row} className="flex min-w-0 flex-1 gap-1 overflow-x-auto overscroll-x-contain py-2 [scrollbar-width:none]">
      {SECTIONS.map(([id, label, Icon]) => <Button asChild key={id} variant="ghost" className="sjb-team-nav-link min-h-11 shrink-0 whitespace-nowrap">
        <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}><Icon aria-hidden />{label}</a>
      </Button>)}
    </div>
    {edges.right && <Button variant="ghost" size="icon" aria-label="Next team sections" title="Next team sections" className="sjb-team-nav-arrow shrink-0" onClick={() => browse(1)}><ChevronRight aria-hidden /></Button>}
    <Button asChild variant="ghost" size="icon" className="sjb-team-nav-top ml-1 shrink-0 border-l border-border" title="Back to team heading"><a href="#team-top" aria-label="Back to team heading"><ArrowUp aria-hidden /></a></Button>
  </nav>;
}