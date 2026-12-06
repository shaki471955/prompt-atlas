import { describe, it, expect } from 'vitest';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import { SKILLS_CATALOG } from '../../data/skillsCatalog';
import {
  getNextActiveIndex,
  searchCommandPalette,
} from '../commandPalette';

describe('commandPalette pure logic (TC-CMD-01..02)', () => {
  it('TC-CMD-01: returns default top 6 prompts + 6 skills on empty query and searches both domains case-insensitively', () => {
    const emptyResults = searchCommandPalette('', SEED_PROMPTS, SKILLS_CATALOG);
    const promptItems = emptyResults.filter((i) => i.kind === 'prompt');
    const skillItems = emptyResults.filter((i) => i.kind === 'skill');
    expect(promptItems).toHaveLength(6);
    expect(skillItems).toHaveLength(6);

    const sqlResults = searchCommandPalette('SQL', SEED_PROMPTS, SKILLS_CATALOG);
    expect(sqlResults.some((i) => i.kind === 'prompt')).toBe(true);
    expect(sqlResults.some((i) => i.kind === 'skill')).toBe(true);

    const skillSpecific = searchCommandPalette(
      'dev-god-vi',
      SEED_PROMPTS,
      SKILLS_CATALOG
    );
    expect(
      skillSpecific.some(
        (i) => i.kind === 'skill' && i.skill.slug === 'dev-god-vi'
      )
    ).toBe(true);

    const none = searchCommandPalette(
      'zzzxxyy_nonexistent_token_999',
      SEED_PROMPTS,
      SKILLS_CATALOG
    );
    expect(none).toEqual([]);
  });

  it('TC-CMD-02: wraps around navigation index cleanly and returns -1 when total <= 0', () => {
    expect(getNextActiveIndex(0, 1, 0)).toBe(-1);
    expect(getNextActiveIndex(-1, -1, 0)).toBe(-1);

    expect(getNextActiveIndex(0, 1, 1)).toBe(0);
    expect(getNextActiveIndex(0, -1, 1)).toBe(0);

    expect(getNextActiveIndex(0, -1, 5)).toBe(4);
    expect(getNextActiveIndex(4, 1, 5)).toBe(0);
    expect(getNextActiveIndex(2, 1, 5)).toBe(3);
  });
});
