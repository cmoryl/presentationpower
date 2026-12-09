import vipSvg from '@/assets/sjb-entrances/vip-header.svg.asset.json';
import vipPdf from '@/assets/sjb-entrances/vip-header.pdf.asset.json';
import vipPng from '@/assets/sjb-entrances/vip-header.png.asset.json';
import vipReference from '@/assets/sjb-entrances/vip-dimensions.png.asset.json';
import stadiumReference from '@/assets/sjb-entrances/stadium-location.png.asset.json';
import { SJB_TAILGATE_DIMENSIONS as d } from './sjb-tailgate-dimensions';
import { SJB_TAILGATE_LIVE_LAYOUTS } from './sjb-tailgate-live-layouts';

export const SJB_VIP_HEADER = {
  id: 'vip-header-review', label: 'VIP entrance header · Review',
  wIn: d.vip.headerWidthIn, hIn: d.vip.headerHeightIn,
  svg: vipSvg.url, pdf: vipPdf.url, image: vipPng.url,
  note: 'Separate flat header review, not the retired arch. Supplied shields and ground unchanged; bilingual outlined lettering. Editable SVG and full-size RGB PDF; no bleed or vendor approval.',
} as const;
export const SJB_ENTRANCE_REFERENCES = [
  { id: 'vip-dimensions', label: 'VIP entrance and lightweight barrier · Supplied dimensions', image: vipReference.url, url: vipReference.url, note: `${d.vip.headerWidthIn / 12} × ${d.vip.headerHeightIn / 12} ft VIP header; ${d.vip.structureHeightIn / 12} ft structure height. Barrier drawing is a structure reference, not a confirmed banner trim size.` },
  { id: 'stadium-location', label: 'Stadium entrance · Supplied location and dimensions', image: stadiumReference.url, url: stadiumReference.url, note: `${d.stadiumEntry.headerWidthIn / 12} × ${d.stadiumEntry.headerHeightIn / 12} ft header; ${d.stadiumEntry.structureWidthIn / 12} × ${d.stadiumEntry.structureHeightIn / 12} ft structure. Supplied location illustration, not a surveyed installation plan.` },
] as const;
export const SJB_BARRIER_BANNER = {
  widthIn: d.barrier.widthIn, referenceHeightIn: d.barrier.heightIn,
  finishedHeightIn: null, status: 'Awaiting printer’s confirmed size',
  existing: SJB_TAILGATE_LIVE_LAYOUTS.find(piece => piece.id === 'tailgate-live-barrier'),
} as const;