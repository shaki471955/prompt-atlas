import type {
  AiToolTarget,
  AssetBibleItem,
  AssetItemCategory,
  AssetProductionStatus,
  GameProjectProfile,
  GameProjectsWorkspace,
  GraphicsMode,
  ParamSnapshot,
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
import { buildDefaultGameProjectsWorkspace } from '../data/assetBibleTemplates';
import { isSafeJsonKey } from './jsonExtractor';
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
  gameProjects: 'promptatlas_game_projects_v1',
  paramSnapshots: 'promptatlas_param_snapshots_v1',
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

const VALID_ASSET_CATEGORIES = new Set<AssetItemCategory>([
  'character',
  'mob-boss',
  'prop',
  'environment',
  'vfx-anim',
  'ui-icon',
]);

const VALID_ASSET_TRACKS = new Set<ProductionTrack>([
  'free-cloud-code',
  'external-web-plugins',
]);

const VALID_ASSET_STATUSES = new Set<AssetProductionStatus>([
  'todo',
  'prompted',
  'generated',
  'in-engine',
]);

const VALID_AI_TOOLS = new Set<AiToolTarget>([
  'blender-cloud-bpy',
  'leonardo-web',
  'meshy-tripo-web',
  'midjourney',
  'hunyuan3d-space',
]);

export function sanitizeProjectStyleDna(raw: unknown): ProjectStyleDna | null {
  if (!isRecord(raw)) return null;
  const fallback: ProjectStyleDna = { ...DEFAULT_PROJECT_STYLE_DNA };

  const presetId: ProjectStyleDnaPresetId =
    typeof raw.presetId === 'string' &&
    VALID_STYLE_PRESETS.has(raw.presetId as ProjectStyleDnaPresetId)
      ? (raw.presetId as ProjectStyleDnaPresetId)
      : fallback.presetId;

  const vibeFocus: VibeFocus =
    typeof raw.vibeFocus === 'string' &&
    VALID_PIPELINE_VIBES.has(raw.vibeFocus as VibeFocus) &&
    raw.vibeFocus !== 'all'
      ? (raw.vibeFocus as VibeFocus)
      : fallback.vibeFocus;

  const readNonEmpty = (val: unknown, def: string): string =>
    typeof val === 'string' && val.trim().length > 0 ? val.trim() : def;

  return {
    enabled: typeof raw.enabled === 'boolean' ? raw.enabled : fallback.enabled,
    presetId,
    projectName: readNonEmpty(raw.projectName, fallback.projectName),
    vibeFocus,
    targetEngine: readNonEmpty(raw.targetEngine, fallback.targetEngine),
    cameraSpec: readNonEmpty(raw.cameraSpec, fallback.cameraSpec),
    paletteHex: readNonEmpty(raw.paletteHex, fallback.paletteHex),
    materialAndLineRules: readNonEmpty(
      raw.materialAndLineRules,
      fallback.materialAndLineRules
    ),
    polyAndScaleBudget: readNonEmpty(
      raw.polyAndScaleBudget,
      fallback.polyAndScaleBudget
    ),
    seedOrSrefLock: readNonEmpty(raw.seedOrSrefLock, fallback.seedOrSrefLock),
    negativeGuardrails: readNonEmpty(
      raw.negativeGuardrails,
      fallback.negativeGuardrails
    ),
  };
}

export function loadProjectStyleDna(
  storage: StorageLike | null | undefined,
  key: string = STORAGE_KEYS.projectStyleDna
): ProjectStyleDna {
  const fallback: ProjectStyleDna = { ...DEFAULT_PROJECT_STYLE_DNA };
  const parsed = readRawJson(storage, key);
  return sanitizeProjectStyleDna(parsed) ?? fallback;
}

function sanitizeAssetBibleItem(raw: unknown): AssetBibleItem | null {
  if (!isRecord(raw)) return null;
  const id = typeof raw.id === 'string' ? raw.id.trim() : '';
  const code = typeof raw.code === 'string' ? raw.code.trim() : '';
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const promptId = typeof raw.promptId === 'string' ? raw.promptId.trim() : '';
  if (!id || (!code && !name) || !promptId) return null;

  const category: AssetItemCategory =
    typeof raw.category === 'string' &&
    VALID_ASSET_CATEGORIES.has(raw.category as AssetItemCategory)
      ? (raw.category as AssetItemCategory)
      : 'prop';

  const track: ProductionTrack =
    typeof raw.track === 'string' &&
    VALID_ASSET_TRACKS.has(raw.track as ProductionTrack)
      ? (raw.track as ProductionTrack)
      : 'free-cloud-code';

  const status: AssetProductionStatus =
    typeof raw.status === 'string' &&
    VALID_ASSET_STATUSES.has(raw.status as AssetProductionStatus)
      ? (raw.status as AssetProductionStatus)
      : 'todo';

  const recommendedTool: AiToolTarget =
    typeof raw.recommendedTool === 'string' &&
    VALID_AI_TOOLS.has(raw.recommendedTool as AiToolTarget)
      ? (raw.recommendedTool as AiToolTarget)
      : 'blender-cloud-bpy';

  return {
    id,
    code: code || name,
    name: name || code,
    category,
    track,
    status,
    budget:
      typeof raw.budget === 'string' && raw.budget.trim().length > 0
        ? raw.budget.trim()
        : '< 4,000 tris · PBR 1K',
    brief:
      typeof raw.brief === 'string' && raw.brief.trim().length > 0
        ? raw.brief.trim()
        : name || code,
    promptId,
    pipelineId:
      typeof raw.pipelineId === 'string' && raw.pipelineId.trim().length > 0
        ? raw.pipelineId.trim()
        : undefined,
    recommendedTool,
    notes:
      typeof raw.notes === 'string' && raw.notes.trim().length > 0
        ? raw.notes.trim()
        : undefined,
  };
}

export function sanitizeGameProjectProfile(
  raw: unknown
): GameProjectProfile | null {
  if (!isRecord(raw)) return null;
  const id = typeof raw.id === 'string' ? raw.id.trim() : '';
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const styleDna = sanitizeProjectStyleDna(raw.styleDna);
  if (!id || !name || !styleDna) return null;

  const assetsRaw = Array.isArray(raw.assets) ? raw.assets : [];
  const assets: AssetBibleItem[] = [];
  const seenAssetIds = new Set<string>();
  for (const entry of assetsRaw) {
    const cleanAsset = sanitizeAssetBibleItem(entry);
    if (cleanAsset && !seenAssetIds.has(cleanAsset.id)) {
      seenAssetIds.add(cleanAsset.id);
      assets.push(cleanAsset);
    }
  }

  const now = new Date().toISOString();
  return {
    id,
    name,
    createdAt:
      typeof raw.createdAt === 'string' && raw.createdAt.trim()
        ? raw.createdAt.trim()
        : now,
    updatedAt:
      typeof raw.updatedAt === 'string' && raw.updatedAt.trim()
        ? raw.updatedAt.trim()
        : now,
    styleDna,
    assets,
  };
}

export function loadGameProjectsWorkspace(
  storage: StorageLike | null | undefined,
  legacyStyleDna?: ProjectStyleDna,
  key: string = STORAGE_KEYS.gameProjects
): GameProjectsWorkspace {
  const parsed = readRawJson(storage, key);
  if (isRecord(parsed) && Array.isArray(parsed.projects)) {
    const projects: GameProjectProfile[] = [];
    const seenIds = new Set<string>();
    for (const entry of parsed.projects) {
      const clean = sanitizeGameProjectProfile(entry);
      if (clean && !seenIds.has(clean.id)) {
        seenIds.add(clean.id);
        projects.push(clean);
      }
    }
    if (projects.length > 0) {
      const requestedId =
        typeof parsed.activeProjectId === 'string' ? parsed.activeProjectId : '';
      const activeProjectId = projects.some((p) => p.id === requestedId)
        ? requestedId
        : projects[0].id;
      return { activeProjectId, projects };
    }
  }

  return buildDefaultGameProjectsWorkspace(legacyStyleDna);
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

export const MAX_PARAM_SNAPSHOTS = 60;

export function loadParamSnapshots(
  storage: StorageLike | null | undefined,
  key: string = STORAGE_KEYS.paramSnapshots
): ParamSnapshot[] {
  const parsed = readRawJson(storage, key);
  if (!Array.isArray(parsed)) return [];

  const result: ParamSnapshot[] = [];
  const seenIds = new Set<string>();

  for (const entry of parsed) {
    if (!isRecord(entry)) continue;
    const id = typeof entry.id === 'string' ? entry.id.trim() : '';
    const promptId =
      typeof entry.promptId === 'string' ? entry.promptId.trim() : '';
    const rawName = typeof entry.name === 'string' ? entry.name.trim() : '';
    const name = rawName.slice(0, 60);
    const createdAt =
      typeof entry.createdAt === 'string' && entry.createdAt.trim()
        ? entry.createdAt.trim()
        : new Date().toISOString();

    if (!id || !promptId || !name || seenIds.has(id)) continue;
    if (!isRecord(entry.values)) continue;

    const cleanValues = Object.create(null) as Record<string, string>;
    for (const [k, v] of Object.entries(entry.values)) {
      if (isSafeJsonKey(k) && typeof v === 'string') {
        cleanValues[k] = v;
      }
    }

    seenIds.add(id);
    result.push({
      id,
      promptId,
      name,
      values: cleanValues,
      createdAt,
    });

    if (result.length >= MAX_PARAM_SNAPSHOTS) break;
  }

  return result;
}

export function saveParamSnapshots(
  storage: StorageLike | null | undefined,
  snapshots: readonly ParamSnapshot[],
  key: string = STORAGE_KEYS.paramSnapshots
): StorageWriteResult {
  return saveJsonSafe(storage, key, snapshots.slice(0, MAX_PARAM_SNAPSHOTS));
}
