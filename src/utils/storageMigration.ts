import type {
  GraphicsMode,
  PipelinePersistedState,
  ProductionTrack,
  ProjectStyleDna,
  ProjectStyleDnaPresetId,
  PromptCategory,
  PromptCollection,
  PromptItem,
  PromptVariable,
  TargetModel,
  VibeFocus,
} from '../types/prompt';
import { DEFAULT_PROJECT_STYLE_DNA } from './projectStyleDna';

export const STORAGE_KEYS = {
  promptState: 'promptatlas_prompt_state_v7',
  prompts: 'promptatlas_prompts_v7',
  legacyV6: 'promptatlas_prompts_v6',
  legacyV5: 'promptatlas_prompts_v5',
  legacyV4: 'promptatlas_prompts_v4',
  legacyV3: 'promptatlas_prompts_v3',
  legacyV2: 'promptatlas_prompts_v2',
  legacyPrompts: 'promptatlas_prompts_v1',
  collections: 'promptatlas_collections_v1',
  upvoted: 'promptatlas_upvoted_v1',
  bookmarked: 'promptatlas_bookmarked_v1',
  mode: 'promptatlas_graphics_mode_v1',
  pipelineState: 'promptatlas_pipeline_state_v1',
  projectStyleDna: 'promptatlas_project_style_dna_v1',
} as const;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export type StorageWriteResult =
  | { ok: true }
  | { ok: false; error: string };

const VALID_CATEGORIES = new Set<PromptCategory>([
  'Engineering',
  'Graphics & 3D',
  'Game & 3D Art',
  'Product & Business',
  'Writing & Content',
  'Research & Data',
  'AI Agents & Automation',
  'Office & Slides',
  'Learning & Career',
]);

const VALID_MODELS = new Set<TargetModel>([
  'Universal',
  'Gemini',
  'Claude',
  'GPT',
  'DeepSeek',
]);

const VALID_DIFFICULTIES = new Set<PromptItem['difficulty']>([
  'Starter',
  'Pro',
  'Studio',
]);

const VALID_GRAPHICS_MODES = new Set<GraphicsMode>([
  'prism',
  'lattice',
  'grid',
]);

const PROTOTYPE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidPromptVariable(value: unknown): value is PromptVariable {
  if (!isRecord(value)) return false;
  return (
    typeof value.key === 'string' &&
    value.key.trim().length > 0 &&
    typeof value.label === 'string' &&
    typeof value.placeholder === 'string' &&
    typeof value.defaultValue === 'string'
  );
}

function isStoredPromptItem(value: unknown): value is PromptItem {
  if (!isRecord(value)) return false;
  if (typeof value.id !== 'string' || value.id.trim().length === 0) return false;
  if (typeof value.title !== 'string' || value.title.trim().length === 0) {
    return false;
  }
  if (typeof value.summary !== 'string') return false;
  if (
    typeof value.category !== 'string' ||
    !VALID_CATEGORIES.has(value.category as PromptCategory)
  ) {
    return false;
  }
  if (
    typeof value.model !== 'string' ||
    !VALID_MODELS.has(value.model as TargetModel)
  ) {
    return false;
  }
  if (
    typeof value.difficulty !== 'string' ||
    !VALID_DIFFICULTIES.has(value.difficulty as PromptItem['difficulty'])
  ) {
    return false;
  }
  if (typeof value.author !== 'string' || typeof value.authorRole !== 'string') {
    return false;
  }
  if (typeof value.content !== 'string' || value.content.trim().length === 0) {
    return false;
  }
  if (
    !Array.isArray(value.tags) ||
    !value.tags.every((t) => typeof t === 'string')
  ) {
    return false;
  }
  if (
    !Array.isArray(value.variables) ||
    !value.variables.every((v) => isValidPromptVariable(v))
  ) {
    return false;
  }
  if (
    typeof value.votes !== 'number' ||
    !Number.isFinite(value.votes) ||
    value.votes < 0
  ) {
    return false;
  }
  if (
    typeof value.copies !== 'number' ||
    !Number.isFinite(value.copies) ||
    value.copies < 0
  ) {
    return false;
  }
  if (typeof value.createdAt !== 'string') return false;
  if (value.framework !== undefined && typeof value.framework !== 'string') {
    return false;
  }
  if (value.featured !== undefined && typeof value.featured !== 'boolean') {
    return false;
  }
  return true;
}

