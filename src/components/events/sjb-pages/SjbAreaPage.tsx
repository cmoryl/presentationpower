import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import { Badge, Button } from "@/design-system/element";
import { SjbShell } from "@/components/events/SjbShare";
import { SjbSectionIcon } from "@/components/events/SjbSectionIcon";
import { PlanZoomFrame } from "@/components/events/PlanZoomFrame";
import { AreaAssetStrip } from './AreaAssetStrip';
import type { SjbAssetArea } from '@/lib/sjb-asset-index';

export type SjbAreaStatus = "Current" | "In progress" | "Test" | "Retired" | "Waiting";
export interface SjbAreaSection {
  id: string;
  title: string;
  icon: string;
  status: SjbAreaStatus;
  sentence: string;
  content: ReactNode;
}
export interface SjbAreaPageProps {
  title: string;
  caption: string;
  hero?: { image: string; label: string };
  sections: readonly SjbAreaSection[];
  className?: string;
  assetArea?: SjbAssetArea;
  /** Replaces the large hero with a compact intro (e.g. recent cards). */
  intro?: ReactNode;
  /** Section id → preview picture; renders a visual card navigation grid. */
  navPreviews?: Readonly<Record<string, string>>;
}

export function areaInitialOpen(firstId: string | undefined, hash: string, ids: readonly string[]) {
  return new Set([...(firstId ? [firstId] : []), ...(ids.includes(hash) ? [hash] : [])]);
}

export function SjbAreaPage({ title, caption, hero, sections, className = "", assetArea, intro, navPreviews }: SjbAreaPageProps) {
  const location = useLocation();
  const nav = useRef<HTMLElement>(null);
  const sectionsRef = useRef(sections);
  sectionsRef.current = sections;
  const [activeSection, setActiveSection] = useState(sections[0]?.id ?? "");
  const headerBottom = () => Math.max(0, ...[...document.querySelectorAll<HTMLElement>("[data-app-shell] > header, .sjb-site-nav--stuck")].map(h => h.getBoundingClientRect().bottom));
  const align = (id: string) => {
    const target = document.getElementById(id);
    if (!target || !nav.current) return;
    window.scrollBy({ top: target.getBoundingClientRect().top - headerBottom() - nav.current.offsetHeight - 16, behavior: "instant" });
    target.focus({ preventScroll: true });
  };
  const selectSection = (id: string) => {
    setActiveSection(id);
    window.history.replaceState(window.history.state, "", `#${id}`);
    align(id);
    window.setTimeout(() => align(id), 300); // re-align once late images settle
  };
  // Keep the active pill visible in the scrolling row.
  useEffect(() => {
    nav.current?.querySelector<HTMLElement>(`[data-pill="${activeSection}"]`)?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [activeSection]);
  useEffect(() => {
    const id = location.hash;
    if (!id) return;
    const sectionId = sectionsRef.current.some(section => section.id === id) ? id : document.getElementById(id)?.closest("[data-area-section]")?.id;
    if (!sectionId) return;
    setActiveSection(sectionId);
    const timer = window.setTimeout(() => align(id), 150);
    return () => window.clearTimeout(timer);
  }, [location.hash]);
  // Sticky offset + scroll spy, measured once per frame.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const top = headerBottom();
      const host = nav.current;
      if (!host) return;
      host.style.setProperty("--sjb-area-nav-top", `${top}px`);
      const boundary = top + host.offsetHeight + 40;
      let current = sectionsRef.current[0]?.id ?? "";
      for (const section of sectionsRef.current) { const el = document.getElementById(section.id); if (el && el.getBoundingClientRect().top <= boundary) current = section.id; }
      setActiveSection(current);
    };
    const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    measure(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <SjbShell><main className={`mx-auto max-w-6xl px-4 py-6 sm:px-6 ${className}`}>
    <h1 className="mb-4 text-2xl font-semibold">{title}</h1>
    {intro ? intro : hero ? <PlanZoomFrame label={hero.label}><img src={hero.image} alt={hero.label} className="h-auto w-full" /></PlanZoomFrame> : <div className="flex min-h-40 items-center justify-center border border-dashed border-border bg-muted text-sm text-muted-foreground">Preview to follow</div>}
    <p className="mt-3 text-sm text-muted-foreground">{caption}</p>
    {navPreviews && <section aria-labelledby="area-browse" className="mt-8"><h2 id="area-browse" className="mb-3 text-lg font-semibold">Browse by category</h2><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{sections.map(section => { const img = navPreviews[section.id]; return <li key={section.id}><a href={`#${section.id}`} onClick={event => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); selectSection(section.id); }} className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-card transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"><span className="flex aspect-[16/9] items-center justify-center overflow-hidden bg-foreground">{img ? <img src={img} alt="" loading="lazy" className="h-full w-full object-cover transition-transform group-hover:scale-[1.03] motion-reduce:transition-none" /> : <SjbSectionIcon section={section.icon} className="size-10 text-background" />}</span><span className="flex flex-1 flex-col gap-2 p-4"><span className="flex flex-wrap items-center gap-2"><span className="font-semibold">{section.title}</span><Badge variant={section.status === "Current" ? "default" : "outline"}>{section.status}</Badge></span><span className="text-sm text-muted-foreground">{section.sentence}</span></span></a></li>; })}</ul></section>}
    {assetArea && <Suspense fallback={<p className="my-5 text-sm text-muted-foreground">Loading assets…</p>}><AreaAssetStrip area={assetArea} /></Suspense>}
    <nav ref={nav} aria-label={`${title.split(" · ")[0]} sections`} className="sticky top-[var(--sjb-area-nav-top,0px)] z-10 mt-6 border-y border-border bg-background shadow-sm">
      <ul className="flex w-max min-w-full gap-1 overflow-x-auto px-2 py-2 [scrollbar-width:none]" style={{ width: "100%" }}>{sections.map(section => <li key={section.id} className="shrink-0"><Button asChild size="sm" variant={activeSection === section.id ? "default" : "ghost"} className="gap-2 rounded-full">
        <a data-pill={section.id} href={`#${section.id}`} onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault(); selectSection(section.id);
        }} aria-current={activeSection === section.id ? "location" : undefined}><SjbSectionIcon section={section.icon} className="size-4 shrink-0" />{section.title}</a>
      </Button></li>)}</ul>
    </nav>
    <div className="divide-y divide-border">{sections.map(section => <section key={section.id} id={section.id} data-area-section tabIndex={-1} aria-labelledby={`${section.id}-title`} className="py-6 focus:outline-none">
      <header><span className="inline-flex max-w-full flex-wrap items-center gap-3"><SjbSectionIcon section={section.icon} className="size-5 shrink-0" /><h2 id={`${section.id}-title`} className="text-lg font-semibold">{section.title}</h2><Badge variant={section.status === "Current" ? "default" : "outline"}>{section.status}</Badge></span><p className="ml-8 mt-1 text-sm text-muted-foreground">{section.sentence}</p></header>
      <div className="pt-5">{section.content}</div>
    </section>)}</div>
  </main></SjbShell>;
}

export interface SjbAreaChecklistProps { items: readonly string[]; label?: string }
export function SjbAreaChecklist({ items, label = "Outstanding area checklist" }: SjbAreaChecklistProps) {
  return <ul aria-label={label} className="space-y-3">{items.map(item => <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground"><span aria-hidden className="mt-1 size-3 shrink-0 border border-border" />{item}</li>)}</ul>;
}