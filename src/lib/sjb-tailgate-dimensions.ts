import source from '@/assets/sjb-tailgate-dimensions/tailgate-supplied-dimensions.pdf.asset.json';

/** Labelled measurements from the supplied drawings, not inferred print trim sizes. */
export const SJB_TAILGATE_DIMENSIONS = {
  source: source.url,
  received: '2026-12-08',
  stage: 'El Gran Combo · Tailgate stage',
  vip: { page: 2, headerWidthIn: 192, headerHeightIn: 36, structureHeightIn: 144 },
  barrier: { page: 2, widthIn: 90, heightIn: 36 },
  stadiumEntry: { page: 4, headerWidthIn: 480, headerHeightIn: 48, structureWidthIn: 504, structureHeightIn: 156 },
  photoWall: { pages: [5, 6], structureWidthIn: 240, structureHeightIn: 144 },
  stageStrips: { page: 8, count: 4, widthIn: 20, heightIn: 240 },
  stagePennants: { page: 8, count: 2, widthIn: 84, labelledHeightIn: 240 },
  stageFront: { page: 8, widthIn: 384, heightIn: 60 },
  stageBadge: { page: 8, heightIn: 84, width: 'proportional' },
} as const;

const d = SJB_TAILGATE_DIMENSIONS;
const feet = (inches: number) => inches / 12;
export const SJB_TAILGATE_DIMENSION_SPECS = [
  `VIP entrance (page ${d.vip.page}): header ${feet(d.vip.headerWidthIn)} × ${feet(d.vip.headerHeightIn)} ft; overall structure height ${feet(d.vip.structureHeightIn)} ft. Measurement reference only; withdrawn VIP artwork stays retired.`,
  `Lightweight barrier / Verja liviana (page ${d.barrier.page}): ${feet(d.barrier.widthIn)} × ${feet(d.barrier.heightIn)} ft (7 ft 6 in × 3 ft).`,
  `Stadium entrance portal (page ${d.stadiumEntry.page}): header ${feet(d.stadiumEntry.headerWidthIn)} × ${feet(d.stadiumEntry.headerHeightIn)} ft; overall structure ${feet(d.stadiumEntry.structureWidthIn)} × ${feet(d.stadiumEntry.structureHeightIn)} ft.`,
  `Entry photo-op wall (pages ${d.photoWall.pages.join('–')}): overall ${feet(d.photoWall.structureWidthIn)} × ${feet(d.photoWall.structureHeightIn)} ft; printable face/opening not dimensioned separately.`,
  `${d.stage} (page ${d.stageStrips.page}, confirmed by TransPerfect): ${d.stageStrips.count} narrow vertical strips, each ${d.stageStrips.widthIn} in × ${feet(d.stageStrips.heightIn)} ft; ${d.stagePennants.count} pennants, each ${feet(d.stagePennants.widthIn)} ft wide × labelled ${feet(d.stagePennants.labelledHeightIn)} ft high; lower front ${feet(d.stageFront.widthIn)} × ${feet(d.stageFront.heightIn)} ft; badge ${feet(d.stageBadge.heightIn)} ft high × proportional width.`,
] as const;