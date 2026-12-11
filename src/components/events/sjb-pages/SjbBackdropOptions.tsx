import { useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/design-system/element';
import { SJB_STEP_REPEAT_OPTIONS } from '@/lib/sjb-step-repeat-options';
import { SjbNotForRelease } from './SjbNotForRelease';

export function SjbBackdropOptions() {
  const [selected, setSelected] = useState('pairs');
  const option = SJB_STEP_REPEAT_OPTIONS.find(item => item.key === selected);
  if (!option) return null;
  return <section aria-labelledby="backdrop-options-title" className="mt-10">
    <h3 id="backdrop-options-title" className="text-lg font-semibold">More logo patterns</h3>
    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Backdrop logo pattern">
      {SJB_STEP_REPEAT_OPTIONS.map(item => <Button key={item.key} size="sm" variant={selected === item.key ? 'default' : 'outline'} aria-pressed={selected === item.key} onClick={() => setSelected(item.key)}>{item.name}</Button>)}
    </div>
    <p className="mt-3 text-sm text-muted-foreground">{option.description} Official logos unchanged · 8 × 8 ft · Not for release.</p>
    <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {option.colours.map(colour => <article key={colour.key} className="min-w-0">
        <h4 className="text-sm font-semibold">{colour.name} · {option.name}</h4>
        <div className="relative mt-2 overflow-hidden rounded-md border border-border">
          <img src={colour.preview} alt={`${colour.name} ${option.name} logo-pattern backdrop`} loading="lazy" className="aspect-square w-full object-contain" />
          <SjbNotForRelease variant="overlay" />
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {colour.files.map(file => <Button asChild key={file.file} size="sm" variant="outline"><a href={file.url} download={file.file}><Download aria-hidden className="size-4" />{file.label}</a></Button>)}
        </div>
      </article>)}
    </div>
  </section>;
}