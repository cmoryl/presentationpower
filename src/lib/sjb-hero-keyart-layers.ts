// Bowl home key-art slides (VS, pre-game, halftime, both performers) as four stacked layers, like the team slides.
// Each layer is the finished 2880 × 1237 slide in SJB_HERO_PLATES cut apart, not redrawn: stacked
// at rest they show the same picture, logos included. Every layer is a full artboard, so the page
// sizes them identically and no per-layer placement is needed. Cut by scripts/sjb-hero-layers/split.py;
// re-run it when a key-art slide changes, otherwise the layers show the old artwork.
// December 13: far backgrounds are the clean renders (`-clean-` files win over the first cut), and the
// `performers` slide is assembled from the pre-game and halftime people/lettering layers, scaled
// uniformly and not redrawn (scripts/sjb-hero-layers/refresh.py).
const pointers = import.meta.glob<{ url: string }>('../assets/sjb-hero-plates/sjb-hero-*-layer-*.webp.asset.json', { eager: true, import: 'default' });

export const SJB_HERO_KEYART_IDS = ['teams', 'pregame', 'halftime', 'performers'] as const;
export type SjbHeroKeyartId = (typeof SJB_HERO_KEYART_IDS)[number];
export interface SjbHeroKeyartLayers {
  /** Far layer: the blurred photograph. The only layer that keeps drifting once the slide has settled. */
  background: string;
  /** Burst and colour wash, with the people and lettering lifted off. */
  artwork: string;
  people: string;
  /** Lettering and supplied logos, unchanged. */
  lettering: string;
  /** Where the lettering sits on the artboard, so it grows from its own spot. */
  letteringOrigin: string;
}

const FILE: Record<SjbHeroKeyartId, string> = { teams: 'vs', pregame: 'pregame', halftime: 'halftime', performers: 'performers' };
const ORIGIN: Record<SjbHeroKeyartId, string> = { teams: '81% 56%', pregame: '85% 36%', halftime: '71% 59%', performers: '68% 60%' };
const src = (id: SjbHeroKeyartId, layer: string) => {
  const all = Object.entries(pointers).filter(([path]) => path.includes(`sjb-hero-${FILE[id]}-layer-${layer}-`));
  const hit = all.find(([path]) => path.includes('-clean-')) ?? all[0];
  if (!hit) throw new Error(`Missing Bowl hero layer: ${id} ${layer}`);
  return hit[1].url;
};

export const SJB_HERO_KEYART_LAYERS = Object.fromEntries(SJB_HERO_KEYART_IDS.map((id) => [id, {
  background: src(id, 'background'), artwork: src(id, 'artwork'), people: src(id, 'people'), lettering: src(id, 'lettering'),
  letteringOrigin: ORIGIN[id],
}])) as Record<SjbHeroKeyartId, SjbHeroKeyartLayers>;
