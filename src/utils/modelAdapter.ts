import type { PromptItem, TargetModel } from '../types/prompt';
import { compilePrompt, extractVariableKeys } from './promptParser';

export interface ModelAdapterProfile {
  model: TargetModel;
  label: string;
  badge: string;
  syntaxStyle: string;
  strengths: string;
  tips: string[];
}

export interface AdaptPromptOptions {
  enableMessyInputGuard?: boolean;
  promptTitle?: string;
  framework?: string;
}

export interface AdaptedPromptResult {
  targetModel: TargetModel;
  adaptedPrompt: string;
  profile: ModelAdapterProfile;
  appliedDirectives: string[];
  messyGuardApplied: boolean;
}

export interface NaturalCompileResult {
  compiledPrompt: string;
  adapted: AdaptedPromptResult;
  prefilledValues: Record<string, string>;
}

const BUILT_IN_GUARD_RE =
  /(chuẩn hóa yêu cầu|input_normalization|sơ sài.*sai chính tả|giả định ngắn gọn.*<=?\s*3|tự động hiểu đúng ý định|không hỏi vòng vo|chỉ hỏi tối đa 1)/i;

export const MODEL_ADAPTER_PROFILES: Record<TargetModel, ModelAdapterProfile> = {
  Universal: {
    model: 'Universal',
    label: 'Universal (Đa mô hình)',
    badge: 'Portable Markdown',
    syntaxStyle: 'Markdown chuẩn + Ràng buộc tường minh',
    strengths: 'Chạy ổn định trên mọi LLM phổ biến mà không lệ thuộc cú pháp riêng.',
    tips: [
      'Cấu trúc Markdown rõ ràng dễ đọc cho cả người lẫn AI.',
      'Giữ nguyên biến số và rào chắn chống bịa đặt số liệu.',
    ],
  },
  Claude: {
    model: 'Claude',
    label: 'Claude (XML Contract)',
    badge: 'Anthropic XML',
    syntaxStyle: 'Thẻ XML <prompt_contract> + <task_specification>',
    strengths: 'Claude phân tách cực chuẩn giữa chỉ thị, dữ liệu thô và tiêu chí kiểm định nhờ XML tags.',
    tips: [
      'Bọc dữ liệu và chỉ thị bằng thẻ XML nhất quán để tránh lẫn lộn ngữ cảnh.',
      'Kèm tiêu chí hoàn thành (Definition of Done) & cổng tự kiểm chứng.',
    ],
  },
  Gemini: {
    model: 'Gemini',
    label: 'Gemini (Grounded Studio)',
    badge: 'Structured Markdown',
    syntaxStyle: 'Markdown phân tầng + Evidence & Grounding Check',
    strengths: 'Tận dụng ngữ cảnh rộng và suy luận đa bước của Gemini kèm kỷ luật bám sát bằng chứng.',
    tips: [
      'Ưu tiên câu lệnh trực diện, tách rõ giả định suy luận và sự thật có nguồn.',
      'Phù hợp tác vụ tổng hợp dài, kiến trúc hệ thống và đa phương tiện.',
    ],
  },
  GPT: {
    model: 'GPT',
    label: 'GPT (Execution Contract)',
    badge: 'Contract Markdown',
    syntaxStyle: 'Heading # Execution Contract + Rubric Gate',
    strengths: 'Tối ưu tuân thủ hợp đồng đầu ra, cấu trúc bảng/JSON và checklist hành động.',
    tips: [
      'Khóa chặt định dạng đầu ra ở cuối prompt để tránh trả lời lan man.',
      'Định nghĩa rõ ranh giới những điều được làm và bị cấm.',
    ],
  },
  DeepSeek: {
    model: 'DeepSeek',
    label: 'DeepSeek (R1 / V3 Direct)',
    badge: 'Single User-Turn',
    syntaxStyle: 'Zero-Shot Direct Prompt (Dán thẳng User Turn)',
    strengths: 'Theo chuẩn DeepSeek-R1/V3: gộp toàn bộ chỉ thị vào 1 User prompt gọn sắc, không tách System prompt.',
    tips: [
      'Dán thẳng toàn bộ vào ô chat User (không cần tách System Prompt riêng).',
      'Tránh few-shot rườm rà; khóa cấu trúc kết luận cuối cùng thật rõ.',
    ],
  },
};

