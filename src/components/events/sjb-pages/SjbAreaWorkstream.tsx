import { useSessionUser } from "@/hooks/use-session-user";
import { Button } from "@/design-system/element";
import { ExternalLink } from "lucide-react";
import type { SjbWorkstream } from "@/lib/sjb-workstreams";
import { SjbArtworkStatus } from "./SjbArtworkStatus";
import { SjbWorkDetails } from "./SjbWorkDetails";

export interface SjbAreaWorkstreamProps { work: SjbWorkstream; variant?: "full" | "files" }
export function areaSourceUrl(url: string) {
  if (!url.startsWith("#")) return url;
  if (url === "#creator-zone-kits" || url === "#creator-zone-demos") return `/events/san-juan-bowl/creator-zone${url}`;
  if (url === "#el-gran-combo") return `/events/san-juan-bowl/tailgate${url}`;
  return `/events/san-juan-bowl/production${url}`;
}
export function SjbAreaWorkstream({ work, variant = "full" }: SjbAreaWorkstreamProps) {
  const userId = useSessionUser();
  return <div className="space-y-4">
    <SjbArtworkStatus status={work.status} />
    {userId && <p className="break-words text-sm text-muted-foreground">{work.liveFile.label}</p>}
    {userId && <div className="flex flex-wrap gap-2">
      {work.liveFile.url && <Button asChild variant="outline" size="sm" className="h-auto min-h-8 max-w-full whitespace-normal text-left"><a href={work.liveFile.url} target="_blank" rel="noreferrer">Open live file<ExternalLink aria-hidden /></a></Button>}
      {work.links?.filter(link => link.url !== "#creator-zone-references").map(link => <Button asChild variant="outline" size="sm" className="h-auto min-h-8 max-w-full whitespace-normal text-left" key={`${link.url}-${link.label}`}><a href={areaSourceUrl(link.url)} {...(link.url.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}>{link.label}<ExternalLink aria-hidden /></a></Button>)}
    </div>}
    {!userId && variant === "files" && <p className="text-sm text-muted-foreground">Designer source files remain restricted to authorised staff.</p>}
    {variant === "full" && <SjbWorkDetails groups={[{ title: "Specifications", items: work.specs }, { title: "Designer direction", items: work.direction }]} />}
  </div>;
}