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

// ── One picture per sub-area link ────────────────────────────────────────────
// Pointing at a link in an area card swaps the card picture to that link's own example. Keys are
// sjbAreaLinkKey(link). Same method and limits as above: AI-rendered setting, existing artwork or the
// destination page placed unchanged (scripts/sjb-area-scenes/links/). Links with private artwork
// (badges, credentials, Creator Zone), restricted artist material, or no suitable saved artwork have
// no entry and keep the card's main picture.
import lBrandGuide from "@/assets/sjb-area-scenes/links/sjb-area-link-brand-guide-scene-1600x1000.jpg.asset.json";
import lSingleColour from "@/assets/sjb-area-scenes/links/sjb-area-link-single-colour-scene-1600x1000.jpg.asset.json";
import lDesignerFiles from "@/assets/sjb-area-scenes/links/sjb-area-link-designer-files-scene-1600x1000.jpg.asset.json";
import lMasterAssets from "@/assets/sjb-area-scenes/links/sjb-area-link-master-assets-scene-1600x1000.jpg.asset.json";
import lSponsorTicketera from "@/assets/sjb-area-scenes/links/sjb-area-link-sponsor-ticketera-scene-1600x1000.jpg.asset.json";
import lSponsorShareCom from "@/assets/sjb-area-scenes/links/sjb-area-link-sponsor-share-com-scene-1600x1000.jpg.asset.json";
import lSocialSets from "@/assets/sjb-area-scenes/links/sjb-area-link-social-sets-scene-1600x1000.jpg.asset.json";
import lReadyToPost from "@/assets/sjb-area-scenes/links/sjb-area-link-ready-to-post-scene-1600x1000.jpg.asset.json";
import lTeamReveals from "@/assets/sjb-area-scenes/links/sjb-area-link-team-reveals-scene-1600x1000.jpg.asset.json";
import lFrameOverlays from "@/assets/sjb-area-scenes/links/sjb-area-link-frame-overlays-scene-1600x1000.jpg.asset.json";
import lAdSizes from "@/assets/sjb-area-scenes/links/sjb-area-link-ad-sizes-scene-1600x1000.jpg.asset.json";
import lEmailBanners from "@/assets/sjb-area-scenes/links/sjb-area-link-email-banners-scene-1600x1000.jpg.asset.json";
import lAppCover from "@/assets/sjb-area-scenes/links/sjb-area-link-app-cover-scene-1600x1000.jpg.asset.json";
import lBillboards from "@/assets/sjb-area-scenes/links/sjb-area-link-billboards-scene-1600x1000.jpg.asset.json";
import lEventSigns from "@/assets/sjb-area-scenes/links/sjb-area-link-event-signs-scene-1600x1000.jpg.asset.json";
import lTeamTrifold from "@/assets/sjb-area-scenes/links/sjb-area-link-team-trifold-scene-1600x1000.jpg.asset.json";
import lPlayerCards from "@/assets/sjb-area-scenes/links/sjb-area-link-player-cards-scene-1600x1000.jpg.asset.json";
import lPosters from "@/assets/sjb-area-scenes/links/sjb-area-link-posters-scene-1600x1000.jpg.asset.json";
import lFlyers from "@/assets/sjb-area-scenes/links/sjb-area-link-flyers-scene-1600x1000.jpg.asset.json";
import lTabletop from "@/assets/sjb-area-scenes/links/sjb-area-link-tabletop-scene-1600x1000.jpg.asset.json";
import lNapkins from "@/assets/sjb-area-scenes/links/sjb-area-link-napkins-scene-1600x1000.jpg.asset.json";
import lGiftCertificates from "@/assets/sjb-area-scenes/links/sjb-area-link-gift-certificates-scene-1600x1000.jpg.asset.json";
import lTeamSouthAlabama from "@/assets/sjb-area-scenes/links/sjb-area-link-team-south-alabama-scene-1600x1000.jpg.asset.json";
import lTeamFresnoState from "@/assets/sjb-area-scenes/links/sjb-area-link-team-fresno-state-scene-1600x1000.jpg.asset.json";
import lShareDesigner from "@/assets/sjb-area-scenes/links/sjb-area-link-share-designer-scene-1600x1000.jpg.asset.json";
import lShareSocial from "@/assets/sjb-area-scenes/links/sjb-area-link-share-social-scene-1600x1000.jpg.asset.json";
import lShareApp from "@/assets/sjb-area-scenes/links/sjb-area-link-share-app-scene-1600x1000.jpg.asset.json";
import lShareBillboards from "@/assets/sjb-area-scenes/links/sjb-area-link-share-billboards-scene-1600x1000.jpg.asset.json";
import lShareAssets from "@/assets/sjb-area-scenes/links/sjb-area-link-share-assets-scene-1600x1000.jpg.asset.json";
import heroGameDay from "@/assets/sjb-hero-plates/sjb-hero-01-game-day-clean-2880x1237.webp.asset.json";
import heroMerch from "@/assets/sjb-hero-plates/sjb-hero-05-merch-mercado-clean-2880x1237.webp.asset.json";

export const sjbAreaLinkKey = (link: { to: string; hash?: string }) => link.hash ? `${link.to}#${link.hash}` : link.to;
const entry = (id: string) => SJB_TAILGATE_ENTRY_SCENES.scenes.find(scene => scene.id === id)?.image ?? SJB_TAILGATE_ENTRY_SCENES.scenes[0].image;
const merchScene: SjbAreaScene = { image: heroMerch.url, caption: "Merch Mercado kiosks with the current price lists" };

