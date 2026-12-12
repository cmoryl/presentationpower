import { Download } from 'lucide-react';
import { Button } from '@/design-system/element';
import { SJB_TAILGATE_SOURCES } from '@/lib/sjb-tailgate-sources';
import { SjbNotForRelease } from './SjbNotForRelease';

export interface TailgateSourceDownloadsProps { className?: string }
export function TailgateSourceDownloads({ className = '' }: TailgateSourceDownloadsProps) {
  return <section aria-label="Tailgate Illustrator source files" className={className}>
    <h3 className="text-xl font-semibold">Tailgate · Illustrator sources</h3>
    <p className="mt-2 text-sm text-muted-foreground">Native AI originals, editable SVGs and supplied PDFs. Artwork and approval status are unchanged.</p>
    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SJB_TAILGATE_SOURCES.map(source => <article key={source.id} className="min-w-0 overflow-hidden rounded border border-border">
        <div className="relative"><img src={source.image} alt={source.title} loading="lazy" className="h-40 w-full bg-muted object-contain" />{(source.id === 'vip-header-review' || source.id === 'white-banner') && <SjbNotForRelease variant="overlay" />}</div>
        <div className="space-y-3 p-4">
          <h4 className="font-semibold">{source.title}</h4>
          <p className="text-sm text-muted-foreground">{source.note}</p>
          <Button asChild variant="outline" size="sm" className="h-auto min-h-8 max-w-full whitespace-normal"><a href={source.url} download={source.filename}><Download aria-hidden />{source.format === 'AI' ? 'Download native Illustrator' : source.format === 'SVG' ? 'Download editable SVG' : 'Download supplied PDF'}</a></Button>
        </div>
      </article>)}
    </div>
    <p className="mt-5 text-sm text-muted-foreground">El Gran Combo originals remain in the authorised-staff performance section. No native Illustrator performer artwork has been supplied. Earlier stage versions and retired artwork remain archived.</p>
  </section>;
}