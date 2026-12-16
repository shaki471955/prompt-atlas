import type { PromptItem } from '../types/prompt';
import { extractVariableKeys } from './promptParser';

export type PromptQualityGrade = 'S' | 'A' | 'B' | 'C';

export type QualityDimensionId =
  | 'role'
  | 'structure'
  | 'variables'
  | 'messy_resilience'
  | 'constraints'
  | 'methodology'
  | 'output_contract'
  | 'verification';

export interface QualityDimensionScore {
  id: QualityDimensionId;
  label: string;
  score: number;
  maxScore: number;
  passed: boolean;
  feedback: string;
}

export interface PromptQualityReport {
  promptId: string;
  totalScore: number;
  maxScore: 100;
  grade: PromptQualityGrade;
  dimensions: QualityDimensionScore[];
  strengths: string[];
  improvements: string[];
  variableParityOk: boolean;
  undeclaredVariables: string[];
  unusedDeclaredVariables: string[];
}

export interface LibraryBenchmarkSummary {
  totalPrompts: number;
  averageScore: number;
  medianScore: number;
  minScore: number;
  maxScore: number;
  gradeCounts: Record<PromptQualityGrade, number>;
  frameworkCoveragePct: number;
  variableParityPct: number;
  messyResiliencePct: number;
  selfVerifyPct: number;
  dimensionAverages: Record<QualityDimensionId, number>;
  lowestPrompts: Array<{
    id: string;
    title: string;
    score: number;
    grade: PromptQualityGrade;
  }>;
  reports: PromptQualityReport[];
}

const PROTOTYPE_KEYS = new Set([
  '__proto__',
  'constructor',
  'prototype',
  'toString',
  'valueOf',
]);

const ROLE_SIGNAL_RE =
  /(<role>|bạn là|đóng vai|triệu tập|act as|you are|vai trò chuyên gia|áp dụng\s+(?:chuẩn|kỹ thuật|đồng thời|phương pháp))/i;
const ROLE_SENIORITY_RE =
  /(principal|staff|senior|lead|director|architect|specialist|engineer|strategist|researcher|manager|consultant|mentor|head of|chief of staff|engine|chuyên gia|kiến trúc sư|đạo diễn|giám khảo|giám đốc|trưởng nhóm|trưởng bộ phận|huấn luyện viên|giảng viên|chuyên viên|nhà phân tích|bác sĩ|cố vấn|biên tập)/i;

const XML_BLOCK_RE =
  /<(role|context|objective|input|instructions|constraints|output_format|task|requirements|verification|self_check|input_normalization)>/gi;
const HEADING_RE = /(^|\n)\s{0,3}#{1,3}\s+\S+/g;
const NUMBERED_STEP_RE = /(^|\n)\s*\d+\.\s+/g;
const INPUT_DELIM_RE =
  /("""[\s\S]*?"""|<context>|<input>|```[\s\S]*?```|(?:^|\n)\s*-\s+[^\n]*\{\{\s*[a-zA-Z0-9_]+\s*\}\})/i;

const MESSY_RESILIENCE_PRIMARY_RE =
  /(sơ sài|mơ hồ|sai chính tả|không dấu|lộn xộn|rời rạc|thiếu ngữ cảnh|thiếu thông tin|thiếu dữ kiện|không rõ ràng|input_normalization|chuẩn hóa yêu cầu|tự suy luận|chủ động suy luận|nêu giả định|giả định hợp lý|không hỏi vòng vo|chỉ hỏi tối đa 1|hỏi lại tối đa 1)/gi;

const CONSTRAINTS_PRIMARY_RE =
  /(<constraints>|ràng buộc|kỷ luật|cấm|tuyệt đối không|tuyệt đối tránh|không được|không tự bịa|không bịa|zero-hallucination|anti-hallucination|cần bổ sung|chưa xác định|không thay thế tư vấn|chỉ mang tính tham khảo|null)/gi;