export const SJB_AREA_LINK_SCENES: Record<string, SjbAreaScene> = {
  "/events/san-juan-bowl/brand-kit/guide": { image: lBrandGuide.url, caption: "Brand guide page on a laptop" },
  "/events/san-juan-bowl/brand-kit/single-colour": { image: lSingleColour.url, caption: "Single-colour logos page on a tablet" },
  "/events/san-juan-bowl/brand-kit#bowl-designer-live-files": { image: lDesignerFiles.url, caption: "Designer files on a studio monitor" },
  "/events/san-juan-bowl/assets": { image: lMasterAssets.url, caption: "Master assets gallery on a laptop" },
  "/events/san-juan-bowl/sponsors#ticketera": { image: lSponsorTicketera.url, caption: "Ticketera logo files on a tablet" },
  "/events/san-juan-bowl/sponsors#share-com": { image: lSponsorShareCom.url, caption: "Share.com logo files on a tablet" },
  "/events/san-juan-bowl/social-sets": { image: lSocialSets.url, caption: "Multi-size ad sets on a studio monitor" },
  "/events/san-juan-bowl/social#ready-to-post": { image: lReadyToPost.url, caption: "Ready-to-post matchup artwork on a tablet" },
  "/events/san-juan-bowl/social#team-reveals": { image: lTeamReveals.url, caption: "Team reveal posts on a laptop" },
  "/events/san-juan-bowl/social#frame-overlays": { image: lFrameOverlays.url, caption: "Frame overlays on a tablet" },
  "/events/san-juan-bowl/social#new-ads": { image: lAdSizes.url, caption: "Ad sizes on a studio monitor" },
  "/events/san-juan-bowl/email-banners": { image: lEmailBanners.url, caption: "Email banners page on a laptop" },
  "/events/san-juan-bowl/app#cover-photo": { image: lAppCover.url, caption: "App cover photo on a tablet · review artwork" },
  "/events/san-juan-bowl/billboards": { image: lBillboards.url, caption: "Selected English billboard on a roadside screen" },
  "/events/san-juan-bowl/production#event-signs": { image: lEventSigns.url, caption: "Football wayfinding sign proof on a plaza stand" },
  "/events/san-juan-bowl/production#team-trifold": { image: lTeamTrifold.url, caption: "South Alabama tri-fold sheet on a desk" },
  "/events/san-juan-bowl/production#player-card-templates": { image: lPlayerCards.url, caption: "South Alabama player card template on a phone" },
  "/events/san-juan-bowl/production#print-DAHbYLnqkFo": { image: lPosters.url, caption: "18 × 24 in poster in a frame" },
  "/events/san-juan-bowl/production#print-DAHcsOLENOk": { image: lFlyers.url, caption: "5 × 7 in flyer in hand" },
  "/events/san-juan-bowl/production#print-DAHctm9EcLg": { image: lTabletop.url, caption: "4 × 6 in tabletop piece on a bar" },
  "/events/san-juan-bowl/production#print-DAHcl41dccs": { image: lNapkins.url, caption: "Colour napkin on a bar top" },
  "/events/san-juan-bowl/production#gift-certificate-files": { image: lGiftCertificates.url, caption: "$50 gift certificate · VOID example" },
  "/events/san-juan-bowl/teams/south-alabama": { image: lTeamSouthAlabama.url, caption: "South Alabama player card template on a plaza screen" },
  "/events/san-juan-bowl/teams/fresno-state": { image: lTeamFresnoState.url, caption: "Fresno State player card template on a plaza screen" },
  "/share/san-juan-bowl#bowl-designer-live-files": { image: lShareDesigner.url, caption: "Public designer downloads on a tablet" },
  "/share/san-juan-bowl/social": { image: lShareSocial.url, caption: "Public social posts on a laptop" },
  "/share/san-juan-bowl/app": { image: lShareApp.url, caption: "Public app backgrounds on a tablet" },
  "/share/san-juan-bowl/billboards": { image: lShareBillboards.url, caption: "Public billboards on a studio monitor" },
  "/share/san-juan-bowl/assets": { image: lShareAssets.url, caption: "Public master assets on a laptop" },
  "/events/san-juan-bowl/sponsors#step-and-repeat": { image: SJB_STEP_REPEAT_SCENES.scenes[3].image, caption: "Step-and-repeat backdrop, navy ground" },
  "/events/san-juan-bowl/tailgate#concept": { image: entry("vip-midday"), caption: "VIP entrance with the final print files · midday" },
  "/events/san-juan-bowl/tailgate#entrance-portal": { image: entry("portal-v2"), caption: "Stadium entrance portal · ENTRADA v2" },
  "/events/san-juan-bowl/tailgate#barriers": { image: entry("vip-golden-hour"), caption: "Barricade covers at the VIP entrance" },
  "/events/san-juan-bowl/tailgate#photo-wall": { image: entry("photo-wall-golden-hour"), caption: "Entry photo-op wall with the final print file" },
  "/events/san-juan-bowl/tailgate#signs": { image: lEventSigns.url, caption: "Football wayfinding sign proof on a plaza stand" },
  "/events/san-juan-bowl/tailgate#merch-mercado": merchScene,
  "/events/san-juan-bowl/tshirts#merch-mart": merchScene,
  "/events/san-juan-bowl/production#feather-flags": { image: SJB_FEATHER_FLAG_SCENES.scenes[1]?.image ?? SJB_FEATHER_FLAG_SCENES.scenes[0].image, caption: "Feather flags on the stadium walkway" },
  "/events/san-juan-bowl/stadium": { image: heroGameDay.url, caption: "Game-day render · generic stadium, not Hiram Bithorn" },
};
