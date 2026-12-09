import { createFileRoute } from '@tanstack/react-router';
import { AppBackgroundsPage } from '@/components/events/sjb-pages/AppBackgroundsPage';
import { SjbShareProvider } from '@/components/events/SjbShare';

export const Route = createFileRoute('/share/san-juan-bowl/app')({
  head: () => ({ meta: [
    { title: 'San Juan Bowl shared app backgrounds · TransPerfect' },
    { name: 'description', content: 'Shared San Juan Bowl cover and splash background review downloads for the app team.' },
    { property: 'og:title', content: 'San Juan Bowl shared app backgrounds · TransPerfect' },
    { property: 'og:description', content: 'Download the 800 × 512 cover and 430 × 932 splash screen PNG reviews.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: () => <SjbShareProvider><AppBackgroundsPage /></SjbShareProvider>,
});