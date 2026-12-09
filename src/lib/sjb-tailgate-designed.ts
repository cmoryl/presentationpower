import preview from '@/assets/sjb-tailgate-stage/designed-b-v2/sjb-tailgate-stage-b-designed-none-diagram-preview.png.asset.json';
import detail from '@/assets/sjb-tailgate-stage/designed-b-v2/sjb-tailgate-stage-b-designed-none-diagram-detail.png.asset.json';
import combined from '@/assets/sjb-tailgate-stage/designed-b-v2/sjb-tailgate-stage-b-designed-none-combined.pdf.asset.json';
import pack from '@/assets/sjb-tailgate-stage/designed-b-v2/sjb-tailgate-stage-b-designed-none-package.zip.asset.json';
import notes from '@/assets/sjb-tailgate-stage/designed-b-v2/README.txt.asset.json';
import { SJB_TAILGATE_STAGE_LOOKS } from './sjb-tailgate-stage-looks';
import { SJB_CONTINUOUS_FRONTS } from './sjb-tailgate-continuous-front';

export const SJB_TAILGATE_DESIGNED = { image: preview.url, detail: detail.url, combined: combined.url, zip: pack.url, notes: notes.url, status: 'In progress · Not for release', title: 'Designed B · Palm and football alternative' } as const;
export const SJB_TAILGATE_DESIGNED_PIECES = (SJB_TAILGATE_STAGE_LOOKS.find(look => look.id === 'b')?.pieces ?? []).map(piece => piece.group === 'front' ? { ...piece, image: SJB_CONTINUOUS_FRONTS.b.image, pdf: SJB_CONTINUOUS_FRONTS.b.pdf, note: SJB_CONTINUOUS_FRONTS.b.note } : piece);