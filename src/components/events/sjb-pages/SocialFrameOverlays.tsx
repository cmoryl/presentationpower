import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_SOCIAL_FRAMES } from "@/lib/sjb-social-frames";
import { useState } from "react";
import { SJB_RECREATED_FRAMES } from "@/lib/sjb-recreated-frames";
import { SJB_PERFORMER_FRAMES, SJB_PERFORMER_FRAME_CANVA, SJB_PERFORMER_FRAME_LOOKS, SJB_PERFORMER_FRAMES_ZIP } from "@/lib/sjb-performer-frames";

const checker = { backgroundImage: "repeating-conic-gradient(var(--color-muted) 0 25%, var(--color-background) 0 50%)", backgroundSize: "20px 20px" } as const;

/** Transparent-centre frame overlays; Canva links are public view-only (TransPerfect 2026-12-06). */
export interface SocialFrameOverlaysProps { hideCanva?: boolean }
export function SocialFrameOverlays({ hideCanva = false }: SocialFrameOverlaysProps) {
  const [style, setStyle] = useState('full');
  const [tone, setTone] = useState('light');
  const [look, setLook] = useState<'talent' | 'matchup'>('talent');
  const active = SJB_PERFORMER_FRAME_LOOKS.find(l => l.id === look) ?? SJB_PERFORMER_FRAME_LOOKS[0];
  return <section className="mt-6 border-b border-border pb-10" aria-labelledby="frame-overlays-title">
    <h2 id="frame-overlays-title" className="text-2xl font-bold">Frame overlays</h2>
    <p className="mt-1 text-sm text-muted-foreground">Transparent-centre overlays to place over your own photo or artwork.</p>
    <div role="group" aria-label="Frame variation" className="mt-4 flex flex-wrap gap-2">
      {[['full', 'Racing stripes'], ['minimal', 'Clean keyline']].map(([value, label]) => <Button key={value} size="sm" variant={style === value ? 'default' : 'outline'} aria-pressed={style === value} onClick={() => setStyle(value ?? 'full')}>{label}</Button>)}
    </div>
    <div role="group" aria-label="Frame colour" className="mt-3 flex flex-wrap gap-2">
      {['light', 'dark'].map(value => <Button key={value} size="sm" variant={tone === value ? 'default' : 'outline'} aria-pressed={tone === value} onClick={() => setTone(value)}>{value === 'light' ? 'Light' : 'Dark'}</Button>)}
    </div>
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SJB_RECREATED_FRAMES.filter(f => f.style === style && f.tone === tone).map(f => <li key={f.id} className="border border-border bg-card">
        <div className="flex h-80 items-center justify-center bg-muted p-4" style={checker}><img src={f.svg} alt={`${f.name} transparent overlay`} loading="lazy" className="h-full w-full object-contain" /></div>
        <div className="p-4"><h3 className="font-semibold">{f.name}</h3><p className="mt-1 text-xs text-muted-foreground">{f.tone === 'dark' ? 'Dark frame-only adaptation' : f.width === 1291 ? 'Native Canva frame extract' : 'Frame-only size adaptation'} · Transparent centre · Review variation</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm"><a href={f.svg} download={`${f.file}.svg`}><Download />Vector SVG</a></Button>
            <Button asChild variant="outline" size="sm"><a href={f.url} download={`${f.file}.png`}><Download />PNG</a></Button>
            <Button asChild variant="outline" size="sm"><a href={f.url2x} download={`${f.file}-2x.png`}><Download />PNG @2x</a></Button>
          </div>
        </div>
      </li>)}
    </ul>
    <h3 id="performer-frames" className="mt-10 text-xl font-bold">Performer frames · El Gran Combo + Myke Towers</h3>
    <p className="mt-1 text-sm text-muted-foreground">Frames from the two performer ad sets, in every size those ads come in (social, billboard and Ticketera). Each is drawn for its own size, so corners never stretch. Transparent centre; SVG files are editable vectors.</p>
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <div role="group" aria-label="Performer frame look" className="flex flex-wrap gap-2">
        {SJB_PERFORMER_FRAME_LOOKS.map(l => <Button key={l.id} size="sm" variant={look === l.id ? 'default' : 'outline'} aria-pressed={look === l.id} onClick={() => setLook(l.id)}>{l.name}</Button>)}
      </div>
      <Button asChild variant="outline" size="sm"><a href={SJB_PERFORMER_FRAMES_ZIP.url} download={SJB_PERFORMER_FRAMES_ZIP.file}><Download />Download all (ZIP, both looks)</a></Button>
    </div>
    <p className="mt-2 text-xs text-muted-foreground">{active?.note}</p>
    <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {active?.sizes.map(f => <li key={f.id} className="border border-border bg-card">
        <div className="flex h-64 items-center justify-center bg-[#0D0E21] p-4"><img src={f.png} alt={`${active.name} frame, ${f.label}, on navy`} loading="lazy" className="max-h-full max-w-full object-contain" style={{ aspectRatio: `${f.w} / ${f.h}` }} /></div>
        <div className="p-4"><h4 className="font-semibold">{f.label}</h4><p className="mt-1 text-xs text-muted-foreground">{f.w}×{f.h} px · Transparent centre</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm"><a href={f.svg} download={`${f.file}.svg`}><Download />Vector SVG</a></Button>
            <Button asChild variant="outline" size="sm"><a href={f.png} download={`${f.file}.png`}><Download />PNG</a></Button>
          </div>
        </div>
      </li>)}
    </ul>
    <details className="mt-6"><summary className="cursor-pointer font-semibold">First performer frames (square, feed, story)</summary>
    <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SJB_PERFORMER_FRAMES.map(f => <li key={f.id} className="border border-border bg-card">
        <div className="flex h-80 items-center justify-center bg-[#0D0E21] p-4"><img src={f.url} alt={`${f.name} transparent overlay on navy`} loading="lazy" className="h-full w-full object-contain" /></div>
        <div className="p-4"><h3 className="font-semibold">{f.name}</h3><p className="mt-1 text-xs text-muted-foreground">{f.w}×{f.h} px · Transparent centre · From the performer ads</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm"><a href={f.url} download={f.file}><Download />PNG</a></Button>
            {!hideCanva && <Button asChild variant="outline" size="sm"><a href={SJB_PERFORMER_FRAME_CANVA} target="_blank" rel="noopener noreferrer"><ExternalLink />Canva · page {f.page}</a></Button>}
          </div>
        </div>
      </li>)}
    </ul>
    </details>
    <details className="mt-6"><summary className="cursor-pointer font-semibold">Earlier supplied frames</summary>
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SJB_SOCIAL_FRAMES.map((f) => <li key={f.id} className="border border-border bg-card">
        <div className="flex h-80 items-center justify-center bg-muted p-4" style={checker}>
          <img src={f.url} alt={`${f.name} overlay preview`} loading="lazy" className="h-full w-full object-contain" />
        </div>
        <div className="p-4">
          <h3 className="font-semibold">{f.name}</h3>
          <p className="text-sm text-muted-foreground" lang="es">{f.nameEs}</p>
          <p className="text-sm text-muted-foreground">{f.width}×{f.height} px · transparent centre</p>
          <p className="mt-1 text-xs text-muted-foreground">{f.adapted ? 'Aspect-ratio adaptation · Original Canva source below' : 'TransPerfect’s supplied square original'}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm"><a href={f.url} download={f.file}><Download />Download PNG</a></Button>
            <Button asChild variant="outline" size="sm"><a href={f.url2x} download={f.file2x}><Download />Download PNG @2x</a></Button>
            {!hideCanva && <Button asChild variant="outline" size="sm"><a href={f.canvaUrl} target="_blank" rel="noopener noreferrer"><ExternalLink />{f.adapted ? 'Original Canva source' : 'Open in Canva'}</a></Button>}
          </div>
        </div>
      </li>)}
    </ul>
    </details>
  </section>;
}