const METHOD_BODY_RE =
  /(tree of thoughts|feynman|first-principles|chain of density|llm-as-a-judge|meddic|aarrr|ice|kano|rice|storybrand|pas\b|working backwards|pr\/faq|5-whys|socratic|ultralearning|nist|owasp|star\b|heuristic|nielsen|mom test|fast financial|zero-based|expand-contract|redline|humanizer|e-e-a-t|sli\/slo|pre-mortem|working memory|step-by-step|từng bước|phương pháp|quy trình|khung|chuẩn|framework|bước 1|giai đoạn)/i;

const OUTPUT_CONTRACT_RE =
  /(<output_format>|đầu ra|xuất ra|xuất bản|kết quả gồm|yêu cầu đầu ra|bảng|json|markdown|schema|mã nguồn|checklist|kịch bản|sẵn sàng chạy|sẵn sàng dùng|sẵn sàng gửi|dùng ngay)/gi;

const VERIFICATION_RE =
  /(<verification>|<self_check>|tự kiểm|kiểm chứng|xác minh|kiểm định|edge case|trường hợp biên|ngoại lệ|self-audit|checklist|rubric|pre-mortem|re-test|nghiệm thu|error check|verification|tính nhất quán|cổng kiểm tra|chống ảo giác|guardrail)/gi;

export function gradeFromScore(score: number): PromptQualityGrade {
  if (score >= 88) return 'S';
  if (score >= 75) return 'A';
  if (score >= 60) return 'B';
  return 'C';
}

function scoreRole(content: string): QualityDimensionScore {
  const hasRoleCue = ROLE_SIGNAL_RE.test(content);
  const hasSeniority = ROLE_SENIORITY_RE.test(content);
  const hasXmlRole = /<role>[\s\S]+?<\/role>/i.test(content);

  let score = 0;
  if (hasRoleCue) score += 7;
  if (hasSeniority) score += 4;
  if (hasXmlRole || (hasRoleCue && hasSeniority)) score += 1;
  score = Math.min(12, score);

  const passed = score >= 10;
  return {
    id: 'role',
    label: 'Vai trò & Chuyên môn',
    score,
    maxScore: 12,
    passed,
    feedback: passed
      ? 'Xác định rõ vai trò chuyên gia và phạm vi chuyên môn.'
      : 'Nên định nghĩa vai trò chuyên sâu (<role> hoặc "Bạn là ...") kèm cấp bậc chuyên môn.',
  };
}

function scoreStructure(content: string): QualityDimensionScore {
  const xmlMatches = content.match(XML_BLOCK_RE) ?? [];
  const uniqueXmlTags = new Set(xmlMatches.map((m) => m.toLowerCase())).size;
  const headingMatches = content.match(HEADING_RE) ?? [];
  const stepMatches = content.match(NUMBERED_STEP_RE) ?? [];
  const hasInputDelimiter = INPUT_DELIM_RE.test(content);

  let score = 0;
  if (uniqueXmlTags >= 3) {
    score += 10;
  } else if (headingMatches.length >= 2 || uniqueXmlTags >= 2) {
    score += 8;
  } else if (stepMatches.length >= 3) {
    score += 7;
  } else if (stepMatches.length >= 1) {
    score += 4;
  }

  if (hasInputDelimiter) {
    score += 4;
  } else if (stepMatches.length >= 3 && content.includes(':')) {
    score += 2;
  }
  score = Math.min(14, score);

  const passed = score >= 10;
  return {
    id: 'structure',
    label: 'Cấu trúc & Phân tách Input',
    score,
    maxScore: 14,
    passed,
    feedback: passed
      ? 'Bố cục phân tầng rõ ràng và tách biệt ngữ cảnh đầu vào.'
      : 'Nên chia khối XML/Markdown rõ ràng và bọc biến đầu vào trong dấu phân tách (""" hoặc XML).',
  };
}

