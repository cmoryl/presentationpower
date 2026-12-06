import { useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_REVEAL_CANVA_MASTER, SJB_REVEAL_POSTS } from "@/lib/sjb-social-reveal";

type Lang = "en" | "es";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Public section: every Team reveal Canva link (EN + ES) is open to all users, /share included (Chris 2026-12-06). */
export function TeamRevealSocials() {
  const [lang, setLang] = useState<Lang>("en");
  const es = lang === "es";
  return <section id="team-reveal" className="mt-10 border-b border-border pb-10" aria-labelledby="team-reveal-title">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 id="team-reveal-title" className="text-2xl font-bold">Team reveal · Georgia Southern</h2>
        <p className="mt-1 text-sm text-muted-foreground">Approved 2026-12-06 · 1080×1080 · English + Español · every post is a live Canva file</p>
      </div>
      <div role="group" aria-label="Post language" className="inline-flex border border-border">
        {(["en", "es"] as const).map((l) => <Button key={l} size="sm" variant={lang === l ? "default" : "ghost"} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</Button>)}
      </div>
    </div>
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <Button asChild><a href={SJB_REVEAL_CANVA_MASTER} {...ext}><ExternalLink />Open all-in-one Canva master (15 pages, EN + ES)</a></Button>
    </div>
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SJB_REVEAL_POSTS.map((p) => {
        const cur = es ? p.es : p.en, other = es ? p.en : p.es, name = es ? p.nameEs : p.nameEn;
        return <li key={p.key} className="border border-border bg-card">
          <div className="flex aspect-square items-center justify-center bg-muted p-3">
            <img src={cur.url} alt={`${name} (${lang.toUpperCase()})`} loading="lazy" className="max-h-full max-w-full object-contain" />
          </div>
          <div className="flex items-center justify-between gap-2 p-4">
            <div><h3 className="font-semibold">{name}</h3><p className="text-sm text-muted-foreground">{p.size} px</p></div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <Button asChild variant="outline" size="sm"><a href={cur.url} download={cur.file}><Download />{es ? "Descargar JPG" : "Download JPG"}</a></Button>
              <Button asChild variant="outline" size="sm"><a href={cur.canvaUrl} {...ext}><ExternalLink />{es ? "Abrir en Canva" : "Open in Canva"}</a></Button>
            </div>
          </div>
          <p className="px-4 pb-3 text-xs"><a className="underline text-muted-foreground" href={other.canvaUrl} {...ext}>{es ? "English Canva file" : "Archivo de Canva en español"}</a></p>
        </li>;
      })}
    </ul>
    <details className="mt-6"><summary className="cursor-pointer text-sm font-semibold">Download all (14 JPGs)</summary>
      <ul className="mt-2 space-y-1 text-sm">{SJB_REVEAL_POSTS.flatMap((p) => [p.en, p.es]).map((x) => <li key={x.file}><a className="underline" href={x.url} download={x.file}>{x.file}</a></li>)}</ul>
    </details>
  </section>;
}
