import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Download, ExternalLink } from "lucide-react";
import { Badge, Button } from "@/design-system/element";
import { SjbShell } from "@/components/events/SjbShare";
import { SjbSectionIcon } from "@/components/events/SjbSectionIcon";
import { PlanZoomFrame } from "@/components/events/PlanZoomFrame";
import { SJB_EVENT } from "@/lib/san-juan-bowl";
import { SJB_TAILGATE_PATH, SJB_TAILGATE_SECTIONS, tailgateAreaPiece, tailgateOpenItems } from "@/lib/sjb-tailgate-area";
import { SJB_TAILGATE_STAGE_PACKAGE, SJB_TAILGATE_STAGE_SOURCE } from "@/lib/sjb-tailgate-stage";
import { SJB_TAILGATE_DIMENSIONS, SJB_TAILGATE_DIMENSION_SPECS } from "@/lib/sjb-tailgate-dimensions";
import { SJB_TAILGATE_LIVE_FILE, SJB_TAILGATE_WHITE_BANNER, SJB_FOOTBALL_WAYFINDING, SJB_REGISTRATION_TABLE_WRAPS } from "@/lib/sjb-event-signs";
import { TailgateStageLooks } from "./TailgateStageLooks";
import { ProductionVisuals } from "./ProductionVisuals";
import { ElGranComboMaterials } from "./ElGranComboMaterials";

type Section = (typeof SJB_TAILGATE_SECTIONS)[number];
export interface TailgatePageProps { className?: string }

export function TailgatePage({ className = "" }: TailgatePageProps) {
  const location = useLocation();
  const nav = useRef<HTMLElement>(null);
  const [opened, setOpened] = useState<ReadonlySet<string>>(new Set(["stage"]));
  useEffect(() => {
    const id = location.hash;
    if (SJB_TAILGATE_SECTIONS.some(section => section.id === id)) {
      setOpened(previous => new Set([...previous, id]));
      const timer = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 150);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const headers = [...document.querySelectorAll<HTMLElement>("[data-app-shell] > header, .sjb-site-nav--stuck")];
      const top = Math.max(0, ...headers.map(header => header.getBoundingClientRect().bottom));
      nav.current?.style.setProperty("--tailgate-nav-top", `${top}px`);
    };
    const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    measure(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  const jump = (id: string) => {
    setOpened(previous => new Set([...previous, id]));
    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target || !nav.current) return;
      const bottom = nav.current.getBoundingClientRect().bottom;
      window.scrollBy({ top: target.getBoundingClientRect().top - bottom - 16, behavior: "instant" });
      target.focus({ preventScroll: true });
    }, 180);
  };
  return <SjbShell><main className={`mx-auto max-w-6xl px-4 py-6 sm:px-6 ${className}`}>
    <h1 className="mb-4 text-2xl font-semibold">Tailgate · {SJB_EVENT.tailgateVenue}</h1>
    <PlanZoomFrame label="Current Tailgate stage · Chris's layout A"><img src={SJB_TAILGATE_STAGE_PACKAGE.elevation} alt="Current El Gran Combo pre-game stage elevation, look A" width={4464} height={2160} className="h-auto w-full" /></PlanZoomFrame>
    <p className="mt-3 text-sm text-muted-foreground">El Gran Combo pre-game stage · {SJB_EVENT.tailgateVenue} · {new Date(SJB_EVENT.datesLabel).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}</p>
    <nav ref={nav} aria-label="Tailgate sections" className="sticky top-[var(--tailgate-nav-top,0px)] z-10 mt-6 overflow-x-auto border-y border-border bg-background shadow-sm">
      <div className="flex w-max min-w-full">
        {SJB_TAILGATE_SECTIONS.map(section => <Button asChild key={section.id} variant="ghost" className="h-auto min-h-20 w-32 shrink-0 flex-col gap-2 whitespace-normal rounded-none px-3 py-3 text-xs">
          <Link to={SJB_TAILGATE_PATH} hash={section.id} resetScroll={false} onClick={() => jump(section.id)}><SjbSectionIcon section={section.icon} className="size-5" />{section.title}</Link>
        </Button>)}
      </div>
    </nav>
    <div className="divide-y divide-border">
      {SJB_TAILGATE_SECTIONS.map(section => <details key={section.id} id={section.id} tabIndex={-1} className="scroll-mt-80 py-5" open={opened.has(section.id)} onToggle={event => {
        const open = event.currentTarget.open;
        setOpened(previous => { if (previous.has(section.id) === open) return previous; const next = new Set(previous); if (open) next.add(section.id); else next.delete(section.id); return next; });
      }}>
        <summary className="cursor-pointer marker:text-muted-foreground">
          <span className="inline-flex max-w-full flex-wrap items-center gap-3 align-middle"><SjbSectionIcon section={section.icon} className="size-5 shrink-0" /><span className="text-lg font-semibold">{section.title}</span><Badge variant={section.status === "Current" ? "default" : "outline"}>{section.status}</Badge></span>
          <p className="ml-6 mt-2 text-sm text-muted-foreground">{section.sentence}</p>
        </summary>
        <div className="pt-5"><TailgateSectionContent section={section} /></div>
      </details>)}
    </div>
  </main></SjbShell>;
}

