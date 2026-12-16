import { describe, it, expect } from 'vitest';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import type { PromptItem, TargetModel } from '../../types/prompt';
import {
  adaptPromptForModel,
  compileNaturalRequestWithPrompt,
  hasBuiltInMessyInputGuard,
} from '../modelAdapter';
import { extractVariableKeys } from '../promptParser';

describe('modelAdapter (Multi-Model Adapter & Messy-Input Compiler)', () => {
  it('adapts compiled prompts accurately across all 5 TargetModels', () => {
    const rawBody = 'Phân tích hệ thống API Node.js và đề xuất tối ưu độ trễ.';
    const models: TargetModel[] = [
      'Universal',
      'Gemini',
      'Claude',
      'GPT',
      'DeepSeek',
    ];

    for (const model of models) {
      const res = adaptPromptForModel(rawBody, model, {
        enableMessyInputGuard: true,
        promptTitle: 'API Audit',
        framework: 'SLI/SLO',
      });

      expect(res.targetModel).toBe(model);
      expect(res.adaptedPrompt).toContain(rawBody);
      expect(res.messyGuardApplied).toBe(true);
      expect(res.appliedDirectives.length).toBeGreaterThanOrEqual(2);
    }

    const claude = adaptPromptForModel(rawBody, 'Claude', {
      promptTitle: 'API Audit',
    });
    expect(claude.adaptedPrompt).toContain('<prompt_contract');
    expect(claude.adaptedPrompt).toContain('<task_specification>');
    expect(claude.adaptedPrompt).toContain('<verification_gate>');

    const deepseek = adaptPromptForModel(rawBody, 'DeepSeek');
    expect(deepseek.adaptedPrompt).toContain('không cần tách System Prompt riêng');
    expect(deepseek.profile.badge).toBe('Single User-Turn');
    expect(deepseek.adaptedPrompt).not.toContain('<prompt_contract');

    const gemini = adaptPromptForModel(rawBody, 'Gemini');
    expect(gemini.adaptedPrompt).toContain('Tối ưu Gemini');

    const gpt = adaptPromptForModel(rawBody, 'GPT');
    expect(gpt.adaptedPrompt).toContain('Execution Contract (GPT)');
  });

  it('detects built-in messy-input guards and avoids duplicating boilerplate', () => {
    const promptWithGuard = SEED_PROMPTS.find(
      (p) => p.id === 'universal-messy-intent-compiler'
    );
    expect(promptWithGuard).toBeDefined();
    expect(hasBuiltInMessyInputGuard(promptWithGuard!.content)).toBe(true);

    const adapted = adaptPromptForModel(promptWithGuard!.content, 'Universal', {
      enableMessyInputGuard: true,
    });
    expect(adapted.messyGuardApplied).toBe(false);
    expect(adapted.adaptedPrompt).toBe(promptWithGuard!.content.trim());
  });

  it('compileNaturalRequestWithPrompt fills all variables cleanly without leaking {{var}} tokens', () => {
    const samplePrompt: PromptItem =
      SEED_PROMPTS.find((p) => p.id === 'universal-messy-intent-compiler') ??
      SEED_PROMPTS[0];

    const compiled = compileNaturalRequestWithPrompt(
      'code react lag qua khong biet sua sao',
      samplePrompt,
      'Claude'
    );

    expect(compiled.compiledPrompt).toContain(
      'code react lag qua khong biet sua sao'
    );
    expect(extractVariableKeys(compiled.compiledPrompt)).toEqual([]);
    expect(extractVariableKeys(compiled.adapted.adaptedPrompt)).toEqual([]);
    expect(compiled.adapted.adaptedPrompt).toContain('<prompt_contract');
  });
});