const COMPACT_MESSY_GUARD_TEXT = [
  '1. Chuẩn hóa đầu vào thô: Nếu yêu cầu người dùng viết ngắn, thiếu cấu trúc, không dấu hoặc sai chính tả, hãy tự suy luận đúng ý định cốt lõi, sửa ngữ nghĩa ngầm và chọn phương pháp tối ưu nhất.',
  '2. Không hỏi vòng vo: Chỉ nêu tối đa 3 giả định hợp lý (ngắn gọn) rồi tạo ngay kết quả hoàn chỉnh dùng được ngay; chỉ đặt tối đa 1 câu hỏi làm rõ cuối cùng nếu thiếu dữ kiện sống còn.',
  '3. Chống ảo giác & Tự kiểm định: Tuyệt đối không bịa số liệu, trích dẫn hay API không có thật — gắn nhãn [CẦN BỔ SUNG] cho phần thiếu dữ kiện và tự rà soát lại tính đầy đủ trước khi xuất.',
].join('\n');

export function hasBuiltInMessyInputGuard(content: string): boolean {
  return BUILT_IN_GUARD_RE.test(content);
}

export function adaptPromptForModel(
  compiledPrompt: string,
  targetModel: TargetModel,
  options: AdaptPromptOptions = {}
): AdaptedPromptResult {
  const cleanBody = compiledPrompt.trim();
  const profile = MODEL_ADAPTER_PROFILES[targetModel];
  const enableGuard = options.enableMessyInputGuard ?? true;
  const alreadyHasGuard = hasBuiltInMessyInputGuard(cleanBody);
  const shouldAppendGuard = enableGuard && !alreadyHasGuard;

  const appliedDirectives: string[] = [];
  if (options.framework) {
    appliedDirectives.push(`Framework: ${options.framework}`);
  }
  if (shouldAppendGuard) {
    appliedDirectives.push('Bật giao thức hiểu đầu vào sơ sài & tự kiểm định');
  } else if (alreadyHasGuard) {
    appliedDirectives.push('Đã tích hợp sẵn giao thức chuẩn hóa đầu vào');
  }

  let adaptedPrompt = cleanBody;

  if (targetModel === 'Claude') {
    appliedDirectives.push('Đóng gói hợp đồng XML chuẩn Anthropic');
    const titleAttr = options.promptTitle
      ? ` title="${options.promptTitle.replace(/"/g, "'")}"`
      : '';
    const guardXml = shouldAppendGuard
      ? [
          '',
          '<input_normalization_and_verification>',
          COMPACT_MESSY_GUARD_TEXT,
          '</input_normalization_and_verification>',
        ].join('\n')
      : '';

    adaptedPrompt = [
      `<prompt_contract${titleAttr}>`,
      '<task_specification>',
      cleanBody,
      '</task_specification>',
      guardXml,
      '<verification_gate>',
      'Kiểm tra lần cuối trước khi trả lời: đầu ra đã trực tiếp dùng được ngay chưa, có TODO/placeholder chưa điền hay thông tin bịa đặt không.',
      '</verification_gate>',
      '</prompt_contract>',
    ]
      .filter(Boolean)
      .join('\n');
  } else if (targetModel === 'Gemini') {
    appliedDirectives.push('Cấu trúc phân tầng + Kiểm định bằng chứng Gemini');
    const header = options.promptTitle
      ? `## Chỉ thị Thực thi (Tối ưu Gemini) — ${options.promptTitle}`
      : '## Chỉ thị Thực thi (Tối ưu Gemini)';
    const parts = [header, '', cleanBody];
    if (shouldAppendGuard) {
      parts.push(
        '',
        '## Giao thức Chuẩn hóa Đầu vào & Kiểm chứng Bằng chứng',
        COMPACT_MESSY_GUARD_TEXT
      );
    } else {
      parts.push(
        '',
        '## Cổng Kiểm chứng Bằng chứng (Gemini Grounding Gate)',
        'Tách bạch rõ sự thật đã xác minh từ dữ liệu đầu vào vs. giả định suy luận; không bịa số liệu hay tham số API.'
      );
    }
    adaptedPrompt = parts.join('\n');
  } else if (targetModel === 'GPT') {
    appliedDirectives.push('Hợp đồng Thực thi & Rubric Đầu ra GPT');
    const header = options.promptTitle
      ? `# Execution Contract (GPT) — ${options.promptTitle}`
      : '# Execution Contract (GPT)';
    const parts = [header, '', cleanBody];
    if (shouldAppendGuard) {
      parts.push(
        '',
        '# Input Normalization & Assumptions',
        COMPACT_MESSY_GUARD_TEXT
      );
    }
    parts.push(
      '',
      '# Verification Gate',
      'Trước khi kết thúc, đối chiếu đầu ra với mọi ràng buộc: cấu trúc sạch, không placeholder rỗng, sẵn sàng sử dụng ngay.'
    );
    adaptedPrompt = parts.join('\n');
  } else if (targetModel === 'DeepSeek') {
    appliedDirectives.push(
      'Định dạng Single User-Turn Zero-Shot (Chuẩn DeepSeek R1/V3)'
    );
    const header = [
      '[HƯỚNG DẪN CHẠY DEEPSEEK R1/V3: Dán nguyên văn toàn bộ nội dung này vào tin nhắn User, không cần tách System Prompt riêng.]',
      '',
    ].join('\n');
    const parts = [header, cleanBody];
    if (shouldAppendGuard) {
      parts.push(
        '',
        '### Quy tắc Xử lý Đầu vào Thô & Khóa Kết luận',
        COMPACT_MESSY_GUARD_TEXT
      );
    }
    parts.push(
      '',
      '### Định dạng Kết luận Cuối (Final Output Contract)',
      'Suy luận trực diện vào trọng tâm, không lặp lại yêu cầu, trình bày kết quả cuối cùng hoàn chỉnh, súc tích và kiểm chứng được ngay.'
    );
    adaptedPrompt = parts.join('\n');
  } else {
    appliedDirectives.push('Chuẩn Markdown đa mô hình (Universal Portable)');
    if (shouldAppendGuard) {
      adaptedPrompt = [
        cleanBody,
        '',
        '---',
        '### Giao thức Xử lý Đầu vào Tự nhiên & Tự Kiểm định',
        COMPACT_MESSY_GUARD_TEXT,
      ].join('\n');
    }
  }

  return {
    targetModel,
    adaptedPrompt,
    profile,
    appliedDirectives,
    messyGuardApplied: shouldAppendGuard,
  };
}

