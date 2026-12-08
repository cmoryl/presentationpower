import { createFileRoute } from '@tanstack/react-router';
import { MasterAssetsPage } from '@/components/events/sjb-pages/MasterAssetsPage';
export const Route = createFileRoute('/events/san-juan-bowl_/assets')({
  head: () => ({ meta: [{ title: 'San Juan Bowl master assets · TransPerfect Element' }, { name: 'description', content: 'Curated Bowl Illustrator vector extracts, unchanged originals and social development imagery.' }, { property: 'og:title', content: 'San Juan Bowl master assets' }, { property: 'og:description', content: 'Explore source-labelled Bowl artwork and curated master downloads.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: MasterAssetsPage,
});