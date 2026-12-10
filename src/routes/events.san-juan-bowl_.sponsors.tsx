import { createFileRoute } from '@tanstack/react-router';
import { SponsorsPage } from '@/components/events/sjb-pages/SponsorsPage';


export const Route = createFileRoute('/events/san-juan-bowl_/sponsors')({
  head: () => ({ meta: [
    { title: 'San Juan Bowl sponsor logos · TransPerfect' },
    { name: 'description', content: 'San Juan Bowl sponsor artwork: Ticketera and Share.com logo previews, original vector downloads and complete logo packages.' },
    { property: 'og:title', content: 'San Juan Bowl sponsor logos · TransPerfect' },
    { property: 'og:description', content: 'Sponsor logo downloads for San Juan Bowl artwork.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: SponsorsPage,
});
