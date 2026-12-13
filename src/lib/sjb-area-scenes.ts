// One realistic example picture per event-area card on the Bowl home.
// Visualisation only: each setting is AI-rendered with a blank target, and the existing Bowl artwork is
// placed on it unchanged and unstretched (scripts/sjb-area-scenes/place.py). Four areas reuse the
// realistic scenes already saved for their own pages. Not photographs of the venue or of installed work.
import brand from "@/assets/sjb-area-scenes/sjb-area-brand-scene-1600x1000.jpg.asset.json";
import marketing from "@/assets/sjb-area-scenes/sjb-area-marketing-scene-1600x1000.jpg.asset.json";
import app from "@/assets/sjb-area-scenes/sjb-area-app-scene-1600x1000.jpg.asset.json";
import print from "@/assets/sjb-area-scenes/sjb-area-print-scene-1600x1000.jpg.asset.json";
import creatorReferences from "@/assets/sjb-area-scenes/sjb-area-creator-references-scene-1600x1000.jpg.asset.json";
import creatorZone from "@/assets/sjb-area-scenes/sjb-area-creator-zone-scene-1600x1000.jpg.asset.json";
import teams from "@/assets/sjb-area-scenes/sjb-area-teams-scene-1600x1000.jpg.asset.json";
import venue from "@/assets/sjb-area-scenes/sjb-area-venue-scene-1600x1000.jpg.asset.json";
import eventMaterials from "@/assets/sjb-area-scenes/sjb-area-event-materials-scene-1600x1000.jpg.asset.json";
import share from "@/assets/sjb-area-scenes/sjb-area-share-scene-1600x1000.jpg.asset.json";
import { SJB_STEP_REPEAT_SCENES } from "./sjb-step-repeat-scenes";
import { SJB_TAILGATE_STAGE_SCENES } from "./sjb-tailgate-stage-final";
import { SJB_TAILGATE_ENTRY_SCENES } from "./sjb-tailgate-entry-final";
import { SJB_FEATHER_FLAG_SCENES } from "./sjb-feather-flag-scenes";

export const SJB_AREA_SCENE_NOTE = "Realistic example · setting AI-rendered, Bowl artwork placed unchanged";

export interface SjbAreaScene { image: string; caption: string }

/** Keyed by event-area id (see SJB_NAV_PILLARS). */
export const SJB_AREA_SCENES: Record<string, SjbAreaScene> = {
  brand: { image: brand.url, caption: "Supplied Bowl logo on a lobby sign" },
  sponsors: { image: SJB_STEP_REPEAT_SCENES.scenes[0].image, caption: "Step-and-repeat backdrop, white ground" },
  marketing: { image: marketing.url, caption: "Approved team matchup story on a phone" },
  app: { image: app.url, caption: "App splash screen · review artwork" },
  tailgate: { image: SJB_TAILGATE_STAGE_SCENES.scenes[0].image, caption: "Tailgate stage with the final print files" },
  "creator-zone": { image: creatorZone.url, caption: "Supplied Bowl logo in a creator setting · not a Creator Zone design" },
  signage: { image: SJB_FEATHER_FLAG_SCENES.scenes[0].image, caption: "Feather flags in the plaza" },
  print: { image: print.url, caption: "Gift certificate · VOID example" },
  "creator-references": { image: creatorReferences.url, caption: "Supplied bus-wrap study · future reference" },
  teams: { image: teams.url, caption: "Approved side-by-side matchup on a screen" },
  venue: { image: venue.url, caption: "Stadium policies poster · generic walkway, not the stadium" },
  "event-materials": { image: eventMaterials.url, caption: "Final matchup T-shirt artwork as a proof sheet" },
  production: { image: SJB_TAILGATE_ENTRY_SCENES.scenes[0].image, caption: "VIP entrance with the final print files" },
  share: { image: share.url, caption: "Public brand kit page on a laptop" },
};
