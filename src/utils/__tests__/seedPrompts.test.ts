import { describe, it, expect } from 'vitest';
import { PROMPTS_PART_1 } from '../../data/promptsPart1';
import { PROMPTS_PART_2 } from '../../data/promptsPart2';
import { PROMPTS_PART_3 } from '../../data/promptsPart3';
import { PROMPTS_PART_4 } from '../../data/promptsPart4';
import { PROMPTS_PART_5 } from '../../data/promptsPart5';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import type { PromptCategory, TargetModel } from '../../types/prompt';
import { extractVariableKeys } from '../promptParser';

const ALL_CATEGORIES: PromptCategory[] = [
  'Engineering',
  'Graphics & 3D',
  'Product & Business',
  'Writing & Content',
  'Research & Data',
  'AI Agents & Automation',
  'Office & Slides',
  'Learning & Career',
];

const ALL_MODELS: TargetModel[] = [
  'Universal',
  'Gemini',
  'Claude',
  'GPT',
  'DeepSeek',
];

const PROTOTYPE_KEYS = new Set([
  '__proto__',
  'constructor',
  'prototype',
  'toString',
  'valueOf',
]);

describe('seedPrompts, PROMPTS_PART_4 & PROMPTS_PART_5 integrity (TC-SEED-01..05)', () => {
  it('TC-SEED-01: expands seed library with 20 prompts in Part 4 and 12 Master Prompts in Part 5 (86 total)', () => {
    expect(PROMPTS_PART_4.length).toBe(20);
    expect(PROMPTS_PART_5.length).toBe(12);
    expect(SEED_PROMPTS.length).toBe(
      PROMPTS_PART_1.length +
        PROMPTS_PART_2.length +
        PROMPTS_PART_3.length +
        PROMPTS_PART_4.length +
        PROMPTS_PART_5.length
    );
    expect(SEED_PROMPTS.length).toBe(86);

    const ids = SEED_PROMPTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const prompt of SEED_PROMPTS) {
      expect(prompt.id.startsWith('custom-')).toBe(false);
      expect(prompt.id).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('TC-SEED-02: guarantees strict 1:1 variable parity across 100% of all 86 SEED_PROMPTS', () => {
    for (const prompt of SEED_PROMPTS) {
      const extracted = extractVariableKeys(prompt.content);
      const declared = prompt.variables.map((v) => v.key);
      expect(extracted.length, `${prompt.id} must have >=1 variable`).toBeGreaterThanOrEqual(1);
      expect(new Set(declared).size, `${prompt.id} duplicate declared vars`).toBe(declared.length);
      expect(new Set(declared), `${prompt.id} parity mismatch`).toEqual(new Set(extracted));

      for (const variable of prompt.variables) {
        expect(PROTOTYPE_KEYS.has(variable.key)).toBe(false);
        expect(variable.label.trim().length).toBeGreaterThan(0);
        expect(variable.placeholder.trim().length).toBeGreaterThan(0);
        expect(variable.defaultValue.trim().length).toBeGreaterThan(0);
      }
    }

    for (const prompt of [...PROMPTS_PART_4, ...PROMPTS_PART_5]) {
      const extracted = extractVariableKeys(prompt.content);
      const declared = prompt.variables.map((v) => v.key);
      expect(extracted.length).toBeGreaterThanOrEqual(2);
      expect(declared).toEqual(extracted);
    }
  });

  it('TC-SEED-03: covers all 8 PromptCategory and all 5 TargetModel with 100% framework metadata', () => {
    const part4CatCounts = new Map<PromptCategory, number>();
    const part4ModelCounts = new Map<TargetModel, number>();
    const totalModelCounts = new Map<TargetModel, number>();

    for (const p of PROMPTS_PART_4) {
      part4CatCounts.set(p.category, (part4CatCounts.get(p.category) ?? 0) + 1);
      part4ModelCounts.set(p.model, (part4ModelCounts.get(p.model) ?? 0) + 1);
    }
    for (const p of SEED_PROMPTS) {
      totalModelCounts.set(p.model, (totalModelCounts.get(p.model) ?? 0) + 1);
      expect(
        p.framework && p.framework.trim().length > 0,
        `${p.id} missing framework`
      ).toBe(true);
    }

    for (const cat of ALL_CATEGORIES) {
      expect(part4CatCounts.get(cat) ?? 0).toBeGreaterThanOrEqual(2);
    }
    for (const model of ALL_MODELS) {
      expect(part4ModelCounts.get(model) ?? 0).toBeGreaterThanOrEqual(3);
    }
    expect(totalModelCounts.get('DeepSeek') ?? 0).toBeGreaterThanOrEqual(8);
  });

  it('TC-SEED-04: enforces valid lowercase tags and Legal reference disclaimer (PO-02)', () => {
    const legalPrompts = PROMPTS_PART_4.filter((p) =>
      p.tags.includes('legal')
    );
    expect(legalPrompts.length).toBeGreaterThanOrEqual(2);

    for (const legal of legalPrompts) {
      const lowered = legal.content.toLowerCase();
      expect(lowered).toContain('tham khảo');
      expect(lowered).toContain('không thay thế tư vấn pháp lý');
    }

    for (const prompt of [...PROMPTS_PART_4, ...PROMPTS_PART_5]) {
      expect(prompt.tags.length).toBeGreaterThanOrEqual(2);
      expect(prompt.tags.length).toBeLessThanOrEqual(5);
      expect(new Set(prompt.tags).size).toBe(prompt.tags.length);
      for (const tag of prompt.tags) {
        expect(tag).toBe(tag.trim().toLowerCase());
        expect(tag.startsWith('#')).toBe(false);
        expect(tag.length).toBeGreaterThan(0);
      }
    }
  });
});
