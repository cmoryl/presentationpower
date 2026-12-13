import { describe, expect, it } from "vitest";
import { SJB_PRIVATE_MAX_PER_REQUEST, sjbPrivatePath, sjbPrivateRequest } from "./sjb-private-paths";

describe("private Bowl comp links", () => {
  it("accepts only files in the private Bowl folders", () => {
    expect(sjbPrivatePath("private:sjb-comps/sjb-shirts/navy-flat.png")).toBe("sjb-shirts/navy-flat.png");
    expect(sjbPrivatePath("private:sjb-comps/other-folder/file.png")).toBeNull();
    expect(sjbPrivatePath("private:sjb-comps/sjb-shirts/../secrets/file.png")).toBeNull();
    expect(sjbPrivatePath("private:another-bucket/sjb-shirts/file.png")).toBeNull();
    expect(sjbPrivatePath("https://example.com/sjb-shirts/file.png")).toBeNull();
  });
  it("prepares only what the page asks for, once each", () => {
    const refs = ["private:sjb-comps/sjb-creator-zone/wepa.png", "private:sjb-comps/sjb-creator-zone/wepa.png", "private:sjb-comps/nope/x.png"];
    expect(sjbPrivateRequest({ refs }).paths).toEqual(["sjb-creator-zone/wepa.png"]);
  });
  it("refuses an oversized request", () => {
    const refs = Array.from({ length: SJB_PRIVATE_MAX_PER_REQUEST + 1 }, (_, i) => `private:sjb-comps/sjb-shirts/f${i}.png`);
    expect(() => sjbPrivateRequest({ refs })).toThrow();
  });
});
