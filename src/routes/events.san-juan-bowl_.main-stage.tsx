import { createFileRoute, redirect } from "@tanstack/react-router";
import { confirmSignedOut } from "@/lib/sign-out";
import { SJB_MAIN_STAGE_PATH } from "@/lib/sjb-main-stage-area";
import { MainStagePage } from "@/components/events/sjb-pages/MainStagePage";

export const Route = createFileRoute("/events/san-juan-bowl_/main-stage")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    if (await confirmSignedOut()) throw redirect({ to: "/auth", search: { next: `${SJB_MAIN_STAGE_PATH}${location.searchStr}${location.hash ? `#${location.hash}` : ""}` } });
  },
  head: () => ({ meta: [
    { title: "San Juan Bowl Main stage area · TransPerfect Element" },
    { name: "description", content: "Internal Main stage area with designer master locations, pennant banners, saved screen loops and outstanding vendor requirements." },
    { property: "og:title", content: "San Juan Bowl Main stage area" },
    { property: "og:description", content: "Stage master references, screen animations and working pennants in one internal area." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: MainStagePage,
});