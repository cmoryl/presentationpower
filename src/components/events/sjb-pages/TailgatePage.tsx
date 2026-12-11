import { useSessionUser } from "@/hooks/use-session-user";
import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_TAILGATE_DIAGRAM } from "@/lib/sjb-tailgate-diagram";
import { SJB_EVENT } from "@/lib/san-juan-bowl";
import { SJB_TAILGATE_SECTIONS, tailgateAreaPiece, tailgateOpenItems } from "@/lib/sjb-tailgate-area";
import { SJB_TAILGATE_STAGE_PACKAGE, SJB_TAILGATE_STAGE_SOURCE } from "@/lib/sjb-tailgate-stage";
import { SJB_TAILGATE_DIMENSIONS, SJB_TAILGATE_DIMENSION_SPECS } from "@/lib/sjb-tailgate-dimensions";
import { SJB_TAILGATE_LIVE_FILE, SJB_TAILGATE_WHITE_BANNER, SJB_FOOTBALL_WAYFINDING, SJB_REGISTRATION_TABLE_WRAPS } from "@/lib/sjb-event-signs";
import { SjbAreaPage, SjbAreaChecklist } from "./SjbAreaPage";
import { TailgateStageLooks } from "./TailgateStageLooks";
import { ProductionVisuals } from "./ProductionVisuals";
import { ElGranComboMaterials } from "./ElGranComboMaterials";
import { SJB_VIP_HEADER, SJB_ENTRANCE_REFERENCES, SJB_BARRIER_BANNER } from '@/lib/sjb-entrances';
import { TailgateSourceDownloads } from './TailgateSourceDownloads';
import { SJB_PHOTO_WALL_DESIGN as PW, SJB_LONG_SIGN_DESIGN as LS, SJB_LONG_SIGN_INVERTED as LI, SJB_TAILGATE_VECTOR_SET as VSET } from '@/lib/sjb-tailgate-photo-wall';
import { SJB_TAILGATE_ENTRANCE_BANNER as EB } from '@/lib/sjb-tailgate-entrance-banner';
import { SJB_TAILGATE_CONCEPT as TC } from '@/lib/sjb-tailgate-concept';
import { SJB_EL_GRAN_COMBO_CANVA } from '@/lib/sjb-el-gran-combo';

type Section = (typeof SJB_TAILGATE_SECTIONS)[number];
export interface TailgatePageProps { className?: string }

const conceptPreview = (id: string) => TC.pages.find(page => page.id === id)?.image ?? "";

export function TailgatePage({ className = "" }: TailgatePageProps) {
  const navPreviews: Record<string, string> = {
    concept: conceptPreview("cover"),
    stage: conceptPreview("stage"),
    "entrance-portal": conceptPreview("entrance-portal"),
    barriers: tailgateAreaPiece("tailgate-live-barrier")?.image ?? "",
    "photo-wall": conceptPreview("photo-wall"),
    "vip-entrance": conceptPreview("vip-entrance"),
    signs: SJB_TAILGATE_LIVE_FILE.png,
    "el-gran-combo": SJB_EL_GRAN_COMBO_CANVA[0]?.previews[0]?.image ?? "",
    "live-files": SJB_TAILGATE_STAGE_PACKAGE.elevation,
  };
  return <SjbAreaPage assetArea="Tailgate" className={className} title={`Tailgate · ${SJB_EVENT.tailgateVenue}`}
    hero={{ image: SJB_TAILGATE_DIAGRAM.a.image, label: "Current Tailgate stage · A mapped to supplied diagram" }}
    caption={`El Gran Combo pre-game stage · ${SJB_EVENT.tailgateVenue} · ${new Date(SJB_EVENT.datesLabel).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}`}
    navPreviews={navPreviews} navigationVariant="compact"
    sections={SJB_TAILGATE_SECTIONS.map(section => ({ ...section, content: <TailgateSectionContent section={section} /> }))} />;
}

function DownloadLink({ url, filename, children }: { url: string; filename: string; children: ReactNode }) {
  return <Button asChild variant="outline" size="sm" className="h-auto min-h-8 max-w-full whitespace-normal text-left"><a href={url} download={filename}><Download aria-hidden />{children}</a></Button>;
}

