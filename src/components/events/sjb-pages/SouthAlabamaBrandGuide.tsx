import { AlertTriangle, BookOpen, Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_SOUTH_ALABAMA_BRAND } from "@/lib/sjb-team-brand";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export interface SouthAlabamaBrandGuideProps {
  es?: boolean;
}

/** Public source-guide panel shared by the event and /share social routes. */
export function SouthAlabamaBrandGuide({ es = false }: SouthAlabamaBrandGuideProps) {
  const brand = SJB_SOUTH_ALABAMA_BRAND;
  const { guide } = brand;
  const sizeMb = (guide.bytes / 1024 / 1024).toFixed(1);
  return (
    <section aria-labelledby="south-alabama-guide-title" className="mt-6 border-y border-border py-6">
      <div className="grid gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-start">
        <a href={guide.url} {...ext} className="group block border border-border bg-muted p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={es ? "Abrir la guía original de South Alabama" : "Open the original South Alabama guide"}>
          <img src={guide.coverUrl} alt={es ? "Portada de la guía de marca 2026 de South Alabama" : "South Alabama 2026 Branding Guide and Tool Kit cover"} loading="lazy" className="h-auto w-full object-contain" />
          <span className="mt-2 flex items-center justify-center gap-2 text-xs font-semibold text-muted-foreground"><BookOpen className="size-4" aria-hidden />{es ? "Guía suministrada · 17 páginas" : "Supplied guide · 17 pages"}</span>
        </a>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-muted-foreground">{es ? "Equipo visitante · referencia oficial suministrada" : "Away team · supplied official reference"}</p>
          <h3 id="south-alabama-guide-title" className="mt-1 text-xl font-bold">{es ? "South Alabama · Guía de marca y toolkit 2026" : "South Alabama · 2026 Branding Guide and Tool Kit"}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{es ? brand.note.es : brand.note.en}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {brand.colors.map((color) => (
              <div key={color.name} className="flex min-w-52 items-center gap-3 border border-border p-3">
                <span aria-hidden className="size-10 shrink-0 border border-foreground/15" style={{ backgroundColor: color.hex }} />
                <div className="text-xs"><p className="font-semibold">{color.name}</p><p className="text-muted-foreground">{color.pms} · {color.hex}</p><p className="text-muted-foreground">CMYK {color.cmyk}</p></div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button asChild size="sm"><a href={guide.url} download={guide.filename}><Download aria-hidden />{es ? `Descargar PDF original · ${sizeMb} MB` : `Download original PDF · ${sizeMb} MB`}</a></Button>
            <Button asChild variant="outline" size="sm"><a href={guide.assetsUrl} {...ext}><ExternalLink aria-hidden />{es ? "Fuentes y recursos oficiales" : "Official fonts & assets"}</a></Button>
            <Button asChild variant="outline" size="sm"><a href={guide.adobeAssetsUrl} {...ext}><ExternalLink aria-hidden />Adobe Asset Library</a></Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{es ? "PDF original sin modificar · SHA-256 registrado · los enlaces de recursos son los impresos en la guía." : "Unchanged original PDF · SHA-256 recorded · asset links are those printed in the guide."}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <h4 className="text-sm font-semibold">{es ? "Fuentes principales" : "Primary fonts"}</h4>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{brand.primaryFonts.join(" · ")}</p>
          <h4 className="mt-4 text-sm font-semibold">{es ? "Fuentes secundarias" : "Secondary fonts"}</h4>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{brand.secondaryFonts.join(" · ")}</p>
          <p className="mt-4 flex items-start gap-2 border-l-4 border-destructive bg-muted px-3 py-2 text-sm font-medium"><AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />{es ? brand.footballExclusion.es : brand.footballExclusion.en}</p>
        </div>
        <div className="space-y-4">
          {brand.rules.map((rule) => <div key={rule.id}><h4 className="text-sm font-semibold">{es ? rule.titleEs : rule.titleEn}</h4><p className="mt-1 text-sm leading-6 text-muted-foreground">{es ? rule.detailEs : rule.detailEn}</p></div>)}
        </div>
      </div>
      <p className="mt-5 border-t border-border pt-4 text-sm font-medium">{es ? brand.logoNote.es : brand.logoNote.en}</p>
    </section>
  );
}
