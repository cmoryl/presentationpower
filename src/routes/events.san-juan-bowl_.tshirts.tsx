import { createFileRoute } from "@tanstack/react-router";
import { withSjbTrail } from "@/components/events/SjbBreadcrumbs";
import { SjbShirtsPage } from "@/components/events/sjb-merch/SjbMerchPages";

export const Route = createFileRoute("/events/san-juan-bowl_/tshirts")({
  head: () => ({
    meta: [
      { title: "San Juan Bowl approved matchup T-shirt · TransPerfect Element" },
      { name: "description", content: "Approved San Juan Bowl matchup T-shirt artwork and the supplied original Illustrator download." },
      { property: "og:title", content: "San Juan Bowl approved matchup T-shirt" },
      { property: "og:description", content: "Approved matchup shirt artwork and the unchanged designer Illustrator original." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: withSjbTrail(SjbShirtsPage),
});
