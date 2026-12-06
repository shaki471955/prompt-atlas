import type { PromptCollection } from '../types/prompt';

export const COLLECTION_NAME_MAX_LEN = 60;

export type CollectionMutationResult =
  | { ok: true; collections: PromptCollection[]; collection?: PromptCollection }
  | { ok: false; error: string };

function normalizeCollectionName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}

function validateCollectionName(
  collections: readonly PromptCollection[],
  rawName: string,
  excludeId?: string
): { ok: true; name: string } | { ok: false; error: string } {
  const cleaned = normalizeCollectionName(rawName);
  if (cleaned.length === 0) {
    return { ok: false, error: 'Tên Collection không được để trống.' };
  }
  if (cleaned.length > COLLECTION_NAME_MAX_LEN) {
    return {
      ok: false,
      error: `Tên Collection tối đa ${COLLECTION_NAME_MAX_LEN} ký tự.`,
    };
  }
  const lowered = cleaned.toLowerCase();
  const duplicate = collections.some(
    (col) => col.id !== excludeId && col.name.trim().toLowerCase() === lowered
  );
  if (duplicate) {
    return { ok: false, error: `Collection "${cleaned}" đã tồn tại.` };
  }
  return { ok: true, name: cleaned };
}

function generateCollectionId(
  collections: readonly PromptCollection[],
  now: Date
): string {
  const existing = new Set(collections.map((c) => c.id));
  const base = `col-${now.getTime()}`;
  if (!existing.has(base)) return base;
  let counter = 1;
  while (existing.has(`${base}-${counter}`)) {
    counter += 1;
  }
  return `${base}-${counter}`;
}

export function createCollection(
  collections: readonly PromptCollection[],
  name: string,
  now: Date = new Date()
): CollectionMutationResult {
  const validated = validateCollectionName(collections, name);
  if (!validated.ok) return validated;

  const created: PromptCollection = {
    id: generateCollectionId(collections, now),
    name: validated.name,
    promptIds: [],
    createdAt: now.toISOString(),
  };

  return {
    ok: true,
    collections: [...collections, created],
    collection: created,
  };
}

export function renameCollection(
  collections: readonly PromptCollection[],
  id: string,
  name: string
): CollectionMutationResult {
  const target = collections.find((c) => c.id === id);
  if (!target) {
    return { ok: true, collections: [...collections] };
  }

  const validated = validateCollectionName(collections, name, id);
  if (!validated.ok) return validated;

  const updated: PromptCollection = {
    ...target,
    name: validated.name,
    promptIds: [...target.promptIds],
  };

  return {
    ok: true,
    collections: collections.map((c) => (c.id === id ? updated : c)),
    collection: updated,
  };
}

export function deleteCollection(
  collections: readonly PromptCollection[],
  id: string
): PromptCollection[] {
  if (!collections.some((c) => c.id === id)) {
    return [...collections];
  }
  return collections.filter((c) => c.id !== id);
}

export function togglePromptInCollection(
  collections: readonly PromptCollection[],
  collectionId: string,
  promptId: string
): PromptCollection[] {
  const cleanPromptId = promptId.trim();
  if (!cleanPromptId) return [...collections];

  const exists = collections.some((c) => c.id === collectionId);
  if (!exists) return [...collections];

  return collections.map((col) => {
    if (col.id !== collectionId) return col;
    const deduped = Array.from(new Set(col.promptIds));
    const hasPrompt = deduped.includes(cleanPromptId);
    return {
      ...col,
      promptIds: hasPrompt
        ? deduped.filter((pid) => pid !== cleanPromptId)
        : [...deduped, cleanPromptId],
    };
  });
}

export function getCollectionPromptCount(
  collection: PromptCollection,
  validPromptIds: ReadonlySet<string>
): number {
  const uniqueValid = new Set<string>();
  for (const pid of collection.promptIds) {
    if (validPromptIds.has(pid)) {
      uniqueValid.add(pid);
    }
  }
  return uniqueValid.size;
}

export function getPromptCollectionIds(
  collections: readonly PromptCollection[],
  promptId: string
): string[] {
  return collections
    .filter((col) => col.promptIds.includes(promptId))
    .map((col) => col.id);
}
