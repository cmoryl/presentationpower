import aPreview from '@/assets/sjb-tailgate-stage/diagram-mapping/sjb-tailgate-stage-a-none-diagram-preview.png.asset.json';
import aDetail from '@/assets/sjb-tailgate-stage/diagram-mapping/sjb-tailgate-stage-a-none-diagram-detail.png.asset.json';
import bPreview from '@/assets/sjb-tailgate-stage/diagram-mapping/sjb-tailgate-stage-b-none-diagram-preview.png.asset.json';
import bDetail from '@/assets/sjb-tailgate-stage/diagram-mapping/sjb-tailgate-stage-b-none-diagram-detail.png.asset.json';
import cPreview from '@/assets/sjb-tailgate-stage/diagram-mapping/sjb-tailgate-stage-c-none-diagram-preview.png.asset.json';
import cDetail from '@/assets/sjb-tailgate-stage/diagram-mapping/sjb-tailgate-stage-c-none-diagram-detail.png.asset.json';
import manifest from '@/assets/sjb-tailgate-stage/diagram-mapping/manifest.json.asset.json';
import { SJB_CONTINUOUS_FRONTS } from './sjb-tailgate-continuous-front';
import data from './sjb-tailgate-diagram-data.json';

export const SJB_TAILGATE_DIAGRAM = {
  a: { image: SJB_CONTINUOUS_FRONTS.a.diagram, detail: SJB_CONTINUOUS_FRONTS.a.diagramDetail, label: 'Current A · Mapped to supplied Tailgate diagram', file: 'sjb-tailgate-stage-a-none-diagram-detail.png' },
  b: { image: SJB_CONTINUOUS_FRONTS.b.diagram, detail: SJB_CONTINUOUS_FRONTS.b.diagramDetail, label: 'Updated Look B · Mapped to supplied Tailgate diagram', file: 'sjb-tailgate-stage-b-none-diagram-detail.png' },
  c: { image: SJB_CONTINUOUS_FRONTS.c.diagram, detail: SJB_CONTINUOUS_FRONTS.c.diagramDetail, label: 'Test C · Mapped to supplied Tailgate diagram', file: 'sjb-tailgate-stage-c-none-diagram-detail.png' },
} as const;
export const SJB_TAILGATE_DIAGRAM_PROVENANCE = { ...data, manifest: manifest.url, updated: '2026-12-09' };
