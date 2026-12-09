import { SJB_EVENT, SJB_FRESNO_DOG_LOGO, SJB_SOUTH_ALABAMA_JAGUAR_LOGO } from './san-juan-bowl';
import legacyFresno from '@/assets/sjb-team-brand/fresno-state-bulldogs.png.asset.json';
import legacySouthAlabama from '@/assets/sjb-team-brand/south-alabama-jaguars.png.asset.json';
import universityGuide from '@/assets/sjb-team-brand/2026-12-08/south-alabama-university-brand-guidelines-v3.pdf.asset.json';

export type SjbTeamLogoFormat = 'PNG' | 'SVG' | 'AI' | 'PDF';
export interface SjbTeamLogoFile {
  label: string;
  filename: string;
  url: string;
  format: SjbTeamLogoFormat;
  sha256: string;
}
export interface SjbTeamLogoEntry {
  id: string;
  team: 'home' | 'away';
  primary: boolean;
  nameEn: string;
  nameEs: string;
  noteEn: string;
  noteEs: string;
  preview: string;
  width: number;
  height: number;
  files: readonly SjbTeamLogoFile[];
}
export interface SjbTeamLogoDownload extends SjbTeamLogoFile {
  id: string;
  team: 'home' | 'away';
  entryLabel: string;
  preview: string;
  current: 'primary' | 'alternate' | 'legacy';
  note: string;
}

const logoFile = (label: string, filename: string, url: string, format: SjbTeamLogoFormat, sha256: string): SjbTeamLogoFile => ({ label, filename, url, format, sha256 });

/** Current primary marks plus supplied alternates; every file is an unchanged original. */
export const SJB_TEAM_LOGO_LIBRARY: readonly SjbTeamLogoEntry[] = [
  {
    id: 'fresno-primary', team: 'home', primary: true,
    nameEn: 'Fresno State · Primary Bulldog logo', nameEs: 'Fresno State · Logo principal del Bulldog',
    noteEn: 'TransPerfect’s December 8 replacement · transparent PNG and editable SVG · Bulldog faces left',
    noteEs: 'Reemplazo suministrado por TransPerfect el 8 de diciembre · PNG transparente y SVG editable · el Bulldog mira a la izquierda',
    preview: SJB_EVENT.home.logo.url, width: 2500, height: 1807,
    files: [
      logoFile('PNG · 2500 × 1807', SJB_EVENT.home.logo.filename, SJB_EVENT.home.logo.url, 'PNG', SJB_EVENT.home.logo.sha256),
      logoFile('Editable SVG vector', SJB_EVENT.home.logo.vectorFilename, SJB_EVENT.home.logo.vectorUrl, 'SVG', SJB_EVENT.home.logo.vectorSha256),
    ],
  },
  {
    id: 'south-primary', team: 'away', primary: true,
    nameEn: 'South Alabama · Primary Jaguars lockup', nameEs: 'South Alabama · Logotipo principal de Jaguars',
    noteEn: 'TransPerfect’s December 8 replacement · full Jaguar and wordmark lockup · editable sources included',
    noteEs: 'Reemplazo suministrado por TransPerfect el 8 de diciembre · Jaguar y wordmark completos · fuentes editables incluidas',
    preview: SJB_EVENT.away.logo.url, width: 2000, height: 1584,
    files: [
      logoFile('PNG · 2000 × 1584', SJB_EVENT.away.logo.filename, SJB_EVENT.away.logo.url, 'PNG', SJB_EVENT.away.logo.sha256),
      logoFile('Editable SVG vector', SJB_EVENT.away.logo.vectorFilename, SJB_EVENT.away.logo.vectorUrl, 'SVG', SJB_EVENT.away.logo.vectorSha256),
      logoFile('Illustrator AI original', SJB_EVENT.away.logo.illustratorFilename, SJB_EVENT.away.logo.illustratorUrl, 'AI', SJB_EVENT.away.logo.illustratorSha256),
      logoFile('Vector PDF original', SJB_EVENT.away.logo.pdfFilename, SJB_EVENT.away.logo.pdfUrl, 'PDF', SJB_EVENT.away.logo.pdfSha256),
    ],
  },
  {
    id: 'fresno-dog-alternate', team: 'home', primary: false,
    nameEn: 'Fresno State · Earlier DOG alternate', nameEs: 'Fresno State · Versión alternativa DOG anterior',
    noteEn: 'Supplied December 7 · retained as alternate designer artwork, not the current primary',
    noteEs: 'Suministrado el 7 de diciembre · se conserva como arte alternativo, no como logo principal actual',
    preview: SJB_FRESNO_DOG_LOGO.url, width: SJB_FRESNO_DOG_LOGO.width, height: SJB_FRESNO_DOG_LOGO.height,
    files: [
      logoFile('High-resolution DOG PNG', SJB_FRESNO_DOG_LOGO.filename, SJB_FRESNO_DOG_LOGO.url, 'PNG', SJB_FRESNO_DOG_LOGO.sha256),
      logoFile('Illustrator AI original', SJB_FRESNO_DOG_LOGO.vectorFilename, SJB_FRESNO_DOG_LOGO.vectorUrl, 'AI', SJB_FRESNO_DOG_LOGO.vectorSha256),
    ],
  },
  {
    id: 'south-jaguar-head-alternate', team: 'away', primary: false,
    nameEn: 'South Alabama · Jaguar-only alternate', nameEs: 'South Alabama · Alternativa solo con el Jaguar',
    noteEn: 'Supplied December 8 · head-only alternate for layouts that need no wordmark',
    noteEs: 'Suministrado el 8 de diciembre · alternativa sin wordmark para composiciones que no lo necesiten',
    preview: SJB_SOUTH_ALABAMA_JAGUAR_LOGO.url, width: SJB_SOUTH_ALABAMA_JAGUAR_LOGO.width, height: SJB_SOUTH_ALABAMA_JAGUAR_LOGO.height,
    files: [
      logoFile('Jaguar-only PNG · 2500 × 1786', SJB_SOUTH_ALABAMA_JAGUAR_LOGO.filename, SJB_SOUTH_ALABAMA_JAGUAR_LOGO.url, 'PNG', SJB_SOUTH_ALABAMA_JAGUAR_LOGO.sha256),
      logoFile('Editable Jaguar-only SVG', SJB_SOUTH_ALABAMA_JAGUAR_LOGO.vectorFilename, SJB_SOUTH_ALABAMA_JAGUAR_LOGO.vectorUrl, 'SVG', SJB_SOUTH_ALABAMA_JAGUAR_LOGO.vectorSha256),
    ],
  },
];

