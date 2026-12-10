import { Download, ExternalLink } from 'lucide-react';
import { Badge, Button } from '@/design-system/element';
import { SJB_COMIC_BURST_SET, SJB_COMIC_BURST_NOTE, SJB_COMIC_BURST_ZIP } from '@/lib/sjb-comic-burst';

export interface ComicBurstSetProps { className?: string }
/** Signed-in Master Assets group; callers gate on session and share mode. */
export function ComicBurstSet({ className = '' }: ComicBurstSetProps) {
  return <section id="comic-burst" aria-labelledby="comic-burst-title" className={`my-8 scroll-mt-44 ${className}`}>
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div><h2 id="comic-burst-title" className="text-2xl font-bold">Comic Burst · large-format set</h2><p className="mt-1 text-sm text-muted-foreground">Shared brand graphic for every area: large-scale signage, socials and merch backgrounds. Five ratios, layered SVG.</p></div>
      <Button asChild><a href={SJB_COMIC_BURST_ZIP} download="sjb-graphics-comic-burst-svg-set.zip"><Download />Download all (zip)</a></Button>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SJB_COMIC_BURST_SET.map(burst => <article key={burst.id} className="flex flex-col rounded-md border border-border bg-card p-4">
        <div className="flex h-72 items-center justify-center bg-muted p-3"><img src={burst.previewJpg} alt={`${burst.title} preview`} width={burst.width} height={burst.height} loading="lazy" className="max-h-full max-w-full object-contain" style={{ aspectRatio: `${burst.width} / ${burst.height}` }} /></div>
        <div className="mt-3 flex items-start justify-between gap-2"><h3 className="text-sm font-bold">{burst.title}</h3><Badge variant="secondary">Current</Badge></div>
        <p className="mt-1 text-xs text-muted-foreground">{burst.file} · {burst.width} × {burst.height}</p>
        <p className="mt-2 text-sm">{burst.use}</p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{SJB_COMIC_BURST_NOTE}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-4"><Button asChild size="sm"><a href={burst.svg} download={burst.file}><Download />Download SVG</a></Button><Button asChild size="sm" variant="outline"><a href={burst.previewJpg} target="_blank" rel="noreferrer"><ExternalLink />Open preview</a></Button></div>
      </article>)}
    </div>
  </section>;
}
