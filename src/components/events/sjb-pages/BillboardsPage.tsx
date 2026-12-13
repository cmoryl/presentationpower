import { useFollowSjbLang, sjbLanguageFirst } from "@/lib/sjb-language";
import { useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import { SjbShareLinkButton, SjbShell } from "@/components/events/SjbShare";
import { Button } from "@/design-system/element";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SJB_BILLBOARD_RESEARCH } from "@/lib/sjb-billboards";
import { SJB_BILLBOARD_BANNERS } from "@/lib/sjb-billboard-banners";
import { useCanvaSynced } from "@/lib/use-canva-sync";
import { SJB_SELECTED_BILLBOARDS, selectedBillboardArtwork, selectedBillboardScene } from "@/lib/sjb-selected-billboards";
import { TeamBillboards } from "./TeamBillboards";
import { SJB_TALENT_BANNER } from "@/lib/sjb-talent-banner";
import { SJB_ENTERTAINMENT_BANNER } from "@/lib/sjb-entertainment-banner";
import { SJB_TEAM_BILLBOARDS } from "@/lib/sjb-team-billboards";
import { SJB_RELEASE_SETS, SJB_RELEASE_ALL } from "@/lib/sjb-release-sets";
import { TalentBannerBillboards } from "./TalentBannerBillboards";
import { SJB_BILLBOARD_SECTION_DATES, sjbLatestFirst } from "@/lib/sjb-latest-first";

const SIZES = [[840, 400], [840, 720], [1472, 1280], [1728, 512]] as const;
const JUMPS = [["full-sets", "Full sets"], ["team-matchup-stacked", "Matchup"], ["talent-banner", "Talent"], ["team-billboards", "Teams"], ["selected-billboards", "Selected"], ["billboard-looks", "Looks"], ["roadside", "Roadside"]] as const;
const wide = (rows: readonly { kind: string; image: string }[]) => rows.find(row => row.kind === "billboard")?.image;

