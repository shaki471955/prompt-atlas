import type {
  GraphicsMode,
  PromptCategory,
  PromptCollection,
  PromptItem,
  PromptVariable,
  TargetModel,
} from '../types/prompt';

export const STORAGE_KEYS = {
  prompts: 'promptatlas_prompts_v6',
  legacyV5: 'promptatlas_prompts_v5',
  legacyV4: 'promptatlas_prompts_v4',
  legacyV3: 'promptatlas_prompts_v3',
  legacyV2: 'promptatlas_prompts_v2',
  legacyPrompts: 'promptatlas_prompts_v1',
  collections: 'promptatlas_collections_v1',
  upvoted: 'promptatlas_upvoted_v1',
  bookmarked: 'promptatlas_bookmarked_v1',
  mode: 'promptatlas_graphics_mode_v1',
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

/**
 * Loads initial prompts from promptatlas_prompts_v6 when valid & non-empty.
 * Otherwise migrates all valid custom-* prompts from v5 > v4 > v3 > v2 > v1 (deduped by id)
 * and prepends them ahead of seedPrompts. Never deletes legacy keys so rollback is safe.
 */
export function loadInitialPrompts(
  storage: StorageLike | null | undefined,
  seedPrompts: readonly PromptItem[]
): PromptItem[] {
  const existingV6 = readPromptArray(storage, STORAGE_KEYS.prompts);
  if (existingV6.length > 0) {
    return existingV6;
  }

  const legacyV5 = readPromptArray(storage, STORAGE_KEYS.legacyV5);
  const legacyV4 = readPromptArray(storage, STORAGE_KEYS.legacyV4);
  const legacyV3 = readPromptArray(storage, STORAGE_KEYS.legacyV3);
  const legacyV2 = readPromptArray(storage, STORAGE_KEYS.legacyV2);
  const legacyV1 = readPromptArray(storage, STORAGE_KEYS.legacyPrompts);

  const seenCustom = new Set<string>();
  const customOnes: PromptItem[] = [];

  for (const item of [...legacyV5, ...legacyV4, ...legacyV3, ...legacyV2, ...legacyV1]) {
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
