import { SJB_MARKETING_IMAGES } from "@/lib/sjb-marketing-images";
import { ProductionVisuals } from "./ProductionVisuals";

export function MarketingImages() {
  return (
    <section id="bowl-marketing-images" aria-labelledby="bowl-marketing-images-heading" className="scroll-mt-48 border-t border-border pt-6 text-foreground" data-export-ignore="true">
      <h2 id="bowl-marketing-images-heading" className="text-2xl font-semibold">Marketing images · Designer originals</h2>
      <p className="mt-2 text-sm text-muted-foreground">Six supplied Shutterstock images, licensed for San Juan Bowl marketing use as confirmed by the user. Original JPGs are unchanged; these are stock images, not photographs of Bowl participants.</p>
      <p className="mt-2 text-sm text-muted-foreground">Tier 3 · Campaign imagery. Finished designs still require Chris’s authorship or sign-off; image licensing does not imply campaign approval.</p>
      <ProductionVisuals visuals={SJB_MARKETING_IMAGES} />
    </section>
  );
}