function DownloadLink({ url, filename, children }: { url: string; filename: string; children: ReactNode }) {
  return <Button asChild variant="outline" size="sm"><a href={url} download={filename}><Download aria-hidden />{children}</a></Button>;
}

function TailgateSectionContent({ section }: { section: Section }) {
  if (section.id === "stage") return <TailgateStageLooks />;
  if ("pieceId" in section) {
    const piece = tailgateAreaPiece(section.pieceId);
    if (!piece) return null;
    return <ProductionVisuals visuals={[{ label: piece.label, image: piece.image, source: `${piece.wIn} × ${piece.hIn} in · Existing artwork unchanged; vendor finishing and print approval remain unconfirmed.`, files: [{ label: "PDF", url: piece.pdf, download: `${piece.id}.pdf` }, { label: "SVG", url: piece.svg, download: `${piece.id}.svg` }] }]} layout="wide" />;
  }
  if (section.id === "vip-entrance") return <p className="text-sm text-muted-foreground">{SJB_TAILGATE_DIMENSION_SPECS[0]}</p>;
  if (section.id === "el-gran-combo") return <ElGranComboMaterials id="tailgate-artist-originals" />;
  if (section.id === "signs") return <>
    <ProductionVisuals layout="wide" visuals={[
      { label: SJB_TAILGATE_LIVE_FILE.title, image: SJB_TAILGATE_LIVE_FILE.png, source: "Chris's supplied TAILGATE/PORTÓN banner; unchanged live source.", files: [{ label: "Illustrator source", url: SJB_TAILGATE_LIVE_FILE.ai, download: "tailgate_start2.ai" }] },
      { label: SJB_TAILGATE_WHITE_BANNER.title, image: SJB_TAILGATE_WHITE_BANNER.png, source: "Separate white table-wrap review; not approved for print.", files: [{ label: "Review PDF", url: SJB_TAILGATE_WHITE_BANNER.pdf, download: `${SJB_TAILGATE_WHITE_BANNER.file}.pdf` }] },
    ]} />
    <p className="mt-4 text-sm text-muted-foreground">{SJB_FOOTBALL_WAYFINDING.length} supplied football wayfinding colourways and {SJB_REGISTRATION_TABLE_WRAPS.length} registration table-face versions remain in the full Event signs set.</p>
    <Button asChild variant="outline" className="mt-3"><Link to="/events/san-juan-bowl/production" hash="event-signs">View Event signs · Wayfinding and table wraps<ExternalLink aria-hidden /></Link></Button>
  </>;
  if (section.id === "live-files") return <>
    <div className="flex flex-wrap gap-2">
      <DownloadLink url={SJB_TAILGATE_STAGE_SOURCE.url} filename="tailgate-start.ai">{SJB_TAILGATE_STAGE_SOURCE.label}</DownloadLink>
      <DownloadLink url={SJB_TAILGATE_LIVE_FILE.ai} filename="tailgate_start2.ai">tailgate_start2.ai · Banner live file</DownloadLink>
      <DownloadLink url={SJB_TAILGATE_DIMENSIONS.source} filename="tailgate-supplied-dimensions.pdf">Supplied dimensions · 8-page PDF</DownloadLink>
    </div>
    <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-muted-foreground">{SJB_TAILGATE_DIMENSION_SPECS.map(spec => <li key={spec}>{spec}</li>)}</ul>
    <p className="mt-5 text-sm text-muted-foreground">Stage build scripts are preserved with each existing look package. The current set uses native off-artboard Illustrator operators, uniform artwork scaling and extended plain grounds; large PDF pages use UserUnit. B and C retain their supplied scripts and remain tests.</p>
    <div className="mt-3 flex flex-wrap gap-2"><DownloadLink url={SJB_TAILGATE_STAGE_PACKAGE.zip} filename="SJB-Tailgate-Stage-Live-Layouts.zip">Current stage package · Sources and scripts</DownloadLink><DownloadLink url={SJB_TAILGATE_STAGE_PACKAGE.readme} filename="README.txt">Current stage README</DownloadLink></div>
  </>;
  if (section.id === "open-items") return <ul aria-label="Outstanding Tailgate checklist" className="space-y-3">{tailgateOpenItems().map(item => <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground"><span aria-hidden className="mt-1 size-3 shrink-0 border border-border" />{item}</li>)}</ul>;
  return null;
}