import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import { ArrowDown, ChevronDown } from "lucide-react";
import { Badge } from "@/design-system/element";
import { SjbShell } from "@/components/events/SjbShare";
import { SjbSectionIcon } from "@/components/events/SjbSectionIcon";
import { PlanZoomFrame } from "@/components/events/PlanZoomFrame";
import { AreaAssetStrip } from './AreaAssetStrip';
import type { SjbAssetArea } from '@/lib/sjb-asset-shared';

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
  navigationVariant?: "default" | "compact";
  openingVariant?: "default" | "compact";
  browseVariant?: "default" | "artwork";
}

export function areaInitialOpen(firstId: string | undefined, hash: string, ids: readonly string[]) {
  return new Set([...(firstId ? [firstId] : []), ...(ids.includes(hash) ? [hash] : [])]);
}

export function SjbAreaPage({ title, caption, hero, sections, className = "", assetArea, intro, navPreviews, navigationVariant = "default", openingVariant = "default", browseVariant = "default" }: SjbAreaPageProps) {
  const compact = navigationVariant === "compact";
  const location = useLocation();
  const nav = useRef<HTMLElement>(null);
  const sectionsRef = useRef(sections);
  sectionsRef.current = sections;
  const [activeSection, setActiveSection] = useState(sections[0]?.id ?? "");
  useEffect(() => {
    const breakpoint = window.matchMedia?.("(min-width: 1024px)");
    if (!breakpoint) return;
    const update = () => { const disclosure = nav.current?.querySelector("details"); if (disclosure) disclosure.open = breakpoint.matches; };
    update();
    breakpoint.addEventListener?.("change", update);
    return () => breakpoint.removeEventListener?.("change", update);
  }, []);
  const navOffset = () => (nav.current && window.matchMedia?.("(min-width: 1024px)").matches ? 0 : nav.current?.offsetHeight ?? 0);
  const headerBottom = () => Math.max(0, ...[...document.querySelectorAll<HTMLElement>("[data-app-shell] > header, .sjb-site-nav--stuck")].map(h => h.getBoundingClientRect().bottom));
  const align = (id: string, behavior: ScrollBehavior = "instant") => {
    const target = document.getElementById(id);
    if (!target || !nav.current) return;
    window.scrollBy({ top: target.getBoundingClientRect().top - headerBottom() - navOffset() - 16, behavior });
    target.focus({ preventScroll: true });
  };
  const selectSection = (id: string) => {
    const disclosure = nav.current?.querySelector("details");
    if (disclosure && !window.matchMedia?.("(min-width: 1024px)").matches) disclosure.open = false;
    setActiveSection(id);
    window.history.replaceState(window.history.state, "", `#${id}`);
    const behavior = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    align(id, behavior);
    window.setTimeout(() => align(id), 450); // correct any small offset once late images settle
  };
  // Keep the active pill visible in the scrolling row.
  useEffect(() => {
    const pill = nav.current?.querySelector<HTMLElement>(`[data-pill="${activeSection}"]`);
    const list = pill?.closest("ul");
    if (!pill || !list) return;
    const box = pill.getBoundingClientRect(), viewport = list.getBoundingClientRect();
    if (list.scrollWidth > list.clientWidth) {
      if (box.left < viewport.left) list.scrollLeft += box.left - viewport.left - 8;
      else if (box.right > viewport.right) list.scrollLeft += box.right - viewport.right + 8;
    } else if (nav.current && nav.current.scrollHeight > nav.current.clientHeight) {
      const frame = nav.current.getBoundingClientRect();
      if (box.top < frame.top) nav.current.scrollTop += box.top - frame.top;
      else if (box.bottom > frame.bottom) nav.current.scrollTop += box.bottom - frame.bottom;
    }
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
      const boundary = top + navOffset() + 120;
      let current = sectionsRef.current[0]?.id ?? "";
      for (const section of sectionsRef.current) { const el = document.getElementById(section.id); if (el && el.getBoundingClientRect().top <= boundary) current = section.id; }
      setActiveSection(current);
    };
    const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    measure(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update);
    const poll = window.setInterval(update, 400); // site header sticks after its own transition
    return () => { window.clearInterval(poll); cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  const counts = sections.reduce<Record<string, number>>((acc, section) => { acc[section.status] = (acc[section.status] ?? 0) + 1; return acc; }, {});
  const overview = hero ? <figure><div className="overflow-hidden rounded-md border border-border bg-muted [&_img]:max-h-[60vh] [&_img]:object-contain"><PlanZoomFrame label={hero.label}><img src={hero.image} alt={hero.label} className="h-auto w-full" /></PlanZoomFrame></div><figcaption className="mt-2 text-xs text-muted-foreground">{hero.label}</figcaption></figure> : null;
  const pill = (section: SjbAreaSection, index: number) => <li key={section.id} className="shrink-0 lg:shrink"><a data-pill={section.id} href={`#${section.id}`} onClick={event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault(); selectSection(section.id);
    }} aria-current={activeSection === section.id ? "location" : undefined}
    className="sjb-area-jump group">
    <span aria-hidden className="sjb-area-jump-number">{String(index + 1).padStart(2, "0")}</span>
    <SjbSectionIcon section={section.icon} className="sjb-area-jump-icon size-4 shrink-0" />
    <span className="sjb-area-jump-label">{section.title}</span>
    <ArrowDown aria-hidden className="sjb-area-jump-arrow size-3 shrink-0" />
  </a></li>;
  return <SjbShell><main data-area-browse={browseVariant} className={`mx-auto max-w-7xl px-4 py-6 sm:px-6 ${className}`}>
    <header className={openingVariant === "compact" ? "sjb-page-intro" : "border-b border-border pb-6"}>
      {openingVariant !== "compact" && <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">{title}</h1>}
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">{caption}</p>
      {!compact && browseVariant !== "artwork" && <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <div className="flex items-baseline gap-2"><dt className="text-muted-foreground">Sections</dt><dd className="font-semibold tabular-nums">{sections.length}</dd></div>
        {Object.entries(counts).map(([status, n]) => <div key={status} className="flex items-baseline gap-2"><dt className="text-muted-foreground">{status}</dt><dd className="font-semibold tabular-nums">{n}</dd></div>)}
      </dl>}
    </header>
    <div className={compact ? "lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-8" : "lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10"}>
      <nav ref={nav} aria-label={`${title.split(" · ")[0]} sections`} className="sjb-area-nav sjb-area-nav--field">
        <p className="sjb-area-nav-heading">On this page <span>{String(sections.length).padStart(2, "0")}</span></p>
        <details className="sjb-area-nav-disclosure">
          <summary className="sjb-area-nav-summary"><span className="sjb-area-nav-summary-copy"><span>On this page</span><strong>{sections.find(section => section.id === activeSection)?.title ?? title}</strong></span><ChevronDown aria-hidden className="size-5 shrink-0" /></summary>
          <ul>{sections.map(pill)}</ul>
        </details>
      </nav>
      <div className="min-w-0">
        {navPreviews && <section aria-labelledby="area-browse" className="sjb-area-browse mt-6">
          <h2 id="area-browse" className="text-lg font-semibold">{compact ? "Explore Tailgate" : browseVariant === "artwork" ? "Explore the artwork" : "Find what you need"}</h2>
          {!compact && browseVariant !== "artwork" && <p className="mt-1 text-sm text-muted-foreground">Choose a section to jump straight to its artwork, files or checklist.</p>}
          <ul aria-label="Section categories" className="sjb-area-category-grid mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:pb-0 xl:grid-cols-3">{sections.map((section, index) => { const img = navPreviews[section.id]; return <li key={section.id} className="w-[82%] shrink-0 snap-start sm:w-auto sm:shrink">
            <a href={`#${section.id}`} onClick={event => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); selectSection(section.id); }} className="sjb-area-category group flex h-full flex-col overflow-hidden rounded-md border border-border bg-card transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none">
              <span className={`sjb-area-category-preview flex items-center justify-center overflow-hidden bg-muted ${compact ? "aspect-[4/3] p-2" : "aspect-[16/10] p-3"}`}>
                {browseVariant === "artwork" && <span aria-hidden className="sjb-area-category-number">{String(index + 1).padStart(2, "0")}</span>}
                {img ? <img src={img} alt="" loading="lazy" className="h-full w-full object-contain" /> : <span className="flex flex-col items-center gap-2 text-muted-foreground"><SjbSectionIcon section={section.icon} className="size-9" /><span className="text-xs font-medium">Open section</span></span>}
              </span>
              {compact ? <span className="flex min-h-14 items-center justify-between gap-3 px-3 py-3"><span className="text-sm font-medium leading-snug">{section.title}</span><ArrowDown aria-hidden className="size-4 shrink-0 text-muted-foreground" /></span> : <span className="sjb-area-category-body flex flex-1 flex-col gap-2 p-4">
                <span className="sjb-area-category-heading flex flex-wrap items-center gap-2"><span className="sjb-area-category-title font-semibold">{section.title}</span>{browseVariant === "artwork" ? <span className="sjb-area-category-status" data-status={section.status}>{section.status}</span> : <Badge variant={section.status === "Current" ? "default" : "outline"}>{section.status}</Badge>}</span>
                <span className="sjb-area-category-description flex-1 text-sm leading-relaxed text-muted-foreground">{section.sentence}</span>
                <span className="sjb-area-category-action mt-auto flex items-center justify-between border-t border-border pt-3 text-xs font-semibold">{browseVariant === "artwork" ? "View artwork & files" : "Jump to section"}<ArrowDown aria-hidden className="size-4 transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none" /></span>
              </span>}
            </a>
          </li>; })}</ul>
        </section>}
        <div className="mt-8">
          {intro ? intro : overview && openingVariant === "compact" ? <details className="border-b border-border pb-4"><summary className="cursor-pointer py-3 focus-visible:outline-2 focus-visible:outline-ring">View area overview artwork</summary>{overview}</details> : overview}
        </div>
        <div>{sections.map((section, index) => <section key={section.id} id={section.id} data-area-section tabIndex={-1} aria-labelledby={`${section.id}-title`} className="border-t border-border py-10 first:border-t-0 focus:outline-none">
          <header className="mb-6 flex items-start gap-4">
            <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted"><SjbSectionIcon section={section.icon} className="size-5" /></span>
            <div className="min-w-0">
              <p className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")} / {String(sections.length).padStart(2, "0")}</p>
              <span className="mt-1 inline-flex max-w-full flex-wrap items-center gap-3"><h2 id={`${section.id}-title`} className="text-xl font-semibold leading-tight sm:text-2xl">{section.title}</h2><Badge variant={section.status === "Current" ? "default" : "outline"}>{section.status}</Badge></span>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground">{section.sentence}</p>
            </div>
          </header>
          <div>{section.content}</div>
        </section>)}</div>
        {assetArea && <section aria-labelledby="area-all-files" className="border-t border-border py-10"><h2 id="area-all-files" className="mb-1 text-xl font-semibold">All area files</h2><p className="mb-5 text-sm text-muted-foreground">Every saved file for this area in one place.</p><Suspense fallback={<p className="text-sm text-muted-foreground">Loading assets…</p>}><AreaAssetStrip area={assetArea} /></Suspense></section>}
      </div>
    </div>
  </main></SjbShell>;
}

export interface SjbAreaChecklistProps { items: readonly string[]; label?: string }
export function SjbAreaChecklist({ items, label = "Outstanding area checklist" }: SjbAreaChecklistProps) {
  return <ul aria-label={label} className="space-y-3">{items.map(item => <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground"><span aria-hidden className="mt-1 size-3 shrink-0 border border-border" />{item}</li>)}</ul>;
}