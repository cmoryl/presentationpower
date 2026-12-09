import { SJB_WORKSTREAMS } from "./sjb-workstreams";
import { isBowlComingSoonPath } from "./sjb-coming-soon";

export const SJB_MAIN_STAGE_PATH = "/events/san-juan-bowl/main-stage" as const;
export const SJB_MAIN_STAGE_SECTIONS = [
  { id: "main-stage", title: "Stage master and areas", icon: "stadium", status: "In progress", sentence: "The designer's existing master location and direction, with unconfirmed vendor dimensions." },
  { id: "screen-loops", title: "LED screens and animated banners", icon: "billboards", status: "Waiting", sentence: "Dedicated Main stage digital templates still need to be created; existing billboards and campaign animations are not stage artwork." },
  { id: "pennant-banners", title: "Pennant banners", icon: "billboards", status: "In progress", sentence: "Existing pennant variations remain working files with unresolved wording and finishing." },
  { id: "myke-towers", title: "Myke Towers halftime", icon: "social", status: "Waiting", sentence: "The existing halftime section stays separate; this listing does not confirm a stage assignment." },
  { id: "live-files", title: "Live files", icon: "production", status: "In progress", sentence: "Existing designer locations and source links, not newly supplied production masters." },
  { id: "open-items", title: "Open items", icon: "production", status: "Waiting", sentence: "Outstanding decisions and delivery requirements recorded for the stage, pennants and screens." },
] as const;
export function mainStageWorkstreams() { return SJB_WORKSTREAMS.filter(work => ["main-stage", "pennant-banners"].includes(work.id)); }
export function mainStagePreview() {
  return SJB_WORKSTREAMS.find(work => work.id === "main-stage")?.previews?.find(preview => /main.stage.*master|master.*preview/i.test(preview.label));
}
export function mainStageOpenItems() { return [...new Set(mainStageWorkstreams().flatMap(work => work.open))]; }

export function canShowBowlAreaLink(destination: string | undefined, signedIn: boolean, share: boolean) {
  const internal = ["/events/san-juan-bowl/tailgate", SJB_MAIN_STAGE_PATH, "/events/san-juan-bowl/creator-zone"].some(path => destination === path || destination?.startsWith(`${path}/`));
  if (isBowlComingSoonPath(destination)) return signedIn && !share;
  return !internal || !share;
}