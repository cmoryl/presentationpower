import { useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/design-system/element';
import { SJB_STEP_REPEAT_OPTIONS } from '@/lib/sjb-step-repeat-options';
import { SjbNotForRelease } from './SjbNotForRelease';

/** Picture-led picker: choose a pattern thumbnail, then a colour; one large preview with its downloads. */
export function SjbBackdropOptions() {
  const [selected, setSelected] = useState('pairs');
  const [colourKey, setColourKey] = useState('white');
  const option = SJB_STEP_REPEAT_OPTIONS.find(item => item.key === selected);
  if (!option) return null;
  const colour = option.colours.find(c => c.key === colourKey) ?? option.colours[0];
  return <section aria-labelledby="backdrop-options-title" className="mt-10">
    <h3 id="backdrop-options-title" className="text-lg font-semibold">More logo patterns</h3>
    <p className="mt-1 text-sm text-muted-foreground">Pick a pattern, then a colour. Official logos unchanged · 8 × 8 ft · Not for release.</p>
    <div className="-mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 lg:grid-cols-8" role="group" aria-label="Backdrop logo pattern">
      {SJB_STEP_REPEAT_OPTIONS.map(item => {
        const thumb = item.colours.find(c => c.key === colourKey) ?? item.colours[0];
        const on = selected === item.key;
        return <button key={item.key} type="button" aria-pressed={on} onClick={() => setSelected(item.key)}
          className={`group w-28 shrink-0 snap-start rounded-md sm:w-auto sm:min-w-0 border p-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${on ? 'border-primary ring-2 ring-primary' : 'border-border hover:border-foreground/40'}`}>
          <img src={thumb?.preview} alt="" loading="lazy" className="aspect-square w-full rounded-sm object-cover" />
          <span className="mt-1.5 block text-xs font-medium leading-tight">{item.name}</span>
        </button>;
      })}
    </div>
    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <a href={colour?.preview} target="_blank" rel="noreferrer" aria-label="Open full-size preview" className="relative order-2 block overflow-hidden rounded-md border border-border pt-8 sm:pt-9 lg:order-none">
        <img src={colour?.preview} alt={`${colour?.name} ${option.name} logo-pattern backdrop`} className="aspect-square w-full max-h-[70vh] object-contain" />
        <SjbNotForRelease variant="overlay" />
        <span className="absolute bottom-2 right-2 rounded bg-background/90 px-2 py-1 text-xs font-medium lg:hidden">Tap to enlarge</span>
      </a>
      <div className="order-1 lg:order-none">
        <h4 className="text-base font-semibold">{option.name} · {colour?.name}</h4>
        <p className="mt-1 text-sm text-muted-foreground">{option.description}</p>
        <div className="mt-4 grid grid-cols-4 gap-2" role="group" aria-label="Backdrop colour">
          {option.colours.map(c => <button key={c.key} type="button" aria-pressed={c.key === colour?.key} title={c.name} onClick={() => setColourKey(c.key)}
            className={`min-h-11 rounded-md border p-1 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${c.key === colour?.key ? 'border-primary ring-2 ring-primary' : 'border-border'}`}>
            <img src={c.preview} alt="" loading="lazy" className="aspect-square w-full rounded-sm object-cover" />
            <span className="mt-1 block text-xs font-medium leading-tight">{c.name}</span>
          </button>)}
        </div>
        <div className="mt-5 hidden flex-col gap-2 lg:flex">
          {colour?.files.map(file => <Button asChild key={file.file} size="sm" variant={file.label === 'ZIP' ? 'default' : 'outline'} className="justify-start"><a href={file.url} download={file.file}><Download aria-hidden className="size-4" />{file.label === 'ZIP' ? 'Download all (ZIP)' : file.label}</a></Button>)}
        </div>
      </div>
      <div className="order-3 flex flex-col gap-2 lg:hidden">
        {colour?.files.map(file => <Button asChild key={file.file} size="default" variant={file.label === 'ZIP' ? 'default' : 'outline'} className="justify-start"><a href={file.url} download={file.file}><Download aria-hidden className="size-4" />{file.label === 'ZIP' ? 'Download all (ZIP)' : file.label}</a></Button>)}
      </div>
    </div>
  </section>;
}
