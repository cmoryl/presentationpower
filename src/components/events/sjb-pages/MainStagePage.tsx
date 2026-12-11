import { Link } from "@tanstack/react-router";
import { Button } from "@/design-system/element";
import { SJB_MAIN_STAGE_SECTIONS, mainStageOpenItems, mainStagePreview, mainStageWorkstreams } from "@/lib/sjb-main-stage-area";
import { SjbAreaPage, SjbAreaChecklist } from "./SjbAreaPage";
import { SjbAreaWorkstream } from "./SjbAreaWorkstream";
import { BarTakeoverVideos, ScreenLoopAnimations } from "./ScreenLoopAnimations";
import { OnFieldScreenBrief } from './OnFieldScreenBrief';
import { SJB_SCREEN_LOOPS } from '@/lib/sjb-screen-loops';
import { SJB_MYKE_TOWERS_IMAGE } from '@/lib/sjb-myke-towers';

export function MainStagePage() {
  const works = mainStageWorkstreams();
  const master = works.find(work => work.id === "main-stage");
  const pennants = works.find(work => work.id === "pennant-banners");
  const preview = mainStagePreview();
  return <SjbAreaPage assetArea="Main stage" title="Main stage" caption="Designer master and pennant banners · Digital screen and animated-banner templates still to be created"
    {...(preview ? { hero: { image: preview.url, label: preview.label } } : {})}
    navPreviews={{ "screen-loops": SJB_SCREEN_LOOPS[0]?.poster ?? "", "myke-towers": SJB_MYKE_TOWERS_IMAGE.image }}
    sections={SJB_MAIN_STAGE_SECTIONS.map(section => ({ ...section, content:
      section.id === "main-stage" ? <>{master && <SjbAreaWorkstream work={master} />}<p className="mt-5 text-sm text-muted-foreground">The master location names 15 per-area files. A detailed area list and assumed master sizes are not recorded in this register; vendor drawing, LED pixel map, print method and finishing remain unconfirmed.</p></> :
      section.id === "screen-loops" ? <div className="space-y-6"><OnFieldScreenBrief /><div className="border-l-4 border-border pl-4"><h3 className="text-lg font-semibold">Other Main stage digital templates · To be created</h3><p className="mt-2 text-sm text-muted-foreground">No dedicated Main stage LED-screen or animated-banner templates are available yet. Existing billboards and campaign animations are not artwork for this area.</p><p className="mt-2 text-sm text-muted-foreground">The on-field brief above does not establish sizes for other stage LEDs. Their vendor pixel map, individual screen dimensions and playback requirements remain unconfirmed.</p></div><details className="border-t border-border pt-4"><summary className="cursor-pointer font-semibold">Existing campaign animations · Not Main stage templates</summary><div className="mt-5 space-y-6"><ScreenLoopAnimations /><BarTakeoverVideos /></div></details></div> :
      section.id === "pennant-banners" ? pennants && <SjbAreaWorkstream work={pennants} /> :
      section.id === "myke-towers" ? <Button asChild variant="outline"><Link to="/events/san-juan-bowl/production" hash="myke-towers">Open Myke Towers · Halftime performance</Link></Button> :
      section.id === "live-files" ? <div className="space-y-8">{works.map(work => <div key={work.id}><h3 className="mb-3 text-lg font-semibold">{work.name}</h3><SjbAreaWorkstream work={work} variant="files" /></div>)}</div> :
      <SjbAreaChecklist items={mainStageOpenItems()} label="Outstanding Main stage checklist" />
    }))} />;
}