import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { useQuery } from "@tanstack/react-query";
import { getSjbCredentialFiles } from "@/lib/sjb-credential-files.functions";
import { SJB_ATTENDEE_BADGE_FILES, SJB_CREDENTIAL_BADGES, SJB_CREDENTIAL_INFLUENCER_FIELD_ACCESS, SJB_CREDENTIAL_INFLUENCER_ZONE } from "@/lib/sjb-credential-badges";
import { SjbShirtPhotos } from "./SjbShirtPhotos";
import { SjbLanyards } from "@/components/events/SjbLanyards";
import { SJB_BADGE_SIZE } from "@/lib/sjb-merch-comps";
import { SJB_APPROVED_SHIRT } from "@/lib/sjb-approved-shirt";
import { SJB_SHIRT_MOCKUPS } from "@/lib/sjb-shirt-mockups";
import { useSjbIsAdmin } from "@/components/events/SjbPrivateAssets";
import { PlanZoomFrame } from "@/components/events/PlanZoomFrame";
import { SJB_MERCH_PRICING } from "@/lib/sjb-merch-prices";
import { SjbMerchMercado } from "./SjbMerchMercado";
import merchMartPrices from "@/assets/sjb-merch/sjb-merch-mart-prices-v2.png.asset.json";

const MERCH_MART_CANVA = "https://www.canva.com/d/n1b2J2kEm_jyFI6";

function VoidMark() {
  return <span className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-label="Void example"><span className="rotate-[-25deg] border-4 border-destructive bg-background/90 px-4 py-2 text-4xl font-bold text-destructive">VOID</span></span>;
}

function CompNote() {
  return <p className="mt-2 max-w-3xl text-sm text-muted-foreground">These are <strong>comps</strong> — design directions to choose finals from, not print-ready files. Names are samples; every date, venue and matchup comes from the announced event facts.</p>;
}

export function SjbBadgesPage() {
  const isAdmin = useSjbIsAdmin();
  return isAdmin ? <SjbBadgesAdminPage /> : <main className="mx-auto max-w-6xl px-6 py-10 text-foreground"><h1 className="text-3xl font-semibold">San Juan Bowl badges &amp; credentials</h1><p className="mt-3 text-sm text-muted-foreground">Credential examples are restricted to admins. Files available upon request.</p></main>;
}

function SjbBadgesAdminPage() {
  const { data, isPending, isError, refetch, isFetching } = useQuery({ queryKey: ["sjb-credential-files"], queryFn: () => getSjbCredentialFiles(), staleTime: 20 * 60 * 1000 });
  const u = (key: string) => data?.urls[key];
  const front = u(SJB_ATTENDEE_BADGE_FILES.png);
  if (isPending) return <main className="mx-auto max-w-6xl px-6 py-10"><p role="status" className="text-sm text-muted-foreground">Loading private badge examples…</p></main>;
  if (isError || !data) return <main className="mx-auto max-w-6xl px-6 py-10"><div role="alert" className="max-w-xl rounded-md border border-destructive/30 p-5"><h1 className="text-xl font-semibold">Badge examples could not be loaded</h1><p className="mt-2 text-sm text-muted-foreground">The private files were not changed. Check your connection and try again.</p><Button type="button" variant="outline" className="mt-4" disabled={isFetching} onClick={() => void refetch()}>{isFetching ? "Retrying…" : "Retry loading files"}</Button></div></main>;
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold text-foreground">San Juan Bowl badges & credentials</h1>
      <p className="mt-2 text-sm font-medium text-foreground">Admin-only examples · VOID. Files available upon request.</p>
      <p className="mt-2 max-w-3xl text-sm text-muted-foreground">The badge in use is the <strong>working final</strong> in Canva: one design printed on both sides. The pictures are VOID examples of that design — proofs, not a vector print master.</p>
      <p className="mt-1 text-sm text-muted-foreground">Size: {SJB_BADGE_SIZE.trimW} × {SJB_BADGE_SIZE.trimH} in plastic badge with dual hanging slots (same stock as NEXT), {SJB_BADGE_SIZE.bleed} in bleed. Printed double-sided with the same design.</p>
      <section aria-labelledby="badge-live" className="mt-8">
        <h2 id="badge-live" className="text-xl font-semibold text-foreground">Working final badge</h2>
        <p className="text-sm text-muted-foreground">One design printed on both sides. PNG/JPG files are 1536 × 2304 px. Live-file links are withheld.</p>
        <div className="mt-4 grid max-w-xl grid-cols-2 gap-6">
          <figure><div className="relative"><img src={front} alt="Bowl badge front: shield logo over a lit stadium, December 16, 2026 at Hiram Bithorn Stadium" className="w-full rounded-md shadow-sm" /><VoidMark /></div><figcaption className="mt-2 text-sm text-muted-foreground">Front</figcaption></figure>
          <figure><div className="relative"><img src={front} alt="Bowl badge back: same design as the front, printed on both sides" className="w-full rounded-md shadow-sm" /><VoidMark /></div><figcaption className="mt-2 text-sm text-muted-foreground">Back (same design)</figcaption></figure>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">Files available upon request.</p>
      </section>
      <section aria-labelledby="bowl-credentials" className="mt-12">
        <h2 id="bowl-credentials" className="text-xl font-semibold text-foreground">Credential badges</h2>
        <p className="mt-2 text-sm text-muted-foreground">Eleven credential designs and the shared credential terms back, exported directly from Canva. VOID examples only. Files available upon request.</p>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground"><strong>{SJB_CREDENTIAL_INFLUENCER_ZONE.id} = {SJB_CREDENTIAL_INFLUENCER_ZONE.label}.</strong> This zone appears on every credential. On Social, I is the only filled access-zone letter; on every other role it remains unhighlighted. The shared back says “{SJB_CREDENTIAL_INFLUENCER_FIELD_ACCESS}”.</p>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SJB_CREDENTIAL_BADGES.map((badge) => (
            <li key={badge.page} className="rounded-md border border-border bg-background p-4">
              <div className="relative"><img src={u(badge.key)} alt={`San Juan Bowl ${badge.label.toLowerCase()} credential — VOID example — Canva page ${badge.page}`} width={badge.width} height={badge.height} loading="lazy" className="aspect-[2/3] w-full rounded-md object-contain" /><VoidMark /></div>
              <h3 className="mt-3 text-base font-semibold text-foreground">{badge.label}</h3>
              <p className="mt-1 text-xs text-muted-foreground">Canva page {badge.page} · {badge.width} × {badge.height} px</p>
              <p className="mt-3 text-sm text-muted-foreground">Files available upon request.</p>
            </li>
          ))}
        </ul>
      </section>
      <div className="mt-12"><SjbLanyards /></div>
    </main>
  );
}

