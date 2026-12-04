import packageAsset from "@/assets/sjb-bus-windows/print-package.zip.asset.json";
import readme from "@/assets/sjb-bus-windows/readme.txt.asset.json";
import cutList from "@/assets/sjb-bus-windows/cut-list.csv.asset.json";
import preview12 from "@/assets/sjb-bus-windows/b1-2-preview.png.asset.json";
import proof12 from "@/assets/sjb-bus-windows/b1-2-proof.pdf.asset.json";
import preview34 from "@/assets/sjb-bus-windows/b3-4-preview.png.asset.json";
import proof34 from "@/assets/sjb-bus-windows/b3-4-proof.pdf.asset.json";
import preview56 from "@/assets/sjb-bus-windows/b5-6-preview.png.asset.json";
import proof56 from "@/assets/sjb-bus-windows/b5-6-proof.pdf.asset.json";
import type { SjbProductionVisual } from "./sjb-production-visuals";

export interface SjbBusWindowSet extends SjbProductionVisual {
  id: string;
  vehicleIds: readonly string[];
  panelFiles: number;
  pieces: number;
  width: number;
  height: number;
}

/** Supplied package proofs, not installation photos or independently cleared print masters. */
export const SJB_BUS_WINDOW_SETS: readonly SjbBusWindowSet[] = [
  { id: "b1-2", label: "Buses 1 & 2 · IDs 181, 1070", vehicleIds: ["181", "1070"], image: preview12.url, sourceUrl: proof12.url, panelFiles: 16, pieces: 32, width: 3767, height: 1950 },
  { id: "b3-4", label: "Buses 3 & 4 · IDs 179, 180", vehicleIds: ["179", "180"], image: preview34.url, sourceUrl: proof34.url, panelFiles: 16, pieces: 32, width: 3447, height: 1820 },
  { id: "b5-6", label: "Buses 5 & 6 · IDs VH1, VH2", vehicleIds: ["VH1", "VH2"], image: preview56.url, sourceUrl: proof56.url, panelFiles: 17, pieces: 34, width: 3641, height: 1445 },
].map((set) => ({ ...set, download: `san-juan-bowl-${set.id}-window-layout.png`, source: "Supplied December 4 layout proof · 1:10 PDF source · Window artwork only; not an installation photo or release approval" }));

export const SJB_BUS_WINDOW_PACKAGE = {
  url: packageAsset.url, filename: "SJB-Bus-Window-Print-Package.zip",
  readme: readme.url, cutList: cutList.url, panelFiles: 49, pieces: 98,
  bleedInches: 1, scale: "1:1", approval: "not-recorded",
} as const;