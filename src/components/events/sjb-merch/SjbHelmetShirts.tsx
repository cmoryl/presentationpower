import { SJB_EVENT } from "@/lib/san-juan-bowl";
import { SJB_HELMET_SHIRT_REVIEWS } from "@/lib/sjb-shirt-helmet-reviews";
import type { SjbShirtFit } from "@/lib/sjb-shirt-refresh";
import vintageComp from "@/assets/sjb-shirt-vintage/supplied-vintage.png.asset.json";

export interface SjbHelmetShirtsProps { fit: SjbShirtFit; }

export function SjbHelmetShirts({ fit }: SjbHelmetShirtsProps) {
  return (
    <section id="sjb-helmet-shirts" aria-labelledby="sjb-helmet-shirts-title">
      <h2 id="sjb-helmet-shirts-title" className="text-xl font-semibold text-foreground">Helmet campaign · More in this style</h2>
      <p className="mt-2 max-w-3xl text-sm text-muted-foreground">Four review treatments using TransPerfect’s supplied campaign lettering, fortress and palms, with {SJB_EVENT.home.name} left and {SJB_EVENT.away.name} right. Original supplied team marks are integrated into illustrative helmet shells.</p>
      <p className="mt-1 max-w-3xl text-xs text-muted-foreground">Tier 3 · Review studies, not approved helmet specifications, photographed garments or print masters. Designer and printer sign-off remain pending; the live designer file is unchanged.</p>
      <figure id="sjb-vintage-shirt-comp" className="mt-6 border-b border-border pb-6">
        <h3 className="mb-3 text-lg font-semibold text-foreground">Vintage football · Supplied comp</h3>
        <p className="mb-4 max-w-3xl text-sm text-muted-foreground">Reference only · Original artwork preserved unchanged. This comp has the teams reversed: the next designer revision must put {SJB_EVENT.home.name} on the left and {SJB_EVENT.away.name} on the right. The distressed helmet logos are part of the supplied picture, not substitutes for the approved source PNGs.</p>
        <a href={vintageComp.url} target="_blank" rel="noopener noreferrer" aria-label="Enlarge supplied vintage football comp" className="flex max-w-2xl items-center justify-center rounded-md bg-foreground p-5">
          <img src={vintageComp.url} alt="Supplied distressed vintage football shirt comp, preserved with its original reversed team order" width={1199} height={1312} className="max-h-[640px] w-full object-contain" />
        </a>
        <figcaption className="mt-3 text-xs text-muted-foreground">Tier 3 · Supplied design reference, not a print master. Website line, team order, garment placement and printer sign-off remain pending.</figcaption>
      </figure>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {SJB_HELMET_SHIRT_REVIEWS.map((example) => {
          const picture = example.wearers[fit === "original" ? "men" : fit];
          return (
            <article key={example.id} className="min-w-0 border-b border-border pb-6">
              <h3 className="mb-3 text-sm font-semibold text-foreground">{example.label}</h3>
              <a href={picture} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge ${example.label} helmet shirt`}>
                <img src={picture} alt={`${example.label}, ${fit === "original" ? "men" : fit} fit, front and back`} className="aspect-[4/3] w-full rounded-md bg-muted object-contain" />
              </a>
              <details className="mt-3">
                <summary className="cursor-pointer text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-ring">Artwork and men / women / kids studio views</summary>
                <a href={example.artwork} target="_blank" rel="noopener noreferrer" className={`mt-3 flex h-96 items-center justify-center rounded-md p-4 ${example.id === "white-front" ? "bg-muted" : "bg-foreground"}`}>
                  <img src={example.artwork} alt={`${example.label} campaign review artwork; Fresno State left, South Alabama right`} loading="lazy" className="h-full w-full object-contain" />
                </a>
                <a href={example.studio} target="_blank" rel="noopener noreferrer">
                  <img src={example.studio} alt={`${example.label}, men, women and kids; fronts above and backs below`} loading="lazy" className="mt-4 w-full rounded-md bg-muted" width={1920} height={1280} />
                </a>
              </details>
            </article>
          );
        })}
      </div>
    </section>
  );
}