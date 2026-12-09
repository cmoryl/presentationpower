import { useEffect, useRef, useState, type ReactNode } from "react";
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
}

export function areaInitialOpen(firstId: string | undefined, hash: string, ids: readonly string[]) {
  return new Set([...(firstId ? [firstId] : []), ...(ids.includes(hash) ? [hash] : [])]);
}

export function SjbAreaPage({ title, caption, hero, sections, className = "", assetArea }: SjbAreaPageProps) {
  const location = useLocation();
  const nav = useRef<HTMLElement>(null);
  const sectionsRef = useRef(sections);
  sectionsRef.current = sections;
  const [opened, setOpened] = useState<ReadonlySet<string>>(() => areaInitialOpen(sections[0]?.id, "", []));
  const align = (id: string) => {
    const target = document.getElementById(id);
    if (!target || !nav.current) return;
    const headers = [...document.querySelectorAll<HTMLElement>("[data-app-shell] > header, .sjb-site-nav--stuck")];
    const top = Math.max(0, ...headers.map(header => header.getBoundingClientRect().bottom));
    window.scrollBy({ top: target.getBoundingClientRect().top - top - nav.current.offsetHeight - 16, behavior: "instant" });
    target.focus({ preventScroll: true });
  };
  useEffect(() => {
    const id = location.hash;
    if (!id) return;
    const sectionId = sectionsRef.current.some(section => section.id === id) ? id : document.getElementById(id)?.closest("details[id]")?.id;
    if (!sectionId) return;
    setOpened(previous => new Set([...previous, sectionId]));
    const timer = window.setTimeout(() => align(id), 250);
    return () => window.clearTimeout(timer);
  }, [location.hash]);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const headers = [...document.querySelectorAll<HTMLElement>("[data-app-shell] > header, .sjb-site-nav--stuck")];
      const top = Math.max(0, ...headers.map(header => header.getBoundingClientRect().bottom));
      nav.current?.style.setProperty("--sjb-area-nav-top", `${top}px`);
    };
    const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    measure(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <SjbShell><main className={`mx-auto max-w-6xl px-4 py-6 sm:px-6 ${className}`}>
    <h1 className="mb-4 text-2xl font-semibold">{title}</h1>
    {hero ? <PlanZoomFrame label={hero.label}><img src={hero.image} alt={hero.label} className="h-auto w-full" /></PlanZoomFrame> : <div className="flex min-h-40 items-center justify-center border border-dashed border-border bg-muted text-sm text-muted-foreground">Preview to follow</div>}
    <p className="mt-3 text-sm text-muted-foreground">{caption}</p>
    {assetArea && <AreaAssetStrip area={assetArea} />}
    <nav ref={nav} aria-label={`${title.split(" · ")[0]} sections`} className="sticky top-[var(--sjb-area-nav-top,0px)] z-10 mt-6 overflow-x-auto border-y border-border bg-background shadow-sm">
      <div className="flex w-max min-w-full">{sections.map(section => <Button asChild key={section.id} variant="ghost" className="h-auto min-h-20 w-32 shrink-0 flex-col gap-2 whitespace-normal rounded-none px-3 py-3 text-xs">
        <a href={`#${section.id}`} onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault(); setOpened(previous => new Set([...previous, section.id]));
          window.history.replaceState(window.history.state, "", `#${section.id}`);
          window.setTimeout(() => align(section.id), 250);
        }}><SjbSectionIcon section={section.icon} className="size-5" />{section.title}</a>
      </Button>)}</div>
    </nav>
    <div className="divide-y divide-border">{sections.map(section => <details key={section.id} id={section.id} tabIndex={-1} className="scroll-mt-80 py-5" open={opened.has(section.id)} onToggle={event => {
      const open = event.currentTarget.open;
      setOpened(previous => { if (previous.has(section.id) === open) return previous; const next = new Set(previous); if (open) next.add(section.id); else next.delete(section.id); return next; });
    }}>
      <summary className="cursor-pointer marker:text-muted-foreground"><span className="inline-flex max-w-full flex-wrap items-center gap-3 align-middle"><SjbSectionIcon section={section.icon} className="size-5 shrink-0" /><span className="text-lg font-semibold">{section.title}</span><Badge variant={section.status === "Current" ? "default" : "outline"}>{section.status}</Badge></span><p className="ml-6 mt-2 text-sm text-muted-foreground">{section.sentence}</p></summary>
      <div className="pt-5">{section.content}</div>
    </details>)}</div>
  </main></SjbShell>;
}

export interface SjbAreaChecklistProps { items: readonly string[]; label?: string }
export function SjbAreaChecklist({ items, label = "Outstanding area checklist" }: SjbAreaChecklistProps) {
  return <ul aria-label={label} className="space-y-3">{items.map(item => <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground"><span aria-hidden className="mt-1 size-3 shrink-0 border border-border" />{item}</li>)}</ul>;
}