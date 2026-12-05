import { Download } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_WORKSTREAMS } from "@/lib/sjb-workstreams";

/** Signed-in production section for the bar-giveaway gift certificate; reads the register entry. */
export function GiftCertificate() {
  const work = SJB_WORKSTREAMS.find((w) => w.id === "gift-certificate");
  if (!work) return null;
  return (
    <section id="gift-certificate-files" aria-labelledby="gift-certificate-heading" className="scroll-mt-48">
      <h2 id="gift-certificate-heading" className="border-b border-border pb-3 text-xl font-semibold">Gift certificate · Bar giveaway</h2>
      <p className="mt-3 max-w-3xl text-sm text-muted-foreground">Trim 9 × 3.877 in (with issuer stub) — fits a #10 envelope (4⅛ × 9½ in) flat, no folding. Print files hold 2 per landscape US-letter sheet with crop marks: print at 100% / actual size, 30 pages per language. Each certificate is signed in blue ink before it goes to a bar.</p>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {work.previews?.map((p) => (
          <figure key={p.url} className="rounded-md border border-border bg-muted p-3">
            <img src={p.url} alt={`Gift certificate preview · ${p.label}`} className="w-full" loading="lazy" />
            <figcaption className="mt-2 text-sm font-medium">{p.label}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {work.links?.map((l) => (
          <Button key={l.url} asChild variant="outline" size="sm"><a href={l.url} download><Download aria-hidden />{l.label}</a></Button>
        ))}
      </div>
    </section>
  );
}
