import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useSjbShare } from "@/components/events/SjbShare";
import { SJB_TEAM_BILLBOARDS } from "@/lib/sjb-team-billboards";
import { sjbLanguageFirst, useSjbLang } from "@/lib/sjb-language";

export interface TeamBillboardsProps {
  language: string;
  excludedUrls?: ReadonlySet<string>;
}

export function TeamBillboards({ language, excludedUrls }: TeamBillboardsProps) {
  const share = useSjbShare();
  const siteLang = useSjbLang();
  const boards = sjbLanguageFirst(SJB_TEAM_BILLBOARDS.filter((board) => !excludedUrls?.has(board.image) && (language === "all" || board.lang === language)), siteLang, board => board.lang);
  return <section id="team-billboards" aria-labelledby="team-billboards-heading" className="scroll-mt-48 space-y-6">
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">New · Teams announced</p>
      <h2 id="team-billboards-heading" className="text-xl font-semibold">Teams announcement billboards</h2>
      <p className="text-sm text-muted-foreground">Tickets-on-sale digital billboards with both team helmets, in four sizes, English and Spanish. Saved Canva exports for digital display, not print masters.</p>
    </div>
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{boards.map((board) => {
      const lang = board.lang === "en" ? "English" : "Español";
      return <figure key={board.key} className="space-y-3">
        <Dialog>
          <DialogTrigger asChild><Button variant="ghost" className="h-auto w-full p-0 hover:bg-transparent" aria-label={`Enlarge teams billboard ${lang} ${board.w} × ${board.h}`}><img src={board.image} width={board.w} height={board.h} loading="lazy" alt={`Teams announcement billboard · ${lang} · ${board.w} × ${board.h}`} className="mx-auto h-auto max-h-96 w-auto max-w-full rounded-sm border border-border" /></Button></DialogTrigger>
          <DialogContent className="max-w-[min(96vw,1800px)] p-3"><DialogTitle className="text-sm">Teams billboard · {lang} · {board.w.toLocaleString()} × {board.h.toLocaleString()}</DialogTitle><img src={board.image} alt={`Teams billboard ${lang} enlarged`} className="max-h-[85vh] w-full object-contain" /></DialogContent>
        </Dialog>
        <figcaption className="flex flex-wrap items-center gap-2 text-sm">
          <span className="mr-auto"><strong>{board.w.toLocaleString()} × {board.h.toLocaleString()}</strong><span className="block text-xs text-muted-foreground">{lang}</span></span>
          <Button asChild variant="outline" size="sm"><a href={board.image} download={board.download}><Download className="size-4" />PNG</a></Button>
          {!share && <Button asChild variant="ghost" size="sm"><a href={board.edit} target="_blank" rel="noopener noreferrer"><ExternalLink className="size-4" />Canva</a></Button>}
        </figcaption>
      </figure>;
    })}</div>
  </section>;
}
