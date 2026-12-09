import aimage from "@/assets/sjb-tailgate-stage/continuous-front/sjb-tailgate-front-a-continuous-none-384x60in-preview.png.asset.json";
import adetail from "@/assets/sjb-tailgate-stage/continuous-front/sjb-tailgate-front-a-continuous-none-384x60in-detail.png.asset.json";
import apdf from "@/assets/sjb-tailgate-stage/continuous-front/sjb-tailgate-front-a-continuous-none-384x60in.pdf.asset.json";
import adiagram from "@/assets/sjb-tailgate-stage/team-pennant-examples/sjb-tailgate-stage-a-none-diagram-preview.png.asset.json";
import adiagramDetail from "@/assets/sjb-tailgate-stage/team-pennant-examples/sjb-tailgate-stage-a-none-diagram-detail.png.asset.json";
import azip from "@/assets/sjb-tailgate-stage/team-pennant-examples/sjb-tailgate-stage-a-continuous-none-package.zip.asset.json";
import acombined from "@/assets/sjb-tailgate-stage/continuous-front/sjb-tailgate-stage-a-continuous-none-combined.pdf.asset.json";
import bimage from "@/assets/sjb-tailgate-stage/continuous-front/sjb-tailgate-front-b-continuous-none-384x60in-preview.png.asset.json";
import bdetail from "@/assets/sjb-tailgate-stage/continuous-front/sjb-tailgate-front-b-continuous-none-384x60in-detail.png.asset.json";
import bpdf from "@/assets/sjb-tailgate-stage/continuous-front/sjb-tailgate-front-b-continuous-none-384x60in.pdf.asset.json";
import bdiagram from "@/assets/sjb-tailgate-stage/team-pennant-examples/sjb-tailgate-stage-b-none-diagram-preview.png.asset.json";
import bdiagramDetail from "@/assets/sjb-tailgate-stage/team-pennant-examples/sjb-tailgate-stage-b-none-diagram-detail.png.asset.json";
import bzip from "@/assets/sjb-tailgate-stage/team-pennant-examples/sjb-tailgate-stage-b-continuous-none-package.zip.asset.json";
import bcombined from "@/assets/sjb-tailgate-stage/continuous-front/sjb-tailgate-stage-b-continuous-none-combined.pdf.asset.json";
import cimage from "@/assets/sjb-tailgate-stage/continuous-front/sjb-tailgate-front-c-continuous-none-384x60in-preview.png.asset.json";
import cdetail from "@/assets/sjb-tailgate-stage/continuous-front/sjb-tailgate-front-c-continuous-none-384x60in-detail.png.asset.json";
import cpdf from "@/assets/sjb-tailgate-stage/continuous-front/sjb-tailgate-front-c-continuous-none-384x60in.pdf.asset.json";
import cdiagram from "@/assets/sjb-tailgate-stage/team-pennant-examples/sjb-tailgate-stage-c-none-diagram-preview.png.asset.json";
import cdiagramDetail from "@/assets/sjb-tailgate-stage/team-pennant-examples/sjb-tailgate-stage-c-none-diagram-detail.png.asset.json";
import czip from "@/assets/sjb-tailgate-stage/team-pennant-examples/sjb-tailgate-stage-c-continuous-none-package.zip.asset.json";
import ccombined from "@/assets/sjb-tailgate-stage/continuous-front/sjb-tailgate-stage-c-continuous-none-combined.pdf.asset.json";
export const SJB_CONTINUOUS_FRONT_SIZE = { widthIn: 384, heightIn: 60, pieces: 1 } as const;
export const SJB_CONTINUOUS_FRONTS = {
 a: { image: aimage.url, detail: adetail.url, pdf: apdf.url, diagram: adiagram.url, diagramDetail: adiagramDetail.url, zip: azip.url, combined: acombined.url, filename: "sjb-tailgate-stage-a-continuous-none", status: "Review adaptation · Not approved for print", note: "One continuous 32 × 5 ft strip; no separate panel backgrounds. South Alabama left pennant; Fresno State right pennant in the stage example. Issued piece PDFs remain unchanged. New composition for review only." },
 b: { image: bimage.url, detail: bdetail.url, pdf: bpdf.url, diagram: bdiagram.url, diagramDetail: bdiagramDetail.url, zip: bzip.url, combined: bcombined.url, filename: "sjb-tailgate-stage-b-continuous-none", status: "Review adaptation · Not approved for print", note: "One continuous 32 × 5 ft strip; no separate panel backgrounds. South Alabama left pennant; Fresno State right pennant in the stage example. Issued piece PDFs remain unchanged. New composition for review only." },
 c: { image: cimage.url, detail: cdetail.url, pdf: cpdf.url, diagram: cdiagram.url, diagramDetail: cdiagramDetail.url, zip: czip.url, combined: ccombined.url, filename: "sjb-tailgate-stage-c-continuous-none", status: "Review adaptation · Not approved for print", note: "One continuous 32 × 5 ft strip; no separate panel backgrounds. South Alabama left pennant; Fresno State right pennant in the stage example. Issued piece PDFs remain unchanged. C already had a continuous native ground and is retained." },
} as const;
