// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { SjbBackdropOptions } from './SjbBackdropOptions';
import { SJB_STEP_REPEAT_OPTIONS } from '@/lib/sjb-step-repeat-options';

describe('SjbBackdropOptions', () => {
  let container: HTMLDivElement;
  let root: ReturnType<typeof createRoot>;

  beforeEach(() => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root.render(<SjbBackdropOptions />));
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
  });

  it('keeps the large preview and every download on the selected pattern and colour', () => {
    const pattern = SJB_STEP_REPEAT_OPTIONS.find(item => item.key === 'fresno-state')!;
    const navy = pattern.colours.find(colour => colour.key === 'navy')!;
    const patternButton = [...container.querySelectorAll('button')].find(button => button.textContent === pattern.name)!;
    act(() => patternButton.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    const colourButton = [...container.querySelectorAll('button')].find(button => button.textContent === navy.name)!;
    act(() => colourButton.dispatchEvent(new MouseEvent('click', { bubbles: true })));

    const preview = container.querySelector<HTMLImageElement>('a[aria-label="Open full-size preview"] img')!;
    expect(preview.getAttribute('src')).toBe(navy.preview);
    expect(preview.alt).toBe(`${navy.name} ${pattern.name} logo-pattern backdrop`);
    const hrefs = [...container.querySelectorAll<HTMLAnchorElement>('a[download]')].map(link => link.getAttribute('href'));
    for (const file of navy.files) expect(hrefs).toContain(file.url);
  });
});
