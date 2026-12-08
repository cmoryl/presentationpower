import { describe, expect, it } from 'vitest';
import { SJB_TEAM_LOGO_DOWNLOADS, SJB_TEAM_LOGO_LIBRARY, SJB_TEAM_UNIVERSITY_GUIDE } from '../sjb-team-logo-sources';
import { SJB_PUBLIC_DESIGNER_FILES } from '../sjb-designer-files';

describe('December 8 Bowl team-logo package', () => {
  it('has exactly two primary full team lockups and two supplied alternates', () => {
    expect(SJB_TEAM_LOGO_LIBRARY.filter(entry => entry.primary).map(entry => entry.id)).toEqual(['fresno-primary', 'south-primary']);
    expect(SJB_TEAM_LOGO_LIBRARY.filter(entry => !entry.primary).map(entry => entry.id)).toEqual(['fresno-dog-alternate', 'south-jaguar-head-alternate']);
  });
  it('keeps all twelve original source files distinct, including the two earlier PNGs', () => {
    expect(SJB_TEAM_LOGO_DOWNLOADS).toHaveLength(12);
    expect(new Set(SJB_TEAM_LOGO_DOWNLOADS.map(file => file.id)).size).toBe(12);
    expect(new Set(SJB_TEAM_LOGO_DOWNLOADS.map(file => file.url)).size).toBe(12);
    expect(SJB_TEAM_LOGO_DOWNLOADS.filter(file => file.current === 'primary')).toHaveLength(6);
    expect(SJB_TEAM_LOGO_DOWNLOADS.filter(file => file.current === 'alternate')).toHaveLength(4);
    expect(SJB_TEAM_LOGO_DOWNLOADS.filter(file => file.current === 'legacy').map(file => file.filename)).toEqual(['fs.png', 'ja.png']);
    expect(SJB_TEAM_LOGO_DOWNLOADS.every(file => /^[a-f0-9]{64}$/.test(file.sha256))).toBe(true);
  });
  it('supplies editable source formats for both current primary marks', () => {
    expect(SJB_TEAM_LOGO_LIBRARY.find(entry => entry.id === 'fresno-primary')?.files.map(file => file.format)).toEqual(['PNG', 'SVG']);
    expect(SJB_TEAM_LOGO_LIBRARY.find(entry => entry.id === 'south-primary')?.files.map(file => file.format)).toEqual(['PNG', 'SVG', 'AI', 'PDF']);
  });
  it('registers the 97-page institutional guide separately and keeps it out of public source downloads', () => {
    expect(SJB_TEAM_UNIVERSITY_GUIDE.pages).toBe(97);
    expect(SJB_TEAM_UNIVERSITY_GUIDE.bytes).toBe(15043350);
    expect(SJB_TEAM_UNIVERSITY_GUIDE.sha256).toBe('4161f7b75bbf38f63c8e2ed6b26a36a542cd6fb2062c1c4df787742025f7d54f');
    expect(SJB_TEAM_UNIVERSITY_GUIDE.note).toContain('Department of Athletics supervision and approval');
    expect(SJB_PUBLIC_DESIGNER_FILES.some(file => file.id === 'south-alabama-university-guide')).toBe(false);
    expect(SJB_PUBLIC_DESIGNER_FILES.flatMap(file => file.files).some(file => file.url === SJB_TEAM_UNIVERSITY_GUIDE.url)).toBe(false);
  });
});
