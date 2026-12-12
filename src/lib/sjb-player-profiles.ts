import type { SjbTeamId } from './sjb-team-assets';
import south_alabama_feed_preview from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-south-alabama-feed-en-1080x1350-example.png.asset.json';
import south_alabama_feed_blank from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-south-alabama-feed-en-1080x1350-blank.svg.asset.json';
import south_alabama_feed_example from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-south-alabama-feed-en-1080x1350-example.svg.asset.json';
import south_alabama_feed_source from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-south-alabama-feed-en-1080x1350.pptx.asset.json';
import south_alabama_story_preview from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-south-alabama-story-en-1080x1920-example.png.asset.json';
import south_alabama_story_blank from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-south-alabama-story-en-1080x1920-blank.svg.asset.json';
import south_alabama_story_example from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-south-alabama-story-en-1080x1920-example.svg.asset.json';
import south_alabama_story_source from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-south-alabama-story-en-1080x1920.pptx.asset.json';
import fresno_state_feed_preview from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-fresno-state-feed-en-1080x1350-example.png.asset.json';
import fresno_state_feed_blank from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-fresno-state-feed-en-1080x1350-blank.svg.asset.json';
import fresno_state_feed_example from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-fresno-state-feed-en-1080x1350-example.svg.asset.json';
import fresno_state_feed_source from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-fresno-state-feed-en-1080x1350.pptx.asset.json';
import fresno_state_story_preview from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-fresno-state-story-en-1080x1920-example.png.asset.json';
import fresno_state_story_blank from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-fresno-state-story-en-1080x1920-blank.svg.asset.json';
import fresno_state_story_example from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-fresno-state-story-en-1080x1920-example.svg.asset.json';
import fresno_state_story_source from '@/assets/sjb-player-profiles/chrome-v2-final/sjb-player-profile-fresno-state-story-en-1080x1920.pptx.asset.json';

export interface SjbPlayerProfileTemplate { id: string; teamId: SjbTeamId; format: 'feed' | 'story'; width: number; height: number; preview: string; blank: string; example: string; source: string }
export const SJB_PLAYER_PROFILE_TEMPLATES: readonly SjbPlayerProfileTemplate[] = [
  { id: 'south-alabama-feed', teamId: 'south-alabama', format: 'feed', width: 1080, height: 1350, preview: south_alabama_feed_preview.url, blank: south_alabama_feed_blank.url, example: south_alabama_feed_example.url, source: south_alabama_feed_source.url },
  { id: 'south-alabama-story', teamId: 'south-alabama', format: 'story', width: 1080, height: 1920, preview: south_alabama_story_preview.url, blank: south_alabama_story_blank.url, example: south_alabama_story_example.url, source: south_alabama_story_source.url },
  { id: 'fresno-state-feed', teamId: 'fresno-state', format: 'feed', width: 1080, height: 1350, preview: fresno_state_feed_preview.url, blank: fresno_state_feed_blank.url, example: fresno_state_feed_example.url, source: fresno_state_feed_source.url },
  { id: 'fresno-state-story', teamId: 'fresno-state', format: 'story', width: 1080, height: 1920, preview: fresno_state_story_preview.url, blank: fresno_state_story_blank.url, example: fresno_state_story_example.url, source: fresno_state_story_source.url },
];
export const SJB_PLAYER_PROFILE_CANVA: Record<SjbTeamId, { url: string; note: string }> = {
  'south-alabama': { url: 'https://www.canva.com/d/qov80oUloYguOPZ', note: 'Canva concept draft: page 1 is blank; use page 2 for layout review. Official team logo remains a placeholder.' },
  'fresno-state': { url: 'https://www.canva.com/d/JK9HHQP06cLoN9B', note: 'Canva concept draft: remove the invented Bowl badge on page 1 before use. Official team logo remains a placeholder.' },
};
