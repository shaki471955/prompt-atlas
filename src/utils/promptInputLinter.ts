import type {
  CompiledInputLintIssue,
  CompiledInputLintReport,
  ParamVariableDescriptor,
  ProjectStyleDna,
} from '../types/prompt';

const PRIMARY_SUBJECT_KEY_RE =
  /(subject|idea|goal|problem|concept|asset|boss|prop|topic|brief|task|feature|requirement|module|character|prompt|scene|hero|item)/i;
const SHORT_SCALAR_KEY_RE =
  /(ratio|aspect|budget|count|tier|lang|tone|engine|model|format|size|grid|fps|version|seed)/i;

const DST_CONFLICT_RE =
  /\b(photorealistic|hyperrealistic|ray[\s-]?traced|pbr\s*8k|unreal\s*engine\s*5|ue5|nanite|lumen|cyberpunk\s+neon)\b/i;
const DIABLO_CONFLICT_RE =
  /\b(anime|chibi|kawaii|cute\s+cartoon|pastel\s+cute|cyberpunk|sci-fi\s+spaceship|flat\s+vector)\b/i;
const POE2_CONFLICT_RE =
  /\b(anime|chibi|kawaii|cute\s+cartoon|sci-fi\s+futuristic|neon\s+pastel)\b/i;

const ENGINE_UNITY_OR_UE_RE =
  /\b(unity\s*(?:urp|hdrp)?|unreal\s*engine|ue5|blueprint)\b/i;
const ENGINE_GODOT_OR_UE_RE =
  /\b(godot\s*4?|gdscript|unreal\s*engine|ue5)\b/i;
const ENGINE_GODOT_OR_UNITY_RE =
  /\b(godot\s*4?|gdscript|unity\s*(?:urp|hdrp))\b/i;

const LOCAL_GPU_RE =
  /\b(comfyui\s+local|local\s+comfyui|local\s+stable\s+diffusion|rtx\s*4090\s*local|local\s+gpu\s+inference)\b/i;

