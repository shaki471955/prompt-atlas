import { describe, it, expect } from 'vitest';
import type { PromptItem } from '../../types/prompt';
import {
  MAX_IMPORT_BYTES,
  buildExportFilename,
  getScopedPrompts,
  parseAndValidateImportText,
  serializePromptsToJson,
  serializePromptsToMarkdown,
  validateAndMergeImport,
} from '../promptTransfer';

function makeValidPrompt(
  overrides: Partial<PromptItem> & { id: string }
): PromptItem {
  return {
    id: overrides.id,
    title: overrides.title ?? `Prompt ${overrides.id}`,
    summary: overrides.summary ?? 'Prompt summary',
    category: overrides.category ?? 'Engineering',
    model: overrides.model ?? 'Claude',
    difficulty: overrides.difficulty ?? 'Pro',
    author: overrides.author ?? 'Tester',
    authorRole: overrides.authorRole ?? 'Engineer',
    tags: overrides.tags ?? ['devops', 'sql'],
    content: overrides.content ?? 'Analyze {{system_name}} carefully.',
    variables: overrides.variables ?? [
      {
        key: 'system_name',
        label: 'System Name',
        placeholder: 'Enter system',
        defaultValue: 'PromptAtlas',
      },
    ],
    votes: overrides.votes ?? 42,
    copies: overrides.copies ?? 15,
    createdAt: overrides.createdAt ?? '2026-12-06',
    ...(overrides.framework ? { framework: overrides.framework } : {}),
    ...(overrides.featured !== undefined ? { featured: overrides.featured } : {}),
  };
}

