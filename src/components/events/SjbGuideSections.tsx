// Shared San Juan Bowl brand guide sections (intro, logo, variations, colours,
import { SJB_LETTERING_SPEC_VISIBLE } from "@/components/events/SjbShare";
import { SjbApplicationGallery } from "@/components/brand/SjbApplicationGallery";
// type, don'ts). Rendered by the guide page and the designers kit so both carry
// the full regular guide. Values come only from src/lib/san-juan-bowl.ts.
import { X } from "lucide-react";
import { SjbSingleColour } from "@/components/events/SjbSingleColour";
import { Button } from "@/components/ui/button";
import { SjbLink } from "@/components/events/SjbShare";
import { SjbLetteringStacked } from "@/components/events/SjbLetteringStacked";
import { SjbLockups, SjbSmallMark } from "@/components/events/SjbMarkLockups";
import { SjbColourSeparations } from "@/components/events/SjbColourSeparations";
import { SjbLayerViewer } from "@/components/events/SjbLayerViewer";
import { SjbMicroAssets } from "@/components/events/SjbMicroAssets";
import {
  SJB_CLEAR_SPACE,
  SJB_COLORS,
  SJB_COLOR_NOTES,
  SJB_EVENT,
  SJB_EXPRESSION_TIERS,
  SJB_LOGOS,
  SJB_LOGO_ANATOMY,
  SJB_LOGO_RULES,
  SJB_MIN_SIZES,
  SJB_MISUSE,
  SJB_TYPE_NOTE,
  type SjbMisuseDemo,
  SJB_PANTONE_LABEL,
  sjbPantoneText,
} from "@/lib/san-juan-bowl";
import curvedAi from "@/assets/sjb/curved-lettering.ai.asset.json";
import curvedSvg from "@/assets/sjb/curved-lettering.svg.asset.json";
import curvedPng from "@/assets/sjb/curved-lettering.png.asset.json";

const NAVY = SJB_COLORS[0].hex;
const color = SJB_LOGOS[0];
const dark = SJB_LOGOS[1];

const DONT: Record<SjbMisuseDemo, { img?: React.CSSProperties; ground?: React.CSSProperties; text?: string }> = {
  stretch: { img: { transform: "scale(1.4, 0.75)" } },
  recolour: { img: { filter: "hue-rotate(140deg) saturate(1.5)" } },
  crop: { img: { transform: "scale(1.9) translateY(18%)" } },
  rotate: { img: { transform: "rotate(-18deg)" } },
  busy: { ground: { background: `repeating-linear-gradient(45deg, ${SJB_COLORS[1].hex} 0 10px, ${SJB_COLORS[2].hex} 10px 20px, ${NAVY} 20px 30px)` } },
  lowContrast: { ground: { background: SJB_COLORS[1].hex } },
  shadow: { img: { filter: "drop-shadow(8px 8px 4px rgba(0,0,0,.6))" } },
  retype: { text: "San Juan Bowl" },
};

export interface SjbGuideSectionsProps {
  withSingleColour?: boolean;
  /** Pages that already carry the full construction section (Designers) skip the repeated layer viewers. */
  withLayers?: boolean;
}

