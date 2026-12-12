import { useSessionUser } from "@/hooks/use-session-user";
import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_EVENT } from "@/lib/san-juan-bowl";
import { SJB_TAILGATE_SECTIONS, tailgateOpenItems } from "@/lib/sjb-tailgate-area";
import { SJB_TAILGATE_STAGE_FINAL as SF } from "@/lib/sjb-tailgate-stage-final";
import { SJB_TAILGATE_DIMENSIONS, SJB_TAILGATE_DIMENSION_SPECS } from "@/lib/sjb-tailgate-dimensions";
import { SJB_TAILGATE_LIVE_FILE, SJB_TAILGATE_WHITE_BANNER, SJB_FOOTBALL_WAYFINDING, SJB_REGISTRATION_TABLE_WRAPS } from "@/lib/sjb-event-signs";
import { SjbAreaPage, SjbAreaChecklist } from "./SjbAreaPage";
import { TailgateStageLooks } from "./TailgateStageLooks";
import { ProductionVisuals } from "./ProductionVisuals";
import { ElGranComboMaterials } from "./ElGranComboMaterials";
import { SJB_ENTRANCE_REFERENCES } from '@/lib/sjb-entrances';
import { SJB_TAILGATE_ENTRY_FINAL as EF, tailgateEntryPieces } from '@/lib/sjb-tailgate-entry-final';
import { TailgateEntryFinal } from './TailgateEntryFinal';
import { TailgateSourceDownloads } from './TailgateSourceDownloads';
import { SJB_TAILGATE_CONCEPT as TC } from '@/lib/sjb-tailgate-concept';
import { SJB_EL_GRAN_COMBO_CANVA } from '@/lib/sjb-el-gran-combo';
import { SJB_MERCH_PRICING } from '@/lib/sjb-merch-prices';
import { SjbMerchMercado } from '@/components/events/sjb-merch/SjbMerchMercado';

type Section = (typeof SJB_TAILGATE_SECTIONS)[number];
export interface TailgatePageProps { className?: string }

const conceptPreview = (id: string) => TC.pages.find(page => page.id === id)?.image ?? "";

export function TailgatePage({ className = "" }: TailgatePageProps) {
  const navPreviews: Record<string, string> = {
    concept: conceptPreview("cover"),
    stage: SF.proof,
    "entrance-portal": tailgateEntryPieces("portal")[1]?.image ?? "",
    barriers: tailgateEntryPieces("barrier")[0]?.image ?? "",
    "photo-wall": tailgateEntryPieces("photo-wall")[0]?.image ?? "",
    "vip-entrance": tailgateEntryPieces("vip")[0]?.image ?? "",
    signs: SJB_TAILGATE_LIVE_FILE.png,
    "merch-mercado": SJB_MERCH_PRICING.lists[0].image,
    "el-gran-combo": SJB_EL_GRAN_COMBO_CANVA[0]?.previews[0]?.image ?? "",
    "live-files": SF.proof,
  };
  return <SjbAreaPage assetArea="Tailgate" className={className} title={`Tailgate · ${SJB_EVENT.tailgateVenue}`}
    hero={{ image: SF.proof, label: "Final Tailgate stage print pieces at one common scale" }}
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
  if (section.id === "entrance-portal") return <>
    <TailgateEntryFinal group="portal" />
    <ProductionVisuals visuals={SJB_ENTRANCE_REFERENCES.filter(ref => ref.id === 'stadium-location').map(ref => ({ label: ref.label, image: ref.image, source: ref.note, download: 'sjb-stadium-entrance-location-reference.png' }))} layout="wide" />
  </>;
  if (section.id === "barriers") return <TailgateEntryFinal group="barrier" />;
  if (section.id === "photo-wall") return <TailgateEntryFinal group="photo-wall" />;
  if (section.id === "vip-entrance") return <>
    <TailgateEntryFinal group="vip" />
    <ProductionVisuals layout="wide" visuals={SJB_ENTRANCE_REFERENCES.filter(ref => ref.id === 'vip-dimensions').map(ref => ({ label: ref.label, image: ref.image, source: ref.note, download: 'sjb-vip-dimensions-supplied-reference.png' }))} />
  </>;
  if (section.id === "merch-mercado") return <SjbMerchMercado />;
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
      <DownloadLink url={SF.zip} filename={SF.zipFile}>Final stage print files · ZIP</DownloadLink>
      <DownloadLink url={SF.readme} filename={SF.readmeFile}>Final stage print notes</DownloadLink>
      <DownloadLink url={EF.zip} filename={EF.zipFile}>Final entry-area print files · ZIP</DownloadLink>
      <DownloadLink url={EF.readme} filename={EF.readmeFile}>Final entry-area print notes</DownloadLink>
      <DownloadLink url={SJB_TAILGATE_LIVE_FILE.ai} filename="tailgate_start2.ai">tailgate_start2.ai · Banner live file</DownloadLink>
      <DownloadLink url={SJB_TAILGATE_DIMENSIONS.source} filename="tailgate-supplied-dimensions.pdf">Supplied dimensions · 8-page PDF</DownloadLink>
    </div>
    <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-muted-foreground">{SJB_TAILGATE_DIMENSION_SPECS.map(spec => <li key={spec}>{spec}</li>)}</ul>
  </>;
  if (section.id === "open-items") return <SjbAreaChecklist items={tailgateOpenItems()} label="Outstanding Tailgate checklist" />;
  return null;
}