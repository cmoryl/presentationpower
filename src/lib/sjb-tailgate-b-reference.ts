import image0 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-strip-outer-left-b-reference-en-20x240in.png.asset.json";
import pdf0 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-strip-outer-left-b-reference-en-20x240in.pdf.asset.json";
import image1 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-strip-outer-right-b-reference-en-20x240in.png.asset.json";
import pdf1 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-strip-outer-right-b-reference-en-20x240in.pdf.asset.json";
import image2 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-strip-inner-left-b-reference-en-20x240in.png.asset.json";
import pdf2 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-strip-inner-left-b-reference-en-20x240in.pdf.asset.json";
import image3 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-strip-inner-right-b-reference-en-20x240in.png.asset.json";
import pdf3 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-strip-inner-right-b-reference-en-20x240in.pdf.asset.json";
import image4 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-badge-b-reference-en-86x84in.png.asset.json";
import pdf4 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-badge-b-reference-en-86x84in.pdf.asset.json";
import image5 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-front-b-reference-en-384x60in.png.asset.json";
import pdf5 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-front-b-reference-en-384x60in.pdf.asset.json";
import image6 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-pennant-left-b-reference-en-84x240in.png.asset.json";
import pdf6 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-pennant-left-b-reference-en-84x240in.pdf.asset.json";
import image7 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-pennant-right-b-reference-en-84x240in.png.asset.json";
import pdf7 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-pennant-right-b-reference-en-84x240in.pdf.asset.json";
import image8 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-header-central-b-ground-none-unsized.png.asset.json";
import image9 from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-header-side-b-ground-none-unsized.png.asset.json";
import reference from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-stage-b-reference-none-1920x1085.png.asset.json";
import schematic from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-stage-b-reference-review-none-schematic.png.asset.json";
import combined from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-stage-b-reference-review-en-combined.pdf.asset.json";
import packageZip from "@/assets/sjb-tailgate-stage/look-b-reference/sjb-tailgate-stage-b-reference-review-none-package.zip.asset.json";
export interface TailgateReferencePiece { id: string; title: string; image: string; pdf?: string; widthIn?: number; heightIn?: number; pixels: number[]; kind: string; note: string }
export const SJB_TAILGATE_B_REFERENCE = { reference: reference.url, schematic: schematic.url, combined: combined.url, zip: packageZip.url, status: "Test look, not approved", nativeReferencePixels: [1920, 1085] } as const;
export const SJB_TAILGATE_B_REFERENCE_PIECES: readonly TailgateReferencePiece[] = [
{ ...{"id": "strip-outer-left", "title": "Strip Outer Left", "widthIn": 20, "heightIn": 240, "pixels": [167, 2000], "kind": "Unchanged designer vector", "note": "Original designer vector retained unchanged; no generated logo or lettering."}, image: image0.url, pdf: pdf0.url },
{ ...{"id": "strip-outer-right", "title": "Strip Outer Right", "widthIn": 20, "heightIn": 240, "pixels": [167, 2000], "kind": "Unchanged designer vector", "note": "Original designer vector retained unchanged; no generated logo or lettering."}, image: image1.url, pdf: pdf1.url },
{ ...{"id": "strip-inner-left", "title": "Strip Inner Left", "widthIn": 20, "heightIn": 240, "pixels": [167, 2000], "kind": "Unchanged designer vector", "note": "Original designer vector retained unchanged; no generated logo or lettering."}, image: image2.url, pdf: pdf2.url },
{ ...{"id": "strip-inner-right", "title": "Strip Inner Right", "widthIn": 20, "heightIn": 240, "pixels": [167, 2000], "kind": "Unchanged designer vector", "note": "Original designer vector retained unchanged; no generated logo or lettering."}, image: image3.url, pdf: pdf3.url },
{ ...{"id": "badge", "title": "Badge", "widthIn": 86.33, "heightIn": 84, "pixels": [2000, 1947], "kind": "Unchanged designer vector", "note": "Original designer vector retained unchanged; no generated logo or lettering."}, image: image4.url, pdf: pdf4.url },
{ ...{"id": "front", "title": "Front", "widthIn": 384, "heightIn": 60, "pixels": [2000, 313], "kind": "Unchanged designer vector", "note": "Original A source reused unchanged; front remains the designer original, not the reference-matched navy five-panel redesign."}, image: image5.url, pdf: pdf5.url },
{ ...{"id": "pennant-left", "title": "Pennant \u00b7 left", "widthIn": 84, "heightIn": 240, "pixels": [2400, 6857], "kind": "Raster ground + original vector badge", "note": "New reference-inspired decorative raster, proportionally placed with extended navy ground; original badge remains vector. Ground effective detail is limited by the generated source; not a press master."}, image: image6.url, pdf: pdf6.url },
{ ...{"id": "pennant-right", "title": "Pennant \u00b7 right", "widthIn": 84, "heightIn": 240, "pixels": [2400, 6857], "kind": "Raster ground + original vector badge", "note": "New reference-inspired decorative raster, proportionally placed with extended navy ground; original badge remains vector. Ground effective detail is limited by the generated source; not a press master."}, image: image7.url, pdf: pdf7.url },
{ ...{"id": "header-central", "title": "Header Central \u00b7 Decorative study", "pixels": [8256, 1638], "kind": "Unsized decorative draft", "note": "No finished print size supplied. Generated sun/wave details are studies, not original logo artwork; typography and logos omitted. Not a press master."}, image: image8.url },
{ ...{"id": "header-side", "title": "Header Side \u00b7 Decorative study", "pixels": [5504, 3072], "kind": "Unsized decorative draft", "note": "No finished print size supplied. Generated sun/wave details are studies, not original logo artwork; typography and logos omitted. Not a press master."}, image: image9.url }];
