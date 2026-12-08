import { useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_EVENT } from "@/lib/san-juan-bowl";
import { SJB_TEAM_ANNOUNCE_LIVE, SJB_TEAM_ANNOUNCE_POSTS, SJB_REVEAL_MATCHUP, SJB_REVEAL_STATUS, SJB_REVEAL_STATUS_ES } from "@/lib/sjb-social-reveal";
import { SJB_TEAM_LOGO_LIBRARY } from "@/lib/sjb-team-logo-sources";
import { SouthAlabamaBrandGuide } from "./SouthAlabamaBrandGuide";
import { SJB_TEAM_HELMETS, SJB_TEAM_HELMET_NOTE } from "@/lib/sjb-team-helmets";
import { useSjbShare } from "@/components/events/SjbShare";
import { SJB_ONE_INK_NOTE, SJB_TEAM_LOGOS_1C } from "@/lib/sjb-team-logos-1c";

type Lang = "en" | "es";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Public section: the current matchup reveal (home LEFT, away RIGHT). Canva links are open to all users, /share included. The Georgia Southern set is archived in data, not shown. */
export function TeamRevealSocials() {
  const [lang, setLang] = useState<Lang>("en");
  const es = lang === "es";
  const share = useSjbShare();
  const title = `${SJB_EVENT.home.name} vs ${SJB_EVENT.away.name}`;
  return <section id="team-reveal" className="mt-10 border-b border-border pb-10" aria-labelledby="team-reveal-title">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 id="team-reveal-title" className="text-2xl font-bold">{es ? `Presentación de equipos · ${title}` : `Team reveal · ${title}`}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{SJB_EVENT.conferenceLabel} · {es ? "Teams Announced VS · 1080×1080 · Crema y Blanco" : "Teams Announced VS · 1080×1080 · Cream and White"}</p>
      </div>
      <div role="group" aria-label="Post language" className="inline-flex border border-border">
        {(["en", "es"] as const).map((l) => <Button key={l} size="sm" variant={lang === l ? "default" : "ghost"} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</Button>)}
      </div>
    </div>
    <p role="status" className="mt-4 border-l-4 border-primary bg-muted px-4 py-3 text-sm font-medium">{es ? SJB_REVEAL_STATUS_ES : SJB_REVEAL_STATUS}</p>
    <div className="mt-6" aria-labelledby="team-announce-title">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3 id="team-announce-title" className="text-lg font-semibold">{es ? "Anuncio de equipos · publicaciones nuevas" : "Team announcement · new posts"}</h3>
          <p className="text-sm text-muted-foreground">{es ? "5 publicaciones · 1080×1080 · del archivo de Canva en vivo" : "5 posts · 1080×1080 · from the live Canva file"}</p>
        </div>
        {!share && <Button asChild variant="outline" size="sm"><a href={SJB_TEAM_ANNOUNCE_LIVE.canvaUrl} {...ext}><ExternalLink />{es ? "Abrir archivo en vivo" : "Open live file"}</a></Button>}
      </div>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SJB_TEAM_ANNOUNCE_POSTS.map(p => <li key={p.key} className="border border-border bg-card">
          <img src={p.url} alt={`${es ? p.nameEs : p.nameEn} — ${title}`} loading="lazy" className="aspect-square w-full object-cover" />
          <div className="flex flex-wrap items-center justify-between gap-2 p-3">
            <div><p className="font-semibold">{es ? p.nameEs : p.nameEn}</p><p className="text-xs text-muted-foreground">{es ? "Página" : "Page"} {p.page} · 1080×1080</p></div>
            <Button asChild variant="outline" size="sm"><a href={p.url} download={p.file} aria-label={`${es ? "Descargar" : "Download"} ${p.nameEn} PNG`}><Download />PNG</a></Button>
          </div>
        </li>)}
      </ul>
    </div>
    <div className="mt-6" aria-labelledby="team-helmets-title">
      <h3 id="team-helmets-title" className="text-lg font-semibold">{es ? "Cascos de los equipos" : "Team helmets"}</h3>
      <p className="text-sm text-muted-foreground">{SJB_TEAM_HELMET_NOTE}</p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-3">
        {SJB_TEAM_HELMETS.map(h => <li key={h.id} className="border border-border bg-card">
          <div className="flex aspect-square items-center justify-center bg-muted p-4"><img src={h.url} alt={es ? h.nameEs : h.nameEn} loading="lazy" className="max-h-full max-w-full object-contain" /></div>
          <div className="flex flex-wrap items-center justify-between gap-2 p-3">
            <div><p className="font-semibold">{es ? h.nameEs : h.nameEn}</p><p className="text-xs text-muted-foreground">{h.w}×{h.h} · PNG</p></div>
            <Button asChild variant="outline" size="sm"><a href={h.url} download={h.file} aria-label={`${es ? "Descargar" : "Download"} ${h.nameEn} PNG`}><Download />PNG</a></Button>
          </div>
        </li>)}
      </ul>
    </div>
    <ul aria-label={es ? "Logos de los equipos" : "Team logos"} className="mt-6 grid grid-cols-2 gap-4">
      {[SJB_EVENT.home, SJB_EVENT.away].map((team) => {
        const side = team === SJB_EVENT.home ? "home" : "away";
        const source = SJB_TEAM_LOGO_LIBRARY.find(entry => entry.primary && entry.team === side);
        return <li key={team.name} className="min-w-0 border border-border bg-card p-4">
          <img src={team.logo.url} alt={`${team.name} ${team.mascot}`} className="mx-auto aspect-square w-full max-w-56 object-contain" />
          <h3 className="mt-3 font-semibold">{team.name}</h3>
          <p className="text-sm text-muted-foreground">{team.conference} · {side === "home" ? (es ? "Local · Izquierda" : "Home · Left") : (es ? "Visitante · Derecha" : "Away · Right")}</p>
          <p className="mt-2 text-xs font-medium text-muted-foreground">{es ? "Logo principal suministrado el 8 de diciembre" : "Primary logo supplied December 8"}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {source?.files.map(file => <Button key={file.url} asChild variant="outline" size="sm"><a href={file.url} download={file.filename} aria-label={`${es ? "Descargar" : "Download"} ${team.name} ${file.format}`}><Download />{file.label}</a></Button>)}
          </div>
          <p className="mt-4 text-xs font-semibold">{es ? "Versiones a una tinta · arte suministrado anteriormente" : "Single-colour versions · earlier supplied artwork"}</p>
          <ul className="mt-2 grid grid-cols-3 gap-2">
            {(["navy", "white", "black"] as const).map((ink) => { const l = SJB_TEAM_LOGOS_1C[side][ink]; return <li key={ink} className="min-w-0">
              <a href={l.url} download={l.filename} className="block border border-border p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring" style={{ background: ink === "white" ? "var(--color-foreground)" : "var(--color-muted)" }} aria-label={`${es ? "Descargar" : "Download"} ${team.name} ${ink} PNG`}>
                <img src={l.url} alt="" loading="lazy" className="mx-auto aspect-square w-full object-contain" />
              </a><span className="mt-1 block text-center text-xs capitalize">{ink}</span></li>; })}
          </ul>
        </li>;
      })}
    </ul>
    <div className="mt-6 space-y-4" aria-label={es ? "Logos alternativos suministrados" : "Additional supplied team marks"}>
      {SJB_TEAM_LOGO_LIBRARY.filter(entry => !entry.primary).map(entry => <article key={entry.id} className="flex flex-col gap-4 border border-border bg-card p-4 sm:flex-row sm:items-center" aria-labelledby={`${entry.id}-title`}>
        <img src={entry.preview} alt={es ? entry.nameEs : entry.nameEn} className="h-36 w-full max-w-64 object-contain" loading="lazy" />
        <div className="min-w-0 flex-1">
          <h3 id={`${entry.id}-title`} className="font-semibold">{es ? entry.nameEs : entry.nameEn}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{es ? entry.noteEs : entry.noteEn} · {entry.width}×{entry.height}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {entry.files.map(file => <Button key={file.url} asChild variant="outline" size="sm"><a href={file.url} download={file.filename} aria-label={`${es ? "Descargar" : "Download"} ${entry.nameEn} ${file.format}`}><Download />{file.label}</a></Button>)}
          </div>
        </div>
      </article>)}
    </div>
    <p className="mt-2 text-xs text-muted-foreground">{SJB_ONE_INK_NOTE}</p>
    <SouthAlabamaBrandGuide es={es} />
    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
      {SJB_REVEAL_MATCHUP.map((p) => {
        const cur = es ? p.es : p.en, other = es ? p.en : p.es, name = es ? p.nameEs : p.nameEn;
        return <li key={p.key} className="border border-border bg-card">
          <div className="flex aspect-square items-center justify-center bg-muted p-3">
            <img src={cur.url} alt={`${name} — ${title} (${lang.toUpperCase()})`} loading="lazy" className="max-h-full max-w-full object-contain" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 p-4">
            <div><h3 className="font-semibold">{name}</h3><p className="text-sm text-muted-foreground">1080×1080 px</p></div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <Button asChild variant="outline" size="sm"><a href={cur.url} download={cur.file}><Download />{es ? "Descargar JPG" : "Download JPG"}</a></Button>
              <Button asChild variant="outline" size="sm"><a href={cur.canvaUrl} {...ext}><ExternalLink />{es ? "Abrir en Canva" : "Open in Canva"}</a></Button>
            </div>
          </div>
          <p className="px-4 pb-3 text-xs"><a className="underline text-muted-foreground" href={other.canvaUrl} {...ext}>{es ? "English Canva file" : "Archivo de Canva en español"}</a></p>
        </li>;
      })}
    </ul>
  </section>;
}
