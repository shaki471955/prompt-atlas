import { describe, it, expect } from 'vitest';
import type { PromptCollection, PromptItem } from '../../types/prompt';
import {
  DEFAULT_FILTER_STATE,
  filterAndSortPrompts,
  getTopSuggestedTags,
  normalizeTag,
  toggleTag,
} from '../promptFilters';

function makePrompt(
  overrides: Partial<PromptItem> & { id: string }
): PromptItem {
  return {
    id: overrides.id,
    title: overrides.title ?? `Prompt ${overrides.id}`,
    summary: overrides.summary ?? 'Summary',
    category: overrides.category ?? 'Engineering',
    model: overrides.model ?? 'DeepSeek',
    difficulty: overrides.difficulty ?? 'Pro',
    author: overrides.author ?? 'Tester',
    authorRole: overrides.authorRole ?? 'Engineer',
    tags: overrides.tags ?? ['devops'],
    content: overrides.content ?? 'Body {{var}}',
    variables: overrides.variables ?? [],
    votes: overrides.votes ?? 100,
    copies: overrides.copies ?? 50,
    createdAt: overrides.createdAt ?? '2026-12-06',
    featured: overrides.featured,
  };
}

const SAMPLE_PROMPTS: PromptItem[] = [
  makePrompt({
    id: 'p1',
    title: 'Terraform Hardening',
    category: 'Engineering',
    model: 'DeepSeek',
    tags: ['devops', 'security', 'cloud'],
    votes: 300,
    copies: 500,
    createdAt: '2026-12-04',
    featured: true,
  }),
  makePrompt({
    id: 'p2',
    title: 'SQL Data Mart',
    category: 'Research & Data',
    model: 'DeepSeek',
    tags: ['devops', 'sql'],
    votes: 450,
    copies: 200,
    createdAt: '2026-12-06',
  }),
  makePrompt({
    id: 'p3',
    title: 'Cloud Security Audit',
    category: 'Engineering',
    model: 'Claude',
    tags: ['SECURITY', '#cloud'],
    votes: 120,
    copies: 900,
    createdAt: '2026-12-05',
  }),
];

const SAMPLE_COLLECTIONS: PromptCollection[] = [
  {
    id: 'col-1',
    name: 'Sprint Q1',
    promptIds: ['p1', 'p2'],
    createdAt: '2026-12-06',
  },
];

