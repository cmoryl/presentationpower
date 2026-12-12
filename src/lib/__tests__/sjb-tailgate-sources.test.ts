import { describe, expect, it } from 'vitest';
import { SJB_TAILGATE_SOURCES } from '../sjb-tailgate-sources';
import { SJB_TAILGATE_LIVE_LAYOUTS } from '../sjb-tailgate-live-layouts';
import { SJB_TAILGATE_STAGE_SOURCE } from '../sjb-tailgate-stage';
import { SJB_FOOTBALL_WAYFINDING, SJB_REGISTRATION_TABLE_WRAPS } from '../sjb-event-signs';

describe('Tailgate source access', () => {
  it('offers the actual native banner original, not the archived stage source, without renaming PDF or SVG as AI', () => {
    expect(SJB_TAILGATE_SOURCES.filter(source => source.format === 'AI').map(source => source.filename)).toEqual(['tailgate_start2.ai']);
    expect(SJB_TAILGATE_SOURCES.some(source => source.url === SJB_TAILGATE_STAGE_SOURCE.url)).toBe(false);
    for (const source of SJB_TAILGATE_SOURCES) expect(source.filename.toLowerCase().endsWith(`.${source.format.toLowerCase()}`)).toBe(true);
  });
  it('lists no earlier entrance, barrier or photo-wall source now that final print files replace them', () => {
    for (const piece of SJB_TAILGATE_LIVE_LAYOUTS) expect(SJB_TAILGATE_SOURCES.some(source => source.id === piece.id)).toBe(false);
    expect(SJB_TAILGATE_SOURCES.filter(source => source.format === 'SVG')).toHaveLength(3);
  });
  it('keeps six PDF-only wayfinding and registration sources as PDF', () => {
    const expected = [...SJB_FOOTBALL_WAYFINDING, ...SJB_REGISTRATION_TABLE_WRAPS.filter(piece => piece.supplied)];
    expect(SJB_TAILGATE_SOURCES.filter(source => source.format === 'PDF').map(source => source.url)).toEqual(expected.map(piece => piece.pdf));
    expect(expected).toHaveLength(6);
  });
  it('offers no private artist originals, retired artwork or external edit links', () => {
    expect(SJB_TAILGATE_SOURCES).toHaveLength(10);
    expect(SJB_TAILGATE_SOURCES.every(source => source.url.startsWith('/__l5e/'))).toBe(true);
    expect(SJB_TAILGATE_SOURCES.some(source => /artist|superseded|credential|retired/.test(source.id))).toBe(false);
  });
});