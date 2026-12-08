import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { SjbShell } from "@/components/events/SjbShare";
import { useSjbIsAdmin } from "@/components/events/SjbPrivateAssets";
import { useSessionUser } from "@/hooks/use-session-user";
import { SJB_WORKSTREAMS } from "@/lib/sjb-workstreams";
import { SJB_PRODUCTION_VISUALS } from "@/lib/sjb-production-visuals";
import { SJB_CREATOR_ZONE_DEMOS } from "@/lib/sjb-creator-zone-demos";
import { ProductionVisuals } from "./ProductionVisuals";
import { CreatorZoneKits } from "./CreatorZoneKits";
import { SjbArtworkStatus } from "./SjbArtworkStatus";

/** Production-only page for the social media influencer (Creator Zone) concepts. */
export function CreatorZonePage() {
  const isAdmin = useSjbIsAdmin();
  const userId = useSessionUser();
  const hash = useRouterState({ select: (state) => state.location.hash });
  useEffect(() => {
    if (!userId || !hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }));
    return () => cancelAnimationFrame(frame);
  }, [userId, hash]);
  if (!userId) return null;
  const work = SJB_WORKSTREAMS.find((entry) => entry.id === "creator-zone");
  const visuals = SJB_PRODUCTION_VISUALS.find((entry) => entry.workstreamId === "creator-zone");
  return (
    <SjbShell>
      <main className="mx-auto max-w-6xl px-6 py-10 text-foreground">
        <p className="text-sm font-medium text-muted-foreground">Production · Internal</p>
        <h1 className="mt-1 text-3xl font-semibold">Creator Zone · Social media influencer concepts</h1>
        <p className="mt-2 text-sm text-muted-foreground">Concept designs for the influencer area, kept separate from the production register. Not approved artwork and not on public pages.</p>
        <Button asChild variant="outline" size="sm" className="mt-4"><a href="/events/san-juan-bowl/production">Back to the production register</a></Button>
        {work && <article id="creator-zone" className="mt-8 scroll-mt-48 border-t border-border pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-semibold">{work.name}</h2>
            <div className="flex flex-wrap items-center gap-2"><SjbArtworkStatus status={work.status} /><time className="text-sm text-muted-foreground" dateTime={work.updated}>{work.updated}</time></div>
          </div>
          <p className="mt-2 break-words text-sm text-muted-foreground">{work.liveFile.label}</p>
          {work.liveFile.url && <Button asChild variant="outline" size="sm" className="mt-2"><a href={work.liveFile.url} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open live file</a></Button>}
          {work.links?.length ? <div className="mt-3 flex flex-wrap gap-2">{work.links.filter((l) => l.url !== "#creator-zone-references").map((link) => <Button key={link.url} asChild variant="outline" size="sm"><a href={link.url} {...(link.url.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}><ExternalLink aria-hidden />{link.label}</a></Button>)}</div> : null}
          {isAdmin ? <>
            <ProductionVisuals visuals={visuals?.visuals ?? []} missing={visuals?.missing ?? null} />
            <section id="creator-zone-demos" aria-labelledby="creator-zone-demos-heading" className="mt-8 scroll-mt-48 border-t border-border pt-6">
              <p className="mb-3 border-l-4 border-primary pl-3 text-sm font-semibold">DEMO REFERENCES · NOT INSTALLATION PHOTOS OR APPROVED MASTERS</p>
              <h3 id="creator-zone-demos-heading" className="text-2xl font-semibold">Creator Zone · Wall, backdrop &amp; scene demos</h3>
              <p className="mt-2 text-sm text-muted-foreground">Existing Canva concepts for future reference, captured December 4, 2026. These are artwork demos, not photographs of a built area; vendor sizes and designer sign-off remain pending.</p>
              {SJB_CREATOR_ZONE_DEMOS.map((group) => <div key={group.id} className="mt-6"><h4 className="text-lg font-semibold">{group.title}</h4><ProductionVisuals visuals={group.visuals} layout="wide" /></div>)}
            </section>
            <CreatorZoneKits />
          </> : <p className="mt-4 text-sm text-muted-foreground">Concept previews and kits are visible to admins only.</p>}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {([["Specifications", work.specs], ["Designer direction", work.direction], ["Open items", work.open]] as const).map(([title, items]) => items.length ? <div key={title}><h3 className="text-sm font-semibold">{title}</h3><ul className="mt-2 list-disc space-y-2 pl-4 text-sm text-muted-foreground">{items.map((item) => <li key={item} className="break-words">{item}</li>)}</ul></div> : null)}
          </div>
        </article>}
      </main>
    </SjbShell>
  );
}
