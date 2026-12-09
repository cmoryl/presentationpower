import { createFileRoute } from '@tanstack/react-router';
import { MasterAssetsPage } from '@/components/events/sjb-pages/MasterAssetsPage';
import { set5RemovalsOptions } from '@/lib/sjb-set5-availability';
import { masterAssetRemovalsOptions } from '@/lib/sjb-master-asset-availability';
export const Route = createFileRoute('/events/san-juan-bowl_/assets')({
  validateSearch: (s: Record<string, unknown>): { area?: string } => typeof s["area"] === "string" ? { area: s["area"] } : {},
  loader: ({ context }) => Promise.all([
    context.queryClient.ensureQueryData(set5RemovalsOptions),
    context.queryClient.ensureQueryData(masterAssetRemovalsOptions),
  ]),
  head: () => ({ meta: [{ title: 'San Juan Bowl master assets · TransPerfect Element' }, { name: 'description', content: 'Download Bowl live sources, giveaway-card SVGs, marketing designs, reusable artwork and Illustrator extracts.' }, { property: 'og:title', content: 'San Juan Bowl master assets' }, { property: 'og:description', content: 'Explore editable sources, marketing designs and source-labelled Bowl artwork in one visual collection.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: MasterAssetsPage,
});