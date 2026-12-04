import { hasAiLabel, isPng, stripJpegMetadata, stripPngMetadata } from "./strip-image-metadata";

/** Metadata-only cleanup; retain compressed picture data, profiles and DPI. */
export function cleanSjbSocialImage(bytes: Uint8Array): Uint8Array {
  if (isPng(bytes)) return stripPngMetadata(bytes);
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return stripJpegMetadata(bytes);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const text = (start: number, end: number) => new TextDecoder().decode(bytes.subarray(start, end));
  if (text(0, 4) !== "RIFF" || text(8, 12) !== "WEBP") throw new Error("Unsupported social image format.");
  const parts: Uint8Array[] = [];
  let offset = 12;
  while (offset + 8 <= bytes.length) {
    const type = text(offset, offset + 4);
    const length = view.getUint32(offset + 4, true);
    const end = offset + 8 + length + (length & 1);
    if (end > bytes.length) throw new Error("Unreadable WebP image.");
    if (!["EXIF", "XMP ", "C2PA"].includes(type)) {
      const chunk = bytes.slice(offset, end);
      if (type === "VP8X" && chunk.length > 8) chunk[8] = (chunk[8] ?? 0) & ~0x0c;
      parts.push(chunk);
    }
    offset = end;
  }
  const out = new Uint8Array(12 + parts.reduce((size, part) => size + part.length, 0));
  out.set(bytes.subarray(0, 12));
  new DataView(out.buffer).setUint32(4, out.length - 8, true);
  offset = 12;
  for (const part of parts) { out.set(part, offset); offset += part.length; }
  return out;
}

export async function fetchCleanSjbSocialImage(url: string): Promise<Blob> {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("A picture could not be downloaded.");
  const bytes = cleanSjbSocialImage(new Uint8Array(await response.arrayBuffer()));
  if (hasAiLabel(bytes)) throw new Error("Image metadata cleanup could not be verified.");
  const type = isPng(bytes) ? "image/png" : bytes[0] === 0xff ? "image/jpeg" : "image/webp";
  return new Blob([bytes.slice().buffer], { type });
}