import { useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_EVENT } from "@/lib/san-juan-bowl";
import { SJB_REVEAL_MATCHUP, SJB_REVEAL_STATUS, SJB_REVEAL_STATUS_ES } from "@/lib/sjb-social-reveal";
import { SouthAlabamaBrandGuide } from "./SouthAlabamaBrandGuide";
import { SJB_ONE_INK_NOTE, SJB_TEAM_LOGOS_1C } from "@/lib/sjb-team-logos-1c";

type Lang = "en" | "es";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Public section: the current matchup reveal (home LEFT, away RIGHT). Canva links are open to all users, /share included. The Georgia Southern set is archived in data, not shown. */
export function TeamRevealSocials() {
  const [lang, setLang] = useState<Lang>("en");
  const es = lang === "es";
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
    <ul aria-label={es ? "Logos de los equipos" : "Team logos"} className="mt-6 grid grid-cols-2 gap-4">
      {[SJB_EVENT.home, SJB_EVENT.away].map((team) => <li key={team.name} className="min-w-0 border border-border bg-card p-4">
        <img src={team.logo.url} alt={`${team.name} ${team.mascot}`} className="mx-auto aspect-square w-full max-w-48 object-contain" />
        <h3 className="mt-3 font-semibold">{team.name}</h3>
        <p className="text-sm text-muted-foreground">{team.conference} · {team === SJB_EVENT.home ? (es ? "Local · Izquierda" : "Home · Left") : (es ? "Visitante · Derecha" : "Away · Right")}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm"><a href={team.logo.url} download={team.logo.filename} aria-label={es ? "Descargar logo PNG" : "Download logo PNG"}><Download /><span className="hidden sm:inline">{es ? "Descargar logo PNG" : "Download logo PNG"}</span><span className="sm:hidden">PNG</span></a></Button>
        </div>
        <p className="mt-4 text-xs font-semibold">{es ? "Versiones a una tinta" : "Single-colour versions"}</p>
        <ul className="mt-2 grid grid-cols-3 gap-2">
          {(["navy", "white", "black"] as const).map((ink) => { const l = SJB_TEAM_LOGOS_1C[team === SJB_EVENT.home ? "home" : "away"][ink]; return <li key={ink} className="min-w-0">
            <a href={l.url} download={l.filename} className="block border border-border p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring" style={{ background: ink === "white" ? "var(--color-foreground)" : "var(--color-muted)" }} aria-label={`${es ? "Descargar" : "Download"} ${team.name} ${ink} PNG`}>
              <img src={l.url} alt="" loading="lazy" className="mx-auto aspect-square w-full object-contain" />
            </a><span className="mt-1 block text-center text-xs capitalize">{ink}</span></li>; })}
        </ul>
      </li>)}
    </ul>
    {SJB_EVENT.home.alternateLogos.map((logo) => <article key={logo.id} className="mt-4 flex flex-col gap-4 border border-border bg-card p-4 sm:flex-row sm:items-center" aria-labelledby="fresno-alternate-title">
      <img src={logo.url} alt="Fresno State Bulldogs alternate DOG artwork" className="h-32 w-full max-w-56 object-contain" loading="lazy" />
      <div className="min-w-0 flex-1">
        <h3 id="fresno-alternate-title" className="font-semibold">{es ? "Fresno State · arte alternativo suministrado" : "Fresno State · alternate supplied artwork"}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{es ? `El logo principal permanece sin cambios · Uso de diseño · ${logo.width}×${logo.height}` : `Primary logo above remains unchanged · Designer use · ${logo.width}×${logo.height}`}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm"><a href={logo.url} download={logo.filename} aria-label={es ? "Descargar PNG alternativo DOG" : "Download alternate DOG PNG"}><Download />{es ? "PNG DOG de alta resolución" : "High-resolution DOG PNG"}</a></Button>
          <Button asChild variant="outline" size="sm"><a href={logo.vectorUrl} download={logo.vectorFilename} aria-label={es ? "Descargar Illustrator AI alternativo DOG" : "Download alternate DOG Illustrator AI"}><Download />{es ? "Illustrator AI" : "Illustrator AI"}</a></Button>
        </div>
      </div>
    </article>)}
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
