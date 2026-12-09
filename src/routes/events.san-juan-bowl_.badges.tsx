import { createFileRoute } from "@tanstack/react-router";
import { withSjbTrail } from "@/components/events/SjbBreadcrumbs";
import { SjbBadgesPage } from "@/components/events/sjb-merch/SjbMerchPages";

export const Route = createFileRoute("/events/san-juan-bowl_/badges")({
  head: () => ({
    meta: [
      { title: "San Juan Bowl badges & credentials · TransPerfect Element" },
      { name: "description", content: "San Juan Bowl attendee badge and credential reference. Artwork and proof downloads are admin-only; live-file links are withheld." },
      { property: "og:title", content: "San Juan Bowl badges & credentials" },
      { property: "og:description", content: "San Juan Bowl attendee badge and credential reference. Artwork and proof downloads are admin-only; live-file links are withheld." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: withSjbTrail(SjbBadgesPage),
});