const currentDownloads: readonly SjbTeamLogoDownload[] = SJB_TEAM_LOGO_LIBRARY.flatMap(entry => entry.files.map(file => ({
  ...file,
  id: `team-logo-${entry.id}-${file.format.toLowerCase()}`,
  team: entry.team,
  entryLabel: entry.nameEn,
  preview: entry.preview,
  current: entry.primary ? 'primary' as const : 'alternate' as const,
  note: entry.noteEn,
})));

/** Earlier supplied primary PNGs stay downloadable but are explicitly no longer primary. */
const legacyDownloads: readonly SjbTeamLogoDownload[] = [
  {
    id: 'team-logo-legacy-fresno-png', team: 'home', entryLabel: 'Fresno State · Earlier fs.png',
    label: 'Earlier supplied PNG · 500 × 500', filename: 'fs.png', url: legacyFresno.url, format: 'PNG',
    sha256: 'f894c93818d0b48b94adcb60a623195176e5bb1e2eef43bf426bb614294f347a', preview: legacyFresno.url, current: 'legacy',
    note: 'TransPerfect’s original December 6 PNG, retained unchanged as an earlier source; not the current primary logo.',
  },
  {
    id: 'team-logo-legacy-south-png', team: 'away', entryLabel: 'South Alabama · Earlier ja.png',
    label: 'Earlier supplied PNG · 500 × 500', filename: 'ja.png', url: legacySouthAlabama.url, format: 'PNG',
    sha256: 'd973c59312fac23c9bf93adc86f2afc7817efe72a32d2133fb53ca29fbc26e77', preview: legacySouthAlabama.url, current: 'legacy',
    note: 'TransPerfect’s original December 6 Jaguar PNG, retained unchanged as an earlier source; not the current primary lockup.',
  },
];

export const SJB_TEAM_LOGO_DOWNLOADS: readonly SjbTeamLogoDownload[] = [...currentDownloads, ...legacyDownloads];

/** Separate institutional guide: staff-only until TransPerfect explicitly approves public distribution. */
export const SJB_TEAM_UNIVERSITY_GUIDE = {
  title: 'University of South Alabama Brand Guidelines · Version 3.0',
  filename: 'usa-brand-guidelines.pdf',
  url: universityGuide.url,
  pages: 97,
  bytes: 15043350,
  sha256: '4161f7b75bbf38f63c8e2ed6b26a36a542cd6fb2062c1c4df787742025f7d54f',
  suppliedBy: 'TransPerfect',
  supplied: '2026-12-08',
  note: 'General institutional identity reference. Page 46 reserves athletics marks for athletics use under Department of Athletics supervision and approval; this guide does not replace the 2026 athletics toolkit or record separate school approval.',
} as const;
