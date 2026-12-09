import { canonicalBowlPointers } from '@/lib/sjb-asset-canonical';
import { useState } from "react";
import { Button } from "@/design-system/element";
import { sjbCurrentShirtPicture, sjbCurrentShirtStudio, sjbCurrentShirtDetails, sjbShirtIsCurrent, sjbShirtFitPicture, type SjbShirtFit } from "@/lib/sjb-shirt-refresh";
import { SjbMatchupShirts } from "./SjbMatchupShirts";
import { SjbHelmetShirts } from "./SjbHelmetShirts";

type Ptr = { url: string };
const all = canonicalBowlPointers(import.meta.glob<Ptr>("@/assets/sjb-shirts/*.asset.json", { eager: true, import: "default" }));
const items = Object.entries(all).map(([p, v]) => {
  const name = (p.split("/").pop() ?? p).replace(/\.jpg\.asset\.json$/, "");
  return { name, url: sjbCurrentShirtPicture(name, v.url) };
}).sort((a, b) => a.name.localeCompare(b.name))
  // Comps carrying the internal "SJB" monogram stay archived in the repo but are not shown — public copy never uses SJB.
  .filter((item) => sjbShirtIsCurrent(item.name));
function ArtworkDetails({ name }: { name: string }) {
  const designs = sjbCurrentShirtDetails(name);
  return (
    <details className="mt-4">
      <summary className="cursor-pointer text-sm font-medium text-foreground">Current front and back artwork</summary>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {designs.map((url, index) => (
          <figure key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="flex h-80 items-center justify-center rounded-md bg-muted p-6">
              <img src={url} alt={`${index === 0 ? "Front" : "Back"} current review artwork`} loading="lazy" className="h-full w-full object-contain" />
            </a>
            <figcaption className="mt-1 text-xs text-muted-foreground">{index === 0 ? "Front" : "Back"} · Current review artwork, not print master</figcaption>
          </figure>
        ))}
      </div>
    </details>
  );
}
const label = (n: string) =>
  n
    .replace(/^(role|distressed|colour|set|design)-/, "")
    .replace(/^(\d\d)-/, "Design $1 · ")
    .replace(/-front-/, " front · ")
    .replace(/-v7$/, "")
    .replace(/-back$/, " back")
    .replace(/-/g, " ");

function Grid({ list, cols, fit }: { list: typeof items; cols: string; fit: SjbShirtFit }) {
  return (
    <div className={`mt-4 grid gap-4 ${cols}`}>
      {list.map((i) => (
        <figure key={i.name}>
          <a href={sjbShirtFitPicture(i.name, i.url, fit)} target="_blank" rel="noopener noreferrer"><img src={sjbShirtFitPicture(i.name, i.url, fit)} alt={`${label(i.name)} · ${fit} fit`} loading="lazy" className="aspect-[4/3] w-full rounded-md bg-muted object-contain" /></a>
          <figcaption className="mt-1 text-xs capitalize text-muted-foreground">{label(i.name)}</figcaption>
          <ArtworkDetails name={i.name} />
        </figure>
      ))}
    </div>
  );
}

// "Worn at the game" photos are hidden on the page for now (assets and grouping
// stay in place so the section can be switched back on).
const SHOW_PEOPLE = false;

