import { SJB_EVENT } from "@/lib/san-juan-bowl";
import { SJB_MATCHUP_SHIRT_EXAMPLES, type SjbShirtFit } from "@/lib/sjb-shirt-refresh";

export interface SjbMatchupShirtsProps {
  className?: string;
  fit?: SjbShirtFit;
}

export function SjbMatchupShirts({ className, fit = "original" }: SjbMatchupShirtsProps) {
  return (
    <section id="sjb-matchup-shirts" aria-labelledby="sjb-matchup-shirts-title" className={className}>
      <h2 id="sjb-matchup-shirts-title" className="text-xl font-semibold text-foreground">Matchup shirts · {SJB_EVENT.matchupLabel}</h2>
      <p className="mt-2 text-sm text-muted-foreground">Updated review comps · {SJB_EVENT.home.name} on the left, {SJB_EVENT.away.name} on the right, using Chris’s supplied logos. Original logos are not mirrored or redrawn. No conference sleeve marks.</p>
      <p className="mt-1 text-sm text-muted-foreground">Illustrative studio models, not photographed samples or print masters. The designer’s live shirt file remains the production baseline; final artwork and school approval are not recorded.</p>
      <div className="mt-6 space-y-8">
        {SJB_MATCHUP_SHIRT_EXAMPLES.map((example) => (
          <section key={example.id} aria-label={`${example.label} matchup shirt`} className="border-b border-border pb-8">
            <h3 className="mb-3 text-sm font-medium text-foreground">{example.label} · Front and back</h3>
            <div className="grid items-start gap-4 lg:grid-cols-2">
              <figure>
                <a href={fit === "original" ? example.pair : example.wearers[fit]} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge ${example.label.toLowerCase()} matchup front and back`}>
                  <img src={fit === "original" ? example.pair : example.wearers[fit]} alt={`${example.label} matchup shirt, ${fit === "original" ? "men" : fit} fit, front and back; Fresno State left, South Alabama right on each print`} className="aspect-[4/3] w-full rounded-md bg-muted object-contain" />
                </a>
                <figcaption className="mt-1 text-xs text-muted-foreground">Chest and upper-back placement · Review comp</figcaption>
              </figure>
              <figure>
                <a href={example.studio} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge ${example.label.toLowerCase()} matchup studio views`}>
                  <img src={example.studio} alt={`${example.label} matchup shirts on man, woman and child; fronts above, backs below`} width={1920} height={1280} className="w-full rounded-md bg-muted" />
                </a>
                <figcaption className="mt-1 text-xs text-muted-foreground">Man / woman / child · Wearer-scaled print · Illustrative models</figcaption>
              </figure>
            </div>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-ring">Matchup artwork detail</summary>
              <a href={example.artwork} target="_blank" rel="noopener noreferrer" className={`mt-3 flex h-96 items-center justify-center rounded-md p-4 ${example.id === "white" ? "bg-muted" : "bg-foreground"}`}>
                <img src={example.artwork} alt={`${example.label} review artwork with original supplied team logos`} className="h-full w-full object-contain" loading="lazy" />
              </a>
            </details>
          </section>
        ))}
      </div>
    </section>
  );
}