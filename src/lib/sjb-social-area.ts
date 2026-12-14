import { SJB_IN_PRODUCTION_SOCIALS } from "./sjb-in-production-socials";
import { SJB_SIX_WAYS } from "./sjb-six-ways";

export const SJB_SOCIAL_AREA_SECTIONS = [
  { id: 'latest-uploads', title: 'Latest uploads', icon: 'social', status: 'Current', sentence: 'Newest English and Spanish team matchup uploads, with square, feed, story and link sizes; approved for release.' },
  { id: SJB_SIX_WAYS.id, title: SJB_SIX_WAYS.title, icon: 'social', status: 'In progress', sentence: 'One campaign in four live formats, Dark and Light, in English and Spanish; live Canva files ready for review.' },
  { id: 'ready-to-post', title: 'Ready to post', icon: 'social', status: 'Current', sentence: 'Current matchup artwork; separate performer and ticket approval checks remain explicit.' },
  { id: SJB_IN_PRODUCTION_SOCIALS.id, title: SJB_IN_PRODUCTION_SOCIALS.title, icon: 'social', status: SJB_IN_PRODUCTION_SOCIALS.status, sentence: SJB_IN_PRODUCTION_SOCIALS.sentence },
  { id: 'team-reveals', title: 'Team reveals', icon: 'social', status: 'Current', sentence: 'Current framed announcements and supplied team marks.' },
  { id: 'performers', title: 'Performers', icon: 'social', status: 'In progress', sentence: 'El Gran Combo pre-game and Myke Towers halftime; creative retains its artist approval requirements.' },
  { id: 'frame-overlays', title: 'Frame overlays', icon: 'social', status: 'Test', sentence: 'Existing transparent overlays retain their original variation labels.' },
  { id: 'new-ads', title: 'Ad sizes', icon: 'social', status: 'Current', sentence: 'Selected campaign sizes only; unused adaptations remain archived.' },
  { id: 'archive', title: 'Archive', icon: 'production', status: 'Retired', sentence: 'Earlier campaigns and retired announcement sources stay preserved for reference.' },
] as const;