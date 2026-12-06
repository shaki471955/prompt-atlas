import { describe, it, expect } from 'vitest';
import type { PromptCollection } from '../../types/prompt';
import {
  COLLECTION_NAME_MAX_LEN,
  createCollection,
  deleteCollection,
  getCollectionPromptCount,
  getPromptCollectionIds,
  renameCollection,
  togglePromptInCollection,
} from '../collections';

describe('collections pure logic (TC-COL-01..05)', () => {
  it('TC-COL-01: creates valid collections (1..60 chars) and rejects empty, >60, and case-insensitive duplicates', () => {
    const fixedDate = new Date('2026-12-06T03:00:00.000Z');
    const emptyRes = createCollection([], '   ', fixedDate);
    expect(emptyRes.ok).toBe(false);

    const tooLongRes = createCollection(
      [],
      'A'.repeat(COLLECTION_NAME_MAX_LEN + 1),
      fixedDate
    );
    expect(tooLongRes.ok).toBe(false);

    const minRes = createCollection([], 'X', fixedDate);
    expect(minRes.ok).toBe(true);

    const maxRes = createCollection(
      [],
      'B'.repeat(COLLECTION_NAME_MAX_LEN),
      fixedDate
    );
    expect(maxRes.ok).toBe(true);

    const r1 = createCollection([], '  Sprint Q1  ', fixedDate);
    expect(r1.ok).toBe(true);
    if (!r1.ok) return;
    expect(r1.collections).toHaveLength(1);
    expect(r1.collections[0].name).toBe('Sprint Q1');

    const dupRes = createCollection(r1.collections, 'sprint q1', fixedDate);
    expect(dupRes.ok).toBe(false);
  });

  it('TC-COL-02: renames validly, allows self case-change, rejects collision with another collection, preserves id & promptIds', () => {
    const initial: PromptCollection[] = [
      { id: 'c1', name: 'sql', promptIds: ['p1', 'p2'], createdAt: '2026-12-06' },
      { id: 'c2', name: 'DevOps', promptIds: ['p3'], createdAt: '2026-12-06' },
    ];

    const selfCase = renameCollection(initial, 'c1', 'SQL');
    expect(selfCase.ok).toBe(true);
    if (!selfCase.ok) return;
    expect(selfCase.collections[0].name).toBe('SQL');
    expect(selfCase.collections[0].id).toBe('c1');
    expect(selfCase.collections[0].promptIds).toEqual(['p1', 'p2']);

    const collision = renameCollection(selfCase.collections, 'c1', 'devops');
    expect(collision.ok).toBe(false);

    // Original array must remain immutable
    expect(initial[0].name).toBe('sql');
  });

  it('TC-COL-03: deletes collection cleanly and treats operations on deleted/missing IDs as safe no-op', () => {
    const initial: PromptCollection[] = [
      { id: 'c1', name: 'Sprint Q1', promptIds: ['p1'], createdAt: '2026-12-06' },
      { id: 'c2', name: 'SQL & BI', promptIds: ['p2'], createdAt: '2026-12-06' },
    ];

    const afterDelete = deleteCollection(initial, 'c1');
    expect(afterDelete.map((c) => c.id)).toEqual(['c2']);

    const renameMissing = renameCollection(afterDelete, 'c1', 'Ghost');
    expect(renameMissing.ok).toBe(true);
    if (renameMissing.ok) {
      expect(renameMissing.collections.map((c) => c.id)).toEqual(['c2']);
    }

    const toggleMissing = togglePromptInCollection(afterDelete, 'c1', 'p1');
    expect(toggleMissing.map((c) => c.id)).toEqual(['c2']);
  });

  it('TC-COL-04: supports N-to-N assignment idempotently across multiple collections', () => {
    let cols: PromptCollection[] = [
      { id: 'c1', name: 'Sprint Q1', promptIds: [], createdAt: '2026-12-06' },
      { id: 'c2', name: 'SQL & BI', promptIds: [], createdAt: '2026-12-06' },
    ];

    cols = togglePromptInCollection(cols, 'c1', 'p1');
    cols = togglePromptInCollection(cols, 'c2', 'p1');
    expect(getPromptCollectionIds(cols, 'p1')).toEqual(['c1', 'c2']);

    // Deduplicates existing malformed duplicates when toggling
    const withDup: PromptCollection[] = [
      { id: 'c1', name: 'Sprint Q1', promptIds: ['p1', 'p1'], createdAt: '2026-12-06' },
      cols[1],
    ];
    const removed = togglePromptInCollection(withDup, 'c1', 'p1');
    expect(removed[0].promptIds).toEqual([]);
    expect(getPromptCollectionIds(removed, 'p1')).toEqual(['c2']);
  });

  it('TC-COL-05: counts only valid existing prompt IDs and ignores orphan IDs', () => {
    const col: PromptCollection = {
      id: 'c1',
      name: 'Mixed',
      promptIds: ['p1', 'deleted-id-999', 'p2', 'p1'],
      createdAt: '2026-12-06',
    };
    const validIds = new Set(['p1', 'p2', 'p3']);
    expect(getCollectionPromptCount(col, validIds)).toBe(2);
  });
});
