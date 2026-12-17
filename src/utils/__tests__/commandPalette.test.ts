import { describe, it, expect } from 'vitest';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import { SKILLS_CATALOG } from '../../data/skillsCatalog';
import { PRODUCTION_PIPELINES } from '../../data/workflows';
import type { PromptItem } from '../../types/prompt';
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

  it('CR-02 regression: matches prompt framework, id, and partial model name', () => {
    const syntheticPrompt: PromptItem = {
      id: 'unique-id-alpha-9000',
      title: 'Minimal Card Title',
      summary: 'Concise description',
      category: 'Engineering',
      model: 'DeepSeek',
      difficulty: 'Pro',
      author: 'QA',
      authorRole: 'Reviewer',
      tags: ['alpha'],
      content: 'Plain body without special keywords.',
      variables: [],
      votes: 10,
      copies: 5,
      createdAt: '2026-12-06',
      framework: 'Zeta Matrix Framework',
    };

    const byFramework = searchCommandPalette('zeta matrix', [syntheticPrompt], []);
    expect(byFramework).toHaveLength(1);
    expect(byFramework[0].kind === 'prompt' && byFramework[0].prompt.id).toBe(
      'unique-id-alpha-9000'
    );

    const byId = searchCommandPalette('alpha-9000', [syntheticPrompt], []);
    expect(byId).toHaveLength(1);
    expect(byId[0].kind === 'prompt' && byId[0].prompt.id).toBe(
      'unique-id-alpha-9000'
    );

    const byPartialModel = searchCommandPalette('deep', [syntheticPrompt], []);
    expect(byPartialModel).toHaveLength(1);
    expect(byPartialModel[0].kind === 'prompt' && byPartialModel[0].prompt.model).toBe(
      'DeepSeek'
    );

    const seedByModelPrefix = searchCommandPalette('deep', SEED_PROMPTS, []);
    expect(
      seedByModelPrefix.some(
        (item) => item.kind === 'prompt' && item.prompt.model === 'DeepSeek'
      )
    ).toBe(true);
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

  it('TC-CMD-03: matches diacritic-free Vietnamese queries and mild typos without breaking non-matches', () => {
    const diacriticFree = searchCommandPalette(
      'toi uu sql',
      SEED_PROMPTS,
      SKILLS_CATALOG
    );
    expect(
      diacriticFree.some(
        (i) => i.kind === 'prompt' && i.prompt.id === 'sql-query-turbo'
      )
    ).toBe(true);

    const typoMatch = searchCommandPalette(
      'terrafom',
      SEED_PROMPTS,
      SKILLS_CATALOG
    );
    expect(
      typoMatch.some(
        (i) =>
          i.kind === 'prompt' &&
          i.prompt.id === 'devops-terraform-k8s-hardening'
      )
    ).toBe(true);
  });

  it('TC-CMD-04: searches Dual-Track pipelines, enforces maxPipelines, and surfaces top pipelines when query is empty', () => {
    const emptyWithPipelines = searchCommandPalette(
      '',
      SEED_PROMPTS,
      SKILLS_CATALOG,
      {},
      PRODUCTION_PIPELINES
    );
    const defaultPipelines = emptyWithPipelines.filter(
      (i) => i.kind === 'pipeline'
    );
    expect(defaultPipelines).toHaveLength(3);

    const diabloPipelines = searchCommandPalette(
      'diablo 4',
      SEED_PROMPTS,
      SKILLS_CATALOG,
      { maxPipelines: 2 },
      PRODUCTION_PIPELINES
    ).filter((i) => i.kind === 'pipeline');
    expect(diabloPipelines.length).toBeGreaterThanOrEqual(1);
    expect(diabloPipelines.length).toBeLessThanOrEqual(2);
    expect(
      diabloPipelines.some(
        (i) =>
          i.kind === 'pipeline' &&
          i.pipeline.vibeFocus === 'Diablo IV'
      )
    ).toBe(true);

    const cloudPipelines = searchCommandPalette(
      'blender cloud',
      SEED_PROMPTS,
      SKILLS_CATALOG,
      { maxPipelines: 4 },
      PRODUCTION_PIPELINES
    ).filter((i) => i.kind === 'pipeline');
    expect(
      cloudPipelines.some(
        (i) =>
          i.kind === 'pipeline' &&
          i.pipeline.productionTrack === 'free-cloud-code'
      )
    ).toBe(true);
  });
});
