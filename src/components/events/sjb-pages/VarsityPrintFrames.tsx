import { Download, ExternalLink, Layers } from "lucide-react";
import { Button } from "@/design-system/element";
import { useSessionUser } from "@/hooks/use-session-user";
import { SJB_VARSITY_ALL_PSD, SJB_VARSITY_ALL_PSD_URL, SJB_VARSITY_ANIM_NOTE, SJB_VARSITY_CANVA_MASTER, SJB_VARSITY_MASTER_LAYERS, SJB_VARSITY_TEMPLATES } from "@/lib/sjb-social-varsity";

/** Signed-in internal section; never rendered on /share routes (Canva edit link). */
export function VarsityPrintFrames() {
  const userId = useSessionUser();
  if (!userId || (typeof window !== "undefined" && window.location.pathname.startsWith("/share"))) return null;
  return <section id="varsity-print" className="mt-10 border-b border-border pb-10" aria-labelledby="varsity-print-title">
    <h2 id="varsity-print-title" className="text-2xl font-bold">Social frames · Varsity Print</h2>
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button asChild><a href={SJB_VARSITY_CANVA_MASTER} target="_blank" rel="noreferrer"><ExternalLink />Open all-in-one Canva master (10 pages)</a></Button>
        <Button asChild variant="outline"><a href={SJB_VARSITY_ALL_PSD_URL} download={SJB_VARSITY_ALL_PSD}><Download />Download all layered PSDs (zip)</a></Button>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{SJB_VARSITY_MASTER_LAYERS}</p>
      <p className="mt-2 text-sm text-muted-foreground">{SJB_VARSITY_ANIM_NOTE}</p>
      <p className="mt-2 text-sm text-muted-foreground">10 pages; headline, supporting line and team names are editable text. Frame, date lockup and partner footer are fixed.</p>
    </div>
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SJB_VARSITY_TEMPLATES.map((t) => <li key={t.file} className="border border-border bg-card">
        <div className="relative flex aspect-[4/3] items-center justify-center bg-muted p-3">
          <img src={t.url} alt={`${t.name} template preview`} loading="lazy" className="max-h-full max-w-full object-contain" />
          <span className="absolute left-2 top-2 bg-background px-2 py-0.5 text-xs font-semibold">Example content</span>
        </div>
        <div className="flex items-center justify-between gap-2 p-4">
          <div><h3 className="font-semibold">{t.name}</h3><p className="text-sm text-muted-foreground">{t.width}×{t.height} px</p></div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button asChild variant="outline" size="sm"><a href={t.url} download={t.file}><Download />Download</a></Button>
            <Button asChild variant="outline" size="sm"><a href={t.psdUrl} download={t.psd}><Layers />Layered PSD</a></Button>
            <Button asChild variant="outline" size="sm"><a href={t.canvaUrl} target="_blank" rel="noreferrer"><ExternalLink />Open in Canva</a></Button>
            <Button asChild variant="outline" size="sm"><a href={t.mp4Url} download={t.mp4}><Download />Animated MP4</a></Button>
            <Button asChild variant="outline" size="sm"><a href={t.gifUrl} download={t.gif}><Download />Animated GIF</a></Button>
          </div>
        </div>
      </li>)}
    </ul>
    <details className="mt-6"><summary className="cursor-pointer text-sm font-semibold">Download all</summary>
      <ul className="mt-2 space-y-1 text-sm">{SJB_VARSITY_TEMPLATES.map((t) => <li key={t.file}><a className="underline" href={t.url} download={t.file}>{t.file}</a></li>)}</ul>
      <h3 className="mt-4 text-sm font-semibold">Animated (MP4 + GIF)</h3>
      <ul className="mt-2 space-y-1 break-words text-sm">{SJB_VARSITY_TEMPLATES.flatMap((t) => [
        <li key={t.mp4}><a className="underline" href={t.mp4Url} download={t.mp4}>{t.mp4}</a></li>,
        <li key={t.gif}><a className="underline" href={t.gifUrl} download={t.gif}>{t.gif}</a></li>,
      ])}</ul>
    </details>
  </section>;
}
