import { createFileRoute } from '@tanstack/react-router';
import { SonestaScreenPage } from '@/components/events/sjb-pages/SonestaScreenPage';
import { SjbShareProvider } from '@/components/events/SjbShare';

export const Route = createFileRoute('/share/san-juan-bowl/sonesta-screen')({
  head: () => ({ meta: [
    { title: 'Shared Sonesta screen design · San Juan Bowl' },
    { name: 'description', content: 'Designer review of the San Juan Bowl Sonesta hotel screen: 3840 × 864 PNG and editable vector downloads.' },
    { property: 'og:title', content: 'Shared Sonesta screen design · San Juan Bowl' },
    { property: 'og:description', content: 'View and download the Sonesta hotel large-screen still artwork for design review.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: () => <SjbShareProvider><SonestaScreenPage /></SjbShareProvider>,
});