export function SjbShirtPhotos() {
  const [fit, setFit] = useState<SjbShirtFit>("original");
  const people = items.filter((i) => /^(man|woman|kid|pair|dad)-/.test(i.name));
  const distressed = items.filter((i) => i.name.startsWith("distressed-"));
  const colours = items.filter((i) => i.name.startsWith("colour-"));
  const roles = items.filter((i) => i.name.startsWith("role-"));
  const sets = items.filter((i) => i.name.startsWith("set-"));
  const flats = items.filter((i) => i.name.startsWith("design-"));
  return (
    <div className="mt-8 space-y-12">
      <div className="border-y border-border bg-background py-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-foreground">Garment fit</span>
          <div role="group" aria-label="Garment fit" className="flex flex-wrap gap-1">
            {([ ["original", "Original fit"], ["men", "Men"], ["women", "Women"], ["kids", "Kids"] ] as const).map(([value, title]) => (
              <Button key={value} size="sm" variant={fit === value ? "default" : "outline"} aria-pressed={fit === value} onClick={() => setFit(value)}>{title}</Button>
            ))}
          </div>
        </div>
        <p className="mt-3 max-w-3xl text-xs text-muted-foreground">Adult regular, fitted adult and youth review samples. Print widths and collar offsets vary with the garment; these are not measured garment sizes. Screen-print separations, fabric compatibility, minimum line widths and actual print dimensions require the printer’s sample and final artwork sign-off.</p>
      </div>
      <SjbHelmetShirts fit={fit} />
      <SjbMatchupShirts fit={fit} />
      {SHOW_PEOPLE && (
        <section aria-labelledby="sjb-on-people">
          <h2 id="sjb-on-people" className="text-xl font-semibold text-foreground">Worn at the game</h2>
          <p className="text-sm text-muted-foreground">Example scenes: the shirt artwork is the exact Canva design and official logo files, printed onto the fabric with its folds, lighting and texture; the people and stadium are AI-made, not event photos.</p>
          <Grid list={people} cols="sm:grid-cols-2 lg:grid-cols-4" fit={fit} />
        </section>
      )}
      <section aria-labelledby="sjb-front-back">
        <h2 id="sjb-front-back" className="text-xl font-semibold text-foreground">Front and back sets — men, women and kids</h2>
        <p className="text-sm text-muted-foreground">Bowl-led fan review comps with subtle matchup details. Supplied front artwork remains intact; chest and upper-back prints are scaled separately for each garment fit.</p>
        <div className="mt-4 space-y-8">
          {sets.map((set) => {
            const studio = sjbCurrentShirtStudio(set.name);
            return (
              <section key={set.name} aria-label={label(set.name)} className="border-b border-border pb-8">
                <h3 className="mb-3 text-sm font-medium capitalize text-foreground">{label(set.name)}</h3>
                <div className="grid items-start gap-4 lg:grid-cols-2">
                  <figure>
                    <a href={sjbShirtFitPicture(set.name, set.url, fit)} target="_blank" rel="noopener noreferrer"><img src={sjbShirtFitPicture(set.name, set.url, fit)} alt={`${label(set.name)} — ${fit} fit front and back`} loading="lazy" className="aspect-[4/3] w-full rounded-md bg-muted object-contain" /></a>
                    <figcaption className="mt-1 text-xs text-muted-foreground">Front and back close-up · {fit === "original" ? "Original garment fit" : `${fit} fit`} · Review comp</figcaption>
                  </figure>
                  {studio && <figure>
                    <a href={studio} target="_blank" rel="noreferrer"><img src={studio} alt={`${label(set.name)} — man, woman and child; fronts above, backs below`} loading="lazy" width={1920} height={1280} className="w-full rounded-md bg-muted" /></a>
                    <figcaption className="mt-1 text-xs text-muted-foreground">Studio comp · Man / woman / child · Fronts above, backs below · AI-made models</figcaption>
                  </figure>}
                </div>
                <ArtworkDetails name={set.name} />
              </section>
            );
          })}
        </div>
      </section>
      <section aria-labelledby="sjb-colours">
        <h2 id="sjb-colours" className="text-xl font-semibold text-foreground">More shirt colours — royal blue, gold, heather grey, sky blue</h2>
        <p className="text-sm text-muted-foreground">All eight colour examples now carry the current matchup on the back. Light shirts use dark supporting lettering; dark shirts use white supporting lettering.</p>
        <Grid list={colours} cols="md:grid-cols-2" fit={fit} />
      </section>
      <section aria-labelledby="sjb-distressed">
        <h2 id="sjb-distressed" className="text-xl font-semibold text-foreground">Distressed full-colour logo — football jersey and tees</h2>
        <p className="text-sm text-muted-foreground">Review examples using the supplied distressed artwork. The replica jersey’s old conference sleeve marks have been removed; number 26 and SAN JUAN are examples, not an issued jersey. Men’s, women’s and kids’ tees use centred chest and upper-back placement. Original Canva artwork remains unchanged.</p>
        <Grid list={distressed} cols="md:grid-cols-2" fit={fit} />
      </section>
      <section aria-labelledby="sjb-role-tees">
        <h2 id="sjb-role-tees" className="text-xl font-semibold text-foreground">Basic team shirts — staff, volunteer, crew, media, VIP</h2>
        <p className="text-sm text-muted-foreground">Updated staff, volunteer, crew, media and VIP placement. Operational shirts retain clear role lettering rather than fan matchup artwork.</p>
        <Grid list={roles} cols="md:grid-cols-2" fit={fit} />
      </section>
      <section aria-labelledby="sjb-flat-fronts">
        <h2 id="sjb-flat-fronts" className="text-xl font-semibold text-foreground">Current fan artwork · Shirt fronts</h2>
        <Grid list={flats} cols="sm:grid-cols-2 lg:grid-cols-3" fit={fit} />
      </section>
    </div>
  );
}
