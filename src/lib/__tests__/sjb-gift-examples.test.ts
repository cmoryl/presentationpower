import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SJB_GIFT_EXAMPLES } from "@/components/events/sjb-pages/GiftCertificateExamples";

describe("public gift certificate examples", () => {
  it("only show VOID-stamped copies that exist", () => {
    const urls = SJB_GIFT_EXAMPLES.flatMap((v) => v.images.map((i) => i.url));
    expect(urls).toHaveLength(6);
    for (const u of urls) {
      expect(u).toMatch(/-VOID-Example\.jpg$/);
      expect(existsSync(`public${u}`)).toBe(true);
    }
  });
});
