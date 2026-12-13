import { forwardRef, type HTMLAttributes } from "react";
import { TriangleAlert } from "lucide-react";

export interface SjbNotForReleaseProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "banner" | "overlay";
  label?: string;
}

/** Prominent review-only marker for unfinished creative; never implies approval. */
export const SjbNotForRelease = forwardRef<HTMLDivElement, SjbNotForReleaseProps>(
  function SjbNotForRelease({ variant = "banner", label = "In progress · Not for release", className = "", ...props }, ref) {
    if (variant === "overlay") return <div ref={ref} {...props} data-not-for-release className={`pointer-events-none absolute inset-x-0 top-0 z-[1] flex items-center justify-center gap-2 bg-destructive sjb-notice-red px-3 py-2 text-center text-xs font-bold uppercase tracking-wide text-destructive-foreground shadow-md sm:text-sm ${className}`}>
      <TriangleAlert className="size-4 shrink-0" aria-hidden />{label}
    </div>;
    return <div ref={ref} role="note" {...props} data-not-for-release className={`flex items-start gap-3 rounded-md border-2 border-destructive bg-destructive/10 p-4 text-foreground ${className}`}>
      <TriangleAlert className="mt-0.5 size-6 shrink-0 text-destructive" aria-hidden />
      <div><p className="text-base font-bold uppercase tracking-wide text-destructive sjb-notice-red-text">{label}</p><p className="mt-1 text-sm">Review only. Do not post, print, publish or send to vendors until this creative is approved.</p></div>
    </div>;
  },
);
