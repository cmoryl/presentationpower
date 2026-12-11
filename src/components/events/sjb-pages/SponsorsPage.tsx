import { Download, ExternalLink } from 'lucide-react';
import { Badge, Button } from '@/design-system/element';
import { SjbShell } from '../SjbShare';
import { SJB_SPONSORS } from '@/lib/sjb-sponsors';
import { SJB_STEP_REPEAT, SJB_STEP_REPEAT_COLOURS } from '@/lib/sjb-step-repeat';
import { SjbNotForRelease } from './SjbNotForRelease';
import { SjbBackdropOptions } from './SjbBackdropOptions';

export function SponsorsPage() {
  return <SjbShell><main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <h1 className="text-3xl font-semibold">Sponsors</h1>
    <p className="mt-2 text-muted-foreground">Sponsor logos for San Juan Bowl artwork. Never stretch, recolour or redraw a sponsor logo.</p>
    <section id="step-and-repeat" className="mt-8 scroll-mt-40">
      <h2 className="text-xl font-semibold">Step and repeat · {SJB_STEP_REPEAT.sizeLabel}</h2>
      <p className="mt-1 text-sm text-muted-foreground">TransPerfect, San Juan Bowl, share.com and Casino del Mar in an even 6 × 6 checkerboard (Option B, chosen by the team): the Bowl shield alternates with sponsor logos sized to equal visual weight. Each version has a live Canva file where logos can be moved or resized. Bleed and finishing to be confirmed with the printer.</p>
      <div className="relative mt-4 max-w-xl overflow-hidden rounded-md border border-border pt-8 sm:pt-9">
        <img src={SJB_STEP_REPEAT.preview} alt="Step and repeat backdrop with TransPerfect, San Juan Bowl and Share.com logos" className="block w-full" />
        <SjbNotForRelease variant="overlay" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {SJB_STEP_REPEAT.files.map(f => <Button key={f.file} asChild variant="outline" size="sm"><a href={f.url} download={f.file}><Download aria-hidden className="size-4" />{f.label}</a></Button>)}
        <Button asChild variant="outline" size="sm"><a href={SJB_STEP_REPEAT.canvaUrl} target="_blank" rel="noreferrer"><ExternalLink aria-hidden className="size-4" />Live Canva file</a></Button>
      </div>
      <h3 className="mt-8 text-lg font-semibold">Colour versions</h3>
      <p className="mt-1 text-sm text-muted-foreground">Light blue, yellow and navy versions use the same checkerboard grid. share.com has no box: navy letters with its pink dot on white and yellow, and its official white letters with the pink dot on light blue and navy. On light blue, TransPerfect and Casino del Mar are white too.</p>
      <div className="mt-4 grid gap-6 md:grid-cols-3">
        {SJB_STEP_REPEAT_COLOURS.map(v => <article key={v.key} id={`step-and-repeat-${v.key}`} className="min-w-0">
          <h4 className="text-sm font-semibold">{v.name}</h4>
          <div className="relative mt-2 overflow-hidden rounded-md border border-border pt-8 sm:pt-9">
            <img src={v.preview} alt={`${v.name} step and repeat backdrop`} loading="lazy" className="block w-full" />
            <SjbNotForRelease variant="overlay" />
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {v.files.map(f => <Button key={f.file} asChild variant="outline" size="sm"><a href={f.url} download={f.file}><Download aria-hidden className="size-4" />{f.label}</a></Button>)}
            <Button asChild variant="outline" size="sm"><a href={v.canvaUrl} target="_blank" rel="noreferrer"><ExternalLink aria-hidden className="size-4" />Live Canva file</a></Button>
          </div>
        </article>)}
      </div>
      <SjbBackdropOptions />
    </section>
    {SJB_SPONSORS.map(s => <section key={s.id} id={s.id} className="mt-8 scroll-mt-40">
      <h2 className="text-xl font-semibold">{s.name}</h2>
      {s.note && <p className="mt-1 text-sm text-muted-foreground">{s.note}</p>}
      {s.package && <Button asChild variant="outline" className="mt-3"><a href={s.package.url} download={s.package.file}><Download aria-hidden className="size-4" />Download all {s.name} logos</a></Button>}
      {s.files.length === 0 && <p className="mt-4 rounded-md border border-dashed border-border px-4 py-6 text-sm text-muted-foreground">Logo files for {s.name} are not in the library yet — they will appear here for download as soon as they are supplied.</p>}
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
