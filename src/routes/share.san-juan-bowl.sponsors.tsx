import { createFileRoute } from '@tanstack/react-router';
import { SponsorsPage } from '@/components/events/sjb-pages/SponsorsPage';
import { SjbShareProvider } from '@/components/events/SjbShare';

export const Route = createFileRoute('/share/san-juan-bowl/sponsors')({
  head: () => ({ meta: [
    { title: 'San Juan Bowl shared sponsor logos · TransPerfect' },
    { name: 'description', content: 'Download San Juan Bowl sponsor logos, including Ticketera colour, black and white versions.' },
    { property: 'og:title', content: 'San Juan Bowl sponsor logos · TransPerfect' },
    { property: 'og:description', content: 'Sponsor logo downloads for San Juan Bowl artwork.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: () => <SjbShareProvider><SponsorsPage /></SjbShareProvider>,
});
