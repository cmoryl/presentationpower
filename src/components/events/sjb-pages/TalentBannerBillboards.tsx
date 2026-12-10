import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useSjbShare } from "@/components/events/SjbShare";
import { SJB_TALENT_BANNER, SJB_TALENT_BANNER_RELEASE, SJB_TALENT_BANNER_FOLDER } from "@/lib/sjb-talent-banner";
import { useCanvaSynced } from "@/lib/use-canva-sync";
import { SjbNotForRelease } from "./SjbNotForRelease";

export interface TalentBannerBillboardsProps {
  language: string;
  /** Which formats to show. The billboards page shows only the billboard sizes; the socials page shows the whole set. */
  kind?: "all" | "social" | "billboard";
}

export function TalentBannerBillboards({ language, kind = "all" }: TalentBannerBillboardsProps) {
  const share = useSjbShare();
  const synced = useCanvaSynced();
  const boards = SJB_TALENT_BANNER.filter((board) => language === "all" || board.lang === language).filter((board) => kind === "all" || board.kind === kind);
  const formats = kind === "billboard"
    ? "the wide and compact billboard sizes, each its own Canva file"
    : kind === "social"
      ? "the square, feed, story and link-post sizes, each its own Canva file"
      : "the original square plus feed, story, link-post and two billboard sizes, each its own Canva file";
  return <section id="talent-banner" aria-labelledby="talent-banner-heading" className="scroll-mt-48 space-y-6">
    <div className="space-y-2">
      <SjbNotForRelease label={SJB_TALENT_BANNER_RELEASE.label} />
      <h2 id="talent-banner-heading" className="text-xl font-semibold">El Gran Combo + Myke Towers · Talent banner</h2>
      <p className="text-sm text-muted-foreground">TransPerfect’s talent banner in English and Spanish: {formats}. Sizes other than the square were adapted from it and still need designer review. Digital-display files, not print masters; El Gran Combo and Myke Towers promotional approval remains separate.</p>
      {!share && <Button asChild variant="outline" size="sm"><a href={SJB_TALENT_BANNER_FOLDER} target="_blank" rel="noopener noreferrer"><ExternalLink className="size-4" />Open the Canva folder</a></Button>}
    </div>
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{boards.map((board) => {
      const image = synced(board.id, board.image);
      return <figure key={board.id} className="space-y-3">
        <Dialog>
          <DialogTrigger asChild><Button variant="ghost" className="relative h-auto w-full overflow-hidden p-0 pt-10 hover:bg-transparent" aria-label={`Enlarge talent banner ${board.w} × ${board.h}`}><img src={image} width={board.w} height={board.h} alt={`El Gran Combo and Myke Towers talent banner · ${board.lang === "en" ? "English" : "Español"} · ${board.w} × ${board.h}`} className="mx-auto h-auto max-h-96 w-auto max-w-full rounded-sm border border-border" /><SjbNotForRelease variant="overlay" label={SJB_TALENT_BANNER_RELEASE.label} /></Button></DialogTrigger>
          <DialogContent className="max-w-[min(96vw,1800px)] p-3"><DialogTitle className="text-base font-bold text-destructive">{SJB_TALENT_BANNER_RELEASE.label} · Talent banner · {board.w.toLocaleString()} × {board.h}</DialogTitle><img src={image} alt="Talent banner enlarged" className="max-h-[85vh] w-full object-contain" /></DialogContent>
        </Dialog>
        <figcaption className="flex flex-wrap items-center gap-2 text-sm">
          <span className="mr-auto"><strong>{board.label}</strong><span className="block text-xs text-muted-foreground">{board.lang === "en" ? "English" : "Español"} · {board.w.toLocaleString()} × {board.h}{board.original ? " · Original" : " · Adapted"}</span></span>
          <Button asChild variant="outline" size="sm"><a href={image} download={board.download}><Download className="size-4" />PNG</a></Button>
          {!share && <Button asChild variant="ghost" size="sm"><a href={board.edit} target="_blank" rel="noopener noreferrer"><ExternalLink className="size-4" />Canva</a></Button>}
        </figcaption>
      </figure>;
    })}</div>
  </section>;
}