export function BillboardsPage() {
  const [lang, setLang] = useState("all");
  const siteLang = useFollowSjbLang(() => {});
  const [tod, setTod] = useState<"day" | "dusk">("day");
  const synced = useCanvaSynced(SJB_SELECTED_BILLBOARDS.map(board => board.id));
  const art = (id: string) => synced(id, selectedBillboardArtwork(id));
  const boards = sjbLanguageFirst(SJB_SELECTED_BILLBOARDS.filter(b => lang === "all" || b.lang === lang), siteLang, b => (b.lang === "es" ? "es" : "en"));
  // Set previews come from the same saved artwork each section shows below, in the chosen language first.
  const previewLang: "en" | "es" = lang === "all" ? siteLang : lang === "es" ? "es" : "en";
  const prefer = <T extends { lang: "en" | "es" }>(rows: readonly T[]) => sjbLanguageFirst(rows, previewLang, row => row.lang);
  const first = boards[0] ?? SJB_SELECTED_BILLBOARDS[0];
  const preview: Record<string, string | undefined> = { talent: wide(prefer(SJB_TALENT_BANNER)), matchup: wide(prefer(SJB_ENTERTAINMENT_BANNER)), teams: prefer(SJB_TEAM_BILLBOARDS)[0]?.image, selected: first && art(first.id), looks: prefer(SJB_BILLBOARD_BANNERS)[0]?.image };
  return <SjbShell>
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-6 sm:px-6">
      <header className="border-b border-border pb-5" data-billboards-header>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">Out-of-home · Digital display files</p>
            <h1 className="sr-only">San Juan Bowl digital billboards: four screen sizes, ready for outlets</h1>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">Selected campaign artwork for digital displays. These are screen files, not print masters.</p>
          </div>
          <ul aria-label="Screen sizes" className="flex flex-wrap items-end gap-x-5 gap-y-3">
            {SIZES.map(([w, h]) => <li key={`${w}x${h}`} className="flex flex-col items-start gap-1.5">
              <span aria-hidden className="block rounded-[2px] border-2 border-[var(--sjb-navy)] bg-[var(--sjb-gold)]" style={{ width: w / 18, height: h / 18 }} />
              <span className="text-xs font-semibold tabular-nums">{w.toLocaleString()} × {h.toLocaleString()}</span>
            </li>)}
          </ul>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <nav aria-label="On this page" className="mr-auto flex flex-wrap gap-2">
            {JUMPS.map(([id, label]) => <a key={id} href={`#${id}`} className="rounded-sm border border-border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none">{label}</a>)}
          </nav>
          <Toggle label="Language" value={lang} onChange={setLang} options={[["all", "All"], ["en", "English"], ["es", "Español"]]} />
          <SjbShareLinkButton />
        </div>
      </header>
      <section id="full-sets" aria-labelledby="bb-sets" className="scroll-mt-48 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="bb-sets" className="sjb-team-display text-3xl">Full sets for outlets</h2>
            <p className="mt-1 max-w-3xl text-sm text-muted-foreground">One ZIP per set, every size inside, sorted into English / Español and Social, Billboards and Ticketera folders, with a list of sizes and Canva links.</p>
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SJB_RELEASE_SETS.map(set => <li key={set.id} className="group flex flex-col overflow-hidden rounded-md border border-border bg-card transition-shadow hover:shadow-lg motion-reduce:transition-none">
            <div className="relative aspect-[16/7] overflow-hidden bg-[var(--sjb-navy)]">
              {preview[set.id] && <img src={preview[set.id]} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />}
              <span className={`absolute left-2 top-2 rounded-sm px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${set.forRelease ? "bg-primary text-primary-foreground" : "bg-destructive text-destructive-foreground"}`}>{set.forRelease ? "Released" : "Not for release"}</span>
              <span className="absolute bottom-2 right-2 rounded-sm bg-[var(--sjb-navy)] px-2 py-0.5 text-[11px] font-bold text-white">{set.files} files</span>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-4">
              <p className="font-semibold leading-snug">{set.title}{set.note && <span className="mt-1 block text-xs font-normal text-muted-foreground">{set.note}</span>}</p>
              <Button asChild variant="outline" size="sm" className="mt-auto min-h-11 w-full"><a href={set.url} download><Download className="size-4" />Download ZIP</a></Button>
            </div>
          </li>)}
          <li className="sjb-team-dark flex flex-col justify-between gap-4 rounded-md border-l-4 border-primary p-5">
            <div>
              <p className="sjb-team-eyebrow">Everything in one download</p>
              <p className="sjb-team-display mt-2 text-6xl text-[var(--sjb-gold)]">{SJB_RELEASE_ALL.files}<span className="ml-2 text-2xl text-foreground">files</span></p>
              <p className="mt-2 text-sm text-muted-foreground">All {SJB_RELEASE_SETS.length} sets above in a single ZIP.</p>
            </div>
            <Button asChild size="sm" className="min-h-11 w-full"><a href={SJB_RELEASE_ALL.url} download><Download className="size-4" />Download all</a></Button>
          </li>
        </ul>
      </section>
      {sjbLatestFirst(Object.entries(SJB_BILLBOARD_SECTION_DATES).map(([id, updated]) => ({ id, updated }))).map(({ id }) => <div key={id}>{
        id === "team" ? <TeamBillboards language={lang} />
        : id === "talent" ? <TalentBannerBillboards language={lang} kind="billboard" />
        : id === "entertainment" ? <TalentBannerBillboards language={lang} kind="billboard" set="entertainment" />
        : id === "matchup" ? <div className="space-y-12"><TalentBannerBillboards language={lang} kind="billboard" set="matchup-stacked" /><TalentBannerBillboards language={lang} kind="billboard" set="matchup-side" /></div>
        : id === "selected" ? <>
      <section id="selected-billboards" aria-labelledby="bb-boards" className="scroll-mt-48 space-y-6">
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
      <section id="billboard-looks" aria-labelledby="bb-banners" className="scroll-mt-48 space-y-6">
        <h2 id="bb-banners" className="text-xl font-semibold">Digital billboard banners</h2>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {sjbLanguageFirst(SJB_BILLBOARD_BANNERS.filter(b => lang === "all" || b.lang === lang), siteLang, b => (b.lang === "es" ? "es" : "en")).map(b => <figure key={b.id} className="space-y-3">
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
      <section id="roadside" aria-labelledby="bb-scene" className="scroll-mt-48 space-y-4">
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
