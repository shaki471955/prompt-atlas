import type { PromptCategory, PromptItem, PromptVariable, TargetModel } from '../../types/prompt';

export interface PackVariableSpec extends PromptVariable {
  /** Optional label shown inside <context> ahead of {{key}}; falls back to `label`. */
  contextLabel?: string;
}

export interface DomainPromptSpec {
  id: string;
  title: string;
  summary: string;
  category: PromptCategory;
  model: TargetModel;
  difficulty: PromptItem['difficulty'];
  framework: string;
  authorRole: string;
  /** Concise phrase completing: "Bạn là <authorRole> chuyên <roleFocus> theo từng bước chuẩn <framework>." */
  roleFocus: string;
  tags: readonly string[];
  votes: number;
  copies: number;
  featured?: boolean;
  variables: readonly PackVariableSpec[];
  messyInputRule: string;
  constraints: readonly string[];
  deliverables: readonly string[];
  verificationRule: string;
}

function formatContextBlock(variables: readonly PackVariableSpec[]): string {
  return variables
    .map((variable, index) => {
      const heading = variable.contextLabel ?? variable.label;
      if (index === 0) {
        return `- ${heading}:\n"""\n{{${variable.key}}}\n"""`;
      }
      return `- ${heading}: {{${variable.key}}}`;
    })
    .join('\n');
}

function formatNumberedList(items: readonly string[]): string {
  return items.map((item, idx) => `${idx + 1}. ${item}`).join('\n');
}

export function buildPackPrompt(spec: DomainPromptSpec): PromptItem {
  if (spec.variables.length < 2) {
    throw new Error(`Prompt "${spec.id}" must declare at least 2 variables.`);
  }

  const deepSeekBanner =
    spec.model === 'DeepSeek'
      ? '[HƯỚNG DẪN DEEPSEEK R1/V3: Dán nguyên văn làm Single User-Turn Prompt.]\n'
      : '';

  const content = `<role>
${deepSeekBanner}Bạn là ${spec.authorRole} chuyên ${spec.roleFocus} theo từng bước chuẩn ${spec.framework}.
</role>

<context>
${formatContextBlock(spec.variables)}
</context>

<input_normalization>
Kỷ luật chuẩn hóa yêu cầu (kể cả khi nhập sơ sài, sai chính tả hoặc thiếu ngữ cảnh — tự suy luận, nêu giả định hợp lý và thực thi ngay, không hỏi vòng vo): ${spec.messyInputRule}
</input_normalization>

<constraints>
${formatNumberedList(spec.constraints)}
</constraints>

<output_format>
${formatNumberedList(spec.deliverables)}
</output_format>

<verification>
${spec.verificationRule}
</verification>`;

  return {
    id: spec.id,
    title: spec.title,
    summary: spec.summary,
    category: spec.category,
    model: spec.model,
    difficulty: spec.difficulty,
    framework: spec.framework,
    author: 'N3ON Studio',
    authorRole: spec.authorRole,
    tags: [...spec.tags],
    votes: spec.votes,
    copies: spec.copies,
    createdAt: '2026-12-16',
    ...(spec.featured ? { featured: true } : {}),
    variables: spec.variables.map(({ key, label, placeholder, defaultValue }) => ({
      key,
      label,
      placeholder,
      defaultValue,
    })),
    content,
  };
}

export function buildDomainPack(specs: readonly DomainPromptSpec[]): PromptItem[] {
  return specs.map(buildPackPrompt);
}
