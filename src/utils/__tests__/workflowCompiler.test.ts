import { describe, expect, it } from 'vitest';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import { PRODUCTION_PIPELINES } from '../../data/workflows';
import type { PromptItem, VibeFocus } from '../../types/prompt';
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

describe('workflowCompiler & PRODUCTION_PIPELINES (v4.1 Dual-Track Cloud)', () => {
  it('defines 12 multi-step pipelines with valid referenced prompt IDs, Dual-Track tags, and zero local AI requirements', () => {
    const promptsById = buildPromptMap();
    expect(PRODUCTION_PIPELINES).toHaveLength(12);

    const vibes: VibeFocus[] = ['DST', 'Diablo IV', 'PoE 2'];
    for (const vibe of vibes) {
      expect(
        PRODUCTION_PIPELINES.some(
          (p) => p.vibeFocus === vibe && p.productionTrack === 'free-cloud-code'
        ),
        `Missing School 1 (free-cloud-code) pipeline for vibe ${vibe}`
      ).toBe(true);
      expect(
        PRODUCTION_PIPELINES.some(
          (p) =>
            p.vibeFocus === vibe && p.productionTrack === 'external-web-plugins'
        ),
        `Missing School 2 (external-web-plugins) pipeline for vibe ${vibe}`
      ).toBe(true);
    }

    for (const pipeline of PRODUCTION_PIPELINES) {
      expect(pipeline.steps).toHaveLength(5);
      expect(pipeline.sharedVariables.length).toBeGreaterThanOrEqual(3);
      expect(pipeline.zeroCostToolchain.length).toBeGreaterThanOrEqual(2);
      expect(['free-cloud-code', 'external-web-plugins']).toContain(
        pipeline.productionTrack
      );

      const serializedMeta = JSON.stringify({
        title: pipeline.title,
        summary: pipeline.summary,
        tools: pipeline.zeroCostToolchain,
        vars: pipeline.sharedVariables,
        notes: pipeline.steps.map((s) => s.freeToolNote),
      });
      expect(serializedMeta).not.toContain('ComfyUI');
      expect(serializedMeta).not.toContain('GPU 8GB VRAM');
      expect(serializedMeta).not.toContain('RTX 3060');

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
      expect(md).toContain('Trường phái');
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
      (p) => p.id === 'pipeline-diablo4-school2-leonardo-meshy-mixamo'
    );
    expect(diabloPipeline).toBeDefined();
    if (!diabloPipeline) return;

    const customValues = {
      ...buildDefaultSharedValues(diabloPipeline),
      boss_concept: 'Hiệp sĩ Tro Tàn cầm búa thép đôi khổng lồ',
      target_engine: 'Unreal Engine 5.5 Nanite Test',
    };

    const steps = resolvePipelineSteps(
      diabloPipeline,
      customValues,
      promptsById
    );
    expect(steps[0].compiledPrompt).toContain(
      'Hiệp sĩ Tro Tàn cầm búa thép đôi khổng lồ'
    );
    expect(steps[1].compiledPrompt).toContain('Unreal Engine 5.5 Nanite Test');
    expect(steps[4].compiledPrompt).toContain(
      'Hiệp sĩ Tro Tàn cầm búa thép đôi khổng lồ'
    );
  });

  it('chains step N-1 handoff output into step N compiled prompt and Markdown export', () => {
    const promptsById = buildPromptMap();
    const dstPipeline = PRODUCTION_PIPELINES.find(
      (p) => p.id === 'pipeline-dst-school1-cloud-bpy-ink'
    );
    expect(dstPipeline).toBeDefined();
    if (!dstPipeline) return;

    const defaults = buildDefaultSharedValues(dstPipeline);
    const handoffNotes: Record<number, string> = {
      1: 'Chốt mã mực #18181A, giấy parchment #D9C7A3, độ nghiêng thân cây 11 độ',
    };

    const steps = resolvePipelineSteps(
      dstPipeline,
      defaults,
      promptsById,
      handoffNotes
    );

    expect(steps[0].inheritedFromStep).toBeNull();
    expect(steps[0].handoffNoteForNext).toContain('Chốt mã mực #18181A');

    expect(steps[1].inheritedFromStep).toBe(1);
    expect(steps[1].compiledPrompt).toContain(
      '<previous_step_output source_step="Bước 1">'
    );
    expect(steps[1].compiledPrompt).toContain(
      'Chốt mã mực #18181A, giấy parchment #D9C7A3'
    );
    expect(steps[2].inheritedFromStep).toBeNull();

    const md = exportPipelineToMarkdown(dstPipeline, defaults, steps);
    expect(md).toContain('Kế thừa output từ:** Bước 1');
    expect(md).toContain('Chốt mã mực #18181A');

    const sampleDnaBlock =
      '<project_style_dna project="DST Demo" vibe="DST" engine="Godot 4">\n- Palette: #18181A\n</project_style_dna>';
    const dnaSteps = resolvePipelineSteps(
      dstPipeline,
      defaults,
      promptsById,
      handoffNotes,
      sampleDnaBlock
    );
    expect(dnaSteps[0].compiledPrompt).toContain('<project_style_dna');
    expect(dnaSteps[1].compiledPrompt).toContain('<project_style_dna');
    expect(dnaSteps[1].compiledPrompt.indexOf('<project_style_dna')).toBeLessThan(
      dnaSteps[1].compiledPrompt.indexOf('<previous_step_output')
    );

    const dnaMd = exportPipelineToMarkdown(
      dstPipeline,
      defaults,
      dnaSteps,
      sampleDnaBlock
    );
    expect(dnaMd).toContain('## Project Style DNA (Khóa Đồng Bộ Toàn Game)');
    expect(dnaMd).toContain('<project_style_dna project="DST Demo"');
  });
});
