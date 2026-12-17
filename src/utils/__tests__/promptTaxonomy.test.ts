import { describe, expect, it } from 'vitest';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import {
  CATEGORY_META,
  DOMAIN_TAB_ORDER,
  QUICK_USECASE_PRESETS,
  SUBTOPIC_DEFINITIONS,
  getPrimarySubtopic,
  getPromptSubtopics,
  getSubtopicById,
  getSubtopicsForCategory,
} from '../promptTaxonomy';
import {
  DEFAULT_FILTER_STATE,
  computeFacetCounts,
  countActiveFilters,
  filterAndSortPrompts,
} from '../promptFilters';

describe('promptTaxonomy & faceted discovery', () => {
  it('maps 100% of curated prompts to >= 1 subtopic within their own category', () => {
    expect(SEED_PROMPTS.length).toBeGreaterThanOrEqual(700);
    expect(DOMAIN_TAB_ORDER[0]).toBe('Graphics & 3D');
    expect(DOMAIN_TAB_ORDER[1]).toBe('Game & 3D Art');

    for (const prompt of SEED_PROMPTS) {
      expect(CATEGORY_META[prompt.category]).toBeDefined();
      expect(CATEGORY_META[prompt.category].viLabel.length).toBeGreaterThan(2);

      const subIds = getPromptSubtopics(prompt);
      expect(subIds.length).toBeGreaterThanOrEqual(1);

      const primary = getPrimarySubtopic(prompt);
      expect(primary).toBeDefined();
      expect(primary?.category).toBe(prompt.category);

      for (const sid of subIds) {
        const def = getSubtopicById(sid);
        expect(def?.category).toBe(prompt.category);
      }
    }
  });

  it('guarantees all curated subtopics have at least 5 matching prompts (Dual-Track >= 10)', () => {
    expect(SUBTOPIC_DEFINITIONS).toHaveLength(47);

    const facetCounts = computeFacetCounts(
      SEED_PROMPTS,
      DEFAULT_FILTER_STATE,
      [],
      []
    );

    for (const sub of SUBTOPIC_DEFINITIONS) {
      const catSubs = getSubtopicsForCategory(sub.category);
      expect(catSubs.some((s) => s.id === sub.id)).toBe(true);
      expect(facetCounts.subtopics[sub.id] ?? 0).toBeGreaterThanOrEqual(5);
    }

    expect(
      facetCounts.subtopics['game-cloud-bpy-procedural'] ?? 0
    ).toBeGreaterThanOrEqual(10);
    expect(
      facetCounts.subtopics['game-external-web-plugins'] ?? 0
    ).toBeGreaterThanOrEqual(10);
  });

  it('resolves every quick use-case preset to non-empty matching prompts', () => {
    expect(QUICK_USECASE_PRESETS).toHaveLength(17);

    for (const preset of QUICK_USECASE_PRESETS) {
      const sub = getSubtopicById(preset.subtopicId);
      expect(sub).toBeDefined();
      expect(sub?.category).toBe(preset.category);

      const matches = filterAndSortPrompts(
        SEED_PROMPTS,
        {
          ...DEFAULT_FILTER_STATE,
          activeCategory: preset.category,
          activeSubtopic: preset.subtopicId,
        },
        [],
        []
      );
      expect(matches.length).toBeGreaterThanOrEqual(5);
    }
  });

  it('cross-filters facet counts and prioritizes domain contextual tags', () => {
    const bizFacets = computeFacetCounts(
      SEED_PROMPTS,
      {
        ...DEFAULT_FILTER_STATE,
        activeCategory: 'Product & Business',
        activeSubtopic: 'biz-ecommerce',
      },
      [],
      []
    );

    const engFacets = computeFacetCounts(
      SEED_PROMPTS,
      {
        ...DEFAULT_FILTER_STATE,
        activeCategory: 'Engineering',
      },
      [],
      []
    );

    expect(bizFacets.contextualTags.length).toBeGreaterThan(0);
    expect(engFacets.contextualTags.length).toBeGreaterThan(0);
    expect(bizFacets.contextualTags[0]?.tag).not.toBe(
      engFacets.contextualTags[0]?.tag
    );
    expect(bizFacets.categories.Engineering).toBeGreaterThan(50);
    expect(bizFacets.gradeSCount).toBeGreaterThan(0);
  });

  it('tracks active filter count cleanly without double-counting', () => {
    expect(countActiveFilters(DEFAULT_FILTER_STATE)).toBe(0);
    expect(
      countActiveFilters({
        ...DEFAULT_FILTER_STATE,
        searchQuery: 'shopee',
        activeCategory: 'Product & Business',
        activeSubtopic: 'biz-ecommerce',
        selectedModels: ['Claude', 'GPT'],
        selectedDifficulties: ['Studio'],
        minQualityGrade: 'S',
        onlyFeatured: true,
        selectedTags: ['ecommerce'],
      })
    ).toBe(8);
  });

  it('cross-filters v3.3 categories and subtopics for Game & 3D Art (145) and Graphics & 3D (88)', () => {
    const baseState = {
      searchQuery: '',
      activeSubtopic: null,
      activeModel: 'All' as const,
      selectedModels: [],
      selectedDifficulties: [],
      minQualityGrade: 'All' as const,
      onlyFeatured: false,
      sortBy: 'trending' as const,
      onlySaved: false,
      activeCollectionId: null,
      selectedTags: [],
      tagMatchMode: 'and' as const,
    };

    const gameFacets = computeFacetCounts(
      SEED_PROMPTS,
      { ...baseState, activeCategory: 'Game & 3D Art' },
      [],
      []
    );
    expect(gameFacets.categories['Game & 3D Art']).toBe(165);
    expect(gameFacets.subtopics['game-cloud-bpy-procedural']).toBeGreaterThanOrEqual(10);
    expect(gameFacets.subtopics['game-external-web-plugins']).toBeGreaterThanOrEqual(10);
    expect(gameFacets.subtopics['game-ai-free-pipeline']).toBeGreaterThanOrEqual(30);
    expect(gameFacets.subtopics['game-vibe-diablo-poe2']).toBeGreaterThanOrEqual(10);
    expect(gameFacets.subtopics['game-vibe-dst-indie']).toBeGreaterThanOrEqual(15);
    expect(gameFacets.subtopics['game-vfx-animation']).toBeGreaterThanOrEqual(25);
    expect(gameFacets.subtopics['blender-3d-pipeline']).toBeGreaterThanOrEqual(20);
    expect(gameFacets.subtopics['game-design-systems']).toBeGreaterThanOrEqual(15);
    expect(gameFacets.subtopics['game-engine-dev']).toBeGreaterThanOrEqual(15);
    expect(gameFacets.subtopics['game-assets-pbr']).toBeGreaterThanOrEqual(11);
    expect(gameFacets.subtopics['concept-art-illustration']).toBeGreaterThanOrEqual(11);

    const gfxFacets = computeFacetCounts(
      SEED_PROMPTS,
      { ...baseState, activeCategory: 'Graphics & 3D' },
      [],
      []
    );
    expect(gfxFacets.categories['Graphics & 3D']).toBe(88);
    expect(gfxFacets.subtopics['gfx-graphic-design']).toBeGreaterThanOrEqual(25);
  });
});
