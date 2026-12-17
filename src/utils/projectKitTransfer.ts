import type {
  GameProjectProfile,
  GameProjectsWorkspace,
  ImportValidationResult,
  PipelinePersistedState,
  ProductionTrack,
  ProjectKitExportEnvelope,
  PromptItem,
  VibeFocus,
} from '../types/prompt';
import { isSafeJsonKey } from './jsonExtractor';
import { MAX_IMPORT_BYTES, validateAndMergeImport } from './promptTransfer';
import { sanitizeGameProjectProfile } from './storageMigration';

export type ProjectKitImportResult =
  | {
      ok: true;
      projects: GameProjectProfile[];
      activeProjectId: string;
      pipelineState?: PipelinePersistedState;
      promptImport: ImportValidationResult;
      totalAssetsCount: number;
    }
  | {
      ok: false;
      fatalError: string;
      errors: string[];
    };

function toSlug(raw: string): string {
  const s = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  return s || 'project';
}

export function buildProjectKitFilename(activeProjectName: string): string {
  const day = new Date().toISOString().slice(0, 10);
  return `promptatlas-kit-${toSlug(activeProjectName)}-${day}.json`;
}

export function serializeProjectKitToJson(input: {
  workspace: GameProjectsWorkspace;
  pipelineState?: PipelinePersistedState;
  customPrompts: PromptItem[];
}): string {
  const envelope: ProjectKitExportEnvelope = {
    schemaVersion: 2,
    kind: 'promptatlas-project-kit',
    exportedAt: new Date().toISOString(),
    activeProjectId: input.workspace.activeProjectId,
    projects: input.workspace.projects,
    pipelineState: input.pipelineState,
    customPrompts: input.customPrompts,
  };
  return JSON.stringify(envelope, null, 2);
}

const VALID_TRACKS = new Set<ProductionTrack | 'all'>([
  'all',
  'free-cloud-code',
  'external-web-plugins',
]);

const VALID_VIBES = new Set<VibeFocus | 'all'>([
  'all',
  'DST',
  'Diablo IV',
  'PoE 2',
  'Multi-Vibe',
]);

function hasUnsafeKeysDeep(value: unknown, depth = 0): boolean {
  if (depth > 8 || value === null || typeof value !== 'object') {
    return false;
  }
  if (Array.isArray(value)) {
    return value.some((item) => hasUnsafeKeysDeep(item, depth + 1));
  }
  for (const key of Object.keys(value)) {
    if (!isSafeJsonKey(key)) return true;
    if (
      hasUnsafeKeysDeep(
        (value as Record<string, unknown>)[key],
        depth + 1
      )
    ) {
      return true;
    }
  }
  return false;
}

