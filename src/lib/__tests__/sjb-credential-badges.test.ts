import { describe, expect, it } from "vitest";
import {
  SJB_CREDENTIAL_ACCESS_ZONE_IDS,
  SJB_CREDENTIAL_BADGES,
  SJB_CREDENTIAL_CANVA_URL,
  SJB_CREDENTIAL_INFLUENCER_ZONE,
  SJB_CREDENTIAL_SOCIAL_FILLED_ZONES,
  SJB_CREDENTIAL_INFLUENCER_FIELD_ACCESS,
} from "../sjb-credential-badges";

describe("Bowl credential artwork", () => {
  it("preserves all eleven credential pages and the separate terms page in Canva order", () => {
    expect(SJB_CREDENTIAL_BADGES.map((badge) => badge.label)).toEqual([
      "Staff", "All access", "Field + clubhouse", "Field", "Team", "Player",
      "VIP", "Rights holder", "Media", "Security", "Social", "Credential terms",
    ]);
    expect(SJB_CREDENTIAL_BADGES.map((badge) => badge.page)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  });

  it("uses the actual exported sizes and distinct saved artwork for every download", () => {
    expect(new Set(SJB_CREDENTIAL_BADGES.map((badge) => badge.key)).size).toBe(12);
    for (const badge of SJB_CREDENTIAL_BADGES) {
      expect([badge.width, badge.height]).toEqual([1536, 2304]);
      expect(badge.key).toMatch(badge.page <= 10 ? /^credential-dec08-\d{2}\.png$/ : /^credential-dec07-clean-\d{2}\.png$/);
      expect(badge.download).toBe(`san-juan-bowl-credential-${String(badge.page).padStart(2, "0")}.png`);
    }
    expect(SJB_CREDENTIAL_CANVA_URL).toBe("https://www.canva.com/design/DAHcmYsFK70/edit");
  });

  it("adds the influencer I zone after the existing seven zones on every credential", () => {
    expect(SJB_CREDENTIAL_ACCESS_ZONE_IDS).toEqual(["F", "T", "C", "P", "B", "V", "S", "I"]);
    expect(SJB_CREDENTIAL_INFLUENCER_ZONE).toEqual({ id: "I", label: "Influencers", colour: "#0A9396" });
    expect(SJB_CREDENTIAL_BADGES.slice(0, 11)).toHaveLength(11);
  });

  it("makes I the only filled access-zone letter on Social", () => {
    expect(SJB_CREDENTIAL_BADGES.filter((badge) => badge.influencerZoneHighlighted).map((badge) => badge.label)).toEqual(["Social"]);
    expect(SJB_CREDENTIAL_BADGES.find((badge) => badge.label === "Social")?.page).toBe(11);
    expect(SJB_CREDENTIAL_SOCIAL_FILLED_ZONES).toEqual(["I"]);
  });

  it("puts the exact Influencer field-access rule on the shared back", () => {
    expect(SJB_CREDENTIAL_INFLUENCER_FIELD_ACCESS).toBe("field access - pre-game, post-game, halftime only");
    expect(SJB_CREDENTIAL_BADGES[11]?.label).toBe("Credential terms");
  });

  it("keeps every badge and credential file in private storage, never a public link", async () => {
    const mod = await import("@/lib/sjb-credential-badges");
    expect(mod.SJB_CREDENTIAL_BUCKET).toBe("sjb-credentials");
    for (const key of mod.SJB_CREDENTIAL_FILE_KEYS) expect(key).not.toMatch(/^(\/|https?:)/);
    const fs = await import("node:fs");
    expect(fs.existsSync("src/assets/sjb-badges")).toBe(false);
  });
});