function readRawJson(storage: StorageLike | null | undefined, key: string): unknown {
  if (!storage) return null;
  try {
    const raw = storage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

function readPromptArray(
  storage: StorageLike | null | undefined,
  key: string
): PromptItem[] {
  const parsed = readRawJson(storage, key);
  if (!Array.isArray(parsed)) return [];
  const valid: PromptItem[] = [];
  for (const entry of parsed) {
    if (isStoredPromptItem(entry)) {
      valid.push(entry);
    }
  }
  return valid;
}

export interface PromptStatOverride {
  votes: number;
  copies: number;
}

export interface CompactPromptStateV7 {
  version: 7;
  customPrompts: PromptItem[];
  statOverrides: Record<string, PromptStatOverride>;
}

function isValidStatOverride(val: unknown): val is PromptStatOverride {
  if (!val || typeof val !== 'object') return false;
  const rec = val as Record<string, unknown>;
  return (
    typeof rec.votes === 'number' &&
    Number.isFinite(rec.votes) &&
    rec.votes >= 0 &&
    typeof rec.copies === 'number' &&
    Number.isFinite(rec.copies) &&
    rec.copies >= 0
  );
}

function readCompactPromptState(
  storage: StorageLike | null | undefined,
  key: string
): CompactPromptStateV7 | null {
  const parsed = readRawJson(storage, key);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return null;
  }

  const record = parsed as Record<string, unknown>;
  if (record.version !== 7 || !Array.isArray(record.customPrompts)) {
    return null;
  }

  const customPrompts: PromptItem[] = [];
  for (const entry of record.customPrompts) {
    if (isStoredPromptItem(entry)) {
      customPrompts.push(entry);
    }
  }

  const statOverrides: Record<string, PromptStatOverride> = {};
  if (
    record.statOverrides &&
    typeof record.statOverrides === 'object' &&
    !Array.isArray(record.statOverrides)
  ) {
    for (const [id, override] of Object.entries(
      record.statOverrides as Record<string, unknown>
    )) {
      if (id.length > 0 && !PROTOTYPE_KEYS.has(id) && isValidStatOverride(override)) {
        statOverrides[id] = {
          votes: Math.floor(override.votes),
          copies: Math.floor(override.copies),
        };
      }
    }
  }

  return {
    version: 7,
    customPrompts,
    statOverrides,
  };
}

/**
 * Persists only user-created / imported non-seed prompts plus vote/copy deltas on seed prompts,
 * keeping localStorage footprint < 20 KB even at 500+ prompts.
 */
export function saveCompactPromptState(
  storage: StorageLike | null | undefined,
  prompts: readonly PromptItem[],
  seedPrompts: readonly PromptItem[]
): StorageWriteResult {
  const seedById = new Map(seedPrompts.map((seed) => [seed.id, seed]));
  const customPrompts: PromptItem[] = [];
  const statOverrides: Record<string, PromptStatOverride> = {};
  const seenCustomIds = new Set<string>();

  for (const item of prompts) {
    const seed = seedById.get(item.id);
    if (!seed) {
      if (!seenCustomIds.has(item.id)) {
        seenCustomIds.add(item.id);
        customPrompts.push(item);
      }
      continue;
    }

    if (item.votes !== seed.votes || item.copies !== seed.copies) {
      statOverrides[item.id] = {
        votes: Math.max(0, Math.floor(item.votes)),
        copies: Math.max(0, Math.floor(item.copies)),
      };
    }
  }

  const payload: CompactPromptStateV7 = {
    version: 7,
    customPrompts,
    statOverrides,
  };

  return saveJsonSafe(storage, STORAGE_KEYS.promptState, payload);
}

/**
 * Loads initial prompts from compact promptatlas_prompt_state_v7 when valid,
 * or raw promptatlas_prompts_v7 when non-empty.
 * Otherwise migrates all valid custom-* prompts from v6 > v5 > v4 > v3 > v2 > v1 (deduped by id)
 * and prepends them ahead of seedPrompts. Never deletes legacy keys so rollback is safe.
 */
export function loadInitialPrompts(
  storage: StorageLike | null | undefined,
  seedPrompts: readonly PromptItem[]
): PromptItem[] {
  const compactV7 = readCompactPromptState(storage, STORAGE_KEYS.promptState);
  if (compactV7) {
    const seen = new Set<string>();
    const customList: PromptItem[] = [];
    for (const item of compactV7.customPrompts) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        customList.push(item);
      }
    }

    const hydratedSeeds: PromptItem[] = [];
    for (const seed of seedPrompts) {
      if (seen.has(seed.id)) continue;
      seen.add(seed.id);
      const override = compactV7.statOverrides[seed.id];
      if (override) {
        hydratedSeeds.push({
          ...seed,
          votes: override.votes,
          copies: override.copies,
        });
      } else {
        hydratedSeeds.push(seed);
      }
    }

    return [...customList, ...hydratedSeeds];
  }

  const existingV7 = readPromptArray(storage, STORAGE_KEYS.prompts);
  if (existingV7.length > 0) {
    return existingV7;
  }

  const legacyV6 = readPromptArray(storage, STORAGE_KEYS.legacyV6);
  const legacyV5 = readPromptArray(storage, STORAGE_KEYS.legacyV5);
  const legacyV4 = readPromptArray(storage, STORAGE_KEYS.legacyV4);
  const legacyV3 = readPromptArray(storage, STORAGE_KEYS.legacyV3);
  const legacyV2 = readPromptArray(storage, STORAGE_KEYS.legacyV2);
  const legacyV1 = readPromptArray(storage, STORAGE_KEYS.legacyPrompts);

  const seenCustom = new Set<string>();
  const customOnes: PromptItem[] = [];

  for (const item of [
    ...legacyV6,
    ...legacyV5,
    ...legacyV4,
    ...legacyV3,
    ...legacyV2,
    ...legacyV1,
  ]) {
    if (item.id.startsWith('custom-') && !seenCustom.has(item.id)) {
      seenCustom.add(item.id);
      customOnes.push(item);
    }
  }

  const mergedIds = new Set(seenCustom);
  const safeSeeds = seedPrompts.filter((seed) => {
    if (mergedIds.has(seed.id)) return false;
    mergedIds.add(seed.id);
    return true;
  });

  return [...customOnes, ...safeSeeds];
}

