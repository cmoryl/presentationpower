import { describe, expect, it } from "vitest";
import {
  ARTIST_SHARE,
  MARKETING_BENCHMARKS_BY_PLAYBOOK,
  MARKETING_BENCHMARKS_TO_SET,
  MARKETING_REPORTING_CHECKLIST,
  REPORTED_CAMPAIGNS,
  REPORTED_TRAFFIC_GROUPS,
  STADIUM_MARKETING_BENCHMARKS,
} from "@/lib/event-marketing-benchmarks";
import { SJB_EVENT } from "@/lib/san-juan-bowl";

const display = (id: string) => STADIUM_MARKETING_BENCHMARKS.find((b) => b.id === id)?.display;

describe("stadium marketing benchmarks", () => {
  it("calculates last season's baselines from the agency's reported totals", () => {
    expect(display("awareness-cost-per-thousand")).toBe("$0.60");
    expect(display("awareness-click-rate")).toBe("0.14%");
    expect(display("traffic-cost-per-page-view")).toBe("$0.14");
    expect(display("traffic-click-rate")).toBe("1.89%");
    expect(display("traffic-clicks-that-loaded")).toBe("79.9%");
    expect(display("traffic-cost-per-thousand")).toBe("$2.13");
    expect(display("traffic-cost-per-page-view-range")).toBe("$0.132–$0.152");
  });

  it("keeps the ad-group figures consistent with the reported campaign total", () => {
    const views = REPORTED_TRAFFIC_GROUPS.reduce((n, g) => n + g.pageViews, 0);
    const spend = REPORTED_TRAFFIC_GROUPS.reduce((n, g) => n + g.spend, 0);
    expect(views).toBe(REPORTED_CAMPAIGNS.traffic.pageViews);
    expect(spend).toBeCloseTo(REPORTED_CAMPAIGNS.traffic.spend, 2);
  });

  it("shows artist ads took the same share of budget as of visits, at the same cost", () => {
    expect(ARTIST_SHARE.spendPct).toBe(87);
    expect(ARTIST_SHARE.pageViewsPct).toBe(87);
    expect(ARTIST_SHARE.artistCostPerPageView).toBe(0.14);
    expect(ARTIST_SHARE.matchupCostPerPageView).toBe(0.14);
  });

  it("never presents a visit as a ticket sale, and lists sales as still to set", () => {
    expect(STADIUM_MARKETING_BENCHMARKS.some((b) => /sold|revenue|purchase/i.test(b.metric))).toBe(false);
    expect(MARKETING_BENCHMARKS_TO_SET[0]).toMatch(/Tickets sold/);
  });

  it("asks for ticket sales, language and size splits in every report", () => {
    const every = MARKETING_REPORTING_CHECKLIST.find((s) => s.id === "every-report")!.items.join(" ");
    expect(every).toMatch(/Tickets sold/);
    expect(every).toMatch(/by language and by size/);
    expect(MARKETING_REPORTING_CHECKLIST.map((s) => s.id)).toEqual(["before-launch", "every-report", "after-game"]);
  });

  it("belongs to the stadium plan without repeating the Bowl's date, venue, teams or artists", () => {
    expect(MARKETING_BENCHMARKS_BY_PLAYBOOK["stadium-bowl-game"]).toBe(STADIUM_MARKETING_BENCHMARKS);
    const text = JSON.stringify([STADIUM_MARKETING_BENCHMARKS, REPORTED_TRAFFIC_GROUPS, MARKETING_REPORTING_CHECKLIST]);
    for (const banned of [SJB_EVENT.home.name, SJB_EVENT.away.name, "Myke Towers", "El Gran Combo", "San Juan"]) {
      expect(text).not.toContain(banned);
    }
  });
});