export function SjbShirtsPage() {
  const isAdmin = useSjbIsAdmin();
  return <main className="mx-auto max-w-6xl px-6 py-10">
    <h1 className="text-3xl font-semibold text-foreground">San Juan Bowl · {SJB_APPROVED_SHIRT.title}</h1>
    <p className="mt-3 max-w-3xl text-sm text-muted-foreground">{SJB_APPROVED_SHIRT.note}</p>
    <div className="mt-6 max-w-3xl"><PlanZoomFrame label={SJB_APPROVED_SHIRT.title}><img src={SJB_APPROVED_SHIRT.preview} alt="Final San Juan Bowl matchup T-shirt artwork" className="h-auto w-full" /></PlanZoomFrame></div>
    <Button asChild className="mt-5"><a href={SJB_APPROVED_SHIRT.original} download={SJB_APPROVED_SHIRT.filename}><Download aria-hidden />Original Illustrator file</a></Button>
    {isAdmin && <section id="shirt-mockups" aria-labelledby="shirt-mockups-heading" className="mt-12 scroll-mt-48 border-t border-border pt-8">
      <h2 id="shirt-mockups-heading" className="text-2xl font-semibold text-foreground">Realistic shirt examples</h2>
      <p className="mt-2 max-w-3xl text-sm text-muted-foreground">Final supplied artwork on AI-made navy cotton garments. Admin-only review comps, not product photographs or print approval; garment colour, print size and ink finish are illustrative.</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {SJB_SHIRT_MOCKUPS.map(mockup => <figure key={mockup.id}>
          <PlanZoomFrame label={`${mockup.label} · Review comp`}><img src={mockup.image} alt={`Final San Juan Bowl matchup artwork on a navy T-shirt · ${mockup.label.toLowerCase()} · illustrative review comp`} width={1152} height={1440} loading="lazy" className="aspect-[4/5] w-full object-contain" /></PlanZoomFrame>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm"><span className="font-semibold text-foreground">{mockup.label}</span><span className="text-xs text-muted-foreground">Review comp · Not for release</span></figcaption>
        </figure>)}
      </div>
    </section>}
    <section id="merch-mart" className="mt-12 scroll-mt-48 border-t border-border pt-8">
      <h2 className="text-2xl font-semibold text-foreground">{SJB_MERCH_PRICING.title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">Tailgate · Merch Mercado · Updated {SJB_MERCH_PRICING.updated}</p>
      <SjbMerchMercado className="mt-4" />
      <details className="mt-10 border-t border-border pt-4">
        <summary className="cursor-pointer text-sm font-medium">Earlier table-style price sheet · Retired</summary>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">Earlier table-style sheet, A3 print, kept for reference only. Its prices are superseded by the table above, including the adult T-shirt at $25.</p>
        <div className="mt-5 max-w-md"><PlanZoomFrame label="Merch Mart price sheet"><img src={merchMartPrices.url} alt="San Juan Bowl Merch Mart suggested price sheet" className="h-auto w-full" /></PlanZoomFrame></div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button asChild><a href={MERCH_MART_CANVA} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Live Canva file</a></Button>
          <Button asChild variant="outline"><a href={merchMartPrices.url} download="sjb-merch-mart-prices.png"><Download aria-hidden />PNG preview</a></Button>
        </div>
      </details>
    </section>
    {isAdmin && <details className="mt-12 border-t border-border pt-5"><summary className="cursor-pointer font-semibold">Earlier shirt comps · Admin only</summary><SjbShirtsAdminPage /></details>}
  </main>;
}

function SjbShirtsAdminPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold text-foreground">San Juan Bowl marketing T-shirts</h1>
      <CompNote />
      <SjbShirtPhotos />
    </main>
  );
}
