/** App-team delivery requirements; no other formats are requested. */
export const SJB_APP_SPECS = [
  { id: 'cover-photo', title: 'Cover photo', width: 800, height: 512, formats: ['png', 'jpg'], maxBytes: null },
  { id: 'splash-screen', title: 'Splash screen', width: 430, height: 932, formats: ['png', 'jpg'], maxBytes: 750_000 },
] as const;

export function validSjbAppOutput(id: string, output: { width: number; height: number; format: string; bytes: number }) {
  const spec = SJB_APP_SPECS.find(item => item.id === id);
  return Boolean(spec && output.width === spec.width && output.height === spec.height &&
    spec.formats.some(format => format === output.format) && output.bytes > 0 &&
    (spec.maxBytes === null || output.bytes < spec.maxBytes));
}