export function loadStringArray(
  storage: StorageLike | null | undefined,
  key: string
): string[] {
  const parsed = readRawJson(storage, key);
  if (!Array.isArray(parsed)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const entry of parsed) {
    if (typeof entry === 'string' && entry.length > 0 && !seen.has(entry)) {
      seen.add(entry);
      result.push(entry);
    }
  }
  return result;
}

export function loadGraphicsMode(
  storage: StorageLike | null | undefined,
  key: string = STORAGE_KEYS.mode
): GraphicsMode {
  const parsed = readRawJson(storage, key);
  if (
    typeof parsed === 'string' &&
    VALID_GRAPHICS_MODES.has(parsed as GraphicsMode)
  ) {
    return parsed as GraphicsMode;
  }
  return 'prism';
}

export function loadCollections(
  storage: StorageLike | null | undefined,
  key: string = STORAGE_KEYS.collections
): PromptCollection[] {
  const parsed = readRawJson(storage, key);
  if (!Array.isArray(parsed)) return [];

  const seenIds = new Set<string>();
  const result: PromptCollection[] = [];

  for (const entry of parsed) {
    if (!isRecord(entry)) continue;
    if (typeof entry.id !== 'string' || entry.id.trim().length === 0) continue;
    if (seenIds.has(entry.id)) continue;
    if (typeof entry.name !== 'string' || entry.name.trim().length === 0) continue;
    if (!Array.isArray(entry.promptIds)) continue;
    if (typeof entry.createdAt !== 'string') continue;

    const cleanPromptIds = Array.from(
      new Set(
        entry.promptIds.filter(
          (pid): pid is string => typeof pid === 'string' && pid.trim().length > 0
        )
      )
    );

    seenIds.add(entry.id);
    result.push({
      id: entry.id,
      name: entry.name.trim(),
      promptIds: cleanPromptIds,
      createdAt: entry.createdAt,
    });
  }

  return result;
}

const VALID_PIPELINE_TRACKS = new Set<ProductionTrack | 'all'>([
  'all',
  'free-cloud-code',
  'external-web-plugins',
]);

const VALID_PIPELINE_VIBES = new Set<VibeFocus | 'all'>([
  'all',
  'DST',
  'Diablo IV',
  'PoE 2',
  'Multi-Vibe',
]);

