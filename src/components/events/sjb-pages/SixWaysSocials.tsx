import { Badge, Button } from '@/design-system/element';
import { Download, ExternalLink } from 'lucide-react';
import { SJB_SIX_WAYS, type SjbSixWaysPreview } from '@/lib/sjb-six-ways';

export interface SixWaysSocialsProps {
  /** Visitor's language: its copy and previews lead; the other language stays visible. */
  language: 'en' | 'es';
  /** Canva edit links are for signed-in staff only, never on shared pages. */
  showCanva: boolean;
}

function Preview({ preview, formatTitle }: { preview: SjbSixWaysPreview; formatTitle: string }) {
  const alt = `${SJB_SIX_WAYS.shortTitle} · ${formatTitle} · ${preview.label}`;
  const strip = (preview.width ?? 0) > 2000;
  return <figure className="min-w-0">
    {preview.supplied
      ? <div className={strip ? 'overflow-x-auto bg-muted p-1' : 'bg-muted p-1'} {...(strip ? { tabIndex: 0, role: 'group', 'aria-label': `${alt} — scroll sideways` } : {})}>
          <a href={preview.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${alt}`} className="block focus-visible:outline-2 focus-visible:outline-ring">
            <img src={preview.url} alt={alt} width={preview.width} height={preview.height} loading="lazy" className="h-auto w-full max-w-none object-contain" style={strip ? { minWidth: '60rem' } : undefined} />
          </a>
        </div>
      : <div className="flex min-h-24 flex-col justify-center border border-dashed border-border bg-muted p-4">
          <span className="text-sm font-medium">Preview to follow</span>
          <span className="mt-1 break-all font-mono text-xs text-muted-foreground" translate="no">{preview.file}</span>
        </div>}
    <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
      <span><span className="block font-medium">{preview.label}</span>{preview.supplied && preview.width && <span className="text-muted-foreground">{preview.width} × {preview.height} px</span>}</span>
      {preview.supplied && <Button asChild variant="outline" size="sm"><a href={preview.url} download={preview.file} aria-label={`Download ${alt} JPG`}><Download aria-hidden />JPG</a></Button>}
    </figcaption>
  </figure>;
}

export function SixWaysSocials({ language, showCanva }: SixWaysSocialsProps) {
  const other: 'en' | 'es' = language === 'en' ? 'es' : 'en';
  return <div>
    <div className="flex flex-wrap items-center gap-2"><Badge variant="outline">{SJB_SIX_WAYS.status}</Badge></div>
    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{SJB_SIX_WAYS.intro}</p>
    <ol className="mt-5 grid gap-x-6 gap-y-4 border-y border-border py-5 sm:grid-cols-2 xl:grid-cols-3">{SJB_SIX_WAYS.items.map(item => <li key={item.n} className="flex min-w-0 gap-3" translate="no">
      <span className="text-2xl font-bold tabular-nums leading-none text-primary" aria-hidden>{item.n}</span>
      <span className="min-w-0">
        {([language, other] as const).map((lang, index) => { const detail = lang === 'en' ? item.enDetail : item.esDetail; return <span key={lang} lang={lang} className={index === 0 ? 'block' : 'mt-1.5 block text-muted-foreground'}>
          <span className={`block ${index === 0 ? 'text-sm font-semibold' : 'text-xs font-medium'}`}>{item[lang]}</span>
          {detail && <span className="block text-xs">{detail}</span>}
        </span>; })}
      </span>
    </li>)}</ol>
    <ul className="mt-6 space-y-6">{SJB_SIX_WAYS.formats.map(format => {
      const previews = format.previews as readonly SjbSixWaysPreview[];
      const wide = previews.filter(p => p.wide);
      const rest = [...previews.filter(p => !p.wide)].sort((a, b) => Number(b.lang === language) - Number(a.lang === language));
      return <li key={format.id} id={format.id} className="min-w-0 scroll-mt-32 rounded-md border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold">{format.title}</h3>
            <div className="mt-2 flex flex-wrap gap-2"><Badge variant="outline">{format.size}</Badge><Badge variant="outline">{format.count}</Badge></div>
            <p className="mt-2 text-sm text-muted-foreground">{format.detail}</p>
          </div>
          {showCanva && <Button asChild size="sm"><a href={format.canvaUrl} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden />Open in Canva</a></Button>}
        </div>
        {wide.length > 0 && <div className="mt-4 space-y-4">{wide.map(p => <Preview key={p.file} preview={p} formatTitle={format.title} />)}</div>}
        {rest.length > 0 && <div className={`mt-4 grid items-start gap-4 sm:grid-cols-2 ${rest.length < 4 ? 'max-w-3xl' : ''}`}>{rest.map(p => <Preview key={p.file} preview={p} formatTitle={format.title} />)}</div>}
      </li>;
    })}</ul>
  </div>;
}
