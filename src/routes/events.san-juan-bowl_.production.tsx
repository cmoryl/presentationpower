import { createFileRoute, redirect } from "@tanstack/react-router";
import { confirmSignedOut } from "@/lib/sign-out";
import { ProductionPage } from "@/components/events/sjb-pages/ProductionPage";

export const Route = createFileRoute("/events/san-juan-bowl_/production")({
  ssr: false,
  beforeLoad: async () => {
    if (await confirmSignedOut()) throw redirect({ to: "/auth", search: { next: "/events/san-juan-bowl/production" } });
  },
  head: () => ({ meta: [
    { title: "San Juan Bowl production register · TransPerfect Element" },
    { name: "description", content: "Internal San Juan Bowl production register: expression tiers, designer live files, standing direction and open items." },
    { property: "og:title", content: "San Juan Bowl production register" },
    { property: "og:description", content: "Internal designer workstreams and production direction for the San Juan Bowl." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: ProductionPage,
});