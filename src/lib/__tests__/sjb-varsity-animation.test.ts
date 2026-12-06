import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { SJB_VARSITY_ANIM_DIR, SJB_VARSITY_TEMPLATES } from "../sjb-social-varsity";

const suppliedHashes: Record<string, string> = {
  "SJB-Varsity-Header-1500x500-animated.gif": "2c70cbf389c9c10fe76ac0201516a6291f037d253b1409742ad297d1561f52ea",
  "SJB-Varsity-Hero-1920x600-animated.gif": "0c39e538404b9404e2222fe8dff1ee518affd614d9582cae08d7eebc1237241c",
  "SJB-Varsity-Leaderboard-728x90-animated.gif": "cedf53c5aafa345a3876bada1a265d2efee903ed98f138b4052f905515f86be2",
  "SJB-Varsity-Link-1200x628-animated.gif": "dcb8f71f533e9439eb1ee0ae2edb4a6772d31e038d5905255e969a12e9102aba",
  "SJB-Varsity-Main-1080x1080-animated.gif": "4e4f23594a26d2a316f041361e570ea4d405f1de472e8067283f03953261ab47",
  "SJB-Varsity-Portrait-1080x1350-animated.gif": "50c028d60a4e6a464919ac0811826237282247376e9f5301608fc327fb08ef17",
  "SJB-Varsity-Story-1080x1920-animated.gif": "cdacfd05a9fa64ff7665790f11cefdbc6d280d5ce40bf6c9c404abe7cdf17582",
  "SJB-Varsity-Tall-1080x1440-animated.gif": "33f74cada4d963189bcc784e5c340bfc94a61e660bd81aee0ede2b8aa8f26e47",
  "SJB-Varsity-VS-Teams-1080x1080-animated.gif": "9dd31d8af04534d6ada1041da477e88abc30710175070222622d272bfc148304",
  "SJB-Varsity-Video-1920x1080-animated.gif": "fc93d91f5b01e07dc0524fb32e4182b23ea8c20ac19015a118d4ee07338580ff",
  "SJB-Varsity-Header-1500x500-animated.mp4": "71665853e5a6d1bf9d7a1b092f98a7436913e3f85d5b3acd51cc257d1c7c2e5a",
  "SJB-Varsity-Hero-1920x600-animated.mp4": "5544032f631fd26f0f1a0dd5f0afc4bd93a1daae81688c82f4728f32c7b79a67",
  "SJB-Varsity-Leaderboard-728x90-animated.mp4": "3635624a14046620783ed6cfc25f90e7a42e0636a61fcade220d8b8bb952810d",
  "SJB-Varsity-Link-1200x628-animated.mp4": "e7f71494aa7605e6853c97f1a2f0933dfac5402865b5ac1dc28d7986e8c32712",
  "SJB-Varsity-Main-1080x1080-animated.mp4": "9c66cceecd6bd7b07a32e6552f711c6b1b859dd131fd07e443bc3e6c4dc9f40e",
  "SJB-Varsity-Portrait-1080x1350-animated.mp4": "5373f79d2af744bdb65d549463d40f45bd0961c5591ee0229805e8c7850a93ca",
  "SJB-Varsity-Story-1080x1920-animated.mp4": "bb9d895f241541f649a43492a77e2a32e2158d977d1071c640e67e5e50f28741",
  "SJB-Varsity-Tall-1080x1440-animated.mp4": "2475f0157f2e0e0ff29eeab0a4e07b3984fa630c781a034abb91eccc50bcd627",
  "SJB-Varsity-VS-Teams-1080x1080-animated.mp4": "4458fb2269c5366adabc36cd20f1c60a7ee800e36d46583e6448e2349e29ca51",
  "SJB-Varsity-Video-1920x1080-animated.mp4": "e5b444a59ec8d98395632b310b27b3ac6b0b7bfc5b5e07617645217ca188c367",
};

describe("Varsity Print animated downloads", () => {
  it("derives all ten MP4 and GIF paths from the matching layered source", () => {
    expect(SJB_VARSITY_ANIM_DIR).toBe("/downloads/sjb-social-varsity/animated");
    expect(SJB_VARSITY_TEMPLATES).toHaveLength(10);
    for (const t of SJB_VARSITY_TEMPLATES) {
      expect(t.mp4).toBe(t.psd.replace("-layered.zip", "-animated.mp4"));
      expect(t.gif).toBe(t.psd.replace("-layered.zip", "-animated.gif"));
      expect(t.mp4Url).toBe(`/downloads/sjb-social-varsity/animated/${t.mp4}`);
      expect(t.gifUrl).toBe(`/downloads/sjb-social-varsity/animated/${t.gif}`);
    }
  });
  it("preserves every supplied MP4 byte-for-byte", () => {
    expect(Object.keys(suppliedHashes).filter((f) => f.endsWith(".mp4")).sort()).toEqual(SJB_VARSITY_TEMPLATES.map((t) => t.mp4).sort());
    for (const t of SJB_VARSITY_TEMPLATES) {
      const bytes = readFileSync(new URL(`../../../public${t.mp4Url}`, import.meta.url));
      expect(createHash("sha256").update(bytes).digest("hex"), t.mp4).toBe(suppliedHashes[t.mp4]);
    }
  });
  it("preserves every supplied GIF byte-for-byte", () => {
    expect(Object.keys(suppliedHashes).filter((f) => f.endsWith(".gif")).sort()).toEqual(SJB_VARSITY_TEMPLATES.map((t) => t.gif).sort());
    for (const t of SJB_VARSITY_TEMPLATES) {
      const bytes = readFileSync(new URL(`../../../public${t.gifUrl}`, import.meta.url));
      expect(createHash("sha256").update(bytes).digest("hex"), t.gif).toBe(suppliedHashes[t.gif]);
    }
  });
});
