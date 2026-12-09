/** Supplied on-field brief; not a specification for other stage LEDs. */
export const SJB_ON_FIELD_SCREENS = {
  screen: { width: 882, height: 666 },
  video: { width: 1920, height: 1080, seconds: 15, fps: 30, codec: 'H.264', container: 'MP4', resolutions: ['1080p', '4K'] },
  artwork: { minDpi: 72, maxDpi: 300 },
  status: 'In progress · Not for release',
} as const;

export const SJB_ON_FIELD_SCREEN_SPECS = [
  `On-field screen: ${SJB_ON_FIELD_SCREENS.screen.width} × ${SJB_ON_FIELD_SCREENS.screen.height} pixels.`,
  `Video: ${SJB_ON_FIELD_SCREENS.video.seconds} seconds; ${SJB_ON_FIELD_SCREENS.video.width} × ${SJB_ON_FIELD_SCREENS.video.height}; ${SJB_ON_FIELD_SCREENS.video.resolutions.join(' or ')}; ${SJB_ON_FIELD_SCREENS.video.fps} fps; ${SJB_ON_FIELD_SCREENS.video.codec} codec; ${SJB_ON_FIELD_SCREENS.video.container} file.`,
  `Photo or artwork: ${SJB_ON_FIELD_SCREENS.artwork.minDpi}–${SJB_ON_FIELD_SCREENS.artwork.maxDpi} DPI.`,
];

export const SJB_ON_FIELD_SCREEN_OPEN_ITEMS = [
  'Choose the existing artwork direction for separate on-field still and 15-second video masters; no new live file or export is available yet.',
  'Vendor to confirm how 16:9 video fits the 882 × 666 on-field screen: letterbox or approved crop, never stretching.',
  'Vendor to confirm the exact 4K raster if requested, plus safe areas, audio and playback mapping. Supplied 1920 × 1080 remains the explicit video raster.',
];