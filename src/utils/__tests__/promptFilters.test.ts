import { describe, it, expect } from 'vitest';
import type { PromptCollection, PromptItem } from '../../types/prompt';
import {
  DEFAULT_FILTER_STATE,
  filterAndSortPrompts,
  getTopSuggestedTags,
  normalizeTag,
  toggleTag,
} from '../promptFilters';

function makePrompt(
  overrides: Partial<PromptItem> & { id: string }
): PromptItem {
  return {
    id: overrides.id,
    title: overrides.title ?? `Prompt ${overrides.id}`,
    summary: overrides.summary ?? 'Summary',
    category: overrides.category ?? 'Engineering',
    model: overrides.model ?? 'DeepSeek',
    difficulty: overrides.difficulty ?? 'Pro',
    author: overrides.author ?? 'Tester',
    authorRole: overrides.authorRole ?? 'Engineer',
    tags: overrides.tags ?? ['devops'],
    content: overrides.content ?? 'Body {{var}}',
    variables: overrides.variables ?? [],
    votes: overrides.votes ?? 100,
    copies: overrides.copies ?? 50,
    createdAt: overrides.createdAt ?? '2026-12-06',
    featured: overrides.featured,
  };
}

const SAMPLE_PROMPTS: PromptItem[] = [
  makePrompt({
    id: 'p1',
    title: 'Terraform Hardening',
    category: 'Engineering',
    model: 'DeepSeek',
    tags: ['devops', 'security', 'cloud'],
    votes: 300,
    copies: 500,
    createdAt: '2026-12-04',
    featured: true,
  }),
  makePrompt({
    id: 'p2',
    title: 'SQL Data Mart',
    category: 'Research & Data',
    model: 'DeepSeek',
    tags: ['devops', 'sql'],
    votes: 450,
    copies: 200,
    createdAt: '2026-12-06',
  }),
  makePrompt({
    id: 'p3',
    title: 'Cloud Security Audit',
    category: 'Engineering',
    model: 'Claude',
    tags: ['SECURITY', '#cloud'],
    votes: 120,
    copies: 900,
    createdAt: '2026-12-05',
  }),
];

const SAMPLE_COLLECTIONS: PromptCollection[] = [
  {
    id: 'col-1',
    name: 'Sprint Q1',
    promptIds: ['p1', 'p2'],
    createdAt: '2026-12-06',
  },
];

describe('promptFilters (TC-FLT-01..04)', () => {
  it('TC-FLT-01: normalizes tags (lowercase, strip leading #) and toggles without duplicates', () => {
    expect(normalizeTag('  #SQL  ')).toBe('sql');
    expect(normalizeTag('##DevOps')).toBe('devops');

    const added = toggleTag([], ' #SQL ');
    expect(added).toEqual(['sql']);

    const toggledOff = toggleTag(added, 'SQL');
    expect(toggledOff).toEqual([]);

    const multi = toggleTag(['sql'], '#DevOps');
    expect(multi).toEqual(['sql', 'devops']);
  });

  it('TC-FLT-02: applies strict AND multi-tag filtering (Q1) case-insensitively', () => {
    const oneTag = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, selectedTags: ['security'] },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(oneTag.map((p) => p.id)).toEqual(['p1', 'p3']);

    const twoTags = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, selectedTags: ['#SECURITY', 'devops'] },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(twoTags.map((p) => p.id)).toEqual(['p1']);
  });

  it('TC-FLT-03: intersects all 6 dimensions and sorts immutably across trending/votes/newest', () => {
    const snapshot = [...SAMPLE_PROMPTS];

    const sixDim = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      {
        searchQuery: 'terraform',
        activeCategory: 'Engineering',
        activeModel: 'DeepSeek',
        sortBy: 'trending',
        onlySaved: true,
        activeCollectionId: 'col-1',
        selectedTags: ['devops', 'security'],
      },
      ['p1', 'p3'],
      SAMPLE_COLLECTIONS
    );
    expect(sixDim.map((p) => p.id)).toEqual(['p1']);

    // Unknown collection id must return empty array cleanly
    const unknownCol = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, activeCollectionId: 'non-existent' },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(unknownCol).toEqual([]);

    const byVotes = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, sortBy: 'votes' },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(byVotes.map((p) => p.id)).toEqual(['p2', 'p1', 'p3']);

    const byNewest = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, sortBy: 'newest' },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(byNewest.map((p) => p.id)).toEqual(['p2', 'p3', 'p1']);

    // Original prompts array not mutated
    expect(SAMPLE_PROMPTS.map((p) => p.id)).toEqual(snapshot.map((p) => p.id));
  });

  it('TC-FLT-05: search matches ordinary title text', () => {
    const result = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, searchQuery: 'terraform' },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(result.map((p) => p.id)).toEqual(['p1']);
  });

  it('TC-FLT-06: empty and whitespace-only queries do not filter prompts', () => {
    for (const searchQuery of ['', '   ']) {
      const result = filterAndSortPrompts(
        SAMPLE_PROMPTS,
        { ...DEFAULT_FILTER_STATE, searchQuery },
        [],
        SAMPLE_COLLECTIONS
      );
      expect(result.map((p) => p.id)).toEqual(['p1', 'p2', 'p3']);
    }
  });

  it('TC-FLT-07: search matches case-insensitively', () => {
    const result = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, searchQuery: 'tErRaFoRm' },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(result.map((p) => p.id)).toEqual(['p1']);
  });

  it('TC-FLT-08: trims query edges without normalizing internal whitespace', () => {
    const trimmed = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, searchQuery: '  data mart  ' },
      [],
      SAMPLE_COLLECTIONS
    );
    const internalWhitespace = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, searchQuery: 'data  mart' },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(trimmed.map((p) => p.id)).toEqual(['p2']);
    expect(internalWhitespace).toEqual([]);
  });

  it('TC-FLT-04: computes dynamic top suggested tags sorted by frequency then alphabetically', () => {
    const top = getTopSuggestedTags(SAMPLE_PROMPTS, 3);
    expect(top).toEqual([
      { tag: 'cloud', count: 2 },
      { tag: 'devops', count: 2 },
      { tag: 'security', count: 2 },
    ]);

    const reset = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      DEFAULT_FILTER_STATE,
      [],
      SAMPLE_COLLECTIONS
    );
    expect(reset).toHaveLength(SAMPLE_PROMPTS.length);
  });
});
