import { describe, it, expect } from 'vitest';
import type { PromptItem } from '../../types/prompt';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import { PROJECT_STYLE_DNA_PRESETS } from '../projectStyleDna';
import {
  MAX_PARAM_SNAPSHOTS,
  STORAGE_KEYS,
  loadCollections,
  loadGameProjectsWorkspace,
  loadGraphicsMode,
  loadInitialPrompts,
  loadParamSnapshots,
  loadPipelineState,
  loadProjectStyleDna,
  loadStringArray,
  saveCompactPromptState,
  saveJsonSafe,
  saveParamSnapshots,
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
  it('TC-MIG-01: returns existing valid promptatlas_prompts_v7 without overwriting', () => {
    const storage = new MemoryStorage();
    const v7Prompts = [
      makePrompt({ id: 'custom-v7', title: 'My V7 Custom' }),
      makePrompt({ id: 'seed-1', title: 'Seed 1 Modified Votes', votes: 999 }),
    ];
    storage.setItem(STORAGE_KEYS.prompts, JSON.stringify(v7Prompts));
    storage.setItem(
      STORAGE_KEYS.legacyV5,
      JSON.stringify([makePrompt({ id: 'custom-v5', title: 'Ignored V5' })])
    );

    const loaded = loadInitialPrompts(storage, SEEDS);
    expect(loaded).toHaveLength(2);
    expect(loaded[0].id).toBe('custom-v7');
    expect(loaded[1].votes).toBe(999);
  });

  it('TC-MIG-02: migrates custom-* from v6 > v5 > v4 > v3 > v2 > v1 deduped by id and preserves legacy keys', () => {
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

  it('TC-MIG-06: saveCompactPromptState persists only custom prompts + changed statOverrides under 20 KB at 510+ scale', () => {
    const storage = new MemoryStorage();
    const customPrompt = makePrompt({
      id: 'custom-v7-compact',
      title: 'Custom Compact Prompt',
      votes: 42,
      copies: 9,
    });
    const modifiedSeed: PromptItem = {
      ...SEED_PROMPTS[0],
      votes: SEED_PROMPTS[0].votes + 5,
      copies: SEED_PROMPTS[0].copies + 2,
    };
    const allPrompts: PromptItem[] = [
      customPrompt,
      modifiedSeed,
      ...SEED_PROMPTS.slice(1),
    ];

    const writeResult = saveCompactPromptState(storage, allPrompts, SEED_PROMPTS);
    expect(writeResult.ok).toBe(true);

    const rawSerialized = storage.getItem(STORAGE_KEYS.promptState);
    expect(rawSerialized).not.toBeNull();
    expect(rawSerialized!.length).toBeLessThan(20_000);

    const hydrated = loadInitialPrompts(storage, SEED_PROMPTS);
    expect(hydrated).toHaveLength(SEED_PROMPTS.length + 1);
    expect(hydrated[0].id).toBe('custom-v7-compact');
    expect(hydrated[1].id).toBe(SEED_PROMPTS[0].id);
    expect(hydrated[1].votes).toBe(SEED_PROMPTS[0].votes + 5);
    expect(hydrated[1].copies).toBe(SEED_PROMPTS[0].copies + 2);
  });

  it('TC-MIG-07: migrates custom-* from legacyV6 > v5 > v4 > v3 > v2 > v1 while preserving legacy keys', () => {
    const storage = new MemoryStorage();
    storage.setItem(
      STORAGE_KEYS.legacyV6,
      JSON.stringify([
        makePrompt({ id: 'custom-from-v6', title: 'V6 Custom Priority' }),
        SEED_PROMPTS[0],
      ])
    );
    storage.setItem(
      STORAGE_KEYS.legacyV5,
      JSON.stringify([
        makePrompt({ id: 'custom-from-v6', title: 'Stale Duplicate From V5' }),
        makePrompt({ id: 'custom-from-v5', title: 'Unique From V5' }),
      ])
    );

    const hydrated = loadInitialPrompts(storage, SEED_PROMPTS);
    expect(hydrated).toHaveLength(SEED_PROMPTS.length + 2);
    expect(hydrated[0].id).toBe('custom-from-v6');
    expect(hydrated[0].title).toBe('V6 Custom Priority');
    expect(hydrated[1].id).toBe('custom-from-v5');
    expect(storage.has(STORAGE_KEYS.legacyV6)).toBe(true);
    expect(storage.has(STORAGE_KEYS.legacyV5)).toBe(true);
  });

  it('TC-MIG-08: round-trips loadPipelineState and falls back safely on corrupt or invalid values', () => {
    const storage = new MemoryStorage();
    storage.setItem(
      STORAGE_KEYS.pipelineState,
      JSON.stringify({
        activePipelineId: 'pipeline-dst-school1-cloud-bpy-ink',
        completedByPipeline: {
          'pipeline-dst-school1-cloud-bpy-ink': [2, 1, 2, -5],
          broken: 'not-array',
        },
        valuesByPipeline: {
          'pipeline-dst-school1-cloud-bpy-ink': {
            dst_world: 'Swamp Fog',
            ignored: 123,
          },
        },
        handoffNotesByPipeline: {
          'pipeline-dst-school1-cloud-bpy-ink': {
            '1': 'HEX #18181A locked',
            bad: 'ignore',
          },
        },
        trackFilter: 'free-cloud-code',
        vibeFilter: 'DST',
      })
    );

    const hydrated = loadPipelineState(storage);
    expect(hydrated.activePipelineId).toBe(
      'pipeline-dst-school1-cloud-bpy-ink'
    );
    expect(
      hydrated.completedByPipeline['pipeline-dst-school1-cloud-bpy-ink']
    ).toEqual([1, 2]);
    expect(hydrated.valuesByPipeline['pipeline-dst-school1-cloud-bpy-ink']).toEqual({
      dst_world: 'Swamp Fog',
    });
    expect(
      hydrated.handoffNotesByPipeline['pipeline-dst-school1-cloud-bpy-ink']
    ).toEqual({ 1: 'HEX #18181A locked' });
    expect(hydrated.trackFilter).toBe('free-cloud-code');
    expect(hydrated.vibeFilter).toBe('DST');

    storage.setItem(
      STORAGE_KEYS.pipelineState,
      JSON.stringify({ trackFilter: 'bogus', vibeFilter: 'invalid' })
    );
    const sanitized = loadPipelineState(storage);
    expect(sanitized.trackFilter).toBe('all');
    expect(sanitized.vibeFilter).toBe('all');

    storage.setItem(STORAGE_KEYS.pipelineState, '{corrupt');
    const safeFallback = loadPipelineState(storage);
    expect(safeFallback.activePipelineId).toBe('');
    expect(safeFallback.completedByPipeline).toEqual({});
  });

  it('TC-MIG-09: round-trips loadProjectStyleDna and sanitizes invalid preset/vibe values', () => {
    const storage = new MemoryStorage();
    storage.setItem(
      STORAGE_KEYS.projectStyleDna,
      JSON.stringify({
        enabled: true,
        presetId: 'dst-25d-ink',
        projectName: 'Survival Swamp Test',
        vibeFocus: 'DST',
        targetEngine: 'Godot 4 Sprite3D',
        cameraSpec: 'Ortho 40 deg',
        paletteHex: '#18181A · #D9C7A3',
        materialAndLineRules: 'Dry ink wobble 6fps',
        polyAndScaleBudget: 'Pivot z=0',
        seedOrSrefLock: 'Sheet #01',
        negativeGuardrails: 'No plastic PBR',
      })
    );

    const hydrated = loadProjectStyleDna(storage);
    expect(hydrated.enabled).toBe(true);
    expect(hydrated.presetId).toBe('dst-25d-ink');
    expect(hydrated.projectName).toBe('Survival Swamp Test');
    expect(hydrated.vibeFocus).toBe('DST');

    storage.setItem(
      STORAGE_KEYS.projectStyleDna,
      JSON.stringify({ enabled: true, presetId: 'bad', vibeFocus: 'bogus', projectName: '  ' })
    );
    const sanitized = loadProjectStyleDna(storage);
    expect(sanitized.enabled).toBe(true);
    expect(sanitized.presetId).toBe('diablo4-grimdark');
    expect(sanitized.vibeFocus).toBe('Diablo IV');
    expect(sanitized.projectName.length).toBeGreaterThan(5);
  });

  it('TC-MIG-10: hydrates 3 default projects, migrates active v4.2 Style DNA, and recovers from corrupt payloads', () => {
    const emptyStorage = new MemoryStorage();
    const defaultWs = loadGameProjectsWorkspace(emptyStorage);
    expect(defaultWs.projects).toHaveLength(3);
    expect(defaultWs.activeProjectId).toBe('proj-diablo4-grimdark');

    // Legacy v4.2 DST lock automatically activates & carries over into DST project
    const legacyDst = {
      ...PROJECT_STYLE_DNA_PRESETS['dst-25d-ink'],
      projectName: 'DST Custom Monsoon Run',
      enabled: true,
    };
    const migratedWs = loadGameProjectsWorkspace(emptyStorage, legacyDst);
    expect(migratedWs.activeProjectId).toBe('proj-dst-25d-ink');
    const dstProj = migratedWs.projects.find((p) => p.id === 'proj-dst-25d-ink');
    expect(dstProj?.name).toBe('DST Custom Monsoon Run');
    expect(dstProj?.styleDna.enabled).toBe(true);

    // Valid stored workspace round-trips cleanly
    saveJsonSafe(emptyStorage, STORAGE_KEYS.gameProjects, migratedWs);
    const reloaded = loadGameProjectsWorkspace(emptyStorage);
    expect(reloaded.activeProjectId).toBe('proj-dst-25d-ink');
    expect(reloaded.projects).toHaveLength(3);

    // Corrupt workspace JSON falls back safely to defaults
    emptyStorage.setItem(STORAGE_KEYS.gameProjects, '{corrupted_json');
    const safeRecovery = loadGameProjectsWorkspace(emptyStorage);
    expect(safeRecovery.projects).toHaveLength(3);
  });

  it('TC-MIG-11: round-trips param snapshots, rejects corrupt JSON, strips prototype keys, and caps count', () => {
    const storage = new MemoryStorage();
    expect(loadParamSnapshots(storage)).toEqual([]);

    const dirtyList = [
      {
        id: 'snap-1',
        promptId: 'diablo-boss-gen',
        name: 'Boss Quỷ Băng v1',
        values: JSON.parse(
          '{"asset_subject":"Quỷ Băng","__proto__":"evil","constructor":"bad"}'
        ) as Record<string, string>,
        createdAt: '2026-12-17T00:00:00.000Z',
      },
    ];
    saveParamSnapshots(storage, dirtyList);
    const loaded = loadParamSnapshots(storage);
    expect(loaded).toHaveLength(1);
    expect(loaded[0].name).toBe('Boss Quỷ Băng v1');
    expect(loaded[0].values.asset_subject).toBe('Quỷ Băng');
    expect(
      Object.prototype.hasOwnProperty.call(loaded[0].values, '__proto__')
    ).toBe(false);
    expect(
      Object.prototype.hasOwnProperty.call(loaded[0].values, 'constructor')
    ).toBe(false);

    const oversized = Array.from({ length: MAX_PARAM_SNAPSHOTS + 15 }, (_, i) => ({
      id: `snap-${i}`,
      promptId: 'p1',
      name: `Preset ${i}`,
      values: { k: `v-${i}` },
      createdAt: '2026-12-17T00:00:00.000Z',
    }));
    saveParamSnapshots(storage, oversized);
    expect(loadParamSnapshots(storage)).toHaveLength(MAX_PARAM_SNAPSHOTS);

    storage.setItem(STORAGE_KEYS.paramSnapshots, '{corrupt');
    expect(loadParamSnapshots(storage)).toEqual([]);
  });
});