export function lintCompiledPromptInputs(options: {
  variables: readonly ParamVariableDescriptor[];
  values: Record<string, string>;
  styleDna?: ProjectStyleDna | null;
}): CompiledInputLintReport {
  const { variables, values, styleDna } = options;
  const totalVars = variables.length;

  const emptyKeys: string[] = [];
  const unchangedDefaultKeys: string[] = [];
  const issues: CompiledInputLintIssue[] = [];
  let thinInputCount = 0;

  for (let i = 0; i < variables.length; i++) {
    const v = variables[i];
    const rawVal = Object.prototype.hasOwnProperty.call(values, v.key)
      ? values[v.key]
      : '';
    const trimmed = rawVal.trim();
    const defaultTrimmed = v.defaultValue.trim();

    if (trimmed.length === 0) {
      emptyKeys.push(v.key);
      issues.push({
        id: `empty-${v.key}`,
        severity: 'error',
        fieldKey: v.key,
        code: 'empty-param',
        message: `Biến {{${v.key}}} (${v.label}) đang để trống.`,
        suggestion: 'Điền giá trị hoặc dùng "Hỏi chốt Params (AI)" để gợi ý tự động.',
      });
      continue;
    }

    if (defaultTrimmed.length > 0 && trimmed === defaultTrimmed) {
      unchangedDefaultKeys.push(v.key);
      continue;
    }

    const hint = `${v.key} ${v.label}`;
    const isPrimaryCandidate =
      (i === 0 || PRIMARY_SUBJECT_KEY_RE.test(hint)) &&
      !SHORT_SCALAR_KEY_RE.test(hint);
    if (isPrimaryCandidate && trimmed.length < 12) {
      thinInputCount += 1;
      issues.push({
        id: `thin-${v.key}`,
        severity: 'warning',
        fieldKey: v.key,
        code: 'thin-input',
        message: `Biến {{${v.key}}} mới có ${trimmed.length} ký tự ("${trimmed}") — AI sẽ phải tự đoán nhiều.`,
        suggestion: 'Mô tả cụ thể hơn hoặc bấm "Hỏi chốt Params (AI)" để AI hỏi làm rõ giả định.',
      });
    }
  }

  let hasUnchangedDefaultWarning = false;
  if (
    totalVars > 0 &&
    (unchangedDefaultKeys.length === totalVars ||
      (totalVars >= 2 && unchangedDefaultKeys.length >= Math.ceil(totalVars / 2)))
  ) {
    hasUnchangedDefaultWarning = true;
    issues.push({
      id: 'unchanged-defaults',
      severity: 'warning',
      code: 'unchanged-default',
      message: `${unchangedDefaultKeys.length}/${totalVars} biến đang dùng nguyên giá trị mẫu mặc định.`,
      suggestion:
        'Kiểm tra lại trước khi chép, hoặc bấm "Hỏi chốt Params (AI)" để tạo bộ thông số riêng cho bài của bạn.',
    });
  }

  let styleConflictCount = 0;
  if (styleDna?.enabled) {
    const combinedValues = variables
      .map((v) =>
        Object.prototype.hasOwnProperty.call(values, v.key)
          ? values[v.key].trim()
          : ''
      )
      .filter(Boolean)
      .join(' ');

    if (combinedValues.length > 0) {
      let vibeMatch: RegExpMatchArray | null = null;
      if (styleDna.vibeFocus === 'DST') {
        vibeMatch = combinedValues.match(DST_CONFLICT_RE);
      } else if (styleDna.vibeFocus === 'Diablo IV') {
        vibeMatch = combinedValues.match(DIABLO_CONFLICT_RE);
      } else if (styleDna.vibeFocus === 'PoE 2') {
        vibeMatch = combinedValues.match(POE2_CONFLICT_RE);
      }

      if (vibeMatch) {
        styleConflictCount += 1;
        issues.push({
          id: 'dna-vibe-conflict',
          severity: 'error',
          code: 'style-dna-conflict',
          message: `Từ khóa "${vibeMatch[0]}" xung đột với Style DNA đang khóa (${styleDna.vibeFocus}).`,
          suggestion: `Điều chỉnh lại param hoặc mở Khóa Style DNA nếu muốn chuyển phong cách khỏi ${styleDna.vibeFocus}.`,
        });
      }

      const engineLower = styleDna.targetEngine.toLowerCase();
      const hasGodot = engineLower.includes('godot');
      const hasUnity = engineLower.includes('unity');
      const hasUe = engineLower.includes('ue5') || engineLower.includes('unreal');

      let engineMatch: RegExpMatchArray | null = null;
      if (hasGodot && !hasUnity && !hasUe) {
        engineMatch = combinedValues.match(ENGINE_UNITY_OR_UE_RE);
      } else if (hasUnity && !hasGodot && !hasUe) {
        engineMatch = combinedValues.match(ENGINE_GODOT_OR_UE_RE);
      } else if (hasUe && !hasGodot && !hasUnity) {
        engineMatch = combinedValues.match(ENGINE_GODOT_OR_UNITY_RE);
      }

      if (engineMatch) {
        styleConflictCount += 1;
        issues.push({
          id: 'dna-engine-conflict',
          severity: 'error',
          code: 'style-dna-conflict',
          message: `Param nhắc "${engineMatch[0]}" nhưng Style DNA đang khóa engine "${styleDna.targetEngine}".`,
          suggestion: 'Đồng bộ lại engine đích trong param cho khớp Project Style DNA.',
        });
      }

      if (/local\s*gpu|zero\s*local/i.test(styleDna.negativeGuardrails)) {
        const localGpuMatch = combinedValues.match(LOCAL_GPU_RE);
        if (localGpuMatch) {
          styleConflictCount += 1;
          issues.push({
            id: 'dna-local-gpu-conflict',
            severity: 'error',
            code: 'style-dna-conflict',
            message: `Phát hiện "${localGpuMatch[0]}" vi phạm ràng buộc Zero Local GPU của Style DNA.`,
            suggestion: 'Đổi sang Google Colab Headless / Công cụ Web miễn phí.',
          });
        }
      }
    }
  }

  let score = 100;
  score -= 25 * emptyKeys.length;
  score -= 20 * styleConflictCount;
  if (hasUnchangedDefaultWarning) {
    score -= unchangedDefaultKeys.length === totalVars ? 25 : 12;
  }
  score -= 10 * thinInputCount;
  const readyScore = Math.max(0, Math.min(100, score));

  const hasError = issues.some((issue) => issue.severity === 'error');
  const hasWarning = issues.some((issue) => issue.severity === 'warning');
  const status: CompiledInputLintReport['status'] = hasError
    ? 'conflict'
    : hasWarning
      ? 'needs-review'
      : 'ready';

  const customizedCount = Math.max(
    0,
    totalVars - emptyKeys.length - unchangedDefaultKeys.length
  );

  return {
    readyScore,
    status,
    totalVars,
    customizedCount,
    unchangedDefaultKeys,
    emptyKeys,
    issues,
  };
}
