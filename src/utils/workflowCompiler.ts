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
  inheritedFromStep: number | null;
  handoffNoteForNext: string;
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
  promptsById: ReadonlyMap<string, PromptItem>,
  stepHandoffNotes?: Readonly<Record<number, string>>,
  styleDnaBlock?: string
): ResolvedPipelineStep[] {
  const effectiveShared = resolveSharedValueMap(pipeline, sharedValues);
  const cleanDnaBlock =
    typeof styleDnaBlock === 'string' ? styleDnaBlock.trim() : '';

  return pipeline.steps.map((step, index) => {
    const prevStep = index > 0 ? pipeline.steps[index - 1] : null;
    const rawPrevNote =
      prevStep && stepHandoffNotes ? stepHandoffNotes[prevStep.stepNumber] : undefined;
    const cleanedPrevNote =
      typeof rawPrevNote === 'string' ? rawPrevNote.trim() : '';
    const inheritedFromStep =
      prevStep && cleanedPrevNote.length > 0 ? prevStep.stepNumber : null;

    const rawOwnNote = stepHandoffNotes
      ? stepHandoffNotes[step.stepNumber]
      : undefined;
    const handoffNoteForNext =
      typeof rawOwnNote === 'string' ? rawOwnNote.trim() : '';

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
        inheritedFromStep,
        handoffNoteForNext,
        compiledPrompt: '',
        estimatedTokens: 0,
      };
    }

    const resolvedVariables: Record<string, string> = {};
    for (const variable of prompt.variables) {
      const bindingTemplate = step.variableBindings[variable.key];
      if (bindingTemplate && bindingTemplate.trim().length > 0) {
        const compiledBinding = compilePrompt(
          bindingTemplate,
          effectiveShared
        ).trim();
        resolvedVariables[variable.key] =
          compiledBinding.length > 0 ? compiledBinding : variable.defaultValue;
      } else {
        resolvedVariables[variable.key] = variable.defaultValue;
      }
    }

    const baseCompiled = compilePrompt(prompt.content, resolvedVariables);
    const sections = [baseCompiled];
    if (cleanDnaBlock.length > 0) {
      sections.push(cleanDnaBlock);
    }
    if (inheritedFromStep !== null) {
      sections.push(
        `<previous_step_output source_step="Bước ${inheritedFromStep}">\n${cleanedPrevNote}\n</previous_step_output>`
      );
    }
    const compiledPrompt = sections.join('\n\n');

    return {
      stepNumber: step.stepNumber,
      stageLabel: step.stageLabel,
      deliverable: step.deliverable,
      freeToolNote: step.freeToolNote,
      promptId: step.promptId,
      prompt,
      missingPrompt: false,
      resolvedVariables,
      inheritedFromStep,
      handoffNoteForNext,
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
  resolvedSteps: readonly ResolvedPipelineStep[],
  styleDnaBlock?: string
): string {
  const effectiveShared = resolveSharedValueMap(pipeline, sharedValues);
  const trackLabel =
    pipeline.productionTrack === 'free-cloud-code'
      ? 'Trường phái 1 · AI Điều khiển Công cụ Free / Cloud Code'
      : 'Trường phái 2 · AI + Plugin & Nền tảng Web Ngoài';

  const lines: string[] = [
    `# Dây chuyền Sản xuất: ${pipeline.title}`,
    '',
    `- **Mã Pipeline:** \`${pipeline.id}\``,
    `- **Trường phái:** ${trackLabel}`,
    `- **Vibe Game / Trọng tâm:** ${pipeline.vibeFocus} (${pipeline.vibeStyle})`,
    `- **Đích triển khai / Engine:** ${pipeline.targetEngineOrChannel}`,
    `- **Toolchain Cloud / Web / 0đ:** ${pipeline.zeroCostToolchain.join(' · ')}`,
    `- **Thời lượng dự kiến:** ${pipeline.estimatedTime}`,
    '',
  ];

  const cleanDna = typeof styleDnaBlock === 'string' ? styleDnaBlock.trim() : '';
  if (cleanDna.length > 0) {
    lines.push(
      '## Project Style DNA (Khóa Đồng Bộ Toàn Game)',
      '',
      '```xml',
      cleanDna,
      '```',
      ''
    );
  }

  lines.push('## Bối cảnh Chung (Shared Context)', '');

  for (const variable of pipeline.sharedVariables) {
    lines.push(
      `- **${variable.label}** (\`${variable.key}\`): ${effectiveShared[variable.key]}`
    );
  }

  lines.push('', '---', '');

  for (const step of resolvedSteps) {
    lines.push(
      `## Bước ${step.stepNumber}: ${step.stageLabel}`,
      `- **Đầu ra kỳ vọng (Deliverable):** ${step.deliverable}`,
      `- **Công cụ sử dụng:** ${step.freeToolNote}`,
      `- **Prompt gốc:** \`${step.promptId}\`${step.prompt ? ` — ${step.prompt.title}` : ''}`,
      `- **Ước lượng token:** ~${step.estimatedTokens} tokens`
    );
    if (step.inheritedFromStep !== null) {
      lines.push(`- **Kế thừa output từ:** Bước ${step.inheritedFromStep}`);
    }
    if (step.handoffNoteForNext.length > 0) {
      lines.push(
        `> **Ghi chú / Kết quả chuyển sang Bước ${step.stepNumber + 1}:** ${step.handoffNoteForNext}`
      );
    }
    lines.push(
      '',
      '```markdown',
      step.compiledPrompt || '[KHÔNG TÌM THẤY PROMPT]',
      '```',
      ''
    );
  }

  return lines.join('\n');
}
