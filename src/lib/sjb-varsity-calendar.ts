import { SJB_CALENDAR_POSTS } from "./sjb-social-calendar";
import { SJB_VARSITY_TEMPLATES } from "./sjb-social-varsity";

/** Planning sets reference the sheet's dates/copy, never completed artwork. */
export function sjbVarsityCalendarSets(fromDate: string) {
  return SJB_CALENDAR_POSTS.filter((post) => post.date !== null && post.date >= fromDate)
    .sort((a, b) => (a.date ?? "").localeCompare(b.date ?? ""))
    .map((post) => ({
      post,
      status: "Artwork to prepare" as const,
      templates: SJB_VARSITY_TEMPLATES.filter((template) => template.file !== "template-VS-Teams.jpg" || post.n === "15"),
    }));
}