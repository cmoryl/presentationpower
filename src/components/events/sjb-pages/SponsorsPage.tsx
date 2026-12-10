import { Download } from 'lucide-react';
import { Badge, Button } from '@/design-system/element';
import { SjbShell } from '../SjbShare';
import { SJB_SPONSORS } from '@/lib/sjb-sponsors';

export function SponsorsPage() {
  return <SjbShell><main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <h1 className="text-3xl font-semibold">Sponsors</h1>
    <p className="mt-2 text-muted-foreground">Sponsor logos for San Juan Bowl artwork. Never stretch, recolour or redraw a sponsor logo.</p>
    {SJB_SPONSORS.map(s => <section key={s.id} id={s.id} className="mt-8 scroll-mt-40">
      <h2 className="text-xl font-semibold">{s.name}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{s.note}</p>
      {s.package && <Button asChild variant="outline" className="mt-3"><a href={s.package.url} download={s.package.file}><Download aria-hidden className="size-4" />Download all {s.name} logos</a></Button>}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {s.files.map(f => <article key={f.file} className="min-w-0 overflow-hidden rounded-md border border-border">
          <div className={`flex h-40 items-center justify-center p-6 ${f.ground === 'dark' ? 'bg-[var(--sjb-navy,#0D0E21)]' : 'bg-muted'}`}>
            <img src={f.url} alt={`${s.name} logo · ${f.label}`} className="max-h-full max-w-full object-contain" />
          </div>
          <div className="space-y-3 p-4">
            <Badge variant="outline" className="whitespace-normal">{f.label}</Badge>
            <Button asChild variant="outline" className="w-full"><a href={f.url} download={f.file}><Download aria-hidden className="size-4" />Download</a></Button>
          </div>
        </article>)}
      </div>
    </section>)}
  </main></SjbShell>;
}
