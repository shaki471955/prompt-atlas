import { describe, it, expect } from 'vitest';
import type { PromptItem } from '../../types/prompt';
import {
  STORAGE_KEYS,
  loadCollections,
  loadGraphicsMode,
  loadInitialPrompts,
  loadStringArray,
  saveJsonSafe,
  type StorageLike,
} from '../storageMigration';

class MemoryStorage implements StorageLike {
  private readonly store = new Map<string, string>();

  getItem(key: string): string | null {
    return this.store.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.store.set(key, value);
  }

  has(key: string): boolean {
    return this.store.has(key);
  }
}

function makePrompt(overrides: Partial<PromptItem> & { id: string }): PromptItem {
  return {
    id: overrides.id,
    title: overrides.title ?? `Title ${overrides.id}`,
    summary: overrides.summary ?? 'Summary text',
    category: overrides.category ?? 'Engineering',
    model: overrides.model ?? 'Claude',
    difficulty: overrides.difficulty ?? 'Pro',
    author: overrides.author ?? 'Tester',
    authorRole: overrides.authorRole ?? 'Engineer',
    tags: overrides.tags ?? ['test'],
    content: overrides.content ?? 'Hello {{name}}',
    variables: overrides.variables ?? [
      {
        key: 'name',
        label: 'Name',
        placeholder: 'Enter name',
        defaultValue: 'World',
      },
    ],
    votes: overrides.votes ?? 10,
    copies: overrides.copies ?? 5,
    createdAt: overrides.createdAt ?? '2026-12-06',
  };
}

const SEEDS: PromptItem[] = [
  makePrompt({ id: 'seed-1', title: 'Seed 1' }),
  makePrompt({ id: 'seed-2', title: 'Seed 2' }),
];

