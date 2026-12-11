import { useState } from "react";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { SjbLink, SjbShareLinkButton, SjbShell } from "@/components/events/SjbShare";
import { Button } from "@/design-system/element";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SJB_BILLBOARD_RESEARCH } from "@/lib/sjb-billboards";
import { SJB_BILLBOARD_BANNERS } from "@/lib/sjb-billboard-banners";
import { useCanvaSynced } from "@/lib/use-canva-sync";
import { SJB_SELECTED_BILLBOARDS, selectedBillboardArtwork, selectedBillboardScene } from "@/lib/sjb-selected-billboards";
import { TeamBillboards } from "./TeamBillboards";
import { SJB_RELEASE_SETS, SJB_RELEASE_ALL } from "@/lib/sjb-release-sets";
import { TalentBannerBillboards } from "./TalentBannerBillboards";
import { SJB_BILLBOARD_SECTION_DATES, sjbLatestFirst } from "@/lib/sjb-latest-first";

export function BillboardsPage() {
  const [lang, setLang] = useState("all");
  const [tod, setTod] = useState<"day" | "dusk">("day");
  const synced = useCanvaSynced(SJB_SELECTED_BILLBOARDS.map(board => board.id));
  const art = (id: string) => synced(id, selectedBillboardArtwork(id));
  const boards = SJB_SELECTED_BILLBOARDS.filter(b => lang === "all" || b.lang === lang);
  return <SjbShell>
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-6 sm:px-6">
      <header className="space-y-3">
        <SjbLink page="event" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />San Juan Bowl</SjbLink>
        <h1 className="text-3xl font-semibold leading-tight">San Juan Bowl digital billboards</h1>
        <p className="text-sm text-muted-foreground">Selected campaign artwork · 840 × 400, 840 × 720, 1,472 × 1,280 and 1,728 × 512 · digital-display files, not print masters.</p>
        <SjbShareLinkButton />
      </header>
      <section id="full-sets" aria-labelledby="bb-sets" className="scroll-mt-48 space-y-3">
        <h2 id="bb-sets" className="text-xl font-semibold">Full sets for outlets</h2>
        <p className="text-sm text-muted-foreground">Each ZIP holds every size of a set, sorted into English / Español and Social, Billboards and Ticketera folders, with a list of sizes and Canva links.</p>
        <ul className="divide-y rounded-md border">{SJB_RELEASE_SETS.map(set => <li key={set.id} className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm">
          <span className="mr-auto"><strong>{set.title}</strong><span className="block text-xs text-muted-foreground">{set.files} files{set.note ? ` · ${set.note}` : ""}</span></span>
          {!set.forRelease && <span className="rounded-sm bg-destructive px-2 py-0.5 text-xs font-bold text-destructive-foreground">Not for release</span>}
          <Button asChild variant="outline" size="sm"><a href={set.url} download><Download className="size-4" />Download ZIP</a></Button>
        </li>)}
          <li className="flex flex-wrap items-center gap-3 bg-muted/40 px-4 py-3 text-sm"><span className="mr-auto"><strong>{SJB_RELEASE_ALL.title}</strong><span className="block text-xs text-muted-foreground">{SJB_RELEASE_ALL.files} files</span></span><Button asChild size="sm"><a href={SJB_RELEASE_ALL.url} download><Download className="size-4" />Download all</a></Button></li>
        </ul>
      </section>
      <section aria-labelledby="bb-controls" className="flex flex-wrap items-center gap-4">
        <h2 id="bb-controls" className="sr-only">View options</h2>
        <Toggle label="Language" value={lang} onChange={setLang} options={[["all", "All"], ["en", "English"], ["es", "Español"]]} />
      </section>
      {sjbLatestFirst(Object.entries(SJB_BILLBOARD_SECTION_DATES).map(([id, updated]) => ({ id, updated }))).map(({ id }) => <div key={id}>{
        id === "team" ? <TeamBillboards language={lang} />
        : id === "talent" ? <TalentBannerBillboards language={lang} kind="billboard" />
        : id === "entertainment" ? <TalentBannerBillboards language={lang} kind="billboard" set="entertainment" />
        : id === "matchup" ? <div className="space-y-12"><TalentBannerBillboards language={lang} kind="billboard" set="matchup-stacked" /><TalentBannerBillboards language={lang} kind="billboard" set="matchup-side" /></div>
        : id === "selected" ? <>
      <section aria-labelledby="bb-boards" className="space-y-6">
        <h2 id="bb-boards" className="text-xl font-semibold">Selected billboards</h2>
        <div className="grid gap-x-8 gap-y-10 lg:grid-cols-2">
          {boards.map(b => <figure key={b.id} className="space-y-3">
            <Dialog>
              <DialogTrigger asChild><Button variant="ghost" className="h-auto w-full p-0 hover:bg-transparent" aria-label={`Enlarge ${b.label} ${b.w} ${b.lang}`}><img src={art(b.id)} width={b.w} height={b.h} alt={`${b.label} · ${b.lang === "en" ? "English" : "Español"} · ${b.w} × ${b.h}`} className="h-auto w-full rounded-sm border border-border" /></Button></DialogTrigger>
              <DialogContent className="max-w-[min(96vw,1800px)] p-3"><DialogTitle className="text-sm">{b.label} · {b.w.toLocaleString()} × {b.h}</DialogTitle><img src={art(b.id)} alt={b.label} className="max-h-[85vh] w-full object-contain" /></DialogContent>
            </Dialog>
            <figcaption className="flex flex-wrap items-center gap-2 text-sm">
              <span className="mr-auto"><strong>{b.label}</strong><span className="block text-xs text-muted-foreground">{b.lang === "en" ? "English" : "Español"} · {b.w.toLocaleString()} × {b.h}</span></span>
              <Button asChild variant="outline" size="sm"><a href={art(b.id)} download><Download className="size-4" />PNG</a></Button>
              <Button asChild variant="ghost" size="sm"><a href={b.edit} target="_blank" rel="noreferrer"><ExternalLink className="size-4" />Canva</a></Button>
            </figcaption>
          </figure>)}
        </div>
      </section>
        </> : <>
      <section aria-labelledby="bb-banners" className="space-y-6">
        <h2 id="bb-banners" className="text-xl font-semibold">Digital billboard banners</h2>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {SJB_BILLBOARD_BANNERS.filter(b => lang === "all" || b.lang === lang).map(b => <figure key={b.id} className="space-y-3">
            <Dialog>
              <DialogTrigger asChild><Button variant="ghost" className="h-auto w-full p-0 hover:bg-transparent" aria-label={`Enlarge banner ${b.w} × ${b.h} ${b.lang}`}><img src={b.image} width={b.w} height={b.h} alt={b.alt} className="h-auto w-full rounded-sm border border-border" /></Button></DialogTrigger>
              <DialogContent className="max-w-[min(96vw,1600px)] p-3"><DialogTitle className="text-sm">{b.look} · {b.w.toLocaleString()} × {b.h.toLocaleString()}</DialogTitle><img src={b.image} alt={b.alt} className="max-h-[85vh] w-full object-contain" /></DialogContent>
            </Dialog>
            <figcaption className="flex flex-wrap items-center gap-2 text-sm">
              <span className="mr-auto"><strong>{b.look}</strong><span className="block text-xs text-muted-foreground">{b.lang === "en" ? "English" : "Español"} · {b.w.toLocaleString()} × {b.h.toLocaleString()}</span></span>
              <Button asChild variant="outline" size="sm"><a href={b.image} download={b.download}><Download className="size-4" />PNG</a></Button>
              <Button asChild variant="ghost" size="sm"><a href={b.edit} target="_blank" rel="noreferrer"><ExternalLink className="size-4" />Canva</a></Button>
            </figcaption>
          </figure>)}
        </div>
      </section>
        </>}</div>)}
      <section aria-labelledby="bb-scene" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4"><h2 id="bb-scene" className="text-xl font-semibold">Roadside examples</h2><Toggle label="Scene light" value={tod} onChange={v => setTod(v === "dusk" ? "dusk" : "day")} options={[["day", "Day"], ["dusk", "Dusk"]]} /></div>
        <p className="text-sm text-muted-foreground">Illustrative generated scenes, not actual billboard locations. Screens show the selected Canva artwork.</p>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{boards.map(b => <figure key={b.id} className="space-y-2">
          <Dialog><DialogTrigger asChild><Button variant="ghost" className="h-auto w-full p-0 hover:bg-transparent" aria-label={`View ${b.label} ${b.w} ${b.lang} mockup larger`}><img src={selectedBillboardScene(b.id, tod)} alt={`${b.label} roadside example`} className="h-auto w-full rounded-md" /></Button></DialogTrigger><DialogContent className="max-w-[min(96vw,1600px)] p-3"><DialogTitle className="text-sm">{b.label} · {b.lang === "en" ? "English" : "Español"} · illustrative mockup</DialogTitle><img src={selectedBillboardScene(b.id, tod)} alt={`${b.label} enlarged roadside example`} className="max-h-[85vh] w-full object-contain" /></DialogContent></Dialog>
          <figcaption className="text-xs text-muted-foreground">{b.label} · {b.w.toLocaleString()} × {b.h} · {b.lang === "en" ? "English" : "Español"}</figcaption>
        </figure>)}</div>
      </section>
        <section aria-labelledby="bb-research" className="space-y-4">
          <div>
            <h2 id="bb-research" className="text-xl font-semibold">Why it's built this way</h2>
            <p className="text-sm text-muted-foreground">Out-of-home design guidance from industry and transport sources.</p>
          </div>
          <ol className="grid gap-x-8 gap-y-5 md:grid-cols-2">
            {SJB_BILLBOARD_RESEARCH.map((r, i) => (
              <li key={r.rule} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-primary text-xs font-semibold text-primary-foreground">{i + 1}</span>
                <div className="space-y-1">
                  <p className="font-semibold leading-tight">{r.rule}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{r.detail}</p>
                  <a href={r.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium underline">
                    {r.source} <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </section>
    </div>
  </SjbShell>;
}

function Toggle({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap items-center gap-1 rounded-md border border-border p-1">
    <span className="px-2 text-xs font-medium text-muted-foreground">{label}</span>
    {options.map(([v, l]) => <Button key={v} role="radio" aria-checked={value === v} onClick={() => onChange(v)} variant={value === v ? "default" : "ghost"} size="sm">{l}</Button>)}
  </div>;
}
