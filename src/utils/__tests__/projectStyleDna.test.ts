import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PROJECT_STYLE_DNA,
  PROJECT_STYLE_DNA_PRESETS,
  applyStyleDnaPreset,
  buildStyleDnaExtractorPrompt,
  formatProjectStyleDnaBlock,
  parseStyleDnaJson,
} from '../projectStyleDna';

describe('projectStyleDna (P1 Global Style DNA Lock)', () => {
  it('provides full DST, Diablo IV, and PoE 2 kits and returns empty XML block when disabled', () => {
    expect(DEFAULT_PROJECT_STYLE_DNA.enabled).toBe(false);
    expect(formatProjectStyleDnaBlock(DEFAULT_PROJECT_STYLE_DNA)).toBe('');

    const dst = applyStyleDnaPreset('dst-25d-ink', true);
    expect(dst.enabled).toBe(true);
    expect(dst.vibeFocus).toBe('DST');
    expect(dst.paletteHex).toContain('#18181A');

    const poe2 = PROJECT_STYLE_DNA_PRESETS['poe2-vaal-baroque'];
    const block = formatProjectStyleDnaBlock(poe2);
    expect(block).toContain('<project_style_dna');
    expect(block).toContain('vibe="PoE 2"');
    expect(block).toContain('#A98245');
    expect(block).toContain('</project_style_dna>');
  });

  it('builds a clean screenshot extractor prompt and parses imported AI Style DNA JSON cleanly', () => {
    const prompt = buildStyleDnaExtractorPrompt('Dark cathedral frost rain ARPG');
    expect(prompt).toContain('Dark cathedral frost rain ARPG');
    expect(prompt).toContain('"paletteHex"');
    expect(prompt).toContain('"vibeFocus"');

    const parsed = parseStyleDnaJson(
      `Here is the extracted kit:\n\`\`\`json\n{\n  "projectName": "Frost Cathedral Custom",\n  "vibeFocus": "Diablo IV",\n  "paletteHex": "#111318 · #7CA5C2",\n  "cameraSpec": "Isometric 52 deg"\n}\n\`\`\``,
      DEFAULT_PROJECT_STYLE_DNA
    );

    expect(parsed.ok).toBe(true);
    expect(parsed.dna.enabled).toBe(true);
    expect(parsed.dna.presetId).toBe('custom');
    expect(parsed.dna.projectName).toBe('Frost Cathedral Custom');
    expect(parsed.dna.vibeFocus).toBe('Diablo IV');
    expect(parsed.dna.paletteHex).toBe('#111318 · #7CA5C2');
    expect(parsed.updatedFields).toContain('paletteHex');

    const invalid = parseStyleDnaJson('plain text only', DEFAULT_PROJECT_STYLE_DNA);
    expect(invalid.ok).toBe(false);
    expect(invalid.dna).toEqual(DEFAULT_PROJECT_STYLE_DNA);
  });
});
