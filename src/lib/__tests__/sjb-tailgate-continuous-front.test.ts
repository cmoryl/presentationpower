import { describe, expect, it } from 'vitest';
import { SJB_CONTINUOUS_FRONTS, SJB_CONTINUOUS_FRONT_SIZE } from '../sjb-tailgate-continuous-front';
import { SJB_TAILGATE_DIAGRAM } from '../sjb-tailgate-diagram';

describe('single Tailgate lower-front strip', () => {
  it('uses one 32 by 5 foot strip', () => {
    expect(SJB_CONTINUOUS_FRONT_SIZE).toEqual({ widthIn: 384, heightIn: 60, pieces: 1 });
  });
  it.each(['a', 'b', 'c'] as const)('maps %s to its updated continuous-front proof and package', look => {
    const front = SJB_CONTINUOUS_FRONTS[look];
    expect(SJB_TAILGATE_DIAGRAM[look].image).toBe(front.diagram);
    expect(SJB_TAILGATE_DIAGRAM[look].detail).toBe(front.diagramDetail);
    expect(front.pdf).toContain('continuous');
    expect(front.zip).toContain('continuous');
    expect(front.status).toBe('Review adaptation · Not approved for print');
  });
});
