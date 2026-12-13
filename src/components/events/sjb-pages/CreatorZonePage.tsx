import { useSjbIsAdmin } from "@/components/events/SjbPrivateAssets";
import { SJB_WORKSTREAMS } from "@/lib/sjb-workstreams";
import { SJB_PRODUCTION_VISUALS } from "@/lib/sjb-production-visuals";
import { SJB_CREATOR_ZONE_DEMOS } from "@/lib/sjb-creator-zone-demos";
import { SJB_CREATOR_AREA_SECTIONS } from "@/lib/sjb-creator-area";
import { ProductionVisuals } from "./ProductionVisuals";
import { CreatorZoneKits } from "./CreatorZoneKits";
import { SjbAreaPage, SjbAreaChecklist } from "./SjbAreaPage";
import { SjbAreaWorkstream } from "./SjbAreaWorkstream";
import { SJB_CREATOR_ZONE_KIT_OVERVIEWS } from '@/lib/sjb-creator-zone-kits';

export function CreatorZonePage() {
  const isAdmin = useSjbIsAdmin();
  const work = SJB_WORKSTREAMS.find(entry => entry.id === "creator-zone");
  if (!work) return null;
  const visuals = SJB_PRODUCTION_VISUALS.find(entry => entry.workstreamId === "creator-zone");
  const baseline = work.previews?.[0];
  const restricted = <p className="text-sm text-muted-foreground">Concept previews and kits are visible to admins only.</p>;
  const navPreviews: Record<string, string> = isAdmin ? {
    "creator-zone": baseline?.url ?? "",
    "creator-zone-demos": SJB_CREATOR_ZONE_DEMOS[0]?.visuals[0]?.image ?? "",
    "creator-zone-kits": SJB_CREATOR_ZONE_KIT_OVERVIEWS[0]?.image ?? "",
    "live-files": baseline?.url ?? "",
  } : {};
  return <SjbAreaPage openingVariant="compact" assetArea="Creator Zone" title="Next year · Creator Zone influencer concepts" caption="Next-year reference only · Concept designs for the influencer area · Not approved production artwork"
    {...(isAdmin && baseline ? { hero: { image: baseline.url, label: baseline.label } } : {})}
    navPreviews={navPreviews}
    sections={SJB_CREATOR_AREA_SECTIONS.map(section => ({ ...section, content:
      section.id === "creator-zone" ? <><SjbAreaWorkstream work={work} />{isAdmin ? <ProductionVisuals visuals={visuals?.visuals ?? []} missing={visuals?.missing ?? null} /> : restricted}</> :
      section.id === "creator-zone-demos" ? isAdmin ? <><p className="mb-3 border-l-4 border-primary pl-3 text-sm font-semibold">DEMO REFERENCES · NOT INSTALLATION PHOTOS OR APPROVED MASTERS</p><p className="text-sm text-muted-foreground">Existing Canva concepts for future reference, captured December 4, 2026. Vendor sizes and designer sign-off remain pending.</p>{SJB_CREATOR_ZONE_DEMOS.map(group => <div key={group.id} className="mt-6"><h3 className="text-lg font-semibold">{group.title}</h3><ProductionVisuals visuals={group.visuals} layout="wide" /></div>)}</> : restricted :
      section.id === "creator-zone-kits" ? isAdmin ? <CreatorZoneKits id="creator-zone-kit-content" /> : restricted :
      section.id === "live-files" ? <SjbAreaWorkstream work={work} variant="files" /> :
      <SjbAreaChecklist items={work.open} label="Outstanding Creator Zone checklist" />
    }))} />;
}