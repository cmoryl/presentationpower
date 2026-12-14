import { forwardRef, type HTMLAttributes } from "react";

export interface SjbArtworkStatusProps extends HTMLAttributes<HTMLSpanElement> {
  status: "saved" | "draft" | "live" | "released" | "in progress" | "in review" | "concept" | "exploratory" | "demo" | "future" | "templates ready" | "templates ready · layered" | "built from designer's file · awaiting TransPerfect's review" | "Live Canva files · ready for review";
}

const labels: Record<SjbArtworkStatusProps["status"], string> = {
  saved: "Saved artwork", draft: "Unsaved draft", live: "Live file",
  released: "Released · Ready for production",
  "in progress": "In progress · Not for release", "in review": "In review · Not for release", concept: "Concept · Not approved",
  exploratory: "Exploratory", demo: "Demo reference", future: "Future reference", "templates ready": "Templates ready", "templates ready · layered": "Templates ready · layered",
  "built from designer's file · awaiting TransPerfect's review": "Built from designer's file · awaiting TransPerfect's review",
  "Live Canva files · ready for review": "Live Canva files · ready for review",
};

export const SjbArtworkStatus = forwardRef<HTMLSpanElement, SjbArtworkStatusProps>(
  function SjbArtworkStatus({ status, className = "", ...props }, ref) {
    return <span ref={ref} {...props} className={`inline-flex items-center gap-2 border-l-2 px-2 py-1 text-xs font-semibold ${status === "in progress" ? "border-destructive bg-destructive sjb-notice-red px-3 py-1.5 text-sm font-bold uppercase text-destructive-foreground" : "border-primary bg-muted text-foreground"} ${className}`}>
      <span className={`size-1.5 shrink-0 ${status === "in progress" ? "bg-destructive-foreground" : "bg-primary"}`} aria-hidden />{labels[status]}
    </span>;
  },
);