export function loadPipelineState(
  storage: StorageLike | null | undefined,
  key: string = STORAGE_KEYS.pipelineState
): PipelinePersistedState {
  const fallback: PipelinePersistedState = {
    activePipelineId: '',
    completedByPipeline: {},
    valuesByPipeline: {},
    handoffNotesByPipeline: {},
    trackFilter: 'all',
    vibeFilter: 'all',
  };
  const parsed = readRawJson(storage, key);
  if (!isRecord(parsed)) return fallback;

  const activePipelineId =
    typeof parsed.activePipelineId === 'string' ? parsed.activePipelineId : '';

  const trackFilter: ProductionTrack | 'all' =
    typeof parsed.trackFilter === 'string' &&
    VALID_PIPELINE_TRACKS.has(parsed.trackFilter as ProductionTrack | 'all')
      ? (parsed.trackFilter as ProductionTrack | 'all')
      : 'all';

  const vibeFilter: VibeFocus | 'all' =
    typeof parsed.vibeFilter === 'string' &&
    VALID_PIPELINE_VIBES.has(parsed.vibeFilter as VibeFocus | 'all')
      ? (parsed.vibeFilter as VibeFocus | 'all')
      : 'all';

  const completedByPipeline: Record<string, number[]> = {};
  if (isRecord(parsed.completedByPipeline)) {
    for (const [pipelineId, rawSteps] of Object.entries(
      parsed.completedByPipeline
    )) {
      if (!Array.isArray(rawSteps)) continue;
      const cleanSteps = Array.from(
        new Set(
          rawSteps.filter(
            (n): n is number =>
              typeof n === 'number' && Number.isInteger(n) && n >= 1
          )
        )
      ).sort((a, b) => a - b);
      if (cleanSteps.length > 0) {
        completedByPipeline[pipelineId] = cleanSteps;
      }
    }
  }

  const valuesByPipeline: Record<string, Record<string, string>> = {};
  if (isRecord(parsed.valuesByPipeline)) {
    for (const [pipelineId, rawVars] of Object.entries(parsed.valuesByPipeline)) {
      if (!isRecord(rawVars)) continue;
      const varMap: Record<string, string> = {};
      for (const [varKey, rawVal] of Object.entries(rawVars)) {
        if (typeof rawVal === 'string') {
          varMap[varKey] = rawVal;
        }
      }
      valuesByPipeline[pipelineId] = varMap;
    }
  }

  const handoffNotesByPipeline: Record<string, Record<number, string>> = {};
  if (isRecord(parsed.handoffNotesByPipeline)) {
    for (const [pipelineId, rawNotes] of Object.entries(
      parsed.handoffNotesByPipeline
    )) {
      if (!isRecord(rawNotes)) continue;
      const notesMap: Record<number, string> = {};
      for (const [stepKey, rawNote] of Object.entries(rawNotes)) {
        const stepNum = Number(stepKey);
        if (
          Number.isInteger(stepNum) &&
          stepNum >= 1 &&
          typeof rawNote === 'string' &&
          rawNote.trim().length > 0
        ) {
          notesMap[stepNum] = rawNote;
        }
      }
      if (Object.keys(notesMap).length > 0) {
        handoffNotesByPipeline[pipelineId] = notesMap;
      }
    }
  }

  return {
    activePipelineId,
    completedByPipeline,
    valuesByPipeline,
    handoffNotesByPipeline,
    trackFilter,
    vibeFilter,
  };
}

const VALID_STYLE_PRESETS = new Set<ProjectStyleDnaPresetId>([
  'dst-25d-ink',
  'diablo4-grimdark',
  'poe2-vaal-baroque',
  'custom',
]);

export function loadProjectStyleDna(
  storage: StorageLike | null | undefined,
  key: string = STORAGE_KEYS.projectStyleDna
): ProjectStyleDna {
  const fallback: ProjectStyleDna = { ...DEFAULT_PROJECT_STYLE_DNA };
  const parsed = readRawJson(storage, key);
  if (!isRecord(parsed)) return fallback;

  const presetId: ProjectStyleDnaPresetId =
    typeof parsed.presetId === 'string' &&
    VALID_STYLE_PRESETS.has(parsed.presetId as ProjectStyleDnaPresetId)
      ? (parsed.presetId as ProjectStyleDnaPresetId)
      : fallback.presetId;

  const vibeFocus: VibeFocus =
    typeof parsed.vibeFocus === 'string' &&
    VALID_PIPELINE_VIBES.has(parsed.vibeFocus as VibeFocus) &&
    parsed.vibeFocus !== 'all'
      ? (parsed.vibeFocus as VibeFocus)
      : fallback.vibeFocus;

  const readNonEmpty = (raw: unknown, def: string): string =>
    typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : def;

  return {
    enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : fallback.enabled,
    presetId,
    projectName: readNonEmpty(parsed.projectName, fallback.projectName),
    vibeFocus,
    targetEngine: readNonEmpty(parsed.targetEngine, fallback.targetEngine),
    cameraSpec: readNonEmpty(parsed.cameraSpec, fallback.cameraSpec),
    paletteHex: readNonEmpty(parsed.paletteHex, fallback.paletteHex),
    materialAndLineRules: readNonEmpty(
      parsed.materialAndLineRules,
      fallback.materialAndLineRules
    ),
    polyAndScaleBudget: readNonEmpty(
      parsed.polyAndScaleBudget,
      fallback.polyAndScaleBudget
    ),
    seedOrSrefLock: readNonEmpty(parsed.seedOrSrefLock, fallback.seedOrSrefLock),
    negativeGuardrails: readNonEmpty(
      parsed.negativeGuardrails,
      fallback.negativeGuardrails
    ),
  };
}

export function saveJsonSafe(
  storage: StorageLike | null | undefined,
  key: string,
  value: unknown
): StorageWriteResult {
  if (!storage) {
    return { ok: false, error: 'Bộ nhớ trình duyệt không khả dụng.' };
  }
  try {
    storage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof Error && err.message
        ? err.message
        : 'Không thể lưu dữ liệu vào localStorage (có thể đã đầy bộ nhớ).';
    return { ok: false, error: message };
  }
}
