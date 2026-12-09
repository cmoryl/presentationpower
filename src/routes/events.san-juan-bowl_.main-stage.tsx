import { createFileRoute } from "@tanstack/react-router";
import { MainStagePage } from "@/components/events/sjb-pages/MainStagePage";
import { SjbComingSoon } from "@/components/events/SjbComingSoon";

export const Route = createFileRoute("/events/san-juan-bowl_/main-stage")({
  ssr: false,
  head: () => ({ meta: [
    { title: "San Juan Bowl Main stage area · TransPerfect Element" },
    { name: "description", content: "Internal Main stage area with designer master locations, pennant banners, saved screen loops and outstanding vendor requirements." },
    { property: "og:title", content: "San Juan Bowl Main stage area" },
    { property: "og:description", content: "Stage master references, screen animations and working pennants in one internal area." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: () => <SjbComingSoon title="Main stage"><MainStagePage /></SjbComingSoon>,
});