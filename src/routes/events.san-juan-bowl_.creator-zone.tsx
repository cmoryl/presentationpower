import { createFileRoute, redirect } from "@tanstack/react-router";
import { confirmSignedOut } from "@/lib/sign-out";
import { CreatorZonePage } from "@/components/events/sjb-pages/CreatorZonePage";

export const Route = createFileRoute("/events/san-juan-bowl_/creator-zone")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    if (await confirmSignedOut()) throw redirect({ to: "/auth", search: { next: `/events/san-juan-bowl/creator-zone${location.searchStr}${location.hash ? `#${location.hash}` : ""}` } });
  },
  head: () => ({ meta: [
    { title: "San Juan Bowl Creator Zone concepts · TransPerfect Element" },
    { name: "description", content: "Internal social media influencer Creator Zone concept designs, demos and test kits." },
    { property: "og:title", content: "San Juan Bowl Creator Zone concepts" },
    { property: "og:description", content: "Internal influencer-area concept designs for the San Juan Bowl." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: CreatorZonePage,
});
