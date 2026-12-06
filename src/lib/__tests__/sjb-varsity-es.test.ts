import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SJB_VARSITY_CANVA_MASTER_ES, SJB_VARSITY_TEMPLATES } from "@/lib/sjb-social-varsity";

describe("Varsity Print Spanish templates", () => {
  it("pairs every template with a saved ES JPG and its own ES Canva file", () => {
    expect(SJB_VARSITY_TEMPLATES).toHaveLength(10);
    expect(SJB_VARSITY_CANVA_MASTER_ES).toBe("https://www.canva.com/d/BvEMKDoyPZsTGTu");
    expect(SJB_VARSITY_TEMPLATES[0]?.esCanvaUrl).toBe("https://www.canva.com/d/j_R6oy1u6xrgkGQ");
    expect(new Set(SJB_VARSITY_TEMPLATES.map((t) => t.esCanvaUrl)).size).toBe(10);
    for (const t of SJB_VARSITY_TEMPLATES) {
      expect(t.esUrl).toBe(`/downloads/sjb-social-varsity/${t.esFile}`);
      expect(existsSync(new URL(`../../../public${t.esUrl}`, import.meta.url)), t.esFile).toBe(true);
    }
  });
});
