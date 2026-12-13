import { useFollowSjbLang } from "@/lib/sjb-language";
import { useState } from "react";
import { Download, ExternalLink, Layers } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_VARSITY_ALL_PSD, SJB_VARSITY_ALL_PSD_URL, SJB_VARSITY_CANVA_MASTER, SJB_VARSITY_CANVA_MASTER_ES, SJB_VARSITY_CANVA_MASTER_WHITE, SJB_VARSITY_CANVA_MASTER_WHITE_ES, SJB_VARSITY_MASTER_LAYERS, SJB_VARSITY_TEMPLATES } from "@/lib/sjb-social-varsity";

type Lang = "en" | "es";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Public section: every Varsity Print Canva link (EN + ES) is open to all users, /share included (TransPerfect 2026-12-06). */
export interface VarsityPrintFramesProps { hideCanva?: boolean }
export function VarsityPrintFrames({ hideCanva = false }: VarsityPrintFramesProps) {
  const [lang, setLang] = useState<Lang>("en");
  useFollowSjbLang(setLang);
  const [style, setStyle] = useState<"cream" | "white">("cream");
  const white = style === "white";
  const es = lang === "es";
  return <section id="varsity-print" className="mt-6 border-b border-border pb-10" aria-labelledby="varsity-print-title">
    <h2 id="varsity-print-title" className="text-2xl font-bold">Jersey templates · Varsity Print</h2>
    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 border border-border bg-muted/40 p-3">
      <div className="flex items-center gap-2"><span className="text-sm font-semibold">Style</span><div role="group" aria-label="Template style" className="inline-flex border border-border bg-background">
        {(["cream", "white"] as const).map((value) => <Button key={value} size="sm" variant={style === value ? "default" : "ghost"} aria-pressed={style === value} onClick={() => setStyle(value)}>{value === "cream" ? "Cream" : "White"}</Button>)}
      </div></div>
      <div className="flex items-center gap-2"><span className="text-sm font-semibold">Language</span><div role="group" aria-label="Template language" className="inline-flex border border-border bg-background">
        {(["en", "es"] as const).map((l) => <Button key={l} size="sm" variant={lang === l ? "default" : "ghost"} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</Button>)}
      </div></div>
    </div>
    <p className="mt-2 text-sm text-muted-foreground">Same layouts in two jersey styles. White = light ground + white frame.</p>
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-2">
        {!hideCanva && <Button asChild><a href={white ? SJB_VARSITY_CANVA_MASTER_WHITE : SJB_VARSITY_CANVA_MASTER} {...ext}><ExternalLink />Open all-in-one Canva master</a></Button>}
        {!hideCanva && <Button asChild variant="outline"><a href={white ? SJB_VARSITY_CANVA_MASTER_WHITE_ES : SJB_VARSITY_CANVA_MASTER_ES} {...ext}><ExternalLink />Abrir master en español</a></Button>}
        {!white && <Button asChild variant="outline"><a href={SJB_VARSITY_ALL_PSD_URL} download={SJB_VARSITY_ALL_PSD}><Download />Download {SJB_VARSITY_TEMPLATES.length} layered PSDs (zip)</a></Button>}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{SJB_VARSITY_MASTER_LAYERS}</p>
      <p className="mt-2 text-sm text-muted-foreground">{SJB_VARSITY_TEMPLATES.length} active templates; headline, supporting line and team names are editable text. Frame, date lockup and partner footer are fixed.</p>
    </div>
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SJB_VARSITY_TEMPLATES.map((t) => {
        const src = white ? (es ? t.whiteEsUrl : t.whiteUrl) : (es ? t.esUrl : t.url);
        const file = white ? (es ? t.whiteEsFile : t.whiteFile) : (es ? t.esFile : t.file);
        const canvaUrl = white ? (es ? t.whiteEsCanvaUrl : t.whiteCanvaUrl) : (es ? t.esCanvaUrl : t.canvaUrl);
        const otherCanvaUrl = white ? (es ? t.whiteCanvaUrl : t.whiteEsCanvaUrl) : (es ? t.canvaUrl : t.esCanvaUrl);
        return <li key={t.file} className="border border-border bg-card">
          <div className="relative flex aspect-[4/3] items-center justify-center bg-muted p-3">
            <img src={src} alt={`${t.name} template preview (${lang.toUpperCase()})`} loading="lazy" className="max-h-full max-w-full object-contain" />
            <span className="absolute left-2 top-2 bg-background px-2 py-0.5 text-xs font-semibold">{es ? "Contenido de ejemplo" : "Example content"}</span>
          </div>
          <div className="flex items-center justify-between gap-2 p-4">
            <div><h3 className="font-semibold">{t.name}</h3><p className="text-sm text-muted-foreground">{t.width}×{t.height} px</p></div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <Button asChild variant="outline" size="sm"><a href={src} download={file}><Download />{es ? "Descargar" : "Download"}</a></Button>
              {!white && <Button asChild variant="outline" size="sm"><a href={t.psdUrl} download={t.psd}><Layers />Layered PSD</a></Button>}
              {!hideCanva && <Button asChild variant="outline" size="sm"><a href={canvaUrl} {...ext}><ExternalLink />{es ? "Abrir en Canva" : "Open in Canva"}</a></Button>}
            </div>
          </div>
          {!hideCanva && <p className="px-4 pb-3 text-xs"><a className="underline text-muted-foreground" href={otherCanvaUrl} {...ext}>{es ? "English Canva file" : "Archivo de Canva en español"}</a></p>}
        </li>;
      })}
    </ul>
    <details className="mt-6"><summary className="cursor-pointer text-sm font-semibold">Download all</summary>
      <ul className="mt-2 space-y-1 text-sm">{SJB_VARSITY_TEMPLATES.flatMap((t) => white ? [[t.whiteUrl, t.whiteFile], [t.whiteEsUrl, t.whiteEsFile]] : [[t.url, t.file], [t.esUrl, t.esFile]]).map(([u, f]) => <li key={f}><a className="underline" href={u} download={f}>{f}</a></li>)}</ul>
    </details>
  </section>;
}