describe('promptTransfer (TC-XFR-01..07)', () => {
  it('TC-XFR-01: exports JSON for all/filtered/saved scopes with v1.5 envelope and round-trips cleanly', () => {
    const p1 = makeValidPrompt({ id: 'p-1', title: 'One' });
    const p2 = makeValidPrompt({ id: 'p-2', title: 'Two' });
    const p3 = makeValidPrompt({ id: 'p-3', title: 'Three' });
    const all = [p1, p2, p3];
    const filtered = [p2];
    const bookmarked = ['p-1', 'p-3'];
    const fixedDate = new Date('2026-12-06T03:00:00.000Z');

    expect(getScopedPrompts('all', all, filtered, bookmarked)).toHaveLength(3);
    expect(
      getScopedPrompts('filtered', all, filtered, bookmarked).map((p) => p.id)
    ).toEqual(['p-2']);
    expect(
      getScopedPrompts('saved', all, filtered, bookmarked).map((p) => p.id)
    ).toEqual(['p-1', 'p-3']);

    expect(buildExportFilename('filtered', 'json', fixedDate)).toBe(
      'promptatlas-prompts-filtered-2026-12-06.json'
    );
    expect(buildExportFilename('saved', 'md', fixedDate)).toBe(
      'promptatlas-prompts-saved-2026-12-06.md'
    );

    const jsonText = serializePromptsToJson(all, 'all', fixedDate);
    const parsed = JSON.parse(jsonText) as {
      schemaVersion: number;
      scope: string;
      promptsCount: number;
      prompts: PromptItem[];
    };
    expect(parsed.schemaVersion).toBe(1);
    expect(parsed.scope).toBe('all');
    expect(parsed.promptsCount).toBe(3);

    const importedBack = parseAndValidateImportText(jsonText, new Set());
    expect(importedBack.fatalError).toBeUndefined();
    expect(importedBack.addedCount).toBe(3);
    expect(importedBack.invalidCount).toBe(0);
  });

  it('TC-XFR-02: exports Markdown with metadata, variables table, and dynamic backtick fences (FX-MD-FENCE)', () => {
    const promptWithCodeFences = makeValidPrompt({
      id: 'fence-test',
      title: 'Markdown Fence Guard',
      framework: 'CRAFT',
      content: 'Example:\n```ts\nconst x = 1;\n```\nAnd 4 ticks:\n````md\nhi\n````',
    });

    const md = serializePromptsToMarkdown(
      [promptWithCodeFences],
      'all',
      new Date('2026-12-06T03:00:00.000Z')
    );

    expect(md).toContain('# PromptAtlas');
    expect(md).toContain('## 1. Markdown Fence Guard');
    expect(md).toContain('**Framework:** CRAFT');
    expect(md).toContain('| `{{system_name}}` |');
    // Since content contains 4-backtick run, dynamic fence must be 5 backticks
    expect(md).toContain('`````text\n');
    expect(md).toContain('\n`````\n');
  });

  it('TC-XFR-04: accepts v1.5 envelope, v1.0 legacy vault (FX-XFR-VAULT-V10), and raw PromptItem[] array', () => {
    const p1 = makeValidPrompt({ id: 'imp-1' });
    const p2 = makeValidPrompt({ id: 'imp-2' });

    const v15Envelope = {
      schemaVersion: 1,
      exportedAt: '2026-12-06T03:00:00.000Z',
      scope: 'all',
      promptsCount: 1,
      prompts: [p1],
    };
    const resV15 = validateAndMergeImport(v15Envelope, new Set());
    expect(resV15.addedCount).toBe(1);

    const legacyVaultV10 = {
      exportedAt: '2026-12-05T10:00:00.000Z',
      promptsCount: 1,
      skillsCount: 20,
      prompts: [p2],
      skills: [{ slug: 'dev-god-vi' }],
    };
    const resVault = validateAndMergeImport(legacyVaultV10, new Set());
    expect(resVault.addedCount).toBe(1);
    expect(resVault.validPrompts[0].id).toBe('imp-2');

    const resArray = validateAndMergeImport([p1, p2], new Set());
    expect(resArray.addedCount).toBe(2);
  });

  it('TC-XFR-05: deduplicates against both existingIds and duplicate IDs inside the same file (FX-XFR-MIXED)', () => {
    const existingIds = new Set(['seed-1', 'custom-1']);
    const mixedPayload = [
      makeValidPrompt({ id: 'new-1' }),
      makeValidPrompt({ id: 'new-2' }),
      makeValidPrompt({ id: 'seed-1' }), // duplicate of existing store
      makeValidPrompt({ id: 'new-1' }), // duplicate within file
      { ...makeValidPrompt({ id: 'bad-model' }), model: 'Llama' },
      { ...makeValidPrompt({ id: 'bad-votes' }), votes: -5 },
      makeValidPrompt({ id: 'x'.repeat(121) }),
    ];

    const res = validateAndMergeImport(mixedPayload, existingIds);
    expect(res.fatalError).toBeUndefined();
    expect(res.addedCount).toBe(2);
    expect(res.skippedDuplicateCount).toBe(2);
    expect(res.invalidCount).toBe(3);
    expect(res.validPrompts.map((p) => p.id)).toEqual(['new-1', 'new-2']);
    expect(res.errors).toHaveLength(3);
  });

  it('TC-XFR-06: rejects >5MB UTF-8 payload (TextEncoder), invalid JSON, wrong root, empty array, and bad fields', () => {
    // Multibyte Vietnamese characters whose UTF-8 byteLength > 5MB even if string.length < 5MB
    const bigVietnameseText = 'ế'.repeat(Math.ceil(MAX_IMPORT_BYTES / 3) + 10);
    expect(bigVietnameseText.length).toBeLessThan(MAX_IMPORT_BYTES);
    const overLimit = parseAndValidateImportText(bigVietnameseText, new Set());
    expect(overLimit.fatalError).toBeDefined();
    expect(overLimit.addedCount).toBe(0);

    const brokenJson = parseAndValidateImportText('{not-valid-json', new Set());
    expect(brokenJson.fatalError).toBeDefined();

    const wrongRoot = validateAndMergeImport({ foo: 'bar' }, new Set());
    expect(wrongRoot.fatalError).toBeDefined();

    const emptyArr = validateAndMergeImport([], new Set());
    expect(emptyArr.fatalError).toBeDefined();

    const invalidNumbers = validateAndMergeImport(
      [
        { ...makeValidPrompt({ id: 'nan-votes' }), votes: Number.NaN },
        { ...makeValidPrompt({ id: 'inf-copies' }), copies: Number.POSITIVE_INFINITY },
        { ...makeValidPrompt({ id: 'bad-cat' }), category: 'UnknownCat' },
        { ...makeValidPrompt({ id: 'bad-diff' }), difficulty: 'Expert' },
        { ...makeValidPrompt({ id: 'bad-var' }), variables: [{ key: 'a' }] },
      ],
      new Set()
    );
    expect(invalidNumbers.addedCount).toBe(0);
    expect(invalidNumbers.invalidCount).toBe(5);
  });

  it('TC-XFR-07: rebuilds objects via strict allowlist (ARCH-F03), deduplicates tags (QA-F06), and preserves XSS strings as inert data', () => {
    const rawProtoJson = JSON.stringify({
      schemaVersion: 1,
      prompts: [
        {
          id: 'proto-check',
          title: '<script>window.__xss=true</script> Title',
          summary: '<img src=x onerror=alert(1)>',
          category: 'Engineering',
          model: 'DeepSeek',
          difficulty: 'Pro',
          author: 'SecTester',
          authorRole: 'Security',
          tags: ['SQL', '#sql', '  DevOps  ', 'devops'],
          content: 'Check {{constructor}} and {{toString}} safely',
          variables: [
            {
              key: 'constructor',
              label: 'Ctor',
              placeholder: 'val',
              defaultValue: 'ok',
              injectedExtra: 'drop-me',
            },
          ],
          votes: 10,
          copies: 2,
          createdAt: '2026-12-06',
          unexpectedBlob: 'huge-extra-field-to-strip',
          __proto__: { polluted: true },
        },
      ],
    });

    const res = parseAndValidateImportText(rawProtoJson, new Set());
    expect(res.fatalError).toBeUndefined();
    expect(res.addedCount).toBe(1);

    const clean = res.validPrompts[0];
    // Tag normalization + deduplication preserving first order (QA-F06)
    expect(clean.tags).toEqual(['sql', 'devops']);

    // Allowlist stripped unexpected fields & prevented prototype pollution (ARCH-F03)
    expect('unexpectedBlob' in clean).toBe(false);
    expect('injectedExtra' in clean.variables[0]).toBe(false);
    expect(
      Object.prototype.hasOwnProperty.call(Object.prototype, 'polluted')
    ).toBe(false);
    expect(clean.title).toContain('<script>');
  });

  it('CR-03 regression: rejects whitespace-only summary/authorRole and tags normalizing to empty string', () => {
    const res = validateAndMergeImport(
      [
        makeValidPrompt({ id: 'blank-summary', summary: '   ' }),
        makeValidPrompt({ id: 'empty-author-role', authorRole: '' }),
        makeValidPrompt({ id: 'whitespace-author-role', authorRole: ' \t\n ' }),
        makeValidPrompt({ id: 'empty-tag-item', tags: ['valid', '   '] }),
        makeValidPrompt({ id: 'hash-only-tag', tags: ['###', 'devops'] }),
      ],
      new Set()
    );

    expect(res.fatalError).toBeUndefined();
    expect(res.addedCount).toBe(0);
    expect(res.invalidCount).toBe(5);
    expect(res.errors).toHaveLength(5);
  });
});