const FALLBACK_INFER_VALUE =
  'Tự suy luận hợp lý từ yêu cầu chính ở trên; nêu giả định ngắn gọn (<= 3 dòng) trước khi thực thi và đánh dấu [CẦN BỔ SUNG] nếu thiếu dữ kiện bắt buộc.';

export function compileNaturalRequestWithPrompt(
  rawRequest: string,
  prompt: PromptItem,
  targetModel: TargetModel
): NaturalCompileResult {
  const cleanRequest = rawRequest.trim();
  const keys = extractVariableKeys(prompt.content);
  const prefilledValues = Object.create(null) as Record<string, string>;

  const primaryKey = prompt.variables[0]?.key ?? keys[0];
  const allKeys = Array.from(
    new Set([...prompt.variables.map((v) => v.key), ...keys])
  );

  for (const key of allKeys) {
    if (key === primaryKey && cleanRequest.length > 0) {
      prefilledValues[key] = cleanRequest;
    } else {
      prefilledValues[key] = FALLBACK_INFER_VALUE;
    }
  }

  const compiledPrompt = compilePrompt(prompt.content, prefilledValues);
  const adapted = adaptPromptForModel(compiledPrompt, targetModel, {
    enableMessyInputGuard: true,
    promptTitle: prompt.title,
    framework: prompt.framework,
  });

  return {
    compiledPrompt,
    adapted,
    prefilledValues,
  };
}
