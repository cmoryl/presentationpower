import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { useQuery } from "@tanstack/react-query";
import { getSjbCredentialFiles } from "@/lib/sjb-credential-files.functions";
import { SJB_ATTENDEE_BADGE_FILES, SJB_CREDENTIAL_BADGES, SJB_CREDENTIAL_CANVA_URL, SJB_CREDENTIAL_INFLUENCER_FIELD_ACCESS, SJB_CREDENTIAL_INFLUENCER_ZONE, SJB_CREDENTIAL_PRINT_PACKAGE_KEY } from "@/lib/sjb-credential-badges";
import { SjbShirtPhotos } from "./SjbShirtPhotos";
import { SjbLanyards } from "@/components/events/SjbLanyards";
import { SJB_BADGE_SIZE } from "@/lib/sjb-merch-comps";
import { SJB_APPROVED_SHIRT } from "@/lib/sjb-approved-shirt";
import { useSjbIsAdmin } from "@/components/events/SjbPrivateAssets";
import { PlanZoomFrame } from "@/components/events/PlanZoomFrame";

function CompNote() {
  return <p className="mt-2 max-w-3xl text-sm text-muted-foreground">These are <strong>comps</strong> — design directions to choose finals from, not print-ready files. Names are samples; every date, venue and matchup comes from the announced event facts.</p>;
}

export function SjbBadgesPage() {
  const isAdmin = useSjbIsAdmin();
  return isAdmin ? <SjbBadgesAdminPage /> : <main className="mx-auto max-w-6xl px-6 py-10 text-foreground"><h1 className="text-3xl font-semibold">San Juan Bowl badges &amp; credentials</h1><p className="mt-3 text-sm text-muted-foreground">Credential artwork and downloads are restricted to admins.</p></main>;
}

function SjbBadgesAdminPage() {
  const { data } = useQuery({ queryKey: ["sjb-credential-files"], queryFn: () => getSjbCredentialFiles(), staleTime: 20 * 60 * 1000 });
  const u = (key: string) => data?.urls[key];
  const front = u(SJB_ATTENDEE_BADGE_FILES.png), jpg = u(SJB_ATTENDEE_BADGE_FILES.jpg);
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold text-foreground">San Juan Bowl badges & credentials</h1>
      <p className="mt-2 text-sm font-medium text-foreground">Admin only. These files are kept in private storage and are never public downloads; links expire after 30 minutes.</p>
      <p className="mt-2 max-w-3xl text-sm text-muted-foreground">The badge in use is the <strong>working final</strong> in Canva: one design printed on both sides. The pictures and the PNG/JPG downloads are exports of that design — proofs, not a vector print master.</p>
      <p className="mt-1 text-sm text-muted-foreground">Size: {SJB_BADGE_SIZE.trimW} × {SJB_BADGE_SIZE.trimH} in plastic badge with dual hanging slots (same stock as NEXT), {SJB_BADGE_SIZE.bleed} in bleed. Printed double-sided with the same design.</p>
      <section aria-labelledby="badge-live" className="mt-8">
        <h2 id="badge-live" className="text-xl font-semibold text-foreground">Working final badge</h2>
        <p className="text-sm text-muted-foreground">The badge as it stands in Canva. One design printed on both sides. PNG/JPG files are 1536 × 2304 px; edit the design in Canva.</p>
        <div className="mt-4 grid max-w-xl grid-cols-2 gap-6">
          <figure><img src={front} alt="Bowl badge front: shield logo over a lit stadium, December 16, 2026 at Hiram Bithorn Stadium" className="w-full rounded-md shadow-sm" /><figcaption className="mt-2 text-sm text-muted-foreground">Front</figcaption></figure>
          <figure><img src={front} alt="Bowl badge back: same design as the front, printed on both sides" className="w-full rounded-md shadow-sm" /><figcaption className="mt-2 text-sm text-muted-foreground">Back (same design)</figcaption></figure>
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-sm font-medium"><a href={front} download="san-juan-bowl-badge.png" className="text-primary underline">Download PNG</a><a href={jpg} download="san-juan-bowl-badge.jpg" className="text-primary underline">Download JPG</a></div>
        <a href="https://www.canva.com/design/DAHa0AG00r0/23QlIdva1RcuPop2ZHjfxA/edit" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-medium text-primary underline">Open in Canva</a>
      </section>
      <section aria-labelledby="bowl-credentials" className="mt-12">
        <h2 id="bowl-credentials" className="text-xl font-semibold text-foreground">Credential badges</h2>
        <p className="mt-2 text-sm text-muted-foreground">Eleven credential designs and the shared credential terms back, exported directly from Canva. PNG downloads are artwork proofs, not vector print masters.</p>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground"><strong>{SJB_CREDENTIAL_INFLUENCER_ZONE.id} = {SJB_CREDENTIAL_INFLUENCER_ZONE.label}.</strong> This zone appears on every credential. On Social, I is the only filled access-zone letter; on every other role it remains unhighlighted. The shared back says “{SJB_CREDENTIAL_INFLUENCER_FIELD_ACCESS}”.</p>
        <Button asChild variant="outline" size="sm" className="mt-3"><a href={SJB_CREDENTIAL_CANVA_URL} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open credentials in Canva</a></Button>
        <div className="mt-3"><Button asChild size="sm"><a href={u(SJB_CREDENTIAL_PRINT_PACKAGE_KEY)} download="SJB-Credentials-Print-Ready-dec08.zip"><Download aria-hidden />Download printer package (ZIP)</a></Button><p className="mt-1 text-sm text-muted-foreground">11 credentials, front + back PDFs, 0.125 in bleed, crop marks. Rebuilt Dec 8 from the live Canva file.</p></div>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SJB_CREDENTIAL_BADGES.map((badge) => (
            <li key={badge.page} className="rounded-md border border-border bg-background p-4">
              <img src={u(badge.key)} alt={`San Juan Bowl ${badge.label.toLowerCase()} credential — Canva page ${badge.page}`} width={badge.width} height={badge.height} loading="lazy" className="aspect-[2/3] w-full rounded-md object-contain" />
              <h3 className="mt-3 text-base font-semibold text-foreground">{badge.label}</h3>
              <p className="mt-1 text-xs text-muted-foreground">Canva page {badge.page} · {badge.width} × {badge.height} px</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button asChild variant="outline" size="sm"><a href={u(badge.key)} download={badge.download}><Download aria-hidden />PNG</a></Button>
                <Button asChild variant="ghost" size="sm"><a href={SJB_CREDENTIAL_CANVA_URL} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Canva</a></Button>
              </div>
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
    <h1 className="text-3xl font-semibold text-foreground">San Juan Bowl · Approved matchup T-shirt</h1>
    <p className="mt-3 max-w-3xl text-sm text-muted-foreground">{SJB_APPROVED_SHIRT.note}</p>
    <div className="mt-6 max-w-3xl"><PlanZoomFrame label="Approved matchup T-shirt"><img src={SJB_APPROVED_SHIRT.preview} alt="Approved San Juan Bowl matchup T-shirt artwork" className="h-auto w-full" /></PlanZoomFrame></div>
    <Button asChild className="mt-5"><a href={SJB_APPROVED_SHIRT.original} download={SJB_APPROVED_SHIRT.filename}><Download aria-hidden />Original Illustrator file</a></Button>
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
