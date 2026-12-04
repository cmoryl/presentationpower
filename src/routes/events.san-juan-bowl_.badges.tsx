import { createFileRoute } from "@tanstack/react-router";
import { withSjbTrail } from "@/components/events/SjbBreadcrumbs";
import { SjbBadgesPage } from "@/components/events/sjb-merch/SjbMerchPages";

export const Route = createFileRoute("/events/san-juan-bowl_/badges")({
  head: () => ({
    meta: [
      { title: "San Juan Bowl badges & credentials · TransPerfect Element" },
      { name: "description", content: "Updated San Juan Bowl attendee badge, eleven credential designs and the credential terms sheet, with Canva links and PNG/JPG downloads." },
      { property: "og:title", content: "San Juan Bowl badges & credentials" },
      { property: "og:description", content: "Updated San Juan Bowl attendee badge, eleven credential designs and the credential terms sheet, with Canva links and PNG/JPG downloads." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: withSjbTrail(SjbBadgesPage),
});
