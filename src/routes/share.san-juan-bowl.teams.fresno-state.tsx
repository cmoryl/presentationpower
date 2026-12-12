import { createFileRoute } from '@tanstack/react-router';
import { SJB_TEAM_PAGE_HEROES } from '@/lib/sjb-team-page-heroes';
import { TeamAssetsPage } from '@/components/events/sjb-pages/TeamAssetsPage';
import { SjbShareProvider } from '@/components/events/SjbShare';
import { set5RemovalsOptions } from '@/lib/sjb-set5-availability';
import { masterAssetRemovalsOptions } from '@/lib/sjb-master-asset-availability';
export const Route = createFileRoute('/share/san-juan-bowl/teams/fresno-state')({
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(set5RemovalsOptions), context.queryClient.ensureQueryData(masterAssetRemovalsOptions)]),
  head: () => ({ meta: [
    { title: 'Fresno State shared team assets · San Juan Bowl' },
    { name: 'description', content: 'Public Fresno State team assets for San Juan Bowl partners: supplied marks, available player imagery and shared campaign downloads.' },
    { property: 'og:title', content: 'Fresno State shared team assets · San Juan Bowl' },
    { property: 'og:description', content: 'Public partner downloads for Fresno State: supplied marks, available player imagery and shared San Juan Bowl campaigns.' },
    { property: 'og:image', content: SJB_TEAM_PAGE_HEROES['fresno-state'].src },
    { name: 'twitter:image', content: SJB_TEAM_PAGE_HEROES['fresno-state'].src },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: () => <SjbShareProvider><TeamAssetsPage teamId="fresno-state" /></SjbShareProvider>,
});
