import { Download } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_MARKETING_IMAGES, SJB_MARKETING_STADIUM } from "@/lib/sjb-marketing-images";
import { SJB_MYKE_TOWERS_SOURCE_PHOTOS } from "@/lib/sjb-myke-towers";
import { ProductionVisuals } from "./ProductionVisuals";

export function MarketingImages() {
  return (
    <section id="bowl-marketing-images" aria-labelledby="bowl-marketing-images-heading" className="scroll-mt-48 border-t border-border pt-6 text-foreground" data-export-ignore="true">
      <h2 id="bowl-marketing-images-heading" className="text-2xl font-semibold">Marketing images · Designer originals</h2>
      <p className="mt-2 text-sm text-muted-foreground">Six supplied Shutterstock images, licensed for San Juan Bowl marketing use as confirmed by the user. Original JPGs are unchanged; these are stock images, not photographs of Bowl participants.</p>
      <p className="mt-2 text-sm text-muted-foreground">Tier 3 · Campaign imagery. Finished designs still require TransPerfect’s authorship or sign-off; image licensing does not imply campaign approval.</p>
      <ProductionVisuals visuals={SJB_MARKETING_IMAGES} />
      <div className="mt-6 border-t border-border pt-6">
        <h3 className="text-xl font-semibold">Myke Towers · Halftime campaign</h3>
        <p className="mt-2 text-sm text-muted-foreground">TransPerfect supplied the performer photographs on December 8 and December 9, 2026. Both originals are unchanged: the newest is 1280 × 1920 and the earlier is 800 × 1128, retained for coordinated halftime billboards and new campaign artwork.</p>
        <p className="mt-2 text-sm text-muted-foreground">Performance time, duration, set list and promotional approval are not recorded. These source photographs do not establish approval of a finished promotion.</p>
        <ProductionVisuals visuals={SJB_MYKE_TOWERS_SOURCE_PHOTOS} />
      </div>
      <div className="mt-6 border-t border-border pt-6">
        <h3 className="text-xl font-semibold">Stadium background</h3>
        <p className="mt-2 text-sm text-muted-foreground">Supplied reusable campaign artwork. The 300 DPI PNG preserves all 1440 × 1920 pixels, giving a print size of 4.8 × 6.4 inches at 300 DPI. Larger placements reduce effective resolution; no extra detail has been generated.</p>
        <p className="mt-2 text-sm text-muted-foreground">The uploaded file contains WebP image data despite its .png filename and has no DPI setting. Its unchanged original is also available, with the correct .webp extension.</p>
        <ProductionVisuals visuals={[SJB_MARKETING_STADIUM]} />
        <Button asChild variant="outline" size="sm" className="mt-3"><a href={SJB_MARKETING_STADIUM.original} download={SJB_MARKETING_STADIUM.originalDownload}><Download aria-hidden />Unchanged original · WebP</a></Button>
      </div>
    </section>
  );
}