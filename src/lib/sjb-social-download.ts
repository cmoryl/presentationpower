import { toast } from "sonner";
import type { MouseEvent } from "react";
import { fetchCleanSjbSocialImage } from "./sjb-clean-social-image";
import { saveSjbBlob } from "./sjb-sequence-pack";

/** Keep native links discoverable, but never fall back to unchecked image bytes. */
export function downloadCleanSjbSocial(event: MouseEvent<HTMLAnchorElement>, url: string, filename: string) {
  event.preventDefault();
  void fetchCleanSjbSocialImage(url).then(blob => saveSjbBlob(blob, filename)).catch(error => {
    toast.error(error instanceof Error ? error.message : "Image download failed.");
  });
}