function sanitizeImportedPipelineState(
  raw: unknown
): PipelinePersistedState | undefined {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return undefined;
  }
  const obj = raw as Record<string, unknown>;
  const activePipelineId =
    typeof obj.activePipelineId === 'string' ? obj.activePipelineId : '';

  const trackFilter: ProductionTrack | 'all' =
    typeof obj.trackFilter === 'string' &&
    VALID_TRACKS.has(obj.trackFilter as ProductionTrack | 'all')
      ? (obj.trackFilter as ProductionTrack | 'all')
      : 'all';

  const vibeFilter: VibeFocus | 'all' =
    typeof obj.vibeFilter === 'string' &&
    VALID_VIBES.has(obj.vibeFilter as VibeFocus | 'all')
      ? (obj.vibeFilter as VibeFocus | 'all')
      : 'all';

  const completedByPipeline: Record<string, number[]> = {};
  if (
    typeof obj.completedByPipeline === 'object' &&
    obj.completedByPipeline !== null &&
    !Array.isArray(obj.completedByPipeline)
  ) {
    for (const [pid, steps] of Object.entries(
      obj.completedByPipeline as Record<string, unknown>
    )) {
      if (!isSafeJsonKey(pid) || !Array.isArray(steps)) continue;
      const clean = Array.from(
        new Set(
          steps.filter(
            (n): n is number =>
              typeof n === 'number' && Number.isInteger(n) && n >= 1
          )
        )
      ).sort((a, b) => a - b);
      if (clean.length > 0) completedByPipeline[pid] = clean;
    }
  }

  const valuesByPipeline: Record<string, Record<string, string>> = {};
  if (
    typeof obj.valuesByPipeline === 'object' &&
    obj.valuesByPipeline !== null &&
    !Array.isArray(obj.valuesByPipeline)
  ) {
    for (const [pid, vars] of Object.entries(
      obj.valuesByPipeline as Record<string, unknown>
    )) {
      if (
        !isSafeJsonKey(pid) ||
        typeof vars !== 'object' ||
        vars === null ||
        Array.isArray(vars)
      ) {
        continue;
      }
      const varMap: Record<string, string> = {};
      for (const [k, v] of Object.entries(vars as Record<string, unknown>)) {
        if (isSafeJsonKey(k) && typeof v === 'string') {
          varMap[k] = v;
        }
      }
      valuesByPipeline[pid] = varMap;
    }
  }

  const handoffNotesByPipeline: Record<string, Record<number, string>> = {};
  if (
    typeof obj.handoffNotesByPipeline === 'object' &&
    obj.handoffNotesByPipeline !== null &&
    !Array.isArray(obj.handoffNotesByPipeline)
  ) {
    for (const [pid, notes] of Object.entries(
      obj.handoffNotesByPipeline as Record<string, unknown>
    )) {
      if (
        !isSafeJsonKey(pid) ||
        typeof notes !== 'object' ||
        notes === null ||
        Array.isArray(notes)
      ) {
        continue;
      }
      const map: Record<number, string> = {};
      for (const [stepKey, note] of Object.entries(
        notes as Record<string, unknown>
      )) {
        const num = Number(stepKey);
        if (
          Number.isInteger(num) &&
          num >= 1 &&
          typeof note === 'string' &&
          note.trim().length > 0
        ) {
          map[num] = note;
        }
      }
      if (Object.keys(map).length > 0) handoffNotesByPipeline[pid] = map;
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

export function parseAndValidateProjectKitText(
  rawText: string,
  existingPromptIds: ReadonlySet<string>
): ProjectKitImportResult {
  const bytes = new TextEncoder().encode(rawText).length;
  if (bytes > MAX_IMPORT_BYTES) {
    const err = `Tệp Project Kit vượt quá 5 MB (${(bytes / (1024 * 1024)).toFixed(2)} MB).`;
    return { ok: false, fatalError: err, errors: [err] };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    const err = 'Tệp JSON không đúng cú pháp — không thể đọc Project Kit.';
    return { ok: false, fatalError: err, errors: [err] };
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    const err = 'Project Kit JSON phải là object chuẩn PromptAtlas v4.3.';
    return { ok: false, fatalError: err, errors: [err] };
  }

  if (hasUnsafeKeysDeep(parsed)) {
    const err = 'Tệp chứa khóa nguy hiểm (__proto__/constructor) và đã bị từ chối.';
    return { ok: false, fatalError: err, errors: [err] };
  }

  const obj = parsed as Record<string, unknown>;
  if (obj.kind !== 'promptatlas-project-kit' || obj.schemaVersion !== 2) {
    const err =
      'Không đúng định dạng Project Kit v4.3 (cần kind: "promptatlas-project-kit" và schemaVersion: 2).';
    return { ok: false, fatalError: err, errors: [err] };
  }

  if (!Array.isArray(obj.projects) || obj.projects.length === 0) {
    const err = 'Project Kit không có dự án game nào hợp lệ.';
    return { ok: false, fatalError: err, errors: [err] };
  }

  const projects: GameProjectProfile[] = [];
  const seenProjIds = new Set<string>();
  for (const entry of obj.projects) {
    const clean = sanitizeGameProjectProfile(entry);
    if (clean && !seenProjIds.has(clean.id)) {
      seenProjIds.add(clean.id);
      projects.push(clean);
    }
  }

  if (projects.length === 0) {
    const err = 'Không có hồ sơ GameProjectProfile hợp lệ nào trong tệp.';
    return { ok: false, fatalError: err, errors: [err] };
  }

  const reqActiveId =
    typeof obj.activeProjectId === 'string' ? obj.activeProjectId : '';
  const activeProjectId = projects.some((p) => p.id === reqActiveId)
    ? reqActiveId
    : projects[0].id;

  const rawCustom = Array.isArray(obj.customPrompts) ? obj.customPrompts : [];
  const promptImport: ImportValidationResult =
    rawCustom.length > 0
      ? validateAndMergeImport(rawCustom, existingPromptIds)
      : {
          validPrompts: [],
          addedCount: 0,
          skippedDuplicateCount: 0,
          invalidCount: 0,
          errors: [],
        };

  const totalAssetsCount = projects.reduce(
    (sum, proj) => sum + proj.assets.length,
    0
  );

  return {
    ok: true,
    projects,
    activeProjectId,
    pipelineState: sanitizeImportedPipelineState(obj.pipelineState),
    promptImport,
    totalAssetsCount,
  };
}
