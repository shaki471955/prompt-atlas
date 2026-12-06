import { describe, it, expect } from 'vitest';
import { PROMPTS_PART_1 } from '../../data/promptsPart1';
import { PROMPTS_PART_2 } from '../../data/promptsPart2';
import { PROMPTS_PART_3 } from '../../data/promptsPart3';
import { PROMPTS_PART_4 } from '../../data/promptsPart4';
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

describe('seedPrompts & PROMPTS_PART_4 integrity (TC-SEED-01..04)', () => {
  it('TC-SEED-01: expands seed library with >= 18 prompts in Part 4 (20 target) and >= 72 total (74 target)', () => {
    expect(PROMPTS_PART_4.length).toBeGreaterThanOrEqual(18);
    expect(PROMPTS_PART_4.length).toBe(20);
    expect(SEED_PROMPTS.length).toBe(
      PROMPTS_PART_1.length +
        PROMPTS_PART_2.length +
        PROMPTS_PART_3.length +
        PROMPTS_PART_4.length
    );
    expect(SEED_PROMPTS.length).toBeGreaterThanOrEqual(72);

    const ids = SEED_PROMPTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const prompt of SEED_PROMPTS) {
      expect(prompt.id.startsWith('custom-')).toBe(false);
      expect(prompt.id).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('TC-SEED-02: guarantees 1:1 variable parity on 100% of PROMPTS_PART_4 and preserves baseline QA-F02 exception', () => {
    for (const prompt of PROMPTS_PART_4) {
      const extracted = extractVariableKeys(prompt.content);
      const declared = prompt.variables.map((v) => v.key);
      expect(extracted.length).toBeGreaterThanOrEqual(2);
      expect(declared).toEqual(extracted);

      for (const variable of prompt.variables) {
        expect(PROTOTYPE_KEYS.has(variable.key)).toBe(false);
        expect(variable.label.trim().length).toBeGreaterThan(0);
        expect(variable.placeholder.trim().length).toBeGreaterThan(0);
        expect(variable.defaultValue.trim().length).toBeGreaterThan(0);
      }
    }

    // Baseline Parts 1..3 check (only known baseline exception: anthropic-xml-metaprompt illustrates {{ten_bien}})
    const baseline = [...PROMPTS_PART_1, ...PROMPTS_PART_2, ...PROMPTS_PART_3];
    for (const prompt of baseline) {
      const extracted = new Set(extractVariableKeys(prompt.content));
      const declared = new Set(prompt.variables.map((v) => v.key));
      expect(extracted.size).toBeGreaterThanOrEqual(1);
      for (const key of declared) {
        expect(extracted.has(key)).toBe(true);
      }
      const undeclared = Array.from(extracted).filter((k) => !declared.has(k));
      if (prompt.id === 'anthropic-xml-metaprompt') {
        expect(undeclared).toEqual(['ten_bien']);
      } else {
        expect(undeclared).toEqual([]);
      }
    }
  });

  it('TC-SEED-03: covers all 8 PromptCategory (>= 2 each in Part 4) and all 5 TargetModel (>= 3 each, DeepSeek >= 5 total)', () => {
    const part4CatCounts = new Map<PromptCategory, number>();
    const part4ModelCounts = new Map<TargetModel, number>();
    const totalModelCounts = new Map<TargetModel, number>();

    for (const p of PROMPTS_PART_4) {
      part4CatCounts.set(p.category, (part4CatCounts.get(p.category) ?? 0) + 1);
      part4ModelCounts.set(p.model, (part4ModelCounts.get(p.model) ?? 0) + 1);
    }
    for (const p of SEED_PROMPTS) {
      totalModelCounts.set(p.model, (totalModelCounts.get(p.model) ?? 0) + 1);
    }

    for (const cat of ALL_CATEGORIES) {
      expect(part4CatCounts.get(cat) ?? 0).toBeGreaterThanOrEqual(2);
    }
    for (const model of ALL_MODELS) {
      expect(part4ModelCounts.get(model) ?? 0).toBeGreaterThanOrEqual(3);
    }
    expect(totalModelCounts.get('DeepSeek') ?? 0).toBeGreaterThanOrEqual(5);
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

    for (const prompt of PROMPTS_PART_4) {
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