function TailgateSectionContent({ section }: { section: Section }) {
  const userId = useSessionUser();
  if (section.id === "concept") return <>
    <ProductionVisuals notForRelease={TC.status} layout="wide" visuals={TC.pages.map(page => ({ label: page.label, image: page.image, source: TC.note, download: `sjb-tailgate-concept-${page.id}.jpg` }))} />
    <div className="mt-3 flex flex-wrap gap-2"><DownloadLink url={TC.liveFile.url} filename={TC.liveFile.filename}>{TC.liveFile.label}</DownloadLink></div>
  </>;
  if (section.id === "stage") return <TailgateStageLooks />;
  if (section.id === "photo-wall") {
    const current = TC.pages.find(page => page.id === "photo-wall");
    const earlier = tailgateAreaPiece("tailgate-live-photo-wall");
    return <>
      {current && <ProductionVisuals notForRelease={TC.status} layout="wide" visuals={[{ label: current.label, image: current.image, source: "Current burst artwork · Exported unchanged from the supplied Rotulación master, alongside the VIP entrance and stage. Concept board only; not a print-ready wall file.", files: [{ label: TC.liveFile.label, url: TC.liveFile.url, download: TC.liveFile.filename }, { label: "Current concept preview", url: current.image, download: "sjb-tailgate-concept-photo-wall.jpg" }] }]} />}
      <details className="mt-5 border-t border-border pt-4">
        <summary className="cursor-pointer text-sm font-medium">Earlier photo-wall studies and source files</summary>
        <div className="mt-4 space-y-4">
          <ProductionVisuals notForRelease="Earlier texture study · Not current · Not for release" layout="wide" visuals={[{ label: PW.label, image: PW.image, source: PW.note, files: [{ label: "Earlier editable SVG", url: PW.svg, download: `${PW.filename}.svg` }, { label: "Earlier review PDF", url: PW.pdf, download: `${PW.filename}.pdf` }] }]} />
          {earlier && <ProductionVisuals layout="wide" visuals={[{ label: earlier.label, image: earlier.image, source: "Earlier structural study · Original unchanged; not the current burst artwork.", files: [{ label: "Original PDF", url: earlier.pdf, download: `${earlier.id}.pdf` }, { label: "Original editable SVG", url: earlier.svg, download: `${earlier.id}.svg` }] }]} />}
          <p className="text-sm"><a className="underline font-medium" href={VSET.url} download="sjb-tailgate-vector-svg-set.zip">{VSET.label}</a> — Earlier texture set, unchanged; does not contain the current burst artwork. {VSET.status}</p>
        </div>
      </details>
    </>;
  }
  if ("pieceId" in section) {
    const piece = tailgateAreaPiece(section.pieceId);
    if (!piece) return null;
    const references = <>
      {section.id === 'entrance-portal' && <ProductionVisuals notForRelease={EB.status} layout="wide" visuals={[{ label: EB.label, image: EB.image, source: EB.note, files: [{ label: 'Live editable banner SVG', url: EB.svg, download: `${EB.filename}.svg` }, { label: 'Banner review PDF', url: EB.pdf, download: `${EB.filename}.pdf` }, { label: 'Banner PNG preview', url: EB.image, download: `${EB.filename}.png` }, { label: 'Complete banner package', url: EB.zip, download: `${EB.filename}.zip` }] }]} />}
      {section.id === 'entrance-portal' && <ProductionVisuals notForRelease={LS.status} layout="wide" visuals={[LS, LI].map(v => ({ label: v.label, image: v.image, source: v.note, files: [{ label: 'Live editable SVG (all vector)', url: v.svg, download: `${v.filename}.svg` }, { label: 'Review PDF', url: v.pdf, download: `${v.filename}.pdf` }, { label: 'PNG preview', url: v.image, download: `${v.filename}.png` }] }))}  />}
      {section.id === 'entrance-portal' && <p className="mt-3 text-sm"><a className="underline font-medium" href={VSET.url} download="sjb-tailgate-vector-svg-set.zip">{VSET.label}</a> — photo wall and long sign, navy and inverted gold, every layer editable · {VSET.status}</p>}
      {section.id === 'barriers' && <p className="text-sm font-semibold">Banner production on hold · {SJB_BARRIER_BANNER.status}. Existing {piece.wIn} × {piece.hIn} in artwork below is a reference, not confirmed banner sizing.</p>}
      <ProductionVisuals visuals={[{ label: piece.label, image: piece.image, source: `${piece.wIn} × ${piece.hIn} in · Existing artwork unchanged; vendor finishing and print approval remain unconfirmed.`, files: [{ label: "PDF", url: piece.pdf, download: `${piece.id}.pdf` }, { label: "Live editable SVG", url: piece.svg, download: `${piece.id}.svg` }] }]} layout="wide" />
      {section.id === 'entrance-portal' && <ProductionVisuals visuals={SJB_ENTRANCE_REFERENCES.filter(ref => ref.id === 'stadium-location').map(ref => ({ label: ref.label, image: ref.image, source: ref.note, download: 'sjb-stadium-entrance-location-reference.png' }))} layout="wide" />}
    </>;
    if (section.id !== "entrance-portal") return references;
    return <>
      <ProductionVisuals notForRelease={TC.status} layout="wide" visuals={TC.pages.filter(page => page.id === "entrance-portal" || page.id === "entrance-portal-location").map(page => ({ label: page.label, image: page.image, source: "Current stadium entrance · Exported unchanged from the supplied Rotulación master used for the VIP entrance, photo wall and stage. Concept reference; print finishing and release remain unconfirmed.", files: [{ label: TC.liveFile.label, url: TC.liveFile.url, download: TC.liveFile.filename }, { label: "Current concept preview", url: page.image, download: `sjb-tailgate-concept-${page.id}.jpg` }] }))} />
      <details className="mt-5 border-t border-border pt-4">
        <summary className="cursor-pointer text-sm font-medium">Earlier entrance designs and source files</summary>
        <p className="mt-3 text-sm text-muted-foreground">Earlier designs retained unchanged; these files do not contain the current burst artwork.</p>
        <div className="mt-4 space-y-4">{references}</div>
      </details>
    </>;
  }
  if (section.id === "vip-entrance") return <>
    <ProductionVisuals notForRelease="In progress · Not for release" layout="wide" visuals={[{ label: SJB_VIP_HEADER.label, image: SJB_VIP_HEADER.image, source: `${SJB_VIP_HEADER.wIn} × ${SJB_VIP_HEADER.hIn} in. ${SJB_VIP_HEADER.note}`, files: [{ label: 'Live editable SVG', url: SJB_VIP_HEADER.svg, download: 'sjb-vip-header-navy-en-es-192x36in-review.svg' }, { label: 'Review PDF', url: SJB_VIP_HEADER.pdf, download: 'sjb-vip-header-navy-en-es-192x36in-review.pdf' }] }]} />
    <ProductionVisuals layout="wide" visuals={SJB_ENTRANCE_REFERENCES.filter(ref => ref.id === 'vip-dimensions').map(ref => ({ label: ref.label, image: ref.image, source: ref.note, download: 'sjb-vip-dimensions-supplied-reference.png' }))} />
  </>;
  if (section.id === "el-gran-combo") return userId ? <ElGranComboMaterials id="tailgate-artist-originals" /> : <p className="text-sm text-muted-foreground">El Gran Combo pre-game performance · Artist originals and approval contacts remain restricted to authorised staff.</p>;
  if (section.id === "signs") return <>
    <ProductionVisuals layout="wide" visuals={[
      { label: SJB_TAILGATE_LIVE_FILE.title, image: SJB_TAILGATE_LIVE_FILE.png, source: "TransPerfect's supplied TAILGATE/PORTÓN banner; unchanged live source.", files: [{ label: "Illustrator source", url: SJB_TAILGATE_LIVE_FILE.ai, download: "tailgate_start2.ai" }] },
      { label: SJB_TAILGATE_WHITE_BANNER.title, image: SJB_TAILGATE_WHITE_BANNER.png, source: "Separate white table-wrap review; not approved for print.", files: [{ label: "Review PDF", url: SJB_TAILGATE_WHITE_BANNER.pdf, download: `${SJB_TAILGATE_WHITE_BANNER.file}.pdf` }] },
    ]} />
    <ProductionVisuals notForRelease="In progress · Not for release" visuals={SJB_REGISTRATION_TABLE_WRAPS.filter(face => !face.supplied).map(face => ({ label: face.title, image: face.png, source: '30 × 30 in · Screenshot-led vector review. Not a native Illustrator master; bleed and finishing await confirmation.', files: [{ label: 'Live editable SVG', url: face.svg, download: `${face.file}.svg` }, { label: 'Illustrator review PDF', url: face.pdf, download: `${face.file}.pdf` }] }))} />
    <p className="mt-4 text-sm text-muted-foreground">{SJB_FOOTBALL_WAYFINDING.length} supplied football wayfinding colourways and {SJB_REGISTRATION_TABLE_WRAPS.length} registration table-face versions remain in the full Event signs set.</p>
    <Button asChild variant="outline" className="mt-3"><Link to="/events/san-juan-bowl/production" hash="event-signs">View Event signs · Wayfinding and table wraps<ExternalLink aria-hidden /></Link></Button>
  </>;
  if (section.id === "live-files") return <>
    <TailgateSourceDownloads />
    <div className="flex flex-wrap gap-2">
      <DownloadLink url={SJB_TAILGATE_STAGE_SOURCE.url} filename="tailgate-start.ai">{SJB_TAILGATE_STAGE_SOURCE.label}</DownloadLink>
      <DownloadLink url={SJB_TAILGATE_LIVE_FILE.ai} filename="tailgate_start2.ai">tailgate_start2.ai · Banner live file</DownloadLink>
      <DownloadLink url={SJB_TAILGATE_DIMENSIONS.source} filename="tailgate-supplied-dimensions.pdf">Supplied dimensions · 8-page PDF</DownloadLink>
    </div>
    <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-muted-foreground">{SJB_TAILGATE_DIMENSION_SPECS.map(spec => <li key={spec}>{spec}</li>)}</ul>
    <p className="mt-5 text-sm text-muted-foreground">Stage build scripts are preserved with each existing look package. The current set uses native off-artboard Illustrator operators, uniform artwork scaling and extended plain grounds; large PDF pages use UserUnit. B and C retain their supplied scripts and remain tests.</p>
    <div className="mt-3 flex flex-wrap gap-2"><DownloadLink url={SJB_TAILGATE_STAGE_PACKAGE.zip} filename="SJB-Tailgate-Stage-Live-Layouts.zip">Current stage package · Sources and scripts</DownloadLink><DownloadLink url={SJB_TAILGATE_STAGE_PACKAGE.readme} filename="README.txt">Current stage README</DownloadLink></div>
  </>;
  if (section.id === "open-items") return <SjbAreaChecklist items={tailgateOpenItems()} label="Outstanding Tailgate checklist" />;
  return null;
}