import { createFileRoute } from '@tanstack/react-router';
import { MasterAssetsPage } from '@/components/events/sjb-pages/MasterAssetsPage';
import { SjbShareProvider } from '@/components/events/SjbShare';
export const Route = createFileRoute('/share/san-juan-bowl/assets')({
  head: () => ({ meta: [{ title: 'Shared San Juan Bowl master assets · TransPerfect Element' }, { name: 'description', content: 'Public curated Bowl vector artwork and development imagery downloads, with source restrictions preserved.' }, { property: 'og:title', content: 'Shared San Juan Bowl master assets' }, { property: 'og:description', content: 'Curated Illustrator extracts and social imagery for Bowl designers.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: () => <SjbShareProvider><MasterAssetsPage /></SjbShareProvider>,
});