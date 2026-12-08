import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { SJB_PUBLIC_DESIGNER_FILES } from "@/lib/sjb-designer-files";
import { SJB_RECENT_CANVA } from "@/lib/sjb-recent-canva";

const dirs = ["sjb-shirts", "sjb-shirt-studio", "sjb-shirt-audit", "sjb-creator-zone", "sjb-creator-zone-kits"];

describe("T-shirt and Creator Zone comps are admin-only", () => {
  it("keeps every comp file in private storage, never a public link", () => {
    for (const d of dirs) for (const f of fs.readdirSync(`src/assets/${d}`)) {
      const p = JSON.parse(fs.readFileSync(`src/assets/${d}/${f}`, "utf8"));
      expect(p.url).toMatch(/^private:sjb-comps\//);
    }
  });
  it("lists no comps in public designer files or the public Canva gallery", () => {
    expect(SJB_PUBLIC_DESIGNER_FILES.some(f => f.id.startsWith("kit-") || /creator zone/i.test(f.title))).toBe(false);
    expect(SJB_RECENT_CANVA.some(d => d.kind === "Backdrops")).toBe(false);
  });
});
