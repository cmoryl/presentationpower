import { withSjbTrail } from "@/components/events/SjbBreadcrumbs";
// /events/san-juan-bowl/brand-kit/logo-basics — the one-sheet logo guide:
// four supplied files, four rules, nothing else.
import { createFileRoute } from "@tanstack/react-router";
import { LogoBasicsPage } from "@/components/events/sjb-pages/LogoBasicsPage";

const TITLE = "San Juan Bowl logo one-sheet · TransPerfect Element";
const DESC = "Four supplied logo files and four rules: regular logo on light backgrounds, white outlined logo on dark backgrounds, and the ink flipped for one-colour print.";

export const Route = createFileRoute("/events/san-juan-bowl_/brand-kit_/logo-basics")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: withSjbTrail(LogoBasicsPage),
});
