import { Download } from "lucide-react";
import { Button } from "@/design-system/element";
import { SJB_WORKSTREAMS } from "@/lib/sjb-workstreams";

const GIFT_VERSIONS = [
  { key: "item", title: "1 official item" },
  { key: "50", title: "$50 gift value" },
  { key: "25", title: "$25 gift value" },
] as const;

/** Version from the register label prefix ("$50 …", "$25 …"); unprefixed labels are the 1-item version. */
export function giftVersion(label: string): "item" | "50" | "25" {
  const m = /^\$(50|25)\b/.exec(label);
  return m ? (m[1] as "50" | "25") : "item";
}

/** Signed-in production section for the bar-giveaway gift certificate; reads the register entry. */
export function GiftCertificate() {
  const work = SJB_WORKSTREAMS.find((w) => w.id === "gift-certificate");
  if (!work) return null;
  return (
    <section id="gift-certificate-files" aria-labelledby="gift-certificate-heading" className="scroll-mt-48">
      <h2 id="gift-certificate-heading" className="border-b border-border pb-3 text-xl font-semibold">Gift certificate · Bar giveaway</h2>
      <p className="mt-3 max-w-3xl text-sm text-muted-foreground">Trim 9 × 3.877 in (with issuer stub) — fits a #10 envelope (4⅛ × 9½ in) flat, no folding. Print files hold 2 per landscape US-letter sheet with crop marks: print at 100% / actual size, 30 pages per language. Each certificate is signed in blue ink before it goes to a bar.</p>
      {GIFT_VERSIONS.map((v) => {
        const previews = work.previews?.filter((p) => giftVersion(p.label) === v.key) ?? [];
        const links = work.links?.filter((l) => giftVersion(l.label) === v.key) ?? [];
        if (!previews.length && !links.length) return null;
        return (
          <div key={v.key} className="mt-8">
            <h3 className="text-lg font-semibold">{v.title}</h3>
            <div className="mt-3 grid gap-5 md:grid-cols-2">
              {previews.map((p) => (
                <figure key={p.url} className="rounded-md border border-border bg-muted p-3">
                  <img src={p.url} alt={`Gift certificate preview · ${p.label}`} className="w-full" loading="lazy" />
                  <figcaption className="mt-2 text-sm font-medium">{p.label}</figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {links.map((l) => (
                <Button key={l.url} asChild variant="outline" size="sm"><a href={l.url} download><Download aria-hidden />{l.label}</a></Button>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
