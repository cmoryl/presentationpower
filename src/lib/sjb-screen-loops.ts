import large from "@/assets/sjb-screen-loops/large.mp4.asset.json";
import largePreview from "@/assets/sjb-screen-loops/large-preview.mp4.asset.json";
import largePoster from "@/assets/sjb-screen-loops/large.png.asset.json";
import side from "@/assets/sjb-screen-loops/side.mp4.asset.json";
import sidePreview from "@/assets/sjb-screen-loops/side-preview.mp4.asset.json";
import sidePoster from "@/assets/sjb-screen-loops/side.png.asset.json";
import egc from "@/assets/sjb-screen-loops/egc.mp4.asset.json";
import egcPreview from "@/assets/sjb-screen-loops/egc-preview.mp4.asset.json";
import egcPoster from "@/assets/sjb-screen-loops/egc.png.asset.json";

export interface SjbScreenLoop {
  id: string;
  label: string;
  canvaUrl: string;
  video: string;
  preview: string;
  poster: string;
  download: string;
  width: number;
  height: number;
  seconds: number;
  fps: number;
  strip: boolean;
  artistApprovalRequired: boolean;
}

/** Saved Canva exports, not newly authored animation or a vendor playback certification. */
export const SJB_SCREEN_LOOPS: readonly SjbScreenLoop[] = [
  { id: "DAHctQ9z8tY", label: "Large screen · Football campaign", canvaUrl: "https://www.canva.com/design/DAHctQ9z8tY/edit", video: large.url, preview: largePreview.url, poster: largePoster.url, download: "san-juan-bowl-large-screen-animation.mp4", width: 5760, height: 1440, seconds: 12.01, fps: 30, strip: false, artistApprovalRequired: false },
  { id: "DAHctSDxolk", label: "Side banners · Animated strip", canvaUrl: "https://www.canva.com/design/DAHctSDxolk/edit", video: side.url, preview: sidePreview.url, poster: sidePoster.url, download: "san-juan-bowl-side-banner-animation.mp4", width: 15082, height: 548, seconds: 12.01, fps: 30, strip: true, artistApprovalRequired: false },
  { id: "DAHct7mfcRU", label: "El Gran Combo · Pre-game screen", canvaUrl: "https://www.canva.com/design/DAHct7mfcRU/edit", video: egc.url, preview: egcPreview.url, poster: egcPoster.url, download: "el-gran-combo-pre-game-screen-animation.mp4", width: 5760, height: 1440, seconds: 5, fps: 30, strip: false, artistApprovalRequired: true },
];