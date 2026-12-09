import { createFileRoute } from '@tanstack/react-router';
import { AppBackgroundsPage } from '@/components/events/sjb-pages/AppBackgroundsPage';

export const Route = createFileRoute('/events/san-juan-bowl_/app')({
  head: () => ({ meta: [
    { title: 'San Juan Bowl app backgrounds · TransPerfect' },
    { name: 'description', content: 'San Juan Bowl app cover and splash backgrounds, with exact-size PNG review downloads and Canva source status.' },
    { property: 'og:title', content: 'San Juan Bowl app backgrounds · TransPerfect' },
    { property: 'og:description', content: '800 × 512 app cover and 430 × 932 splash screen backgrounds for the San Juan Bowl.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: AppBackgroundsPage,
});