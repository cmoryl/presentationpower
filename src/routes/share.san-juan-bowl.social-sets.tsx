import { createFileRoute } from "@tanstack/react-router";
import { SocialSetsPage } from "@/components/events/sjb-pages/SocialSetsPage";
import { SjbShareProvider } from "@/components/events/SjbShare";

export const Route = createFileRoute("/share/san-juan-bowl/social-sets")({
  head: () => ({ meta: [
    { title: "San Juan Bowl social sets (shared) · TransPerfect Element" },
    { name: "description", content: "Shared San Juan Bowl ad sets, sorted by where each picture is posted, in English and Spanish." },
    { property: "og:title", content: "San Juan Bowl social sets" },
    { property: "og:description", content: "Download each Bowl ad set in the right size for posts, stories, billboards and ticket sites." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <SjbShareProvider><SocialSetsPage /></SjbShareProvider>,
});