function scoreVariables(prompt: PromptItem): {
  dimension: QualityDimensionScore;
  parityOk: boolean;
  undeclared: string[];
  unusedDeclared: string[];
} {
  const extracted = extractVariableKeys(prompt.content);
  const extractedSet = new Set(extracted);
  const declaredKeys = prompt.variables.map((v) => v.key);
  const declaredSet = new Set(declaredKeys);

  const undeclared = extracted.filter((k) => !declaredSet.has(k));
  const unusedDeclared = declaredKeys.filter((k) => !extractedSet.has(k));
  const hasProtoKey =
    extracted.some((k) => PROTOTYPE_KEYS.has(k)) ||
    declaredKeys.some((k) => PROTOTYPE_KEYS.has(k));
  const hasDupDeclared = new Set(declaredKeys).size !== declaredKeys.length;
  const metaComplete = prompt.variables.every(
    (v) =>
      v.label.trim().length > 0 &&
      v.placeholder.trim().length > 0 &&
      v.defaultValue.trim().length > 0
  );

  const parityOk =
    extracted.length >= 1 &&
    undeclared.length === 0 &&
    unusedDeclared.length === 0 &&
    !hasProtoKey &&
    !hasDupDeclared &&
    metaComplete;

  let score = 0;
  if (parityOk) {
    score = extracted.length >= 2 ? 14 : 11;
  } else if (extracted.length >= 1 && undeclared.length === 0 && unusedDeclared.length === 0) {
    score = 9;
  } else if (extracted.length >= 1) {
    score = 6;
  }

  return {
    dimension: {
      id: 'variables',
      label: 'Biến số & Parity 1:1',
      score,
      maxScore: 14,
      passed: parityOk && extracted.length >= 2,
      feedback: !parityOk
        ? `Cần khớp 1:1 giữa biến trong nội dung và danh sách variables (thiếu khai báo: ${undeclared.join(', ') || '0'}, dư: ${unusedDeclared.join(', ') || '0'}).`
        : extracted.length >= 2
          ? `Khớp hoàn toàn ${extracted.length} biến động kèm mô tả & ví dụ mặc định.`
          : 'Đạt parity 1:1 nhưng chỉ có 1 biến — cân nhắc thêm biến bối cảnh/mục tiêu.',
    },
    parityOk,
    undeclared,
    unusedDeclared,
  };
}

function scoreMessyResilience(content: string): QualityDimensionScore {
  const matches = content.match(MESSY_RESILIENCE_PRIMARY_RE) ?? [];
  const uniqueHits = new Set(matches.map((m) => m.toLowerCase())).size;

  let score = 0;
  if (uniqueHits >= 3) score = 14;
  else if (uniqueHits === 2) score = 11;
  else if (uniqueHits === 1) score = 7;

  const passed = score >= 10;
  return {
    id: 'messy_resilience',
    label: 'Chịu tải Yêu cầu Sơ sài',
    score,
    maxScore: 14,
    passed,
    feedback: passed
      ? 'Có cơ chế tự chuẩn hóa đầu vào thô/mơ hồ/sai chính tả và nêu giả định rõ ràng.'
      : 'Thiếu hướng dẫn xử lý khi người dùng nhập yêu cầu sơ sài, sai chính tả hoặc thiếu ngữ cảnh.',
  };
}

function scoreConstraints(content: string): QualityDimensionScore {
  const matches = content.match(CONSTRAINTS_PRIMARY_RE) ?? [];
  const uniqueHits = new Set(matches.map((m) => m.toLowerCase())).size;

  let score = 0;
  if (uniqueHits >= 3) score = 14;
  else if (uniqueHits === 2) score = 11;
  else if (uniqueHits === 1) score = 7;

  const passed = score >= 10;
  return {
    id: 'constraints',
    label: 'Ràng buộc & Chống Bịa đặt',
    score,
    maxScore: 14,
    passed,
    feedback: passed
      ? 'Có ràng buộc âm (negative constraints) và rào chắn chống ảo giác rõ ràng.'
      : 'Nên bổ sung lệnh cấm/ràng buộc chống bịa số liệu hoặc gắn nhãn [CẦN BỔ SUNG] khi thiếu dữ kiện.',
  };
}

