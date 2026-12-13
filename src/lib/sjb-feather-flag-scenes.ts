import golden from '@/assets/sjb-feather-flags/scenes/sjb-signage-feather-flags-golden-hour-none-2752x1536.jpg.asset.json';
import midday from '@/assets/sjb-feather-flags/scenes/sjb-signage-feather-flags-midday-none-2752x1536.jpg.asset.json';
import blue from '@/assets/sjb-feather-flags/scenes/sjb-signage-feather-flags-blue-hour-none-2752x1536.jpg.asset.json';
import { SJB_FEATHER_FLAGS } from './sjb-feather-flags';

const flag = SJB_FEATHER_FLAGS[0];

/** Supplied flag previews composited onto generated settings, not new print artwork or a confirmed flag shape. */
export const SJB_FEATHER_FLAG_SCENES = {
  title: 'Feather flags · Realistic scenes',
  updated: '2026-12-12',
  sizeLabel: `${flag?.widthInches ?? 24.5} × ${flag?.heightInches ?? 105.5} in each`,
  note: 'Visualisation only · The three supplied flag designs are placed left to right at their 24.5 × 105.5 in proportions without stretching. They are shown as straight-sided pole banners because the supplied pages are rectangles; a curved feather cut would trim the top corner and still needs the vendor’s die line. Poles, bases, people, lighting and surroundings are AI-rendered illustrative settings, not photographs of the venue or a confirmed installation.',
  scenes: [
    { id: 'golden-hour', label: 'Stadium plaza · Golden hour', image: golden.url, file: golden.original_filename },
    { id: 'midday', label: 'Stadium walkway · Midday', image: midday.url, file: midday.original_filename },
    { id: 'blue-hour', label: 'Tailgate plaza · Blue hour', image: blue.url, file: blue.original_filename },
  ],
} as const;
