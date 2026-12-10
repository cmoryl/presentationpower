import f1080 from '../assets/sjb-performer-frames/sjb-performer-frame-1080x1080.png.asset.json';
import f1350 from '../assets/sjb-performer-frames/sjb-performer-frame-1080x1350.png.asset.json';
import f1920 from '../assets/sjb-performer-frames/sjb-performer-frame-1080x1920.png.asset.json';

/** Transparent performer-ad frame (yellow keyline + blue corner slashes) from the El Gran Combo + Myke Towers talent banner, Canva source kept unchanged. */
export const SJB_PERFORMER_FRAME_CANVA = 'https://www.canva.com/d/c9hAYiVF_KxhLcp';
export const SJB_PERFORMER_FRAMES = [
  { id: 'performer-frame-1080x1080', name: 'Performer frame · Square', w: 1080, h: 1080, url: f1080.url, file: 'sjb-performer-frame-1080x1080.png', page: 2 },
  { id: 'performer-frame-1080x1350', name: 'Performer frame · Feed', w: 1080, h: 1350, url: f1350.url, file: 'sjb-performer-frame-1080x1350.png', page: 1 },
  { id: 'performer-frame-1080x1920', name: 'Performer frame · Story', w: 1080, h: 1920, url: f1920.url, file: 'sjb-performer-frame-1080x1920.png', page: 3 },
] as const;
