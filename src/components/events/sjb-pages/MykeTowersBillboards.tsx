import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useSjbShare } from "@/components/events/SjbShare";
import { SJB_MYKE_TOWERS_BILLBOARDS, SJB_MYKE_TOWERS_RELEASE } from "@/lib/sjb-myke-towers";
import { useCanvaSynced } from "@/lib/use-canva-sync";
import { SjbNotForRelease } from "./SjbNotForRelease";

export interface MykeTowersBillboardsProps {
  language: string;
}

export function MykeTowersBillboards({ language }: MykeTowersBillboardsProps) {
  const share = useSjbShare();
  const boards = SJB_MYKE_TOWERS_BILLBOARDS.filter((board) => language === "all" || board.lang === language);
  const synced = useCanvaSynced(boards.map(board => board.id));
  return <section id="myke-towers-billboards" aria-labelledby="myke-billboards-heading" className="scroll-mt-48 space-y-6">
    <div className="space-y-2">
      <SjbNotForRelease label={SJB_MYKE_TOWERS_RELEASE.label} />
      <h2 id="myke-billboards-heading" className="text-xl font-semibold">Myke Towers · Halftime set</h2>
      <p className="text-sm text-muted-foreground">TransPerfect’s halftime template look in six sizes, English and Spanish: square, feed, story, widescreen and two billboard sizes. Each one is its own Canva file. Digital-display files, not print masters; promotional approval remains separate.</p>
    </div>
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{boards.map((board) => {
      const image = synced(board.id, board.image);
      return <figure key={board.id} className="space-y-3">
        <Dialog>
          <DialogTrigger asChild><Button variant="ghost" className="relative h-auto w-full overflow-hidden p-0 pt-10 hover:bg-transparent" aria-label={`Enlarge Myke Towers ${board.lang} ${board.w} billboard`}><img src={image} width={board.w} height={board.h} alt={`Myke Towers · ${board.lang === "en" ? "English halftime" : "Español · show de medio tiempo"} · ${board.w} × ${board.h}`} className="mx-auto h-auto max-h-96 w-auto max-w-full rounded-sm border border-border" /><SjbNotForRelease variant="overlay" label={SJB_MYKE_TOWERS_RELEASE.label} /></Button></DialogTrigger>
          <DialogContent className="max-w-[min(96vw,1800px)] p-3"><DialogTitle className="text-base font-bold text-destructive">{SJB_MYKE_TOWERS_RELEASE.label} · Myke Towers · {board.lang === "en" ? "English" : "Español"} · {board.w.toLocaleString()} × {board.h}</DialogTitle><img src={image} alt={`Myke Towers ${board.lang} enlarged billboard`} className="max-h-[85vh] w-full object-contain" /></DialogContent>
        </Dialog>
        <figcaption className="flex flex-wrap items-center gap-2 text-sm">
          <span className="mr-auto"><strong>{board.label}</strong><span className="block text-xs text-muted-foreground">{board.lang === "en" ? "English" : "Español"} · {board.w.toLocaleString()} × {board.h}</span></span>
          <Button asChild variant="outline" size="sm"><a href={image} download={board.download}><Download className="size-4" />PNG</a></Button>
          {!share && <Button asChild variant="ghost" size="sm"><a href={board.edit} target="_blank" rel="noopener noreferrer"><ExternalLink className="size-4" />Canva</a></Button>}
        </figcaption>
      </figure>;
    })}</div>
  </section>;
}
