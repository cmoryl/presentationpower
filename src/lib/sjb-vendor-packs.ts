import data from "./sjb-vendor-packs.json";
import teamZip from "@/assets/sjb-vendor/sjb-vendor-team-vs-complete.zip.asset.json";
import artistZip from "@/assets/sjb-vendor/sjb-vendor-el-gran-combo-complete.zip.asset.json";
import allZip from "@/assets/sjb-vendor/sjb-vendor-two-artwork-families-complete.zip.asset.json";

const POINTERS = {
  ...import.meta.glob<{ url: string }>("../assets/sjb-team-announce/**/*.png.asset.json", { eager: true, import: "default" }),
  ...import.meta.glob<{ url: string }>("../assets/sjb-el-gran-combo/**/*.png.asset.json", { eager: true, import: "default" }),
};

function pointerUrl(source: string): string {
  const pointer = POINTERS[`../${source.slice(4)}`];
  if (!pointer) throw new Error(`Missing vendor artwork pointer: ${source}`);
  return pointer.url;
}

export interface SjbVendorPackItem {
  label: string;
  lang: "en" | "es";
  group: string;
  width: number;
  height: number;
  file: string;
  note: string;
  image: string;
  archive: string;
}

export interface SjbVendorPack {
  id: string;
  folder: string;
  title: string;
  summary: string;
  status: string;
  releaseNote: string;
  canva: string;
  zip: string;
  zipDownload: string;
  items: readonly SjbVendorPackItem[];
}

const zipById: Record<string, { url: string; original_filename: string }> = {
  "team-vs": teamZip,
  "el-gran-combo": artistZip,
};

/** Public vendor handoff for the two exact artworks supplied for identification on December 11.
 * Public availability never changes artist/team approval. Rebuild the ZIPs whenever this list changes. */
export const SJB_VENDOR_PACKS: readonly SjbVendorPack[] = data.packs.map((pack) => {
  const zip = zipById[pack.id];
  if (!zip) throw new Error(`Missing vendor ZIP pointer: ${pack.id}`);
  return {
    ...pack,
    zip: zip.url,
    zipDownload: zip.original_filename,
    items: pack.items.map((item) => ({
      label: item.label,
      lang: item.lang as "en" | "es",
      group: item.group,
      width: item.width,
      height: item.height,
      file: item.file,
      note: item.note,
      image: pointerUrl(item.source),
      archive: `${pack.folder}/${item.lang === "en" ? "English" : "Espanol"}/${item.group}/${item.file}`,
    })),
  };
});

export const SJB_VENDOR_ALL = {
  title: "Both artwork folders",
  files: SJB_VENDOR_PACKS.reduce((sum, pack) => sum + pack.items.length, 0),
  url: allZip.url,
  download: allZip.original_filename,
} as const;
