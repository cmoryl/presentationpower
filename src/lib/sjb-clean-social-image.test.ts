import { afterEach, describe, expect, it, vi } from "vitest";
import JSZip from "jszip";
import { cleanSjbSocialImage, fetchCleanSjbSocialImage } from "./sjb-clean-social-image";
import { buildSjbSequencePack } from "./sjb-sequence-pack";
import { hasAiLabel } from "./strip-image-metadata";

const encoder = new TextEncoder();
function jpegSegment(marker: number, content: string) {
  const body = encoder.encode(content);
  return [255, marker, (body.length + 2) >> 8, (body.length + 2) & 255, ...body];
}
const scan = [255, 218, 0, 2, 12, 34, 56, 255, 217];
const taggedJpeg = new Uint8Array([255, 216, ...jpegSegment(225, "ContainsAiGeneratedContent"),
  ...jpegSegment(237, "DigitalSourceType trainedAlgorithmicMedia"), ...jpegSegment(235, "c2pa jumb"), ...scan]);
afterEach(() => vi.unstubAllGlobals());

describe("Bowl social download cleanup", () => {
  it("removes XMP, IPTC and C2PA labels without changing JPEG picture bytes", () => {
    expect(hasAiLabel(taggedJpeg)).toBe(true);
    const cleaned = cleanSjbSocialImage(taggedJpeg);
    expect(hasAiLabel(cleaned)).toBe(false);
    expect([...cleaned]).toEqual([255, 216, ...scan]);
  });
  it("removes PNG labels but preserves picture and print-density chunks", () => {
    const chunk = (type: string, content: string) => {
      const body = encoder.encode(content);
      return [0, 0, 0, body.length, ...encoder.encode(type), ...body, 0, 0, 0, 0];
    };
    const signature = [137, 80, 78, 71, 13, 10, 26, 10];
    const pixels = chunk("IDAT", "compressed-pixels");
    const density = chunk("pHYs", "density");
    const end = chunk("IEND", "");
    const tagged = new Uint8Array([...signature, ...chunk("iTXt", "ContainsAiGeneratedContent"), ...chunk("caBX", "c2pa"), ...density, ...pixels, ...end]);
    expect(hasAiLabel(tagged)).toBe(true);
    expect([...cleanSjbSocialImage(tagged)]).toEqual([...signature, ...density, ...pixels, ...end]);
  });
  it("removes WebP labels while preserving compressed pixels and correcting metadata flags", () => {
    const chunk = (type: string, data: number[]) => [ ...encoder.encode(type), data.length, 0, 0, 0, ...data, ...(data.length % 2 ? [0] : []) ];
    const chunks = [...chunk("VP8X", [12, 0, 0, 0, 0, 0, 0, 0, 0, 0]), ...chunk("XMP ", [...encoder.encode("ContainsAiGeneratedContent")]), ...chunk("VP8 ", [42, 43])];
    const tagged = new Uint8Array([...encoder.encode("RIFF"), 0, 0, 0, 0, ...encoder.encode("WEBP"), ...chunks]);
    new DataView(tagged.buffer).setUint32(4, tagged.length - 8, true);
    const cleaned = cleanSjbSocialImage(tagged);
    expect(hasAiLabel(cleaned)).toBe(false);
    expect(cleaned[20]).toBe(0);
    expect([...cleaned.slice(-2)]).toEqual([42, 43]);
    expect(new DataView(cleaned.buffer).getUint32(4, true)).toBe(cleaned.length - 8);
  });
  it("cleans each image in downloaded sequence ZIPs", async () => {
    vi.stubGlobal("fetch", async () => new Response(taggedJpeg));
    const zip = await JSZip.loadAsync(await (await buildSjbSequencePack("zip", [{url: "/post.jpg", name: "post.jpg"}], 1080, 1350)).arrayBuffer());
    const entry = zip.file("post.jpg");
    if (!entry) throw new Error("Missing image");
    expect([...await entry.async("uint8array")]).toEqual([255, 216, ...scan]);
  });
  it("blocks unsupported or failed downloads instead of serving unchecked originals", async () => {
    expect(() => cleanSjbSocialImage(encoder.encode("not an image"))).toThrow("Unsupported");
    vi.stubGlobal("fetch", async () => new Response("", {status: 403}));
    await expect(fetchCleanSjbSocialImage("/missing")).rejects.toThrow("could not be downloaded");
  });
  it("refuses a file when an AI label survives cleanup", async () => {
    const residual = new Uint8Array([255, 216, ...jpegSegment(224, "ContainsAiGeneratedContent"), ...scan]);
    vi.stubGlobal("fetch", async () => new Response(residual));
    await expect(fetchCleanSjbSocialImage("/unchecked.jpg")).rejects.toThrow("could not be verified");
  });
});