import type { ReactNode } from "react";
import { Badge } from "@/design-system/element";
import { useSessionUser } from "@/hooks/use-session-user";
import { canOpenBowlWorkingArea } from "@/lib/sjb-coming-soon";
import { SjbShell } from "./SjbShare";

export interface SjbComingSoonProps {
  title: string;
  children: ReactNode;
}

/** Never mount working content until a signed-in session is confirmed. */
export function SjbComingSoon({ title, children }: SjbComingSoonProps) {
  const userId = useSessionUser();
  if (canOpenBowlWorkingArea(userId)) return <>{children}</>;
  return <SjbShell><main className="mx-auto min-h-80 max-w-6xl px-4 py-12 sm:px-6">
    <Badge variant="secondary">Coming soon</Badge>
    <h1 className="mt-4 text-3xl font-semibold">{title}</h1>
    <p className="mt-3 text-muted-foreground">This area is coming soon and is not open to the public.</p>
  </main></SjbShell>;
}