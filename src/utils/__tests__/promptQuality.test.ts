import { describe, it, expect } from 'vitest';
import { PROMPTS_PART_1 } from '../../data/promptsPart1';
import { PROMPTS_PART_2 } from '../../data/promptsPart2';
import { PROMPTS_PART_5 } from '../../data/promptsPart5';
import { PROMPTS_PART_6 } from '../../data/promptsPart6';
import { PROMPTS_PART_7 } from '../../data/promptsPart7';
import { PROMPTS_PART_8 } from '../../data/promptsPart8';
import { PROMPTS_PART_9 } from '../../data/promptsPart9';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import type { PromptItem } from '../../types/prompt';
import {
  benchmarkPromptLibrary,
  evaluatePromptQuality,
  gradeFromScore,
} from '../promptQuality';

function makePrompt(overrides: Partial<PromptItem> = {}): PromptItem {
  return {
    id: overrides.id ?? 'test-prompt',
    title: overrides.title ?? 'Test Prompt',
    summary: overrides.summary ?? 'Test summary',
    category: overrides.category ?? 'Engineering',
    model: overrides.model ?? 'Universal',
    difficulty: overrides.difficulty ?? 'Pro',
    author: overrides.author ?? 'Tester',
    authorRole: overrides.authorRole ?? 'Engineer',
    tags: overrides.tags ?? ['test', 'quality'],
    framework: overrides.framework,
    content: overrides.content ?? 'Write something.',
    variables: overrides.variables ?? [],
    votes: overrides.votes ?? 10,
    copies: overrides.copies ?? 5,
    createdAt: overrides.createdAt ?? '2026-12-15',
  };
}

describe('promptQuality (8-dimension evaluator & benchmark)', () => {
  it('maps gradeFromScore thresholds accurately across S / A / B / C', () => {
    expect(gradeFromScore(100)).toBe('S');
    expect(gradeFromScore(88)).toBe('S');
    expect(gradeFromScore(87)).toBe('A');
    expect(gradeFromScore(75)).toBe('A');
    expect(gradeFromScore(74)).toBe('B');
    expect(gradeFromScore(60)).toBe('B');
    expect(gradeFromScore(59)).toBe('C');
    expect(gradeFromScore(0)).toBe('C');
  });

  it('scores a complete Studio Master Prompt as Grade S and flags weak drafts as Grade C', () => {
    const weakDraft = makePrompt({
      content: 'Viết bài về {{topic}} cho hay.',
      variables: [
        {
          key: 'topic',
          label: 'Chủ đề',
          placeholder: 'Nhập chủ đề',
          defaultValue: 'AI',
        },
      ],
    });
    const weakReport = evaluatePromptQuality(weakDraft);
    expect(weakReport.grade).toBe('C');
    expect(weakReport.totalScore).toBeLessThan(60);
    expect(weakReport.improvements.length).toBeGreaterThanOrEqual(4);

    const strongPrompt = makePrompt({
      framework: 'RCA + Self-Verify',
      variables: [
        {
          key: 'raw_input',
          label: 'Đầu vào',
          placeholder: 'Nhập yêu cầu',
          defaultValue: 'Bug API timeout',
        },
        {
          key: 'stack',
          label: 'Stack',
          placeholder: 'Node + Postgres',
          defaultValue: 'Node + Postgres',
        },
      ],
      content: `<role>
Bạn là Principal Systems Architect chuyên xử lý sự cố hiệu năng.
</role>

<context>
- Yêu cầu đầu vào:
"""
{{raw_input}}
"""
- Stack: {{stack}}
</context>

<input_normalization>
Nếu đầu vào viết sơ sài, thiếu ngữ cảnh hoặc sai chính tả, tự suy luận và nêu tối đa 3 giả định hợp lý rồi chạy quy trình ngay.
</input_normalization>

<constraints>
1. Tuyệt đối không tự bịa số liệu hay API không có thật — gắn nhãn [CẦN BỔ SUNG].
2. Cấm placeholder TODO.
</constraints>

<output_format>
Xuất bảng Markdown + mã nguồn sửa lỗi + checklist chạy thử dùng ngay.
</output_format>

<verification>
Tự kiểm định checklist các trường hợp biên (edge cases) trước khi trả lời.
</verification>`,
    });
    const strongReport = evaluatePromptQuality(strongPrompt);
    expect(strongReport.grade).toBe('S');
    expect(strongReport.totalScore).toBeGreaterThanOrEqual(92);
    expect(strongReport.variableParityOk).toBe(true);
  });

  it('detects undeclared and unused variables in variableParityOk', () => {
    const broken = makePrompt({
      content: 'Phân tích {{used_var}} và {{undeclared_var}}.',
      variables: [
        {
          key: 'used_var',
          label: 'Used',
          placeholder: 'p',
          defaultValue: 'd',
        },
        {
          key: 'unused_var',
          label: 'Unused',
          placeholder: 'p',
          defaultValue: 'd',
        },
      ],
    });
    const report = evaluatePromptQuality(broken);
    expect(report.variableParityOk).toBe(false);
    expect(report.undeclaredVariables).toEqual(['undeclared_var']);
    expect(report.unusedDeclaredVariables).toEqual(['unused_var']);
  });

  it('verifies v3.3 quality gates across the full 680-prompt SEED_PROMPTS library', () => {
    const summary = benchmarkPromptLibrary(SEED_PROMPTS);

    expect(summary.totalPrompts).toBe(680);
    expect(summary.averageScore).toBeGreaterThanOrEqual(92);
    expect(summary.frameworkCoveragePct).toBe(100);
    expect(summary.variableParityPct).toBe(100);

    const packReports = summary.reports.slice(150);
    expect(packReports).toHaveLength(530);
    for (const report of packReports) {
      expect(
        report.totalScore,
        `Pack prompt "${report.promptId}" scored ${report.totalScore}/100 (< 90 Grade S)`
      ).toBeGreaterThanOrEqual(90);
      expect(report.grade).toBe('S');
    }

    // Every prompt in PROMPTS_PART_5..9 must be Grade S (>= 88)
    for (const p of [
      ...PROMPTS_PART_5,
      ...PROMPTS_PART_6,
      ...PROMPTS_PART_7,
      ...PROMPTS_PART_8,
      ...PROMPTS_PART_9,
    ]) {
      const report = evaluatePromptQuality(p);
      expect(report.totalScore, `${p.id} must be Grade S`).toBeGreaterThanOrEqual(
        88
      );
      expect(report.variableParityOk).toBe(true);
    }

    // Every prompt in upgraded Parts 1 & 2 must be Grade A/S (>= 80)
    for (const p of [...PROMPTS_PART_1, ...PROMPTS_PART_2]) {
      const report = evaluatePromptQuality(p);
      expect(
        report.totalScore,
        `${p.id} must be >= 80 after Batch 1 upgrade`
      ).toBeGreaterThanOrEqual(80);
    }
  });
});
