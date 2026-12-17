import { describe, expect, it } from 'vitest';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import { PRODUCTION_PIPELINES } from '../../data/workflows';
import type { PromptItem } from '../../types/prompt';
import {
  buildDefaultSharedValues,
  buildPipelineMarkdownFilename,
  exportPipelineToMarkdown,
  resolvePipelineSteps,
} from '../workflowCompiler';

const UNRESOLVED_VAR_RE = /\{\{\s*[a-zA-Z0-9_]+\s*\}\}/;

function buildPromptMap(): Map<string, PromptItem> {
  const map = new Map<string, PromptItem>();
  for (const prompt of SEED_PROMPTS) {
    map.set(prompt.id, prompt);
  }
  return map;
}

describe('workflowCompiler & PRODUCTION_PIPELINES', () => {
  it('defines 8 multi-step pipelines with valid referenced prompt IDs and zero unresolved tokens', () => {
    const promptsById = buildPromptMap();
    expect(PRODUCTION_PIPELINES).toHaveLength(8);

    for (const pipeline of PRODUCTION_PIPELINES) {
      expect(pipeline.steps).toHaveLength(5);
      expect(pipeline.sharedVariables.length).toBeGreaterThanOrEqual(3);
      expect(pipeline.zeroCostToolchain.length).toBeGreaterThanOrEqual(2);

      const defaults = buildDefaultSharedValues(pipeline);
      const resolved = resolvePipelineSteps(pipeline, defaults, promptsById);

      expect(resolved).toHaveLength(5);
      for (const step of resolved) {
        expect(
          step.missingPrompt,
          `Missing promptId "${step.promptId}" in pipeline "${pipeline.id}"`
        ).toBe(false);
        expect(step.prompt).not.toBeNull();
        expect(step.compiledPrompt.length).toBeGreaterThan(100);
        expect(
          UNRESOLVED_VAR_RE.test(step.compiledPrompt),
          `Unresolved template variable left in "${pipeline.id}" step ${step.stepNumber}`
        ).toBe(false);
        expect(step.estimatedTokens).toBeGreaterThan(50);
      }

      const md = exportPipelineToMarkdown(pipeline, defaults, resolved);
      expect(md).toContain(pipeline.title);
      expect(md).toContain('Bước 1:');
      expect(md).toContain('Bước 5:');
      expect(buildPipelineMarkdownFilename(pipeline)).toMatch(
        /^promptatlas-pipeline-[a-z0-9-]+\.md$/
      );
    }
  });

  it('propagates edited shared variables dynamically across bound pipeline steps', () => {
    const promptsById = buildPromptMap();
    const diabloPipeline = PRODUCTION_PIPELINES.find(
      (p) => p.id === 'pipeline-diablo-poe2-hero-3d-free'
    );
    expect(diabloPipeline).toBeDefined();
    if (!diabloPipeline) return;

    const customValues = {
      ...buildDefaultSharedValues(diabloPipeline),
      hero_archetype: 'Hiệp sĩ Tro Tàn cầm búa thép đôi khổng lồ',
      target_engine: 'Unreal Engine 5.5 Nanite Test',
    };

    const steps = resolvePipelineSteps(diabloPipeline, customValues, promptsById);
    expect(steps[0].compiledPrompt).toContain('Hiệp sĩ Tro Tàn cầm búa thép đôi khổng lồ');
    expect(steps[2].compiledPrompt).toContain('Unreal Engine 5.5 Nanite Test');
    expect(steps[4].compiledPrompt).toContain('Hiệp sĩ Tro Tàn cầm búa thép đôi khổng lồ');
  });
});
