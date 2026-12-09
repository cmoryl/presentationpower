import { createFileRoute } from '@tanstack/react-router';
import { MasterAssetsPage } from '@/components/events/sjb-pages/MasterAssetsPage';
import { SjbShareProvider } from '@/components/events/SjbShare';
import { set5RemovalsOptions } from '@/lib/sjb-set5-availability';
import { masterAssetRemovalsOptions } from '@/lib/sjb-master-asset-availability';
export const Route = createFileRoute('/share/san-juan-bowl/assets')({
  validateSearch: (s: Record<string, unknown>): { area?: string } => typeof s["area"] === "string" ? { area: s["area"] } : {},
  loader: ({ context }) => Promise.all([
    context.queryClient.ensureQueryData(set5RemovalsOptions),
    context.queryClient.ensureQueryData(masterAssetRemovalsOptions),
  ]),
  head: () => ({ meta: [{ title: 'Shared San Juan Bowl master assets · TransPerfect Element' }, { name: 'description', content: 'Public Bowl live-source, giveaway-card, marketing-design and reusable-artwork downloads with source restrictions preserved.' }, { property: 'og:title', content: 'Shared San Juan Bowl master assets' }, { property: 'og:description', content: 'Curated editable sources, marketing designs and reusable Bowl artwork for designers.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: () => <SjbShareProvider><MasterAssetsPage /></SjbShareProvider>,
});