export function SjbGuideSections({ withSingleColour = true, withLayers = true }: SjbGuideSectionsProps = {}) {
  return (
    <>
      <Section n="01" title="Introduction">
        <p className="max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
          The {SJB_EVENT.name}, {SJB_EVENT.venue}, {SJB_EVENT.city}. {SJB_EVENT.datesLabel} · Kickoff {SJB_EVENT.kickoffLabel} · {SJB_EVENT.matchupLabel}.
        </p>
      </Section>

      <Section n="02" title="The logo">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-border p-6">
            <div className="flex h-56 items-center justify-center"><img src={color.svg} alt="San Juan Bowl badge" className="max-h-full" /></div>
            <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
              {SJB_LOGO_ANATOMY.map((a) => <li key={a.part}><span className="font-semibold text-foreground">{a.part}:</span> {a.detail}</li>)}
            </ul>
          </div>
          <div className="rounded-lg border border-border p-6">
            <h3 className="font-semibold text-foreground">Clear space</h3>
            <p className="mt-1 text-sm text-muted-foreground">{SJB_CLEAR_SPACE.rule}</p>
            <h3 className="mt-4 font-semibold text-foreground">Minimum sizes</h3>
            <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
              {SJB_MIN_SIZES.map((m) => <li key={m.context}><span className="font-semibold text-foreground">{m.context} · {m.minimum}.</span> {m.note}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      <Section n="03" title="Logo variations">
        <div className="grid gap-4 md:grid-cols-2">
          {SJB_LOGOS.map((v) => (
            <div key={v.id} className="overflow-hidden rounded-lg border border-border">
              <div className="flex h-56 items-center justify-center p-6" style={{ background: v.previewBg }}><img src={v.svg} alt={v.label} className="max-h-full" /></div>
              <div className="p-3">
                <p className="text-sm font-semibold text-foreground">{v.label}</p>
                <div className="mt-2 flex gap-3 text-xs font-semibold">
                  <a href={v.svg} download className="text-primary hover:underline">SVG</a>
                  <a href={v.png} download className="text-primary hover:underline">PNG</a>
                  <a href={`/downloads/sjb-logo/print/sjb-logo-${v.id}-cmyk.pdf`} download className="text-primary hover:underline">PDF (CMYK)</a>
                  <a href={`/downloads/sjb-logo/print/sjb-logo-${v.id}-cmyk.eps`} download className="text-primary hover:underline">EPS (CMYK)</a>
                  <a href={`/downloads/sjb-logo/print/sjb-logo-${v.id}-cmyk-illustrator.ai`} download className="text-primary hover:underline">AI (CMYK)</a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg border border-border p-4">
          <h3 className="font-semibold text-foreground">Which logo to use</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">{SJB_LOGO_RULES.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
        {withSingleColour && <SjbSingleColour className="mt-6" />}
        <SjbCurvedLettering />
        {SJB_LETTERING_SPEC_VISIBLE && <div className="mt-4"><SjbLetteringStacked compact /></div>}
        <div className="mt-4"><SjbSmallMark compact /></div>
        <div className="mt-4"><SjbLockups /></div>
        <SjbPalms />
        {!withSingleColour && <SjbLink page="single" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">Single-colour versions</SjbLink>}
      </Section>

      <Section n="04" title="Colour palette">
        <div className="grid gap-4 md:grid-cols-4">
          {SJB_COLORS.map((c) => (
            <div key={c.id} className="overflow-hidden rounded-lg border border-border">
              <div className="h-28 border-b border-border" style={{ background: c.hex }} aria-hidden />
              <div className="p-4 text-sm">
                <p className="font-semibold text-foreground">{c.name}</p>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-muted-foreground">
                  <dt className="font-medium text-foreground">Pantone</dt><dd>{sjbPantoneText(c)}{c.pantone && <span className="block text-xs">{SJB_PANTONE_LABEL}</span>}</dd>
                  <dt className="font-medium text-foreground">CMYK</dt><dd>{c.cmyk}</dd>
                  <dt className="font-medium text-foreground">RGB</dt><dd>{c.rgb}</dd>
                  <dt className="font-medium text-foreground">Web</dt><dd>{c.hex}</dd>
                  <dt className="font-medium text-foreground">HSL</dt><dd>{c.hsl}</dd>
                </dl>
                <p className="mt-2 text-xs text-muted-foreground">{c.role}</p>
              </div>
            </div>
          ))}
        </div>
        <ul className="mt-3 space-y-1 text-xs text-muted-foreground">{SJB_COLOR_NOTES.map((n) => <li key={n}>{n}</li>)}</ul>
      </Section>

      <Section n="05" title="Colour separations &amp; layers">
        <SjbColourSeparations />
        {withLayers && (
          <div className="mt-6 space-y-2">
            <p className="max-w-3xl text-sm text-muted-foreground">
              The badge is assembled from the object layers below — the same pieces the plates
              above are cut from. They are inspection components at source coordinates, not
              standalone marks.
            </p>
            <SjbLayerViewer />
            <SjbMicroAssets />
          </div>
        )}
      </Section>

      <Section n="06" title="Typography">
        <p className="max-w-3xl text-sm text-muted-foreground">{SJB_TYPE_NOTE}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {([["Geist Regular", 400], ["Geist Bold", 700]] as const).map(([name, w]) => (
            <div key={name} className="rounded-lg border border-border p-6 text-foreground" style={{ fontWeight: w }}>
              <p className="text-sm text-muted-foreground" style={{ fontWeight: 500 }}>{name}</p>
              <p className="mt-2 text-6xl leading-none">Aa</p>
              <p className="mt-4 break-all text-base">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
              <p className="break-all text-base">abcdefghijklmnopqrstuvwxyz</p>
              <p className="text-base">0123456789</p>
            </div>
          ))}
        </div>
        <Button asChild variant="outline" size="sm" className="mt-3">
          <a href="https://fonts.google.com/specimen/Geist" target="_blank" rel="noreferrer">Get Geist (Google Fonts, free)</a>
        </Button>
      </Section>

      <Section n="07" title="Expression tiers">
        <div className="space-y-6">
          {SJB_EXPRESSION_TIERS.map((tier) => (
            <div key={tier.tier}>
              <h3 className="text-lg font-semibold text-foreground">Tier {tier.tier} · {tier.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{tier.applications.join(" · ")}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">{tier.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>
      <Section n="08" title="Logo don’ts">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {SJB_MISUSE.map((d) => {
            const s = DONT[d.id] ?? {};
            return (
              <li key={d.id} className="overflow-hidden rounded-lg border border-border">
                <div className="relative flex h-40 items-center justify-center overflow-hidden bg-white p-6" style={s.ground}>
                  {s.text ? (
                    <span className="text-2xl text-foreground" style={{ fontFamily: "'Libre Baskerville', serif" }}>{s.text}</span>
                  ) : (
                    <img src={color.svg} alt="" className="max-h-full max-w-full" style={s.img} />
                  )}
                  <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-white">
                    <X className="h-4 w-4" aria-hidden />
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-sm font-semibold text-foreground">{d.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{d.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>
      {withSingleColour && <SjbApplicationGallery />}
    </>
  );
}

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-foreground"><span className="mr-2 text-primary">{n}.</span>{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** The badge's curved lettering on its own; shared by the guide and the brand kit. */
export function SjbCurvedLettering() {
  return (
    <>
        <div className="mt-4 overflow-hidden rounded-lg border border-border">
          <div className="flex h-56 items-center justify-center p-6" style={{ background: NAVY }}>
            <img src={curvedSvg.url} alt="SAN JUAN BOWL curved lettering" className="max-h-full max-w-full" />
          </div>
          <div className="p-3">
            <p className="text-sm font-semibold text-foreground">Curved lettering — SAN JUAN BOWL only <span className="font-normal text-muted-foreground">· for dark backgrounds</span></p>
            <p className="text-xs text-muted-foreground">The badge's own arched lettering on its own, white with the Caribbean Sky shadow. Use as supplied; never retype, re-curve or stretch it.</p>
            <p className="mt-2 text-sm font-semibold text-foreground">Limited use, by approval only. This is not an official Bowl logo.</p>
            <div className="mt-2 flex gap-3 text-xs font-semibold">
              <a href={curvedSvg.url} download="sjb-san-juan-bowl-curved-lettering.svg" className="text-primary hover:underline">SVG</a>
              <a href={curvedAi.url} download="sjb-san-juan-bowl-curved-lettering.ai" className="text-primary hover:underline">AI</a>
              <a href={curvedPng.url} download="sjb-san-juan-bowl-curved-lettering.png" className="text-primary hover:underline">Transparent PNG</a>
            </div>
          </div>
        </div>
            </>
  );
}

/** Palm trees taken from the logo; shared by the guide and the brand kit. */
export function SjbPalms() {
  return (
    <>
        <h3 className="mt-6 text-sm font-bold text-foreground">Palm trees from the logo</h3>
        <p className="text-xs text-muted-foreground">The badge's own palms, supplied as standalone artwork for patterns, corners and merchandise. Use as supplied; never redraw, recolour (except the one-colour file) or stretch.</p>
        <div className="mt-3 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["sjb-palms-pair", "Palm pair — full colour", "#FFFFFF"],
            ["sjb-palms-pair-1color", "Palm pair — one colour", "#FFFFFF"],
            ["sjb-palm-left", "Left palm", "#FFFFFF"],
            ["sjb-palm-right", "Right palm", "#FFFFFF"],
          ].map(([id, label, bg]) => (
            <div key={id} className="overflow-hidden rounded-lg border border-border">
              <div className="flex h-40 items-center justify-center p-4" style={{ background: bg }}>
                <img src={`/downloads/sjb-palms/${id}.svg`} alt={label} className="max-h-full max-w-full" />
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-foreground">{label}</p>
                <div className="mt-2 flex gap-3 text-xs font-semibold">
                  <a href={`/downloads/sjb-palms/${id}.svg`} download={`${id}.svg`} className="text-primary hover:underline">SVG</a>
                  <a href={`/downloads/sjb-palms/${id}-2400.png`} download={`${id}-2400.png`} className="text-primary hover:underline">Transparent PNG</a>
                </div>
              </div>
            </div>
          ))}
        </div>
    </>
  );
}
