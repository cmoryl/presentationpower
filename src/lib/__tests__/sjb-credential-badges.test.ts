import { describe, expect, it } from "vitest";
import { SJB_CREDENTIAL_BADGES, SJB_CREDENTIAL_CANVA_URL } from "../sjb-credential-badges";

describe("Bowl credential artwork", () => {
  it("preserves all eleven credential pages and the separate terms page in Canva order", () => {
    expect(SJB_CREDENTIAL_BADGES.map((badge) => badge.label)).toEqual([
      "Staff", "All access", "Field + clubhouse", "Field", "Team", "Player",
      "VIP", "Rights holder", "Media", "Security", "Social", "Credential terms",
    ]);
    expect(SJB_CREDENTIAL_BADGES.map((badge) => badge.page)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  });

  it("uses the actual exported sizes and distinct saved artwork for every download", () => {
    expect(new Set(SJB_CREDENTIAL_BADGES.map((badge) => badge.image)).size).toBe(12);
    for (const badge of SJB_CREDENTIAL_BADGES) {
      expect([badge.width, badge.height]).toEqual([1536, 2304]);
      expect(badge.image).toMatch(/^\/__l5e\/assets-v1\//);
      expect(badge.download).toBe(`san-juan-bowl-credential-${String(badge.page).padStart(2, "0")}.png`);
    }
    expect(SJB_CREDENTIAL_CANVA_URL).toBe("https://www.canva.com/design/DAHcmYsFK70/edit");
  });
});