function scoreMethodology(prompt: PromptItem): QualityDimensionScore {
  const hasFrameworkField = Boolean(prompt.framework && prompt.framework.trim().length > 0);
  const hasBodyMethod = METHOD_BODY_RE.test(prompt.content);

  let score = 0;
  if (hasFrameworkField) score += 5;
  if (hasBodyMethod) score += 5;

  const passed = score >= 8;
  return {
    id: 'methodology',
    label: 'Phương pháp & Framework',
    score,
    maxScore: 10,
    passed,
    feedback: passed
      ? `Áp dụng khung phương pháp rõ ràng (${prompt.framework}).`
      : 'Nên gắn tên framework cụ thể và nêu rõ cơ chế suy luận/quy trình thực thi.',
  };
}

function scoreOutputContract(content: string): QualityDimensionScore {
  const matches = content.match(OUTPUT_CONTRACT_RE) ?? [];
  const uniqueHits = new Set(matches.map((m) => m.toLowerCase())).size;

  let score = 0;
  if (uniqueHits >= 3) score = 12;
  else if (uniqueHits === 2) score = 9;
  else if (uniqueHits === 1) score = 6;

  const passed = score >= 9;
  return {
    id: 'output_contract',
    label: 'Hợp đồng Đầu ra Dùng ngay',
    score,
    maxScore: 12,
    passed,
    feedback: passed
      ? 'Quy định rõ cấu trúc đầu ra cụ thể (bảng, JSON, checklist hoặc mã nguồn dùng ngay).'
      : 'Nên khóa định dạng đầu ra rõ ràng (<output_format>) để AI xuất kết quả dùng được ngay.',
  };
}

function scoreVerification(content: string): QualityDimensionScore {
  const matches = content.match(VERIFICATION_RE) ?? [];
  const uniqueHits = new Set(matches.map((m) => m.toLowerCase())).size;

  let score = 0;
  if (uniqueHits >= 2) score = 10;
  else if (uniqueHits === 1) score = 6;

  const passed = score >= 8;
  return {
    id: 'verification',
    label: 'Cổng Tự Kiểm Định (Self-Verify)',
    score,
    maxScore: 10,
    passed,
    feedback: passed
      ? 'Tích hợp bước tự kiểm định, edge cases hoặc rubric nghiệm thu trước khi kết thúc.'
      : 'Nên thêm cổng tự kiểm chứng (edge cases, checklist hoặc tiêu chí nghiệm thu) ở cuối prompt.',
  };
}

const qualityReportCache = new WeakMap<PromptItem, PromptQualityReport>();

export function evaluatePromptQuality(prompt: PromptItem): PromptQualityReport {
  const cached = qualityReportCache.get(prompt);
  if (cached) {
    return cached;
  }

  const role = scoreRole(prompt.content);
  const structure = scoreStructure(prompt.content);
  const vars = scoreVariables(prompt);
  const messy = scoreMessyResilience(prompt.content);
  const constraints = scoreConstraints(prompt.content);
  const methodology = scoreMethodology(prompt);
  const outputContract = scoreOutputContract(prompt.content);
  const verification = scoreVerification(prompt.content);

  const dimensions: QualityDimensionScore[] = [
    role,
    structure,
    vars.dimension,
    messy,
    constraints,
    methodology,
    outputContract,
    verification,
  ];

  const totalScore = dimensions.reduce((sum, d) => sum + d.score, 0);
  const grade = gradeFromScore(totalScore);

  const strengths = dimensions
    .filter((d) => d.passed)
    .map((d) => d.label);

  const improvements = dimensions
    .filter((d) => !d.passed)
    .map((d) => `${d.label} (${d.score}/${d.maxScore}): ${d.feedback}`);

  const report: PromptQualityReport = {
    promptId: prompt.id,
    totalScore,
    maxScore: 100,
    grade,
    dimensions,
    strengths,
    improvements,
    variableParityOk: vars.parityOk,
    undeclaredVariables: vars.undeclared,
    unusedDeclaredVariables: vars.unusedDeclared,
  };

  qualityReportCache.set(prompt, report);
  return report;
}

