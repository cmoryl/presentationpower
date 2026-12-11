import color from '@/assets/sjb-sponsors/ticketera-color.svg.asset.json';
import black from '@/assets/sjb-sponsors/ticketera-black.svg.asset.json';
import white from '@/assets/sjb-sponsors/ticketera-white.svg.asset.json';
import png from '@/assets/sjb-sponsors/ticketera.png.asset.json';
import shareNavy from '@/assets/sjb-sponsors/share-logo_navy-pink-dot_transparent.svg.asset.json';
import shareNavyBackground from '@/assets/sjb-sponsors/share-logo_navy-pink-dot_background.svg.asset.json';
import shareCream from '@/assets/sjb-sponsors/share-logo_cream-pink-dot_transparent.svg.asset.json';
import shareCreamBackground from '@/assets/sjb-sponsors/share-logo_cream-pink-dot_background.svg.asset.json';
import shareOutline from '@/assets/sjb-sponsors/share-logo_navy-outline-dot_transparent.svg.asset.json';
import shareOutlineBackground from '@/assets/sjb-sponsors/share-logo_navy-outline-dot_background.svg.asset.json';
import sharePng from '@/assets/sjb-sponsors/share-logo_navy-pink-dot_transparent_1000px.png.asset.json';
import sharePackage from '@/assets/sjb-sponsors/share-sponsor-logos.zip.asset.json';
import shareOfficial from '@/assets/sjb-step-repeat/share-com-official-wordmark.svg.asset.json';

export interface SjbSponsorFile { label: string; url: string; file: string; ground: 'light' | 'dark' }
export interface SjbSponsor { id: string; name: string; note: string; files: SjbSponsorFile[]; package?: { url: string; file: string } }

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
}, {
  id: 'share-com', name: 'Share.com',
  note: 'Current share.com wordmark sourced unchanged from the official Share.com website on December 11, 2026. Earlier supplied share. files remain available as original references; use the full share.com wordmark for the backdrop.',
  package: { url: sharePackage.url, file: 'share-com-sponsor-logos.zip' },
  files: [
    { label: 'Current share.com · official website SVG', url: shareOfficial.url, file: 'share-com-official-wordmark.svg', ground: 'dark' },
    { label: 'Navy / pink · transparent SVG', url: shareNavy.url, file: 'share-logo_navy-pink-dot_transparent.svg', ground: 'light' },
    { label: 'Navy / pink · background SVG', url: shareNavyBackground.url, file: 'share-logo_navy-pink-dot_background.svg', ground: 'light' },
    { label: 'Cream / pink · transparent SVG', url: shareCream.url, file: 'share-logo_cream-pink-dot_transparent.svg', ground: 'dark' },
    { label: 'Cream / pink · background SVG', url: shareCreamBackground.url, file: 'share-logo_cream-pink-dot_background.svg', ground: 'dark' },
    { label: 'Navy outline · transparent SVG', url: shareOutline.url, file: 'share-logo_navy-outline-dot_transparent.svg', ground: 'light' },
    { label: 'Navy outline · background SVG', url: shareOutlineBackground.url, file: 'share-logo_navy-outline-dot_background.svg', ground: 'light' },
    { label: 'Navy / pink · PNG · 1000 × 234', url: sharePng.url, file: 'share-logo_navy-pink-dot_transparent_1000px.png', ground: 'light' },
  ],
}, {
  id: 'shop', name: 'shop.',
  note: '',
  files: [],
}];
