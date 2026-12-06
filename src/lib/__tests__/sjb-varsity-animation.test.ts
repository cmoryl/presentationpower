import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { SJB_VARSITY_ANIM_DIR, SJB_VARSITY_TEMPLATES } from "../sjb-social-varsity";

const suppliedHashes: Record<string, string> = {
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
    expect(Object.keys(suppliedHashes).sort()).toEqual(SJB_VARSITY_TEMPLATES.map((t) => t.mp4).sort());
    for (const t of SJB_VARSITY_TEMPLATES) {
      const bytes = readFileSync(new URL(`../../../public${t.mp4Url}`, import.meta.url));
      expect(createHash("sha256").update(bytes).digest("hex"), t.mp4).toBe(suppliedHashes[t.mp4]);
    }
  });
});
