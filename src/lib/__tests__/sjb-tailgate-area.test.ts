import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SJB_EVENT_AREAS, sjbEventAreas } from "../event-registry";
import { SJB_TAILGATE_AREA_TOOLS, SJB_TAILGATE_PATH, SJB_TAILGATE_SECTIONS, tailgateOpenItems } from "../sjb-tailgate-area";
import { SJB_TAILGATE_ENTRY_FINAL_OPEN_ITEMS, tailgateEntryPieces } from "../sjb-tailgate-entry-final";
import { isPublicNoLoginPath, requiresSignInPath, loginUrl } from "../sign-out";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";
import { SJB_RECENT_UPDATES } from "../sjb-recent-updates";
import { SJB_EVENT } from "../san-juan-bowl";

describe("One internal Tailgate area", () => {
  it("has a dedicated non-SSR open content route and no public share counterpart", () => {
    const file = "src/routes/events.san-juan-bowl_.tailgate.tsx";
    expect(existsSync(file)).toBe(true);
    const source = readFileSync(file, "utf8");
    expect(source).toContain('createFileRoute("/events/san-juan-bowl_/tailgate")');
    expect(source).toContain("ssr: false");
    expect(source).not.toContain("beforeLoad");
    expect(existsSync("src/routes/share.san-juan-bowl.tailgate.tsx")).toBe(false);
  });
  it("opens under the public Bowl prefix", () => {
    expect(requiresSignInPath(SJB_TAILGATE_PATH)).toBe(false);
    expect(isPublicNoLoginPath(`${SJB_TAILGATE_PATH}/`)).toBe(true);
    expect(isPublicNoLoginPath(`${SJB_TAILGATE_PATH}/child`)).toBe(true);
    expect(isPublicNoLoginPath("/share/san-juan-bowl/stadium")).toBe(true);
    expect(loginUrl({ next: `${SJB_TAILGATE_PATH}#stage` })).toBe("/auth?next=%2Fevents%2Fsan-juan-bowl%2Ftailgate%23stage");
  });
  it("places eight visitor-accessible tools immediately after Brand & logos with real section anchors", () => {
    expect(SJB_EVENT_AREAS.slice(1, 3).map(area => area.id)).toEqual(["brand", "tailgate"]);
    const area = SJB_EVENT_AREAS.find(item => item.id === "tailgate");
    expect(area?.tools.map(tool => [tool.label, tool.link.hash])).toEqual(SJB_TAILGATE_AREA_TOOLS);
    expect(area?.tools).toHaveLength(8);
    for (const tool of area?.tools ?? []) {
      expect(tool.signedInOnly).not.toBe(true);
      expect(tool.link.to).toBe(SJB_TAILGATE_PATH);
      expect(SJB_TAILGATE_SECTIONS.some(section => section.id === tool.link.hash)).toBe(true);
    }
    expect(sjbEventAreas(false).some(item => item.id === "tailgate")).toBe(true);
    expect(sjbEventAreas(true).some(item => item.id === "tailgate")).toBe(true);
  });
  it("orders all sections without moving artist material into Event materials", () => {
    expect(SJB_TAILGATE_SECTIONS.map(section => section.id)).toEqual(["stage", "entrance-portal", "barriers", "photo-wall", "vip-entrance", "signs", "merch-mercado", "el-gran-combo", "live-files", "open-items"]);
    expect(SJB_EVENT_AREAS.find(area => area.id === "event-materials")?.tools.some(tool => tool.label.includes("El Gran Combo"))).toBe(false);
  });
  it("lists no concept renderings now the Tailgate pieces are final", () => {
    expect(SJB_TAILGATE_SECTIONS.some(section => (section.id as string) === "concept")).toBe(false);
    expect(SJB_TAILGATE_AREA_TOOLS.some(([, id]) => (id as string) === "concept")).toBe(false);
  });
  it("keeps venue facts and existing exact-size files in their authorities", () => {
    expect(SJB_EVENT.tailgateVenue).toBe("Plaza de la Independencia");
    expect(tailgateEntryPieces("portal").map(p => [p.wIn, p.hIn])).toEqual([[480, 48], [480, 48]]);
    expect(tailgateEntryPieces("barrier").map(p => [p.wIn, p.hIn])).toEqual([[90, 36]]);
    expect(tailgateEntryPieces("photo-wall").map(p => [p.wIn, p.hIn])).toEqual([[240, 144]]);
    expect(tailgateEntryPieces("vip").map(p => [p.wIn, p.hIn])).toEqual([[192, 36], [192, 36]]);
    for (const id of ["entrance-portal", "barriers", "photo-wall", "vip-entrance"]) expect(SJB_TAILGATE_SECTIONS.find(s => s.id === id)?.status).toBe("Current");
  });
  it("uses the register's open checklist without a second authority", () => {
    const work = SJB_WORKSTREAMS.find(item => item.id === "tailgate-dimensions");
    expect(tailgateOpenItems()).toBe(work?.open);
    expect(tailgateOpenItems()).toEqual(expect.arrayContaining([...SJB_TAILGATE_ENTRY_FINAL_OPEN_ITEMS]));
    expect(tailgateOpenItems()).not.toContain("TransPerfect to decide on test looks B and C; neither is approved or replaces current A.");
    expect(work?.status).toBe("live");
  });
  it("shows one Tailgate stage update card, for the final print files, opening the Stage section", () => {
    const cards = SJB_RECENT_UPDATES.filter(update => update.title.startsWith("Tailgate stage"));
    expect(cards.map(card => card.title)).toEqual(["Tailgate stage · Final print files"]);
    expect(cards[0]?.link).toMatchObject({ to: SJB_TAILGATE_PATH, hash: "stage" });
    expect(cards[0]?.link?.search).toBeUndefined();
  });
});
