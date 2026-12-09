import { Download, ExternalLink, Mail } from "lucide-react";
import { Button } from "@/design-system/element";
import {
  SJB_EL_GRAN_COMBO, SJB_EL_GRAN_COMBO_CONTACTS, SJB_EL_GRAN_COMBO_FONTS,
  SJB_EL_GRAN_COMBO_ILLUSTRATION, SJB_EL_GRAN_COMBO_LOGO, SJB_EL_GRAN_COMBO_PHOTOS,
  SJB_EL_GRAN_COMBO_POLICY, SJB_EL_GRAN_COMBO_RULES, SJB_EL_GRAN_COMBO_CANVA,
} from "@/lib/sjb-el-gran-combo";
import { ProductionVisuals } from "./ProductionVisuals";

export interface ElGranComboMaterialsProps { id?: string }

export function ElGranComboMaterials({ id = "el-gran-combo" }: ElGranComboMaterialsProps = {}) {
  return (
    <section id={id} aria-labelledby="el-gran-combo-heading" className="scroll-mt-48 border-t border-border pt-6 text-foreground" data-export-ignore="true">
      <p className="text-sm font-medium text-muted-foreground">Pre-game performance · Tailgate stage area</p>
      <h2 id="el-gran-combo-heading" className="mt-2 text-2xl font-semibold">{SJB_EL_GRAN_COMBO.artist}</h2>
      <p className="mt-2 text-sm text-muted-foreground">Performance context supplied by the Bowl team. Start time, duration, stage plan and technical requirements have not been supplied.</p>
      <p className="mt-2 text-sm text-muted-foreground">Official 2026 artist materials · Seven unchanged source files. This is an internal artist handoff, not a new promotion or an approved stage design.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button asChild variant="outline" size="sm"><a href={SJB_EL_GRAN_COMBO.originalsUrl} download={SJB_EL_GRAN_COMBO.originalsDownload}><Download aria-hidden />All originals · ZIP</a></Button>
        <Button asChild variant="outline" size="sm"><a href={SJB_EL_GRAN_COMBO.instructionsUrl} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Official instructions · Spanish PDF</a></Button>
      </div>
      <div className="mt-6 border-l-4 border-primary bg-muted px-4 py-3">
        <h3 className="text-sm font-semibold">Artist approval required</h3>
        <p className="mt-1 text-sm text-muted-foreground">Every promotion must pass {SJB_EL_GRAN_COMBO_POLICY.approvalAuthority} approval, in addition to Bowl designer sign-off. No promotion approval is recorded here.</p>
        <p className="mt-2 text-sm text-muted-foreground">Missing from the archive: {SJB_EL_GRAN_COMBO.missingFiles.join(" and ")}. The instructions refer to these files, but neither was supplied; request them from the artist team.</p>
      </div>

      <h3 className="mt-8 text-lg font-semibold">Official photographs</h3>
      <ProductionVisuals visuals={SJB_EL_GRAN_COMBO_PHOTOS} />
      <h3 className="mt-8 text-lg font-semibold">Logo & illustration originals</h3>
      <p className="mt-2 text-sm text-muted-foreground">Individual source-file previews only. In promotional artwork, the illustration must retain its original placement to the right of the artist logo, facing the logo. No new layout has been assembled here.</p>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="min-w-0 [&_button.group]:bg-primary"><ProductionVisuals visuals={[SJB_EL_GRAN_COMBO_LOGO]} /></div>
        <div className="min-w-0"><ProductionVisuals visuals={[SJB_EL_GRAN_COMBO_ILLUSTRATION]} /></div>
      </div>

      <h3 className="mt-8 text-lg font-semibold">Mandatory 2026 usage rules</h3>
      <p className="mt-2 text-sm text-muted-foreground">English extraction of the supplied Spanish instructions. The original PDF remains available above.</p>
      <div className="mt-4 grid gap-x-8 gap-y-6 md:grid-cols-2">
        {SJB_EL_GRAN_COMBO_RULES.map((rule) => <div key={rule.id}>
          <h4 className="text-sm font-semibold">{rule.title}</h4>
          <p className="mt-1 text-xs text-muted-foreground">Official instructions · {rule.sourcePages.length > 1 ? "pages" : "page"} {rule.sourcePages.join(", ")}</p>
          <ul className="mt-2 list-disc space-y-2 pl-4 text-sm text-muted-foreground">{rule.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>)}
      </div>

      <h3 className="mt-8 text-lg font-semibold">Supplied artist fonts</h3>
      <div className="mt-3 flex flex-wrap gap-2">{SJB_EL_GRAN_COMBO_FONTS.map((font) => <Button key={font.url} asChild variant="outline" size="sm"><a href={font.url} download={font.download}><Download aria-hidden />{font.label} · {font.format}</a></Button>)}</div>

      <h3 className="mt-8 text-lg font-semibold">Artist approval contacts</h3>
      <div className="mt-3 flex flex-wrap gap-4">{SJB_EL_GRAN_COMBO_CONTACTS.map((contact) => <div key={contact.email} className="min-w-0">
        <p className="text-sm font-medium">{contact.label}</p>
        <a href={`mailto:${contact.email}`} className="mt-1 inline-flex max-w-full items-center gap-2 break-all text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"><Mail className="size-4 shrink-0" aria-hidden />{contact.email}</a>
      </div>)}</div>

      <h3 className="mt-8 text-lg font-semibold">Live Canva designs</h3>
      <p className="mt-2 text-sm text-muted-foreground">Five existing Bowl promotion files, checked in Canva on December 4, 2026. These are separate from the artist archive; their presence does not establish artist approval.</p>
      <p className="mt-2 text-sm text-muted-foreground">Artwork snapshots preserve the saved Canva designs, with hidden export metadata removed. The large-screen example is a static reference; open Canva for the animation.</p>
      <div id="el-gran-combo-canva" className="mt-3 divide-y divide-border">{SJB_EL_GRAN_COMBO_CANVA.map((design) => <section key={design.id} aria-label={design.label} className="py-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0"><h4 className="text-base font-semibold">{design.label}</h4><p className="mt-1 text-xs text-muted-foreground">{design.detail}</p></div>
          <Button asChild variant="outline" size="sm"><a href={design.url} target="_blank" rel="noreferrer" aria-label={`Open in Canva · ${design.label}`}><ExternalLink aria-hidden />Open in Canva</a></Button>
        </div>
        <div className={design.previews.length > 1 ? "[&>div.grid]:lg:grid-cols-2" : ""}><ProductionVisuals visuals={design.previews} layout={design.layout} /></div>
      </section>)}</div>
    </section>
  );
}