import { createFileRoute } from "@tanstack/react-router";
import { withSjbTrail } from "@/components/events/SjbBreadcrumbs";
import { SjbShirtsPage } from "@/components/events/sjb-merch/SjbMerchPages";

export const Route = createFileRoute("/events/san-juan-bowl_/tshirts")({
  head: () => ({
    meta: [
      { title: "San Juan Bowl final matchup T-shirt · TransPerfect Element" },
      { name: "description", content: "Final San Juan Bowl matchup T-shirt artwork supplied December 10 and its original editable Illustrator download." },
      { property: "og:title", content: "San Juan Bowl final matchup T-shirt" },
      { property: "og:description", content: "Final matchup shirt artwork and the unchanged designer Illustrator original supplied December 10." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: withSjbTrail(SjbShirtsPage),
});
