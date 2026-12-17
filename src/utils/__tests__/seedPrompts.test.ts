import { describe, it, expect } from 'vitest';
import { PROMPTS_PART_1 } from '../../data/promptsPart1';
import { PROMPTS_PART_2 } from '../../data/promptsPart2';
import { PROMPTS_PART_3 } from '../../data/promptsPart3';
import { PROMPTS_PART_4 } from '../../data/promptsPart4';
import { PROMPTS_PART_5 } from '../../data/promptsPart5';
import { PROMPTS_PART_6 } from '../../data/promptsPart6';
import { PROMPTS_PART_7 } from '../../data/promptsPart7';
import { PROMPTS_PART_8 } from '../../data/promptsPart8';
import { PROMPTS_PART_9 } from '../../data/promptsPart9';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import type { PromptCategory, TargetModel } from '../../types/prompt';
import { extractVariableKeys } from '../promptParser';

const ALL_CATEGORIES: PromptCategory[] = [
  'Engineering',
  'Graphics & 3D',
  'Game & 3D Art',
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

describe('seedPrompts & PROMPTS_PART_1..9 integrity (TC-SEED-01..04)', () => {
  it('TC-SEED-01: expands seed library across Parts 1..9 and 15 domain packs to 700 unique curated prompts', () => {
    expect(PROMPTS_PART_1.length).toBe(14);
    expect(PROMPTS_PART_2.length).toBe(16);
    expect(PROMPTS_PART_3.length).toBe(24);
    expect(PROMPTS_PART_4.length).toBe(20);
    expect(PROMPTS_PART_5.length).toBe(12);
    expect(PROMPTS_PART_6.length).toBe(16);
    expect(PROMPTS_PART_7.length).toBe(16);
    expect(PROMPTS_PART_8.length).toBe(16);
    expect(PROMPTS_PART_9.length).toBe(16);
    expect(SEED_PROMPTS.length).toBe(700);

    const categoryCounts = new Map<string, number>();
    const modelCounts = new Map<string, number>();
    for (const prompt of SEED_PROMPTS) {
      categoryCounts.set(prompt.category, (categoryCounts.get(prompt.category) ?? 0) + 1);
      modelCounts.set(prompt.model, (modelCounts.get(prompt.model) ?? 0) + 1);
    }
    expect(categoryCounts.size).toBe(9);
    for (const [cat, count] of categoryCounts.entries()) {
      expect(count, `Category "${cat}" below 60`).toBeGreaterThanOrEqual(60);
    }
    expect(modelCounts.size).toBe(5);
    for (const [model, count] of modelCounts.entries()) {
      expect(count, `Model "${model}" below 130`).toBeGreaterThanOrEqual(130);
    }

    const titles = SEED_PROMPTS.map((p) => p.title);
    const contents = SEED_PROMPTS.map((p) => p.content);
    expect(new Set(titles).size).toBe(700);
    expect(new Set(contents).size).toBe(700);

    const refDisclaimerIds = [
      'pii-redaction-privacy-gateway-agent',
      'fair-ats-resume-screening-rubric',
      'lease-rental-contract-check',
      'consumer-refund-complaint-letter',
      'car-purchase-tco-comparison-sheet',
      'insurance-policy-comparison-sheet',
      'personal-debt-snowball-avalanche-plan',
      'home-buying-mortgage-readiness-audit',
      'family-zero-based-budget-coach',
      'emergency-fund-6month-builder',
      'sleep-hygiene-circadian-reset-plan',
      'desk-ergonomics-stretch-microbreak',
      'vietnamese-balanced-meal-prep-week',
    ];
    for (const id of refDisclaimerIds) {
      const item = SEED_PROMPTS.find((p) => p.id === id);
      expect(item, `Missing disclaimer prompt ${id}`).toBeDefined();
      expect(item!.content.toLowerCase()).toContain('chỉ mang tính tham khảo');
      expect(item!.content.toLowerCase()).toContain('không thay thế tư vấn');
    }

    const ids = SEED_PROMPTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const prompt of SEED_PROMPTS) {
      expect(prompt.id.startsWith('custom-')).toBe(false);
      expect(prompt.id).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('TC-SEED-02: guarantees strict 1:1 variable parity across 100% of all 700 SEED_PROMPTS', () => {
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

    for (const prompt of [
      ...PROMPTS_PART_4,
      ...PROMPTS_PART_5,
      ...PROMPTS_PART_6,
      ...PROMPTS_PART_7,
      ...PROMPTS_PART_8,
      ...PROMPTS_PART_9,
    ]) {
      const extracted = extractVariableKeys(prompt.content);
      const declared = prompt.variables.map((v) => v.key);
      expect(extracted.length, `${prompt.id} must declare >=2 variables`).toBeGreaterThanOrEqual(2);
      expect(declared, `${prompt.id} first-appearance order mismatch`).toEqual(extracted);
    }
  });

  it('TC-SEED-03: covers all 9 PromptCategory (>=60 each) and all 5 TargetModel (>=130 each) with 100% framework metadata', () => {
    const totalCatCounts = new Map<PromptCategory, number>();
    const totalModelCounts = new Map<TargetModel, number>();

    for (const p of SEED_PROMPTS) {
      totalCatCounts.set(p.category, (totalCatCounts.get(p.category) ?? 0) + 1);
      totalModelCounts.set(p.model, (totalModelCounts.get(p.model) ?? 0) + 1);
      expect(
        p.framework && p.framework.trim().length > 0,
        `${p.id} missing framework`
      ).toBe(true);
    }

    for (const cat of ALL_CATEGORIES) {
      expect(totalCatCounts.get(cat) ?? 0, `category ${cat}`).toBeGreaterThanOrEqual(17);
    }
    for (const model of ALL_MODELS) {
      expect(totalModelCounts.get(model) ?? 0, `model ${model}`).toBeGreaterThanOrEqual(20);
    }
  });

  it('TC-SEED-04: enforces valid lowercase tags, Legal disclaimers, and Fitness reference disclaimer', () => {
    const legalPrompts = PROMPTS_PART_4.filter((p) =>
      p.tags.includes('legal')
    );
    expect(legalPrompts.length).toBeGreaterThanOrEqual(2);

    for (const legal of legalPrompts) {
      const lowered = legal.content.toLowerCase();
      expect(lowered).toContain('tham khảo');
      expect(lowered).toContain('không thay thế tư vấn pháp lý');
    }

    const fitnessPrompt = SEED_PROMPTS.find(
      (p) => p.id === 'fitness-nutrition-habit-planner'
    );
    expect(fitnessPrompt).toBeDefined();
    const fitnessLowered = fitnessPrompt?.content.toLowerCase() ?? '';
    expect(fitnessLowered).toContain('chỉ mang tính tham khảo');
    expect(fitnessLowered).toContain('không thay thế tư vấn y tế/chuyên môn');

    for (const prompt of SEED_PROMPTS.slice(30)) {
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
