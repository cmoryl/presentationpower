import { ExternalLink } from "lucide-react";
import { Button } from "@/design-system/element";
import { useSessionUser } from "@/hooks/use-session-user";
import { SJB_EL_GRAN_COMBO_BILLBOARDS, SJB_EL_GRAN_COMBO_POLICY } from "@/lib/sjb-el-gran-combo";
import { ProductionVisuals } from "./ProductionVisuals";

export interface ElGranComboBillboardsProps {
  language: string;
}

export function ElGranComboBillboards({ language }: ElGranComboBillboardsProps) {
  const userId = useSessionUser();
  if (!userId || (typeof window !== "undefined" && window.location.pathname.startsWith("/share"))) return null;
  return <section id="el-gran-combo-billboards" aria-labelledby="egc-billboards-heading" className="scroll-mt-48 space-y-6">
    <div className="space-y-2">
      <h2 id="egc-billboards-heading" className="text-xl font-semibold">El Gran Combo · Group banners</h2>
      <p className="text-sm text-muted-foreground">Pre-game promotion · Saved Canva artwork with hidden export metadata removed. {SJB_EL_GRAN_COMBO_POLICY.approvalAuthority} approval is required and not recorded. Large-screen artwork is a static reference, not animation playback.</p>
    </div>
    <div className="divide-y divide-border">{SJB_EL_GRAN_COMBO_BILLBOARDS.map((design) => {
      const previews = design.previews.filter((preview) => language === "all" || (preview.label.includes("Spanish") ? "es" : "en") === language);
      if (!previews.length) return null;
      return <section key={design.id} aria-label={design.label} className="py-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold">{design.label}</h3>
          <Button asChild variant="outline" size="sm"><a href={design.url} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Open in Canva</a></Button>
        </div>
        <div className="[&>div.grid]:lg:grid-cols-2"><ProductionVisuals visuals={previews} layout={design.layout} /></div>
      </section>;
    })}</div>
  </section>;
}