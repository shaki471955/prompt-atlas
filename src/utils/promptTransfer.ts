import type {
  ExportFormat,
  ExportScope,
  ImportValidationResult,
  PromptCategory,
  PromptExportEnvelope,
  PromptItem,
  PromptVariable,
  TargetModel,
} from '../types/prompt';
import { normalizeTag } from './promptFilters';

export const MAX_IMPORT_BYTES = 5 * 1024 * 1024;
const MAX_ID_LENGTH = 120;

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

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getUtf8ByteLength(text: string): number {
  return new TextEncoder().encode(text).byteLength;
}

function getDynamicFence(content: string): string {
  const matches = content.match(/`+/g);
  if (!matches) return '```';
  let maxLen = 0;
  for (const run of matches) {
    if (run.length > maxLen) maxLen = run.length;
  }
  return '`'.repeat(Math.max(3, maxLen + 1));
}

function escapeMarkdownTableCell(raw: string): string {
  return raw.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

export function getScopedPrompts(
  scope: ExportScope,
  prompts: readonly PromptItem[],
  filteredPrompts: readonly PromptItem[],
  bookmarkedIds: readonly string[]
): PromptItem[] {
  if (scope === 'all') return [...prompts];
  if (scope === 'filtered') return [...filteredPrompts];
  const bookmarkedSet = new Set(bookmarkedIds);
  return prompts.filter((p) => bookmarkedSet.has(p.id));
}

export function buildExportFilename(
  scope: ExportScope,
  format: ExportFormat,
  date: Date = new Date()
): string {
  const isoDate = date.toISOString().slice(0, 10);
  return `promptatlas-prompts-${scope}-${isoDate}.${format}`;
}

export function serializePromptsToJson(
  prompts: readonly PromptItem[],
  scope: ExportScope,
  now: Date = new Date()
): string {
  const envelope: PromptExportEnvelope = {
    schemaVersion: 1,
    exportedAt: now.toISOString(),
    scope,
    promptsCount: prompts.length,
    prompts: [...prompts],
  };
  return JSON.stringify(envelope, null, 2);
}

export function serializePromptsToMarkdown(
  prompts: readonly PromptItem[],
  scope: ExportScope,
  now: Date = new Date()
): string {
  const scopeLabel =
    scope === 'all'
      ? 'Toàn bộ kho Prompt'
      : scope === 'filtered'
        ? 'Danh sách đang lọc'
        : 'Danh sách đã lưu';

  const lines: string[] = [
    '# PromptAtlas — Bộ Prompt Xuất Bản (Markdown)',
    '',
    `- **Phạm vi:** ${scopeLabel} (\`${scope}\`)`,
    `- **Thời điểm xuất:** ${now.toISOString()}`,
    `- **Tổng số prompt:** ${prompts.length}`,
    '',
    '---',
    '',
  ];

  for (let i = 0; i < prompts.length; i += 1) {
    const p = prompts[i];
    const fence = getDynamicFence(p.content);

    lines.push(`## ${i + 1}. ${p.title}`);
    lines.push('');
    lines.push(`- **ID:** \`${p.id}\``);
    lines.push(`- **Danh mục:** ${p.category}`);
    lines.push(`- **Mô hình tối ưu:** ${p.model}`);
    lines.push(`- **Mức độ:** ${p.difficulty}`);
    if (p.framework) {
      lines.push(`- **Framework:** ${p.framework}`);
    }
    lines.push(`- **Tác giả:** ${p.author} (${p.authorRole})`);
    lines.push(`- **Thẻ:** ${p.tags.map((t) => `#${t}`).join(', ')}`);
    lines.push(`- **Ngày tạo:** ${p.createdAt}`);
    lines.push('');
    lines.push(`> ${p.summary}`);
    lines.push('');

    if (p.variables.length > 0) {
      lines.push('### Biến động (`{{variable}}`)');
      lines.push('');
      lines.push('| Biến | Nhãn | Gợi ý | Giá trị mặc định |');
      lines.push('|---|---|---|---|');
      for (const v of p.variables) {
        lines.push(
          `| \`{{${escapeMarkdownTableCell(v.key)}}}\` | ${escapeMarkdownTableCell(v.label)} | ${escapeMarkdownTableCell(v.placeholder)} | ${escapeMarkdownTableCell(v.defaultValue)} |`
        );
      }
      lines.push('');
    }

    lines.push('### Nội dung Prompt');
    lines.push('');
    lines.push(`${fence}text`);
    lines.push(p.content);
    lines.push(fence);
    lines.push('');
    lines.push('---');
    lines.push('');
  }

  return lines.join('\n');
}

function validateAndRebuildVariable(
  raw: unknown,
  itemIndex: number,
  varIndex: number
): { ok: true; variable: PromptVariable } | { ok: false; error: string } {
  if (!isPlainRecord(raw)) {
    return {
      ok: false,
      error: `Mục #${itemIndex + 1} có variables[${varIndex}] không phải object.`,
    };
  }
  const key = raw.key;
  const label = raw.label;
  const placeholder = raw.placeholder;
  const defaultValue = raw.defaultValue;

  if (typeof key !== 'string' || key.trim().length === 0) {
    return {
      ok: false,
      error: `Mục #${itemIndex + 1} có variables[${varIndex}].key không hợp lệ.`,
    };
  }
  if (
    typeof label !== 'string' ||
    typeof placeholder !== 'string' ||
    typeof defaultValue !== 'string'
  ) {
    return {
      ok: false,
      error: `Mục #${itemIndex + 1} có variables[${varIndex}] thiếu trường chuỗi bắt buộc.`,
    };
  }

  // ARCH-F03: Allowlist rebuild — never spread untrusted objects
  return {
    ok: true,
    variable: {
      key: key.trim(),
      label: label.trim(),
      placeholder,
      defaultValue,
    },
  };
}

function validateAndRebuildPrompt(
  raw: unknown,
  index: number
): { ok: true; prompt: PromptItem } | { ok: false; error: string } {
  if (!isPlainRecord(raw)) {
    return { ok: false, error: `Mục #${index + 1} không phải object hợp lệ.` };
  }

  const rawId = raw.id;
  if (typeof rawId !== 'string') {
    return { ok: false, error: `Mục #${index + 1} thiếu trường id dạng chuỗi.` };
  }
  const id = rawId.trim();
  if (id.length === 0 || id.length > MAX_ID_LENGTH) {
    return {
      ok: false,
      error: `Mục #${index + 1} có id không hợp lệ (cần dài 1..${MAX_ID_LENGTH} ký tự).`,
    };
  }

  if (typeof raw.title !== 'string' || raw.title.trim().length === 0) {
    return { ok: false, error: `Mục #${index + 1} (${id}) thiếu title hợp lệ.` };
  }
  if (typeof raw.summary !== 'string' || raw.summary.trim().length === 0) {
    return { ok: false, error: `Mục #${index + 1} (${id}) thiếu summary hợp lệ.` };
  }
  if (
    typeof raw.category !== 'string' ||
    !VALID_CATEGORIES.has(raw.category as PromptCategory)
  ) {
    return {
      ok: false,
      error: `Mục #${index + 1} (${id}) có category không thuộc 9 danh mục hợp lệ.`,
    };
  }
  if (
    typeof raw.model !== 'string' ||
    !VALID_MODELS.has(raw.model as TargetModel)
  ) {
    return {
      ok: false,
      error: `Mục #${index + 1} (${id}) có model không thuộc 5 mô hình hợp lệ.`,
    };
  }
  if (
    typeof raw.difficulty !== 'string' ||
    !VALID_DIFFICULTIES.has(raw.difficulty as PromptItem['difficulty'])
  ) {
    return {
      ok: false,
      error: `Mục #${index + 1} (${id}) có difficulty không hợp lệ (Starter/Pro/Studio).`,
    };
  }
  if (typeof raw.author !== 'string' || raw.author.trim().length === 0) {
    return { ok: false, error: `Mục #${index + 1} (${id}) thiếu author hợp lệ.` };
  }
  if (typeof raw.authorRole !== 'string' || raw.authorRole.trim().length === 0) {
    return {
      ok: false,
      error: `Mục #${index + 1} (${id}) thiếu authorRole hợp lệ.`,
    };
  }
  if (typeof raw.content !== 'string' || raw.content.trim().length === 0) {
    return {
      ok: false,
      error: `Mục #${index + 1} (${id}) thiếu content không rỗng.`,
    };
  }
  if (
    !Array.isArray(raw.tags) ||
    !raw.tags.every((t) => typeof t === 'string' && normalizeTag(t).length > 0)
  ) {
    return {
      ok: false,
      error: `Mục #${index + 1} (${id}) có tags phải là mảng chuỗi không rỗng.`,
    };
  }

  // QA-F06: Normalize & deduplicate tags preserving first-appearance order
  const normalizedTags: string[] = [];
  const seenTags = new Set<string>();
  for (const tagItem of raw.tags) {
    const clean = normalizeTag(tagItem);
    if (clean && !seenTags.has(clean)) {
      seenTags.add(clean);
      normalizedTags.push(clean);
    }
  }

  if (!Array.isArray(raw.variables)) {
    return {
      ok: false,
      error: `Mục #${index + 1} (${id}) có variables không phải mảng.`,
    };
  }
  const cleanVariables: PromptVariable[] = [];
  for (let vi = 0; vi < raw.variables.length; vi += 1) {
    const vRes = validateAndRebuildVariable(raw.variables[vi], index, vi);
    if (!vRes.ok) return vRes;
    cleanVariables.push(vRes.variable);
  }

  if (
    typeof raw.votes !== 'number' ||
    !Number.isFinite(raw.votes) ||
    raw.votes < 0
  ) {
    return {
      ok: false,
      error: `Mục #${index + 1} (${id}) có votes phải là số hữu hạn >= 0.`,
    };
  }
  if (
    typeof raw.copies !== 'number' ||
    !Number.isFinite(raw.copies) ||
    raw.copies < 0
  ) {
    return {
      ok: false,
      error: `Mục #${index + 1} (${id}) có copies phải là số hữu hạn >= 0.`,
    };
  }
  if (typeof raw.createdAt !== 'string' || raw.createdAt.trim().length === 0) {
    return {
      ok: false,
      error: `Mục #${index + 1} (${id}) thiếu createdAt dạng chuỗi.`,
    };
  }

  let framework: string | undefined;
  if (raw.framework !== undefined) {
    if (typeof raw.framework !== 'string') {
      return {
        ok: false,
        error: `Mục #${index + 1} (${id}) có framework không phải chuỗi.`,
      };
    }
    const trimmedFramework = raw.framework.trim();
    if (trimmedFramework.length > 0) {
      framework = trimmedFramework;
    }
  }

  let featured: boolean | undefined;
  if (raw.featured !== undefined) {
    if (typeof raw.featured !== 'boolean') {
      return {
        ok: false,
        error: `Mục #${index + 1} (${id}) có featured không phải boolean.`,
      };
    }
    featured = raw.featured;
  }

  // ARCH-F03: Construct clean object purely from allowlisted fields
  const cleanPrompt: PromptItem = {
    id,
    title: raw.title.trim(),
    summary: raw.summary.trim(),
    category: raw.category as PromptCategory,
    model: raw.model as TargetModel,
    difficulty: raw.difficulty as PromptItem['difficulty'],
    author: raw.author.trim(),
    authorRole: raw.authorRole.trim(),
    tags: normalizedTags,
    content: raw.content,
    variables: cleanVariables,
    votes: raw.votes,
    copies: raw.copies,
    createdAt: raw.createdAt.trim(),
    ...(framework !== undefined ? { framework } : {}),
    ...(featured !== undefined ? { featured } : {}),
  };

  return { ok: true, prompt: cleanPrompt };
}

function extractRawPromptList(
  rawInput: unknown
): { ok: true; list: unknown[] } | { ok: false; fatalError: string } {
  if (Array.isArray(rawInput)) {
    return { ok: true, list: rawInput };
  }
  if (isPlainRecord(rawInput) && Array.isArray(rawInput.prompts)) {
    if (
      rawInput.schemaVersion !== undefined &&
      rawInput.schemaVersion !== 1
    ) {
      return {
        ok: false,
        fatalError: `Phiên bản schemaVersion không được hỗ trợ (${String(rawInput.schemaVersion)}).`,
      };
    }
    return { ok: true, list: rawInput.prompts };
  }
  return {
    ok: false,
    fatalError:
      'Cấu trúc tệp JSON không đúng chuẩn PromptAtlas (cần mảng PromptItem[] hoặc object chứa trường "prompts").',
  };
}

export function validateAndMergeImport(
  rawInput: unknown,
  existingIds: ReadonlySet<string>
): ImportValidationResult {
  const extracted = extractRawPromptList(rawInput);
  if (!extracted.ok) {
    return {
      validPrompts: [],
      addedCount: 0,
      skippedDuplicateCount: 0,
      invalidCount: 0,
      errors: [extracted.fatalError],
      fatalError: extracted.fatalError,
    };
  }

  if (extracted.list.length === 0) {
    const fatalError = 'Tệp JSON không chứa prompt nào để nhập.';
    return {
      validPrompts: [],
      addedCount: 0,
      skippedDuplicateCount: 0,
      invalidCount: 0,
      errors: [fatalError],
      fatalError,
    };
  }

  const validPrompts: PromptItem[] = [];
  const errors: string[] = [];
  const seenInFile = new Set<string>();
  let skippedDuplicateCount = 0;
  let invalidCount = 0;

  for (let i = 0; i < extracted.list.length; i += 1) {
    const res = validateAndRebuildPrompt(extracted.list[i], i);
    if (!res.ok) {
      invalidCount += 1;
      errors.push(res.error);
      continue;
    }

    const promptId = res.prompt.id;
    if (existingIds.has(promptId) || seenInFile.has(promptId)) {
      skippedDuplicateCount += 1;
      continue;
    }

    seenInFile.add(promptId);
    validPrompts.push(res.prompt);
  }

  return {
    validPrompts,
    addedCount: validPrompts.length,
    skippedDuplicateCount,
    invalidCount,
    errors,
  };
}

export function parseAndValidateImportText(
  text: string,
  existingIds: ReadonlySet<string>
): ImportValidationResult {
  const byteLength = getUtf8ByteLength(text);
  if (byteLength > MAX_IMPORT_BYTES) {
    const fatalError = `Tệp vượt quá giới hạn tối đa 5 MB (${(byteLength / (1024 * 1024)).toFixed(2)} MB).`;
    return {
      validPrompts: [],
      addedCount: 0,
      skippedDuplicateCount: 0,
      invalidCount: 0,
      errors: [fatalError],
      fatalError,
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text) as unknown;
  } catch {
    const fatalError = 'Tệp JSON không đúng cú pháp — không thể phân tích.';
    return {
      validPrompts: [],
      addedCount: 0,
      skippedDuplicateCount: 0,
      invalidCount: 0,
      errors: [fatalError],
      fatalError,
    };
  }

  return validateAndMergeImport(parsed, existingIds);
}
