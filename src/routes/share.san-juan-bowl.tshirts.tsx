import { createFileRoute } from '@tanstack/react-router';
import { SjbShareProvider, SjbShell } from '@/components/events/SjbShare';
import { SjbShirtsPage } from '@/components/events/sjb-merch/SjbMerchPages';

export const Route = createFileRoute('/share/san-juan-bowl/tshirts')({
  head: () => ({ meta: [
    { title: 'Final matchup T-shirt · San Juan Bowl' },
    { name: 'description', content: 'Public final San Juan Bowl matchup T-shirt artwork and its unchanged designer Illustrator download.' },
    { property: 'og:title', content: 'Final matchup T-shirt · San Juan Bowl' },
    { property: 'og:description', content: 'View the approved San Juan Bowl matchup shirt and download the supplied Illustrator original.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: () => <SjbShareProvider><SjbShell><SjbShirtsPage /></SjbShell></SjbShareProvider>,
});
