import aPreview from '@/assets/sjb-tailgate-stage/diagram-mapping/sjb-tailgate-stage-a-none-diagram-preview.png.asset.json';
import aDetail from '@/assets/sjb-tailgate-stage/diagram-mapping/sjb-tailgate-stage-a-none-diagram-detail.png.asset.json';
import bPreview from '@/assets/sjb-tailgate-stage/diagram-mapping/sjb-tailgate-stage-b-none-diagram-preview.png.asset.json';
import bDetail from '@/assets/sjb-tailgate-stage/diagram-mapping/sjb-tailgate-stage-b-none-diagram-detail.png.asset.json';
import cPreview from '@/assets/sjb-tailgate-stage/diagram-mapping/sjb-tailgate-stage-c-none-diagram-preview.png.asset.json';
import cDetail from '@/assets/sjb-tailgate-stage/diagram-mapping/sjb-tailgate-stage-c-none-diagram-detail.png.asset.json';
import manifest from '@/assets/sjb-tailgate-stage/diagram-mapping/manifest.json.asset.json';
import data from './sjb-tailgate-diagram-data.json';

export const SJB_TAILGATE_DIAGRAM = {
  a: { image: aPreview.url, detail: aDetail.url, label: 'Current A · Mapped to supplied Tailgate diagram', file: 'sjb-tailgate-stage-a-none-diagram-detail.png' },
  b: { image: bPreview.url, detail: bDetail.url, label: 'Updated Look B · Mapped to supplied Tailgate diagram', file: 'sjb-tailgate-stage-b-none-diagram-detail.png' },
  c: { image: cPreview.url, detail: cDetail.url, label: 'Test C · Mapped to supplied Tailgate diagram', file: 'sjb-tailgate-stage-c-none-diagram-detail.png' },
} as const;
export const SJB_TAILGATE_DIAGRAM_PROVENANCE = { ...data, manifest: manifest.url, updated: '2026-12-09' };