export function benchmarkPromptLibrary(
  prompts: readonly PromptItem[]
): LibraryBenchmarkSummary {
  const reports = prompts.map((p) => evaluatePromptQuality(p));
  const totalPrompts = reports.length;

  const gradeCounts: Record<PromptQualityGrade, number> = {
    S: 0,
    A: 0,
    B: 0,
    C: 0,
  };

  const dimTotals: Record<QualityDimensionId, number> = {
    role: 0,
    structure: 0,
    variables: 0,
    messy_resilience: 0,
    constraints: 0,
    methodology: 0,
    output_contract: 0,
    verification: 0,
  };

  let scoreSum = 0;
  let frameworkCount = 0;
  let parityCount = 0;
  let messyCount = 0;
  let verifyCount = 0;

  for (let i = 0; i < reports.length; i += 1) {
    const r = reports[i];
    const p = prompts[i];
    scoreSum += r.totalScore;
    gradeCounts[r.grade] += 1;

    if (p.framework && p.framework.trim().length > 0) frameworkCount += 1;
    if (r.variableParityOk) parityCount += 1;

    for (const d of r.dimensions) {
      dimTotals[d.id] += d.score;
      if (d.id === 'messy_resilience' && d.passed) messyCount += 1;
      if (d.id === 'verification' && d.passed) verifyCount += 1;
    }
  }

  const sortedScores = reports.map((r) => r.totalScore).sort((a, b) => a - b);
  const averageScore =
    totalPrompts > 0 ? Math.round((scoreSum / totalPrompts) * 10) / 10 : 0;
  const medianScore =
    totalPrompts === 0
      ? 0
      : totalPrompts % 2 === 1
        ? sortedScores[(totalPrompts - 1) / 2]
        : Math.round(
            ((sortedScores[totalPrompts / 2 - 1] +
              sortedScores[totalPrompts / 2]) /
              2) *
              10
          ) / 10;

  const minScore = sortedScores[0] ?? 0;
  const maxScore = sortedScores[sortedScores.length - 1] ?? 0;

  const dimensionAverages: Record<QualityDimensionId, number> = {
    role: totalPrompts ? Math.round((dimTotals.role / totalPrompts) * 10) / 10 : 0,
    structure: totalPrompts
      ? Math.round((dimTotals.structure / totalPrompts) * 10) / 10
      : 0,
    variables: totalPrompts
      ? Math.round((dimTotals.variables / totalPrompts) * 10) / 10
      : 0,
    messy_resilience: totalPrompts
      ? Math.round((dimTotals.messy_resilience / totalPrompts) * 10) / 10
      : 0,
    constraints: totalPrompts
      ? Math.round((dimTotals.constraints / totalPrompts) * 10) / 10
      : 0,
    methodology: totalPrompts
      ? Math.round((dimTotals.methodology / totalPrompts) * 10) / 10
      : 0,
    output_contract: totalPrompts
      ? Math.round((dimTotals.output_contract / totalPrompts) * 10) / 10
      : 0,
    verification: totalPrompts
      ? Math.round((dimTotals.verification / totalPrompts) * 10) / 10
      : 0,
  };

  const pct = (n: number) =>
    totalPrompts > 0 ? Math.round((n / totalPrompts) * 1000) / 10 : 0;

  const lowestPrompts = reports
    .map((r, idx) => ({
      id: r.promptId,
      title: prompts[idx].title,
      score: r.totalScore,
      grade: r.grade,
    }))
    .sort((a, b) => a.score - b.score || a.id.localeCompare(b.id))
    .slice(0, 12);

  return {
    totalPrompts,
    averageScore,
    medianScore,
    minScore,
    maxScore,
    gradeCounts,
    frameworkCoveragePct: pct(frameworkCount),
    variableParityPct: pct(parityCount),
    messyResiliencePct: pct(messyCount),
    selfVerifyPct: pct(verifyCount),
    dimensionAverages,
    lowestPrompts,
    reports,
  };
}
