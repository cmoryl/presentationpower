import { useSessionUser } from "@/hooks/use-session-user";
import { Link } from "@tanstack/react-router";

const DIR = "/downloads/sjb-gift-certificate";
/** Public examples are VOID-stamped copies; the supplied previews and print files stay signed-in only. */
export const SJB_GIFT_EXAMPLES = [
  { version: "1 official item", en: "EN", es: "ES" },
  { version: "$50 gift value", en: "EN-50", es: "ES-50" },
  { version: "$25 gift value", en: "EN-25", es: "ES-25" },
].map((v) => ({
  version: v.version,
  images: [v.en, v.es].map((k) => ({ lang: k.startsWith("EN") ? "English" : "Español", url: `${DIR}/examples/SJB-Gift-Certificate-${k}-VOID-Example.jpg` })),
}));

export function GiftCertificateExamples() {
  const userId = useSessionUser();
  return (
    <section id="gift-certificate-examples" aria-labelledby="gift-examples-title" className="mt-10 border-b border-border pb-10">
      <h2 id="gift-examples-title" className="text-2xl font-bold">Gift certificates · Bar giveaway</h2>
      <p className="mt-1 text-sm text-muted-foreground">Examples only — every picture here is stamped VOID and cannot be redeemed.</p>
      <p className="mt-2 text-sm text-muted-foreground">
        {userId ? <>Print files and unstamped artwork are in the <Link to="/events/san-juan-bowl/production" hash="gift-certificate-files" className="underline">production register</Link>.</> : "Print files are available to signed-in staff or on request from the event marketing team."}
      </p>
      {SJB_GIFT_EXAMPLES.map((v) => (
        <div key={v.version} className="mt-6">
          <h3 className="font-semibold">{v.version}</h3>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {v.images.map((i) => (
              <figure key={i.url} className="border border-border bg-muted p-3">
                <img src={i.url} alt={`VOID example gift certificate · ${v.version} · ${i.lang}`} loading="lazy" className="w-full" />
                <figcaption className="mt-2 text-sm font-medium">{i.lang} · VOID example</figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
