import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SJB_EVENT_AREAS, sjbEventAreas } from "../event-registry";
import { SJB_TAILGATE_AREA_TOOLS, SJB_TAILGATE_PATH, SJB_TAILGATE_SECTIONS, tailgateAreaPiece, tailgateOpenItems } from "../sjb-tailgate-area";
import { isPublicNoLoginPath, requiresSignInPath, loginUrl } from "../sign-out";
import { SJB_WORKSTREAMS } from "../sjb-workstreams";
import { SJB_RECENT_UPDATES } from "../sjb-recent-updates";
import { SJB_EVENT } from "../san-juan-bowl";

describe("One internal Tailgate area", () => {
  it("has a dedicated non-SSR gated content route and no public share counterpart", () => {
    const file = "src/routes/events.san-juan-bowl_.tailgate.tsx";
    expect(existsSync(file)).toBe(true);
    const source = readFileSync(file, "utf8");
    expect(source).toContain('createFileRoute("/events/san-juan-bowl_/tailgate")');
    expect(source).toContain("ssr: false");
    expect(source).toContain('if (await confirmSignedOut()) throw redirect({ to: "/auth"');
    expect(existsSync("src/routes/share.san-juan-bowl.tailgate.tsx")).toBe(false);
  });
  it("requires sign-in even under the otherwise public Bowl prefix", () => {
    expect(requiresSignInPath(SJB_TAILGATE_PATH)).toBe(true);
    expect(isPublicNoLoginPath(`${SJB_TAILGATE_PATH}/`)).toBe(false);
    expect(isPublicNoLoginPath(`${SJB_TAILGATE_PATH}/child`)).toBe(false);
    expect(isPublicNoLoginPath("/share/san-juan-bowl/stadium")).toBe(true);
    expect(loginUrl({ next: `${SJB_TAILGATE_PATH}#stage` })).toBe("/auth?next=%2Fevents%2Fsan-juan-bowl%2Ftailgate%23stage");
  });
  it("places seven signed-in tools immediately after Brand & logos with real section anchors", () => {
    expect(SJB_EVENT_AREAS.slice(0, 2).map(area => area.id)).toEqual(["brand", "tailgate"]);
    const area = SJB_EVENT_AREAS.find(item => item.id === "tailgate");
    expect(area?.tools.map(tool => [tool.label, tool.link.hash])).toEqual(SJB_TAILGATE_AREA_TOOLS);
    expect(area?.tools).toHaveLength(7);
    for (const tool of area?.tools ?? []) {
      expect(tool.signedInOnly).toBe(true);
      expect(tool.link.to).toBe(SJB_TAILGATE_PATH);
      expect(SJB_TAILGATE_SECTIONS.some(section => section.id === tool.link.hash)).toBe(true);
    }
    expect(sjbEventAreas(false).some(item => item.id === "tailgate")).toBe(false);
    expect(sjbEventAreas(true).some(item => item.id === "tailgate")).toBe(true);
  });
  it("orders all nine sections without moving artist material into Event materials", () => {
    expect(SJB_TAILGATE_SECTIONS.map(section => section.id)).toEqual(["stage", "entrance-portal", "barriers", "photo-wall", "vip-entrance", "signs", "el-gran-combo", "live-files", "open-items"]);
    expect(SJB_EVENT_AREAS.find(area => area.id === "event-materials")?.tools.some(tool => tool.label.includes("El Gran Combo"))).toBe(false);
  });
  it("keeps venue facts and existing exact-size files in their authorities", () => {
    expect(SJB_EVENT.tailgateVenue).toBe("Plaza de la Independencia");
    expect(tailgateAreaPiece("tailgate-live-stadium-header")).toMatchObject({ wIn: 480, hIn: 48 });
    expect(tailgateAreaPiece("tailgate-live-barrier")).toMatchObject({ wIn: 90, hIn: 36 });
    expect(tailgateAreaPiece("tailgate-live-photo-wall")).toMatchObject({ wIn: 240, hIn: 144 });
  });
  it("uses the register's open checklist without a second authority", () => {
    const work = SJB_WORKSTREAMS.find(item => item.id === "tailgate-dimensions");
    expect(tailgateOpenItems()).toBe(work?.open);
    expect(tailgateOpenItems()).toContain("Confirm the second entrance header dimensions and artwork requirements.");
    expect(tailgateOpenItems()).toContain("Chris to decide on test looks B and C; neither is approved or replaces current A.");
    expect(work?.status).toBe("built from designer's file · awaiting Chris's review");
  });
  it("points both Tailgate update cards at the same Stage section", () => {
    const cards = SJB_RECENT_UPDATES.filter(update => update.title.startsWith("Tailgate stage"));
    expect(cards).toHaveLength(2);
    for (const card of cards) expect(card.link).toMatchObject({ to: SJB_TAILGATE_PATH, hash: "stage" });
    expect(cards[0]?.link?.search).toEqual({ stageLook: "b" });
  });
});