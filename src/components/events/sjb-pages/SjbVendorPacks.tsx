import { Download, FileImage, FolderDown } from "lucide-react";
import { Badge, Button } from "@/design-system/element";
import { SJB_VENDOR_ALL, SJB_VENDOR_PACKS } from "@/lib/sjb-vendor-packs";
import { sjbLanguageFirst, useSjbLang } from "@/lib/sjb-language";

/** Public, account-free vendor handoff; archive availability is separate from release approval. */
export function SjbVendorPacks() {
  const siteLang = useSjbLang();
  return <section id="vendor-packs" aria-labelledby="vendor-packs-title" className="scroll-mt-28 border-y border-border py-8">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Outside vendor handoff</p>
        <h2 id="vendor-packs-title" className="mt-1 text-2xl font-bold">Download complete artwork folders</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">No account needed. Each ZIP keeps English, Spanish, social and display artwork in named folders, with a readme and file manifest. Only sizes already created are included.</p>
      </div>
      <Button asChild>
        <a href={SJB_VENDOR_ALL.url} download={SJB_VENDOR_ALL.download}><FolderDown />Download both folders · {SJB_VENDOR_ALL.files} PNGs</a>
      </Button>
    </div>

    <div className="mt-6 grid gap-5 lg:grid-cols-2">
      {SJB_VENDOR_PACKS.map(pack => { const items = sjbLanguageFirst(pack.items, siteLang, item => item.lang); return <article key={pack.id} className="min-w-0 border border-border bg-card">
        <div className="flex gap-4 p-4">
          <img src={items[0]?.image} alt="" className="h-28 w-28 shrink-0 border border-border bg-muted object-contain" loading="lazy" />
          <div className="min-w-0">
            <Badge variant={pack.id === "team-vs" ? "outline" : "destructive"}>{pack.status}</Badge>
            <h3 className="mt-2 text-lg font-semibold">{pack.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{pack.summary}</p>
          </div>
        </div>
        <div className="border-t border-border p-4">
          <p className="text-sm leading-6 text-muted-foreground">{pack.releaseNote}</p>
          <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">{pack.items.length} PNG{pack.items.length === 1 ? "" : "s"} · {[...new Set(pack.items.map(item => `${item.width} × ${item.height}`))].join(" · ")}</p>
          <Button asChild className="mt-4 w-full"><a href={pack.zip} download={pack.zipDownload}><Download />Download this folder (ZIP)</a></Button>
          <details className="mt-4 border-t border-border pt-3">
            <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">Browse and download individual files</summary>
            <ul className="divide-y divide-border border-t border-border">
              {items.map(item => <li key={item.archive} className="flex items-center gap-3 py-3">
                <FileImage className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <div className="min-w-0 flex-1"><p className="text-sm font-medium">{item.label}</p><p className="text-xs text-muted-foreground">{item.lang === "en" ? "English" : "Español"} · {item.width} × {item.height} px</p></div>
                <Button asChild size="sm" variant="outline"><a href={item.image} download={item.file} aria-label={`Download ${pack.title}, ${item.label}, ${item.lang === "en" ? "English" : "Spanish"}`}><Download />PNG</a></Button>
              </li>)}
            </ul>
          </details>
        </div>
      </article>; })}
    </div>
  </section>;
}