describe('storageMigration', () => {
  it('TC-MIG-01: returns existing valid promptatlas_prompts_v6 without overwriting', () => {
    const storage = new MemoryStorage();
    const v6Prompts = [
      makePrompt({ id: 'custom-v6', title: 'My V6 Custom' }),
      makePrompt({ id: 'seed-1', title: 'Seed 1 Modified Votes', votes: 999 }),
    ];
    storage.setItem(STORAGE_KEYS.prompts, JSON.stringify(v6Prompts));
    storage.setItem(
      STORAGE_KEYS.legacyV5,
      JSON.stringify([makePrompt({ id: 'custom-v5', title: 'Ignored V5' })])
    );

    const loaded = loadInitialPrompts(storage, SEEDS);
    expect(loaded).toHaveLength(2);
    expect(loaded[0].id).toBe('custom-v6');
    expect(loaded[1].votes).toBe(999);
  });

  it('TC-MIG-02: migrates custom-* from v5 > v4 > v3 > v2 > v1 deduped by id and preserves legacy keys', () => {
    const storage = new MemoryStorage();
    storage.setItem(
      STORAGE_KEYS.legacyV5,
      JSON.stringify([
        makePrompt({ id: 'custom-v5-only', title: 'Custom V5 Top' }),
        makePrompt({ id: 'custom-a', title: 'Custom A from v5' }),
        makePrompt({ id: 'seed-old', title: 'Old seed ignored' }),
      ])
    );
    storage.setItem(
      STORAGE_KEYS.legacyV4,
      JSON.stringify([
        makePrompt({ id: 'custom-a', title: 'Custom A from v4 (stale)' }),
        makePrompt({ id: 'custom-b', title: 'Custom B from v4' }),
      ])
    );
    storage.setItem(
      STORAGE_KEYS.legacyV3,
      JSON.stringify([
        makePrompt({ id: 'custom-b', title: 'Custom B from v3 (stale)' }),
        makePrompt({ id: 'custom-c', title: 'Custom C from v3' }),
      ])
    );
    storage.setItem(
      STORAGE_KEYS.legacyV2,
      JSON.stringify([
        makePrompt({ id: 'custom-c', title: 'Custom C from v2 (stale)' }),
        makePrompt({ id: 'custom-d', title: 'Custom D from v2' }),
      ])
    );
    storage.setItem(
      STORAGE_KEYS.legacyPrompts,
      JSON.stringify([makePrompt({ id: 'custom-e', title: 'Custom E from v1' })])
    );

    const loaded = loadInitialPrompts(storage, SEEDS);
    expect(loaded.map((p) => p.id)).toEqual([
      'custom-v5-only',
      'custom-a',
      'custom-b',
      'custom-c',
      'custom-d',
      'custom-e',
      'seed-1',
      'seed-2',
    ]);
    expect(loaded[1].title).toBe('Custom A from v5');
    // Must not delete legacy keys so rollback remains lossless
    expect(storage.has(STORAGE_KEYS.legacyV5)).toBe(true);
    expect(storage.has(STORAGE_KEYS.legacyV4)).toBe(true);
    expect(storage.has(STORAGE_KEYS.legacyV3)).toBe(true);
    expect(storage.has(STORAGE_KEYS.legacyV2)).toBe(true);
    expect(storage.has(STORAGE_KEYS.legacyPrompts)).toBe(true);
  });

  it('TC-MIG-03: survives malformed JSON, non-array payloads, and invalid array entries in legacy keys', () => {
    const storage = new MemoryStorage();
    storage.setItem(STORAGE_KEYS.legacyV5, '{broken-v5');
    storage.setItem(STORAGE_KEYS.legacyV4, '{broken-v4');
    storage.setItem(STORAGE_KEYS.legacyV3, '{broken-json');
    storage.setItem(STORAGE_KEYS.legacyV2, JSON.stringify({ not: 'an-array' }));
    storage.setItem(
      STORAGE_KEYS.legacyPrompts,
      JSON.stringify([
        null,
        { title: 'no-id' },
        { id: 123 },
        makePrompt({ id: 'custom-valid', title: 'Valid Custom' }),
      ])
    );

    const loaded = loadInitialPrompts(storage, SEEDS);
    expect(loaded.map((p) => p.id)).toEqual(['custom-valid', 'seed-1', 'seed-2']);
  });

  it('TC-MIG-04: falls back cleanly to legacy migration when v6 is corrupt or non-array', () => {
    const storage = new MemoryStorage();
    storage.setItem(STORAGE_KEYS.prompts, 'null');
    storage.setItem(
      STORAGE_KEYS.legacyV5,
      JSON.stringify([makePrompt({ id: 'custom-recovered', title: 'Recovered' })])
    );

    const loaded = loadInitialPrompts(storage, SEEDS);
    expect(loaded.map((p) => p.id)).toEqual([
      'custom-recovered',
      'seed-1',
      'seed-2',
    ]);
  });

  it('TC-MIG-05: saveJsonSafe catches QuotaExceededError and returns ok=false without throwing', () => {
    const failingStorage: StorageLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error('QuotaExceededError: Storage limit exceeded');
      },
    };

    const result = saveJsonSafe(failingStorage, STORAGE_KEYS.prompts, SEEDS);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toContain('QuotaExceededError');
    }
  });

  it('validates string arrays, graphicsMode, and collections safely', () => {
    const storage = new MemoryStorage();
    storage.setItem(STORAGE_KEYS.upvoted, JSON.stringify(['a', 123, null, 'a', 'b']));
    storage.setItem(STORAGE_KEYS.mode, JSON.stringify('invalid-mode'));
    storage.setItem(
      STORAGE_KEYS.collections,
      JSON.stringify([
        null,
        { id: 'c1', name: '  Sprint Q1  ', promptIds: ['p1', 42, 'p1'], createdAt: '2026-12-06' },
        { id: 'c1', name: 'Duplicate ID', promptIds: [], createdAt: '2026-12-06' },
      ])
    );

    expect(loadStringArray(storage, STORAGE_KEYS.upvoted)).toEqual(['a', 'b']);
    expect(loadGraphicsMode(storage)).toBe('prism');

    storage.setItem(STORAGE_KEYS.mode, JSON.stringify('lattice'));
    expect(loadGraphicsMode(storage)).toBe('lattice');

    const collections = loadCollections(storage);
    expect(collections).toEqual([
      {
        id: 'c1',
        name: 'Sprint Q1',
        promptIds: ['p1'],
        createdAt: '2026-12-06',
      },
    ]);
  });

  it('CR-04 regression: rejects stored prompts with non-string framework or non-boolean featured', () => {
    const storage = new MemoryStorage();
    storage.setItem(
      STORAGE_KEYS.prompts,
      JSON.stringify([
        {
          ...makePrompt({ id: 'corrupt-framework-obj' }),
          framework: { nested: true },
        },
        {
          ...makePrompt({ id: 'corrupt-framework-num' }),
          framework: 123,
        },
        {
          ...makePrompt({ id: 'corrupt-featured-str' }),
          featured: 'yes',
        },
        {
          ...makePrompt({ id: 'valid-optional-fields' }),
          framework: 'CRAFT',
          featured: true,
        },
      ])
    );

    const loaded = loadInitialPrompts(storage, SEEDS);
    expect(loaded.map((p) => p.id)).toEqual(['valid-optional-fields']);
    expect(loaded[0].framework).toBe('CRAFT');
    expect(loaded[0].featured).toBe(true);
  });
});
