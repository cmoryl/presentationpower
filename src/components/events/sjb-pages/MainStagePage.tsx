import { Link } from "@tanstack/react-router";
import { Button } from "@/design-system/element";
import { useSessionUser } from "@/hooks/use-session-user";
import { SJB_MAIN_STAGE_SECTIONS, mainStageOpenItems, mainStagePreview, mainStageWorkstreams } from "@/lib/sjb-main-stage-area";
import { SjbAreaPage, SjbAreaChecklist } from "./SjbAreaPage";
import { SjbAreaWorkstream } from "./SjbAreaWorkstream";
import { BarTakeoverVideos, ScreenLoopAnimations } from "./ScreenLoopAnimations";

export function MainStagePage() {
  const userId = useSessionUser();
  if (!userId) return null;
  const works = mainStageWorkstreams();
  const master = works.find(work => work.id === "main-stage");
  const pennants = works.find(work => work.id === "pennant-banners");
  const preview = mainStagePreview();
  return <SjbAreaPage assetArea="Main stage" title="Main stage" caption="Designer master, pennant banners and saved screen loops · Vendor specifications remain unconfirmed"
    {...(preview ? { hero: { image: preview.url, label: preview.label } } : {})}
    sections={SJB_MAIN_STAGE_SECTIONS.map(section => ({ ...section, content:
      section.id === "main-stage" ? <>{master && <SjbAreaWorkstream work={master} />}<p className="mt-5 text-sm text-muted-foreground">The master location names 15 per-area files. A detailed area list and assumed master sizes are not recorded in this register; vendor drawing, LED pixel map, print method and finishing remain unconfirmed.</p></> :
      section.id === "screen-loops" ? <><ScreenLoopAnimations /><BarTakeoverVideos /></> :
      section.id === "pennant-banners" ? pennants && <SjbAreaWorkstream work={pennants} /> :
      section.id === "myke-towers" ? <Button asChild variant="outline"><Link to="/events/san-juan-bowl/production" hash="myke-towers">Open Myke Towers · Halftime performance</Link></Button> :
      section.id === "live-files" ? <div className="space-y-8">{works.map(work => <div key={work.id}><h3 className="mb-3 text-lg font-semibold">{work.name}</h3><SjbAreaWorkstream work={work} variant="files" /></div>)}</div> :
      <SjbAreaChecklist items={mainStageOpenItems()} label="Outstanding Main stage checklist" />
    }))} />;
}