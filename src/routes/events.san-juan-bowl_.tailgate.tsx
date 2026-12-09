import { createFileRoute } from "@tanstack/react-router";
import { TailgatePage } from "@/components/events/sjb-pages/TailgatePage";

export const Route = createFileRoute("/events/san-juan-bowl_/tailgate")({
  ssr: false,
  validateSearch: (search: Record<string, unknown>): { stageLook?: "b" | "c" } => search["stageLook"] === "b" || search["stageLook"] === "c" ? { stageLook: search["stageLook"] } : {},
  head: () => ({ meta: [
    { title: "San Juan Bowl Tailgate area · TransPerfect Element" },
    { name: "description", content: "Internal Tailgate area: stage looks, entrance artwork, barriers, photo wall, artist materials, live sources and open production items." },
    { property: "og:title", content: "San Juan Bowl Tailgate area" },
    { property: "og:description", content: "One internal home for Tailgate artwork, sources and production decisions." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: TailgatePage,
});