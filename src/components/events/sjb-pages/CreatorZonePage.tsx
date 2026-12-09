import { useSjbIsAdmin } from "@/components/events/SjbPrivateAssets";
import { useSessionUser } from "@/hooks/use-session-user";
import { SJB_WORKSTREAMS } from "@/lib/sjb-workstreams";
import { SJB_PRODUCTION_VISUALS } from "@/lib/sjb-production-visuals";
import { SJB_CREATOR_ZONE_DEMOS } from "@/lib/sjb-creator-zone-demos";
import { SJB_CREATOR_AREA_SECTIONS } from "@/lib/sjb-creator-area";
import { ProductionVisuals } from "./ProductionVisuals";
import { CreatorZoneKits } from "./CreatorZoneKits";
import { SjbAreaPage, SjbAreaChecklist } from "./SjbAreaPage";
import { SjbAreaWorkstream } from "./SjbAreaWorkstream";

export function CreatorZonePage() {
  const isAdmin = useSjbIsAdmin();
  const userId = useSessionUser();
  if (!userId) return null;
  const work = SJB_WORKSTREAMS.find(entry => entry.id === "creator-zone");
  if (!work) return null;
  const visuals = SJB_PRODUCTION_VISUALS.find(entry => entry.workstreamId === "creator-zone");
  const baseline = work.previews?.[0];
  const restricted = <p className="text-sm text-muted-foreground">Concept previews and kits are visible to admins only.</p>;
  return <SjbAreaPage assetArea="Creator Zone" title="Creator Zone · Social media influencer concepts" caption="Concept designs for the influencer area · Not approved production artwork"
    {...(isAdmin && baseline ? { hero: { image: baseline.url, label: baseline.label } } : {})}
    sections={SJB_CREATOR_AREA_SECTIONS.map(section => ({ ...section, content:
      section.id === "creator-zone" ? <><SjbAreaWorkstream work={work} />{isAdmin ? <ProductionVisuals visuals={visuals?.visuals ?? []} missing={visuals?.missing ?? null} /> : restricted}</> :
      section.id === "creator-zone-demos" ? isAdmin ? <><p className="mb-3 border-l-4 border-primary pl-3 text-sm font-semibold">DEMO REFERENCES · NOT INSTALLATION PHOTOS OR APPROVED MASTERS</p><p className="text-sm text-muted-foreground">Existing Canva concepts for future reference, captured December 4, 2026. Vendor sizes and designer sign-off remain pending.</p>{SJB_CREATOR_ZONE_DEMOS.map(group => <div key={group.id} className="mt-6"><h3 className="text-lg font-semibold">{group.title}</h3><ProductionVisuals visuals={group.visuals} layout="wide" /></div>)}</> : restricted :
      section.id === "creator-zone-kits" ? isAdmin ? <CreatorZoneKits id="creator-zone-kit-content" /> : restricted :
      section.id === "live-files" ? <SjbAreaWorkstream work={work} variant="files" /> :
      <SjbAreaChecklist items={work.open} label="Outstanding Creator Zone checklist" />
    }))} />;
}