describe('promptFilters (TC-FLT-01..04)', () => {
  it('TC-FLT-01: normalizes tags (lowercase, strip leading #) and toggles without duplicates', () => {
    expect(normalizeTag('  #SQL  ')).toBe('sql');
    expect(normalizeTag('##DevOps')).toBe('devops');

    const added = toggleTag([], ' #SQL ');
    expect(added).toEqual(['sql']);

    const toggledOff = toggleTag(added, 'SQL');
    expect(toggledOff).toEqual([]);

    const multi = toggleTag(['sql'], '#DevOps');
    expect(multi).toEqual(['sql', 'devops']);
  });

  it('TC-FLT-02: applies strict AND multi-tag filtering (Q1) case-insensitively', () => {
    const oneTag = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, selectedTags: ['security'] },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(oneTag.map((p) => p.id)).toEqual(['p1', 'p3']);

    const twoTags = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, selectedTags: ['#SECURITY', 'devops'] },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(twoTags.map((p) => p.id)).toEqual(['p1']);
  });

  it('TC-FLT-03: intersects all 6 dimensions and sorts immutably across trending/votes/newest', () => {
    const snapshot = [...SAMPLE_PROMPTS];

    const sixDim = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      {
        searchQuery: 'terraform',
        activeCategory: 'Engineering',
        activeModel: 'DeepSeek',
        sortBy: 'trending',
        onlySaved: true,
        activeCollectionId: 'col-1',
        selectedTags: ['devops', 'security'],
      },
      ['p1', 'p3'],
      SAMPLE_COLLECTIONS
    );
    expect(sixDim.map((p) => p.id)).toEqual(['p1']);

    // Unknown collection id must return empty array cleanly
    const unknownCol = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, activeCollectionId: 'non-existent' },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(unknownCol).toEqual([]);

    const byVotes = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, sortBy: 'votes' },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(byVotes.map((p) => p.id)).toEqual(['p2', 'p1', 'p3']);

    const byNewest = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, sortBy: 'newest' },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(byNewest.map((p) => p.id)).toEqual(['p2', 'p3', 'p1']);

    // Original prompts array not mutated
    expect(SAMPLE_PROMPTS.map((p) => p.id)).toEqual(snapshot.map((p) => p.id));
  });

  it('TC-FLT-05: search matches ordinary title text', () => {
    const result = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, searchQuery: 'terraform' },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(result.map((p) => p.id)).toEqual(['p1']);
  });

  it('TC-FLT-06: empty and whitespace-only queries do not filter prompts', () => {
    for (const searchQuery of ['', '   ']) {
      const result = filterAndSortPrompts(
        SAMPLE_PROMPTS,
        { ...DEFAULT_FILTER_STATE, searchQuery },
        [],
        SAMPLE_COLLECTIONS
      );
      expect(result.map((p) => p.id)).toEqual(['p1', 'p2', 'p3']);
    }
  });

  it('TC-FLT-07: search matches case-insensitively', () => {
    const result = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, searchQuery: 'tErRaFoRm' },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(result.map((p) => p.id)).toEqual(['p1']);
  });

  it('TC-FLT-08: trims query edges without normalizing internal whitespace', () => {
    const trimmed = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, searchQuery: '  data mart  ' },
      [],
      SAMPLE_COLLECTIONS
    );
    const internalWhitespace = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      { ...DEFAULT_FILTER_STATE, searchQuery: 'data  mart' },
      [],
      SAMPLE_COLLECTIONS
    );
    expect(trimmed.map((p) => p.id)).toEqual(['p2']);
    expect(internalWhitespace).toEqual([]);
  });

  it('TC-FLT-04: computes dynamic top suggested tags sorted by frequency then alphabetically', () => {
    const top = getTopSuggestedTags(SAMPLE_PROMPTS, 3);
    expect(top).toEqual([
      { tag: 'cloud', count: 2 },
      { tag: 'devops', count: 2 },
      { tag: 'security', count: 2 },
    ]);

    const reset = filterAndSortPrompts(
      SAMPLE_PROMPTS,
      DEFAULT_FILTER_STATE,
      [],
      SAMPLE_COLLECTIONS
    );
    expect(reset).toHaveLength(SAMPLE_PROMPTS.length);
  });

  it('v3.1: matches Vietnamese text diacritic-insensitively without breaking whitespace strictness', () => {
    const vnPrompts: PromptItem[] = [
      makePrompt({
        id: 'vn-rent',
        title: 'Rà Soát Hợp Đồng Thuê Nhà & Đặt Cọc',
        summary: 'Phát hiện điều khoản bất lợi khi thuê căn hộ',
        category: 'Office & Slides',
        tags: ['hop-dong', 'thue-nha'],
      }),
      makePrompt({
        id: 'vn-code',
        title: 'Tối Ưu Truy Vấn SQL PostgreSQL',
        summary: 'Phân tích index và execution plan',
        category: 'Engineering',
        tags: ['sql', 'postgres'],
      }),
    ];

    const matched = filterAndSortPrompts(
      vnPrompts,
      { ...DEFAULT_FILTER_STATE, searchQuery: 'hop dong thue nha' },
      [],
      []
    );
    expect(matched.map((p) => p.id)).toEqual(['vn-rent']);
  });

  it('v3.1: filters by selectedModels, selectedDifficulties, onlyFeatured, minQualityGrade S, activeSubtopic, and OR tags', () => {
    const richContent = `<role>Bạn là Principal Chuyên gia Kiến trúc Hệ thống cấp cao.</role>
<input_normalization>Nếu mô tả sơ sài hoặc không dấu, tự suy luận và nêu giả định hợp lý.</input_normalization>
<context>Phân tích {{ten_du_an}} với ràng buộc {{rang_buoc}}</context>
<constraints>- Tuyệt đối không tự bịa số liệu.\n- Xuất JSON hoặc Markdown chuẩn theo phương pháp từng bước (step-by-step).\n1. Kiểm tra edge case trước khi kết luận.\n2. Xác minh logic đầu ra.</constraints>
<output_format>Trả về bảng, JSON schema và Checklist sẵn sàng chạy ngay.</output_format>
<verification>Tự kiểm tra edge case, guardrail chống ảo giác và tự kiểm audit lại trước khi xuất.</verification>`;

    const customPool: PromptItem[] = [
      makePrompt({
        id: 'c1',
        title: 'Shopee Live & Tối Ưu Sàn',
        category: 'Product & Business',
        model: 'Claude',
        difficulty: 'Studio',
        featured: true,
        framework: 'AARRR + Shopee Funnel',
        tags: ['shopee', 'ecommerce'],
        copies: 90,
        content: richContent,
        variables: [
          { key: 'ten_du_an', label: 'Tên dự án', placeholder: 'Shopee', defaultValue: 'Shopee' },
          { key: 'rang_buoc', label: 'Ràng buộc', placeholder: 'CPA', defaultValue: 'CPA < 12%' },
        ],
      }),
      makePrompt({
        id: 'c2',
        title: 'SaaS B2B Cold Email',
        category: 'Product & Business',
        model: 'GPT',
        difficulty: 'Starter',
        featured: false,
        tags: ['b2b', 'sales'],
        copies: 240,
        content: 'Ngắn gọn {{ten_du_an}}',
        variables: [
          { key: 'ten_du_an', label: 'Dự án', placeholder: 'SaaS', defaultValue: 'SaaS' },
        ],
      }),
      makePrompt({
        id: 'c3',
        title: 'Rust Async Backend Tuning',
        category: 'Engineering',
        model: 'DeepSeek',
        difficulty: 'Pro',
        featured: true,
        framework: 'First-Principles Profiling',
        tags: ['rust', 'backend'],
        copies: 150,
        content: richContent,
        variables: [
          { key: 'ten_du_an', label: 'Service', placeholder: 'API', defaultValue: 'API' },
          { key: 'rang_buoc', label: 'Latency', placeholder: 'p99', defaultValue: 'p99 < 20ms' },
        ],
      }),
    ];

    const multiModelAndDiff = filterAndSortPrompts(
      customPool,
      {
        ...DEFAULT_FILTER_STATE,
        selectedModels: ['Claude', 'GPT'],
        selectedDifficulties: ['Starter', 'Studio'],
      },
      [],
      []
    );
    expect(multiModelAndDiff.map((p) => p.id).sort()).toEqual(['c1', 'c2']);

    const gradeSOnly = filterAndSortPrompts(
      customPool,
      { ...DEFAULT_FILTER_STATE, minQualityGrade: 'S', onlyFeatured: true },
      [],
      []
    );
    expect(gradeSOnly.every((p) => p.id !== 'c2')).toBe(true);
    expect(gradeSOnly.length).toBeGreaterThanOrEqual(1);

    const orTags = filterAndSortPrompts(
      customPool,
      {
        ...DEFAULT_FILTER_STATE,
        selectedTags: ['shopee', 'rust'],
        tagMatchMode: 'or',
      },
      [],
      []
    );
    expect(orTags.map((p) => p.id).sort()).toEqual(['c1', 'c3']);

    const subtopicMatch = filterAndSortPrompts(
      customPool,
      {
        ...DEFAULT_FILTER_STATE,
        activeCategory: 'Product & Business',
        activeSubtopic: 'biz-ecommerce',
      },
      [],
      []
    );
    expect(subtopicMatch.map((p) => p.id)).toEqual(['c1']);

    const byCopies = filterAndSortPrompts(
      customPool,
      { ...DEFAULT_FILTER_STATE, sortBy: 'copies' },
      [],
      []
    );
    expect(byCopies.map((p) => p.id)).toEqual(['c2', 'c3', 'c1']);

    const byQuality = filterAndSortPrompts(
      customPool,
      { ...DEFAULT_FILTER_STATE, sortBy: 'quality' },
      [],
      []
    );
    expect(byQuality[byQuality.length - 1]?.id).toBe('c2');
  });
});
