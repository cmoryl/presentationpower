import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_SOCIAL_FRAMES } from "@/lib/sjb-social-frames";

const checker = { backgroundImage: "repeating-conic-gradient(var(--color-muted) 0 25%, var(--color-background) 0 50%)", backgroundSize: "20px 20px" } as const;

/** Transparent-centre frame overlays; Canva links are public view-only (Chris 2026-12-06). */
export function SocialFrameOverlays() {
  return <section className="mt-6 border-b border-border pb-10" aria-labelledby="frame-overlays-title">
    <h2 id="frame-overlays-title" className="text-2xl font-bold">Frame overlays</h2>
    <p className="mt-1 text-sm text-muted-foreground">Transparent-centre overlays to place over your own photo or artwork.</p>
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SJB_SOCIAL_FRAMES.map((f) => <li key={f.id} className="border border-border bg-card">
        <div className="flex h-80 items-center justify-center bg-muted p-4" style={checker}>
          <img src={f.url} alt={`${f.name} overlay preview`} loading="lazy" className="h-full w-full object-contain" />
        </div>
        <div className="p-4">
          <h3 className="font-semibold">{f.name}</h3>
          <p className="text-sm text-muted-foreground" lang="es">{f.nameEs}</p>
          <p className="text-sm text-muted-foreground">{f.width}×{f.height} px · transparent centre</p>
          <p className="mt-1 text-xs text-muted-foreground">{f.adapted ? 'Aspect-ratio adaptation · Original Canva source below' : 'Chris’s supplied square original'}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm"><a href={f.url} download={f.file}><Download />Download PNG</a></Button>
            <Button asChild variant="outline" size="sm"><a href={f.url2x} download={f.file2x}><Download />Download PNG @2x</a></Button>
            <Button asChild variant="outline" size="sm"><a href={f.canvaUrl} target="_blank" rel="noopener noreferrer"><ExternalLink />{f.adapted ? 'Original Canva source' : 'Open in Canva'}</a></Button>
          </div>
        </div>
      </li>)}
    </ul>
  </section>;
}
