import type {
  ProductionPipeline,
  PromptItem,
} from '../types/prompt';
import { compilePrompt, estimateTokens } from './promptParser';

export interface ResolvedPipelineStep {
  stepNumber: number;
  stageLabel: string;
  deliverable: string;
  freeToolNote: string;
  promptId: string;
  prompt: PromptItem | null;
  missingPrompt: boolean;
  resolvedVariables: Record<string, string>;
  compiledPrompt: string;
  estimatedTokens: number;
}

export function buildDefaultSharedValues(
  pipeline: ProductionPipeline
): Record<string, string> {
  const defaults: Record<string, string> = {};
  for (const variable of pipeline.sharedVariables) {
    defaults[variable.key] = variable.defaultValue;
  }
  return defaults;
}

function resolveSharedValueMap(
  pipeline: ProductionPipeline,
  sharedValues: Record<string, string>
): Record<string, string> {
  const effective: Record<string, string> = {};
  for (const variable of pipeline.sharedVariables) {
    const candidate = sharedValues[variable.key];
    const cleaned = typeof candidate === 'string' ? candidate.trim() : '';
    effective[variable.key] = cleaned || variable.defaultValue;
  }
  return effective;
}

export function resolvePipelineSteps(
  pipeline: ProductionPipeline,
  sharedValues: Record<string, string>,
  promptsById: ReadonlyMap<string, PromptItem>
): ResolvedPipelineStep[] {
  const effectiveShared = resolveSharedValueMap(pipeline, sharedValues);

  return pipeline.steps.map((step) => {
    const prompt = promptsById.get(step.promptId) ?? null;
    if (!prompt) {
      return {
        stepNumber: step.stepNumber,
        stageLabel: step.stageLabel,
        deliverable: step.deliverable,
        freeToolNote: step.freeToolNote,
        promptId: step.promptId,
        prompt: null,
        missingPrompt: true,
        resolvedVariables: {},
        compiledPrompt: '',
        estimatedTokens: 0,
      };
    }

    const resolvedVariables: Record<string, string> = {};
    for (const variable of prompt.variables) {
      const bindingTemplate = step.variableBindings[variable.key];
      if (bindingTemplate && bindingTemplate.trim().length > 0) {
        const compiledBinding = compilePrompt(bindingTemplate, effectiveShared).trim();
        resolvedVariables[variable.key] =
          compiledBinding.length > 0 ? compiledBinding : variable.defaultValue;
      } else {
        resolvedVariables[variable.key] = variable.defaultValue;
      }
    }

    const compiledPrompt = compilePrompt(prompt.content, resolvedVariables);
    return {
      stepNumber: step.stepNumber,
      stageLabel: step.stageLabel,
      deliverable: step.deliverable,
      freeToolNote: step.freeToolNote,
      promptId: step.promptId,
      prompt,
      missingPrompt: false,
      resolvedVariables,
      compiledPrompt,
      estimatedTokens: estimateTokens(compiledPrompt),
    };
  });
}

export function buildPipelineMarkdownFilename(pipeline: ProductionPipeline): string {
  const slug = pipeline.id
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `promptatlas-pipeline-${slug || 'sop'}.md`;
}

export function exportPipelineToMarkdown(
  pipeline: ProductionPipeline,
  sharedValues: Record<string, string>,
  resolvedSteps: readonly ResolvedPipelineStep[]
): string {
  const effectiveShared = resolveSharedValueMap(pipeline, sharedValues);

  const lines: string[] = [
    `# Dây chuyền Sản xuất: ${pipeline.title}`,
    '',
    `- **Mã Pipeline:** \`${pipeline.id}\``,
    `- **Vibe / Phong cách:** ${pipeline.vibeStyle}`,
    `- **Đích triển khai / Engine:** ${pipeline.targetEngineOrChannel}`,
    `- **Công cụ 0đ gợi ý:** ${pipeline.zeroCostToolchain.join(' · ')}`,
    `- **Thời lượng dự kiến:** ${pipeline.estimatedTime}`,
    '',
    '## Bối cảnh Chung (Shared Context)',
    '',
  ];

  for (const variable of pipeline.sharedVariables) {
    lines.push(`- **${variable.label}** (\`${variable.key}\`): ${effectiveShared[variable.key]}`);
  }

  lines.push('', '---', '');

  for (const step of resolvedSteps) {
    lines.push(
      `## Bước ${step.stepNumber}: ${step.stageLabel}`,
      `- **Đầu ra kỳ vọng (Deliverable):** ${step.deliverable}`,
      `- **Công cụ sử dụng:** ${step.freeToolNote}`,
      `- **Prompt gốc:** \`${step.promptId}\`${step.prompt ? ` — ${step.prompt.title}` : ''}`,
      `- **Ước lượng token:** ~${step.estimatedTokens} tokens`,
      '',
      '```markdown',
      step.compiledPrompt || '[KHÔNG TÌM THẤY PROMPT]',
      '```',
      ''
    );
  }

  return lines.join('\n');
}
