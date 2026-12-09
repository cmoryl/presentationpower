// /events/san-juan-bowl/brand-kit/logo-basics — the one-sheet logo guide.
//
// Four supplied files, four rules, one screen. TransPerfect set these rules on
// 2026-12-07 and asked for them kept simple: light ground takes the regular
// logo, dark ground takes the white outlined logo, and one-colour jobs flip the
// ink — dark against light, light against dark.
//
// Nothing here is invented: every preview is the supplied file dropped on the
// ground the rule names, and every download is the supplied file unchanged.

import { ArrowLeft, Download } from "lucide-react";
import { SjbLink, SjbShell } from "@/components/events/SjbShare";
import { Button } from "@/design-system/element";
import { SJB_EVENT } from "@/lib/san-juan-bowl";
import {
  SJB_LOGO_GROUNDS,
  SJB_LOGO_NEVERS,
  SJB_LOGO_RULES,
  SJB_LOGO_SET,
  SJB_LOGO_EXTRA,
  type SjbLogoRule,
} from "@/lib/sjb-logo-basics";
import sheetPdf from "@/assets/sjb-logo-basics/sjb-logo-one-sheet-v2.pdf.asset.json";

function Panel({ logo, index }: { logo: SjbLogoRule; index: number }) {
  const ground = SJB_LOGO_GROUNDS[logo.ground];
  return (
    <article className="overflow-hidden rounded-lg border border-[#03002C]/15 bg-background">
      <div
        className="flex aspect-[4/3] items-center justify-center p-8"
        style={{ background: ground }}
      >
        <img
          src={logo.file.url}
          alt={`${SJB_EVENT.name} logo — ${logo.rule}`}
          className="max-h-full max-w-full object-contain"
        />
      </div>
      <div className="space-y-2 border-t border-border p-4">
        <p className="flex items-start gap-2 text-[15px] font-bold leading-snug">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#003FC7] text-[11px] font-bold text-white">
            {index + 1}
          </span>
          {logo.rule}
        </p>
        <p className="text-[13px] text-[#666666]">{logo.when}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {logo.files.map((f) => (
            <Button key={f.url} asChild size="sm" variant="outline">
              <a href={f.url} download>
                <Download className="h-3.5 w-3.5" />
                {f.label}
              </a>
            </Button>
          ))}
        </div>
      </div>
    </article>
  );
}

export function LogoBasicsPage() {
  return (
    <SjbShell>
      <div className="mx-auto max-w-5xl space-y-8 px-6 py-8 text-foreground">
        <SjbLink page="kit" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Brand kit
        </SjbLink>

        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Brand kit · One sheet
            </p>
            <h1 className="mt-1 text-[32px] font-bold leading-tight">{SJB_EVENT.name}: the logo</h1>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground">
              Four files, four rules. Pick by what is behind the logo, then by whether the job can
              print in colour.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <a href={sheetPdf.url} download>
                <Download /> One-sheet PDF
              </a>
            </Button>
            <Button asChild>
              <a href={SJB_LOGO_SET.url} download>
                <Download /> Full set (ZIP)
              </a>
            </Button>
          </div>
        </header>

        <section aria-label="The four logo rules" className="grid gap-4 sm:grid-cols-2">
          {SJB_LOGO_RULES.map((logo, i) => (
            <Panel key={logo.id} logo={logo} index={i} />
          ))}
        </section>

        <section
          aria-labelledby="logo-nevers"
          className="rounded-lg border border-[#E53D2E]/30 bg-[#E53D2E]/5 p-5"
        >
          <h2 id="logo-nevers" className="text-[15px] font-bold">
            Never
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px]">
            {SJB_LOGO_NEVERS.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="logo-extra" className="space-y-2 text-[13px] text-muted-foreground">
          <h2 id="logo-extra" className="text-[15px] font-bold text-foreground">
            {SJB_LOGO_EXTRA.label}
          </h2>
          <p className="max-w-2xl">{SJB_LOGO_EXTRA.note}</p>
          <div className="flex flex-wrap gap-1.5">
            {SJB_LOGO_EXTRA.files.map((f) => (
              <Button key={f.url} asChild size="sm" variant="outline">
                <a href={f.url} download>
                  <Download className="h-3.5 w-3.5" />
                  {f.label}
                </a>
              </Button>
            ))}
          </div>
        </section>

        <p className="text-xs text-muted-foreground">
          Files are served exactly as supplied by TransPerfect on {SJB_LOGO_SET.supplied}
          {" "}({SJB_LOGO_SET.source}). Clear space and minimum sizes live in the brand kit.
        </p>
      </div>
    </SjbShell>
  );
}
