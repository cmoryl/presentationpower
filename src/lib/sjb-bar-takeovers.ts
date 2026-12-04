import large from "@/assets/sjb-bar-takeovers/large-screen.mp4.asset.json";
import largePreview from "@/assets/sjb-bar-takeovers/large-screen-preview.mp4.asset.json";
import largePoster from "@/assets/sjb-bar-takeovers/large-screen.png.asset.json";
import side from "@/assets/sjb-bar-takeovers/side-strip.mp4.asset.json";
import sidePreview from "@/assets/sjb-bar-takeovers/side-strip-preview.mp4.asset.json";
import sidePoster from "@/assets/sjb-bar-takeovers/side-strip.png.asset.json";
import sync from "@/assets/sjb-bar-takeovers/sync-preview.mp4.asset.json";
import syncPreview from "@/assets/sjb-bar-takeovers/sync-preview-preview.mp4.asset.json";
import syncPoster from "@/assets/sjb-bar-takeovers/sync-preview.png.asset.json";
import type { SjbScreenLoop } from "./sjb-screen-loops";

/** User-supplied bar takeover videos (Dec 4 2026). No Canva source link was found; kept apart from finished campaign artwork. */
export const SJB_BAR_TAKEOVERS: readonly SjbScreenLoop[] = [
  { id: "bar-large-screen", label: "Bar takeover · Main screen", canvaUrl: "", video: large.url, preview: largePreview.url, poster: largePoster.url, download: "large_screen_anamate.mp4", width: 3840, height: 960, seconds: 12.01, fps: 30, strip: false, artistApprovalRequired: false },
  { id: "bar-side-strip", label: "Bar takeover · Side strip loop", canvaUrl: "", video: side.url, preview: sidePreview.url, poster: sidePoster.url, download: "SJB_Side_Strip_Loop_7680x280.mp4", width: 7680, height: 280, seconds: 12, fps: 30, strip: true, artistApprovalRequired: false },
  { id: "bar-sync-preview", label: "Bar takeover · Sync preview (main screen with strips)", canvaUrl: "", video: sync.url, preview: syncPreview.url, poster: syncPoster.url, download: "SJB_Sync_Preview_-_main_screen_with_strips.mp4", width: 1920, height: 630, seconds: 12, fps: 30, strip: false, artistApprovalRequired: false },
];
