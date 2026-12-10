import { createFileRoute } from '@tanstack/react-router';
import { SonestaScreenPage } from '@/components/events/sjb-pages/SonestaScreenPage';

export const Route = createFileRoute('/events/san-juan-bowl_/sonesta-screen')({
  head: () => ({ meta: [
    { title: 'Sonesta hotel screen artwork · San Juan Bowl' },
    { name: 'description', content: '3840 × 864 San Juan Bowl Sonesta hotel screen artwork, with PNG and editable vector SVG review downloads.' },
    { property: 'og:title', content: 'Sonesta hotel screen artwork · San Juan Bowl' },
    { property: 'og:description', content: 'Wide hotel-screen matchup artwork using the supplied Bowl badge, burst and team logos.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: SonestaScreenPage,
});