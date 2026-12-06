import { describe, it, expect } from 'vitest';
import skillsIndexRaw from '../../data/skillsIndex.json';
import type { SkillsIndexPayload } from '../../types/prompt';
import { resolveAssetUrl } from '../assetUrl';

const SKILLS_INDEX = skillsIndexRaw as SkillsIndexPayload;

describe('resolveAssetUrl (TC-BUILD-01 / F-01)', () => {
  it('resolves root-relative paths under root base "/" without double slashes', () => {
    expect(resolveAssetUrl('/skills-bundle/skills/dev-god-vi.json', '/')).toBe(
      '/skills-bundle/skills/dev-god-vi.json'
    );
    expect(resolveAssetUrl('skills-bundle/zips/dev-god-vi.zip', '/')).toBe(
      '/skills-bundle/zips/dev-god-vi.zip'
    );
  });

  it('resolves paths under GitHub Pages base "/prompt-atlas/" with or without trailing slash', () => {
    expect(
      resolveAssetUrl(
        '/skills-bundle/skills/dev-god-vi.json',
        '/prompt-atlas/'
      )
    ).toBe('/prompt-atlas/skills-bundle/skills/dev-god-vi.json');

    expect(
      resolveAssetUrl('/skills-bundle/skills/dev-god-vi.json', '/prompt-atlas')
    ).toBe('/prompt-atlas/skills-bundle/skills/dev-god-vi.json');
  });

  it('falls back to "/" when baseUrl is empty', () => {
    expect(resolveAssetUrl('/skills-bundle/all.zip', '')).toBe(
      '/skills-bundle/all.zip'
    );
  });

  it('preserves absolute external and inline URLs unchanged', () => {
    expect(
      resolveAssetUrl('https://cdn.example.com/skill.zip', '/prompt-atlas/')
    ).toBe('https://cdn.example.com/skill.zip');
    expect(
      resolveAssetUrl('http://localhost:4173/a.json', '/prompt-atlas/')
    ).toBe('http://localhost:4173/a.json');
    expect(resolveAssetUrl('blob:https://example.com/123', '/prompt-atlas/')).toBe(
      'blob:https://example.com/123'
    );
    expect(
      resolveAssetUrl('data:application/json;base64,e30=', '/prompt-atlas/')
    ).toBe('data:application/json;base64,e30=');
  });

  it('resolves every detailUrl, zipUrl, and allZipUrl in skillsIndex.json cleanly', () => {
    const resolvedAll = resolveAssetUrl(
      SKILLS_INDEX.allZipUrl,
      '/prompt-atlas/'
    );
    expect(resolvedAll).toMatch(/^\/prompt-atlas\/skills-bundle\/.+\.zip$/);
    expect(resolvedAll).not.toContain('//');

    const entries = Object.values(SKILLS_INDEX.skills);
    expect(entries.length).toBeGreaterThanOrEqual(20);
    for (const entry of entries) {
      const detail = resolveAssetUrl(entry.detailUrl, '/prompt-atlas/');
      const zip = resolveAssetUrl(entry.zipUrl, '/prompt-atlas/');
      expect(detail).toMatch(/^\/prompt-atlas\/skills-bundle\/skills\/.+\.json$/);
      expect(zip).toMatch(/^\/prompt-atlas\/skills-bundle\/zips\/.+\.zip$/);
      expect(detail).not.toContain('//');
      expect(zip).not.toContain('//');
    }
  });
});
