import { describe, expect, it } from 'vitest';
import { SJB_TAILGATE_DIMENSIONS as d } from '../sjb-tailgate-dimensions';
import { SJB_WORKSTREAMS } from '../sjb-workstreams';
import { SJB_DESIGNER_FILES, SJB_PUBLIC_DESIGNER_FILES } from '../sjb-designer-files';

describe('supplied tailgate dimension reference', () => {
  it('records the VIP header separately from structural height', () => {
    expect(d.vip).toEqual({ page: 2, headerWidthIn: 192, headerHeightIn: 36, structureHeightIn: 144 });
  });
  it('records the 7 ft 6 in by 3 ft barrier', () => {
    expect([d.barrier.widthIn, d.barrier.heightIn]).toEqual([90, 36]);
  });
  it('separates the 40 by 4 ft header from the 42 by 13 ft portal', () => {
    expect(d.stadiumEntry).toEqual({ page: 4, headerWidthIn: 480, headerHeightIn: 48, structureWidthIn: 504, structureHeightIn: 156 });
  });
  it('records the 20 by 12 ft photo-wall structure', () => {
    expect([d.photoWall.structureWidthIn, d.photoWall.structureHeightIn]).toEqual([240, 144]);
  });
  it('assigns page 8 to the confirmed tailgate stage', () => {
    expect(d.stage).toBe('El Gran Combo · Tailgate stage');
  });
  it('records four 20 inch by 20 ft stage strips', () => {
    expect(d.stageStrips).toEqual({ page: 8, count: 4, widthIn: 20, heightIn: 240 });
  });
  it('retains the two pennants labelled 7 by 20 ft without inferring tip inclusion', () => {
    expect(d.stagePennants).toEqual({ page: 8, count: 2, widthIn: 84, labelledHeightIn: 240 });
  });
  it('records the 32 by 5 ft stage front', () => {
    expect([d.stageFront.widthIn, d.stageFront.heightIn]).toEqual([384, 60]);
  });
  it('keeps the 7 ft badge width proportional rather than inventing it', () => {
    expect(d.stageBadge).toEqual({ page: 8, heightIn: 84, width: 'proportional' });
  });
  it('keeps the dimension reference linked beside the new native stage source without making it public', () => {
    const work = SJB_WORKSTREAMS.find(w => w.id === 'tailgate-dimensions');
    expect(work?.liveFile.url).not.toBe(d.source);
    expect(work?.links?.some(link => link.url === d.source)).toBe(true);
    expect(SJB_DESIGNER_FILES.find(w => w.id === 'tailgate-dimensions')?.files[0]?.url).toBe(d.source);
    expect(SJB_PUBLIC_DESIGNER_FILES.some(w => w.id === 'tailgate-dimensions')).toBe(false);
  });
});