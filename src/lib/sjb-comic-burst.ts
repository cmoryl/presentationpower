/** Comic Burst large-format set (Dec 10, 2026): five editable SVGs + JPG previews, stored unchanged under public/downloads. Signed-in only. */
const DIR = '/downloads/sjb-graphics-comic-burst';
export const SJB_COMIC_BURST_NOTE = 'Editable vector. Layers: white, yellow (#FDCC00), navy (#061E46), sky-blue (#18A5F0) + separate halftone-dot circles. Transparent background; the white rays only show on dark or colored backgrounds. Scales to any physical size at its ratio.';
export const SJB_COMIC_BURST_ZIP = `${DIR}/sjb-graphics-comic-burst-svg-set.zip`;
export const SJB_COMIC_BURST_DATE = '2026-12-10';
export const SJB_COMIC_BURST_SOURCE = 'Vector trace by Claude 2026-12-10';
const entry = (slug: string, ratio: string, width: number, height: number, use: string) => ({
  id: `sjb-graphics-comic-burst-${slug}`, title: `Comic Burst · ${ratio}`, ratio, width, height, use,
  svg: `${DIR}/sjb-graphics-comic-burst-${slug}.svg`, previewJpg: `${DIR}/sjb-graphics-comic-burst-${slug}-preview.jpg`, file: `sjb-graphics-comic-burst-${slug}.svg`,
});
export const SJB_COMIC_BURST_SET = [
  entry('original-4x3', 'Original 4:3', 1448, 1086, 'Original supplied proportion (1448 × 1086).'),
  entry('horizontal-3x1', 'Horizontal 3:1', 3000, 1000, 'Fence/field-wall banners, long stage fascias, step-and-repeat headers.'),
  entry('horizontal-16x9', 'Horizontal 16:9', 1920, 1080, 'LED walls, video boards.'),
  entry('vertical-1x3', 'Vertical 1:3', 1000, 3000, 'Pull-up/retractable banners, pillar wraps, pole flags.'),
  entry('vertical-9x16', 'Vertical 9:16', 1080, 1920, 'Vertical LED totems, kiosks.'),
] as const;
