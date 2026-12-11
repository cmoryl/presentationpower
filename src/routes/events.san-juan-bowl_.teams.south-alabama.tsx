import { createFileRoute } from '@tanstack/react-router';
import { TeamAssetsPage } from '@/components/events/sjb-pages/TeamAssetsPage';
import { SjbShareProvider } from '@/components/events/SjbShare';
import { set5RemovalsOptions } from '@/lib/sjb-set5-availability';
import { masterAssetRemovalsOptions } from '@/lib/sjb-master-asset-availability';
export const Route = createFileRoute('/events/san-juan-bowl_/teams/south-alabama')({
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(set5RemovalsOptions), context.queryClient.ensureQueryData(masterAssetRemovalsOptions)]),
  head: () => ({ meta: [
    { title: 'South Alabama team assets · San Juan Bowl' },
    { name: 'description', content: 'Official supplied South Alabama marks, player imagery and San Juan Bowl campaign downloads with shared matchup files.' },
    { property: 'og:title', content: 'South Alabama team assets · San Juan Bowl' },
    { property: 'og:description', content: 'Browse South Alabama originals, social artwork and matchup campaign files.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: () => <TeamAssetsPage teamId="south-alabama" />,
});
