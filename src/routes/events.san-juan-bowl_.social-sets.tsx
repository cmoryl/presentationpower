import { withSjbTrail } from "@/components/events/SjbBreadcrumbs";
import { createFileRoute } from "@tanstack/react-router";
import { SocialSetsPage } from "@/components/events/sjb-pages/SocialSetsPage";

export const Route = createFileRoute("/events/san-juan-bowl_/social-sets")({
  head: () => ({ meta: [
    { title: "San Juan Bowl social sets · TransPerfect Element" },
    { name: "description", content: "Every San Juan Bowl ad set in one place, sorted by where you post it, in English and Spanish." },
    { property: "og:title", content: "San Juan Bowl social sets" },
    { property: "og:description", content: "Pick a set, pick a language, download the right size for posts, stories, billboards or ticket sites." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: withSjbTrail(SocialSetsPage),
});
