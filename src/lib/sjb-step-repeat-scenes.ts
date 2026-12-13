import white from '@/assets/sjb-step-repeat/scenes/sjb-signage-step-repeat-white-outdoor-none-1536x1024.jpg.asset.json';
import sky from '@/assets/sjb-step-repeat/scenes/sjb-signage-step-repeat-sky-outdoor-none-1536x1024.jpg.asset.json';
import yellow from '@/assets/sjb-step-repeat/scenes/sjb-signage-step-repeat-yellow-reception-none-1536x1024.jpg.asset.json';
import navy from '@/assets/sjb-step-repeat/scenes/sjb-signage-step-repeat-navy-reception-none-1536x1024.jpg.asset.json';
import { SJB_STEP_REPEAT } from './sjb-step-repeat';

/** Existing Option B artwork composited onto generated settings, not new print artwork. */
export const SJB_STEP_REPEAT_SCENES = {
  title: 'Step and repeat · Realistic scenes',
  updated: '2026-12-12',
  sizeLabel: SJB_STEP_REPEAT.sizeLabel,
  note: 'Visualisation only · The current square backdrop artwork is placed without stretching. The frame, lighting and surroundings are AI-rendered illustrative settings, not photographs of the venue or a confirmed installation. Existing artwork remains in progress; material, finishing and installation require vendor confirmation.',
  scenes: [
    { id: 'white-outdoor', colour: 'white', label: 'White · Outdoor golden hour', image: white.url, file: white.original_filename },
    { id: 'sky-outdoor', colour: 'sky', label: 'Light blue · Outdoor golden hour', image: sky.url, file: sky.original_filename },
    { id: 'yellow-reception', colour: 'yellow', label: 'Yellow · Indoor reception', image: yellow.url, file: yellow.original_filename },
    { id: 'navy-reception', colour: 'navy', label: 'Navy · Indoor reception', image: navy.url, file: navy.original_filename },
  ],
} as const;