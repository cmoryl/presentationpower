import { describe, expect, it } from "vitest";
import { SJB_REVEAL_POSTS } from "../sjb-social-reveal";

describe("Team reveal social set", () => {
  it("has 7 posts", () => expect(SJB_REVEAL_POSTS).toHaveLength(7));
  it("every post has EN and ES file, url and Canva link", () => {
    for (const p of SJB_REVEAL_POSTS) for (const l of [p.en, p.es]) {
      expect(l.file).toMatch(/\.jpg$/);
      expect(l.url).toBe(`/downloads/sjb-social-reveal/${l.file}`);
      expect(l.canvaUrl.startsWith("https://www.canva.com/")).toBe(true);
    }
  });
});
