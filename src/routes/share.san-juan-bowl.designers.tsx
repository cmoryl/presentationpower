// Legacy public URL retained as a redirect to the merged brand kit.
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/share/san-juan-bowl/designers")({
  head: () => ({
    meta: [
      { title: "San Juan Bowl logo construction — for designers" },
      { name: "description", content: "Exact construction grid, measurements and large-format specs for the San Juan Bowl badge." },
      { property: "og:title", content: "San Juan Bowl logo construction — for designers" },
      { property: "og:description", content: "Exact construction grid, measurements and large-format specs for the San Juan Bowl badge." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  // Merged into the main brand kit by request; old links land there.
  beforeLoad: () => { throw redirect({ to: "/share/san-juan-bowl" }); },
});
