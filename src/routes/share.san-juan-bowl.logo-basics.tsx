// Public share view (no sign-in, no Element menu): the San Juan Bowl logo one-sheet.
import { createFileRoute } from "@tanstack/react-router";
import { SjbShareProvider } from "@/components/events/SjbShare";
import { LogoBasicsPage } from "@/components/events/sjb-pages/LogoBasicsPage";

const TITLE = "San Juan Bowl logo one-sheet";
const DESC = "Which San Juan Bowl logo to use: regular on light, white outlined on dark, and the one-colour rules.";

export const Route = createFileRoute("/share/san-juan-bowl/logo-basics")({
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
  component: () => (
    <SjbShareProvider>
      <LogoBasicsPage />
    </SjbShareProvider>
  ),
});
