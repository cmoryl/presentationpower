import color from '@/assets/sjb-sponsors/ticketera-color.svg.asset.json';
import black from '@/assets/sjb-sponsors/ticketera-black.svg.asset.json';
import white from '@/assets/sjb-sponsors/ticketera-white.svg.asset.json';
import png from '@/assets/sjb-sponsors/ticketera.png.asset.json';

export interface SjbSponsorFile { label: string; url: string; file: string; ground: 'light' | 'dark' }
export interface SjbSponsor { id: string; name: string; note: string; files: SjbSponsorFile[] }

/** Sponsor logos supplied by the user (Dec 9, 2026); public on app and share pages. */
export const SJB_SPONSORS: SjbSponsor[] = [{
  id: 'ticketera', name: 'Ticketera',
  note: 'Supplied SVGs are labelled inside the file as a vector recreation, not an official master. Use the PNG or confirm with Ticketera for final print.',
  files: [
    { label: 'Colour SVG', url: color.url, file: 'sjb-sponsor-ticketera-color.svg', ground: 'light' },
    { label: 'Black SVG', url: black.url, file: 'sjb-sponsor-ticketera-black.svg', ground: 'light' },
    { label: 'White SVG', url: white.url, file: 'sjb-sponsor-ticketera-white.svg', ground: 'dark' },
    { label: 'Supplied PNG · 500 × 333', url: png.url, file: 'sjb-sponsor-ticketera.png', ground: 'light' },
  ],
}];
