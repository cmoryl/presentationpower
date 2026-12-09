import { SJB_SELECTED_BILLBOARDS } from './sjb-selected-billboards';

/** Only sizes backed by the selected active campaign, not parked adaptations. */
export const SJB_SOCIAL_AD_SIZES = [...new Set(SJB_SELECTED_BILLBOARDS.map(board => `${board.w}×${board.h}`))].map(size => ({
  size,
  designs: SJB_SELECTED_BILLBOARDS.filter(board => `${board.w}×${board.h}` === size),
}));