import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Cpu,
  FileCode2,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import type { PromptItem, TargetModel } from '../types/prompt';
import {
  adaptPromptForModel,
  hasBuiltInMessyInputGuard,
} from '../utils/modelAdapter';
import {
  compilePrompt,
  estimateTokens,
  extractVariableKeys,
} from '../utils/promptParser';
import { evaluatePromptQuality } from '../utils/promptQuality';

interface PlaygroundModalProps {
  prompt: PromptItem;
  onClose: () => void;
  onCopied: (promptId: string) => void;
  initialDraftInput?: string;
  initialTargetModel?: TargetModel;
}

const TARGET_MODELS: TargetModel[] = [
  'Universal',
  'Gemini',
  'Claude',
  'GPT',
  'DeepSeek',
];

const GRADE_BADGE_STYLE: Record<'S' | 'A' | 'B' | 'C', string> = {
  S: 'border-amber-400/50 bg-amber-400/15 text-amber-200',
  A: 'border-cyan-400/45 bg-cyan-400/14 text-cyan-200',
  B: 'border-white/20 bg-white/[0.06] text-slate-200',
  C: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
};

export function PlaygroundModal({
  prompt,
  onClose,
  onCopied,
  initialDraftInput,
  initialTargetModel,
}: PlaygroundModalProps) {
  const variableList = useMemo(() => {
    const keys = extractVariableKeys(prompt.content);
    const metaByKey = new Map(prompt.variables.map((v) => [v.key, v]));
    return keys.map((key) => {
      const existing = metaByKey.get(key);
      return (
        existing ?? {
          key,
          label: key.replace(/_/g, ' '),
          placeholder: `Nhập giá trị cho ${key}...`,
          defaultValue: '',
        }
      );
    });
  }, [prompt]);

  const initialValues = useMemo(() => {
    const map = Object.create(null) as Record<string, string>;
    for (const v of prompt.variables) {
      map[v.key] = v.defaultValue;
    }
    for (const key of extractVariableKeys(prompt.content)) {
      if (!Object.prototype.hasOwnProperty.call(map, key)) {
        map[key] = '';
      }
    }
    const cleanDraft = initialDraftInput?.trim();
    const firstKey = variableList[0]?.key;
    if (cleanDraft && firstKey) {
      map[firstKey] = cleanDraft;
    }
    return map;
  }, [prompt, initialDraftInput, variableList]);

  const builtInGuard = useMemo(
    () => hasBuiltInMessyInputGuard(prompt.content),
    [prompt.content]
  );

  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [targetModel, setTargetModel] = useState<TargetModel>(
    initialTargetModel ?? prompt.model
  );
  const [enableMessyGuard, setEnableMessyGuard] = useState<boolean>(
    () => !builtInGuard
  );
  const [showScorecard, setShowScorecard] = useState(false);
  const [copiedMode, setCopiedMode] = useState<'compiled' | 'raw' | null>(null);

  useEffect(() => {
    setValues(initialValues);
    setTargetModel(initialTargetModel ?? prompt.model);
    setEnableMessyGuard(!builtInGuard);
    setShowScorecard(false);
  }, [initialValues, initialTargetModel, prompt.model, builtInGuard]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const compiledBase = useMemo(
    () => compilePrompt(prompt.content, values),
    [prompt.content, values]
  );

  const adapted = useMemo(
    () =>
      adaptPromptForModel(compiledBase, targetModel, {
        enableMessyInputGuard: builtInGuard ? true : enableMessyGuard,
        promptTitle: prompt.title,
        framework: prompt.framework,
      }),
    [compiledBase, targetModel, builtInGuard, enableMessyGuard, prompt.title, prompt.framework]
  );

  const qualityReport = useMemo(() => evaluatePromptQuality(prompt), [prompt]);

  const tokenCount = useMemo(
    () => estimateTokens(adapted.adaptedPrompt),
    [adapted.adaptedPrompt]
  );

  const handleCopy = async (mode: 'compiled' | 'raw') => {
    const text = mode === 'compiled' ? adapted.adaptedPrompt : prompt.content;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    onCopied(prompt.id);
    setCopiedMode(mode);
    window.setTimeout(() => setCopiedMode(null), 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Playground: ${prompt.title}`}
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0D16]/95"
      >
        {/* Header */}
        <div className="border-b border-white/[0.08] px-6 py-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono-code text-[11px] text-amber-200">
                  {prompt.category}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono-code text-[11px] text-slate-300">
                  {prompt.model}
                </span>
                {prompt.framework && (
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono-code text-[11px] text-cyan-200">
                    {prompt.framework}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setShowScorecard((v) => !v)}
                  aria-expanded={showScorecard}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-code text-[11px] transition-colors hover:brightness-110 ${GRADE_BADGE_STYLE[qualityReport.grade]}`}
                >
                  <Award className="h-3 w-3" />
                  <span>
                    Điểm chuẩn: {qualityReport.totalScore}/100 · Hạng{' '}
                    {qualityReport.grade}
                  </span>
                  {showScorecard ? (
                    <ChevronUp className="h-3 w-3" />
                  ) : (
                    <ChevronDown className="h-3 w-3" />
                  )}
                </button>
                <span className="text-slate-400">
                  bởi <strong className="text-slate-200">{prompt.author}</strong> ·{' '}
                  {prompt.authorRole}
                </span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-[#F4F2EC] sm:text-2xl">
                {prompt.title}
              </h2>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                {prompt.summary}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng playground"
              className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-400 transition-colors hover:border-white/25 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Expandable 8-Dimension Quality Scorecard */}
          {showScorecard && (
            <div className="mt-4 rounded-2xl border border-white/10 bg-[#06080F]/95 p-3.5">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-mono-code uppercase tracking-wider text-amber-200">
                  Bảng Điểm Kiểm Định 8 Chiều (Verifiable Benchmark)
                </span>
                <span className="font-mono-code text-slate-400">
                  {qualityReport.variableParityOk
                    ? 'Variable Parity 1:1 ✓'
                    : 'Cảnh báo lệch biến'}
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {qualityReport.dimensions.map((dim) => (
                  <div
                    key={dim.id}
                    className={`rounded-xl border p-2 text-[11px] ${
                      dim.passed
                        ? 'border-emerald-400/25 bg-emerald-400/[0.05]'
                        : 'border-amber-400/25 bg-amber-400/[0.05]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 font-medium text-slate-200">
                      <span className="truncate">{dim.label}</span>
                      <span className="font-mono-code text-[10px] tabular-nums text-amber-200">
                        {dim.score}/{dim.maxScore}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[10px] text-slate-400">
                      {dim.feedback}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Body Split */}
        <div className="grid flex-1 overflow-y-auto lg:grid-cols-12">
          {/* Left: Variable Inputs */}
          <div className="border-b border-white/[0.08] p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-200">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Biến số trực tiếp ({variableList.length})</span>
              </div>
              {variableList.length > 0 && (
                <button
                  type="button"
                  onClick={() => setValues(initialValues)}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-400 transition-colors hover:text-amber-300"
                >
                  <RotateCcw className="h-3 w-3" />
                  Đặt lại mẫu
                </button>
              )}
            </div>

            {variableList.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-4 text-xs text-slate-400">
                Prompt này không có biến động{' '}
                <code className="font-mono-code text-amber-300">{'{{var}}'}</code> —
                bạn có thể sao chép và dùng ngay.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {variableList.map((v) => (
                  <div key={v.key}>
                    <label
                      htmlFor={`var-${v.key}`}
                      className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-200"
                    >
                      <span>{v.label}</span>
                      <code className="font-mono-code text-[10px] text-amber-300/90">
                        {`{{${v.key}}}`}
                      </code>
                    </label>
                    <textarea
                      id={`var-${v.key}`}
                      rows={2}
                      value={
                        Object.prototype.hasOwnProperty.call(values, v.key)
                          ? values[v.key]
                          : ''
                      }
                      onChange={(e) => {
                        const nextVal = e.target.value;
                        setValues((prev) => {
                          const next = Object.create(null) as Record<
                            string,
                            string
                          >;
                          Object.assign(next, prev);
                          next[v.key] = nextVal;
                          return next;
                        });
                      }}
                      placeholder={v.placeholder}
                      className="w-full resize-none rounded-xl border border-white/10 bg-[#06070C] px-3.5 py-2.5 text-xs leading-relaxed text-[#F4F2EC] placeholder:text-slate-600 focus:border-amber-400/50 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Messy-Input Guard Toggle / Indicator */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-xs">
              {builtInGuard ? (
                <div className="flex items-start gap-2 text-emerald-200">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <div>
                    <div className="font-semibold">
                      Đã tích hợp sẵn giao thức đầu vào sơ sài
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      Prompt này tự chuẩn hóa yêu cầu thô/sai chính tả và gắn nhãn [CẦN BỔ SUNG] khi thiếu dữ kiện.
                    </p>
                  </div>
                </div>
              ) : (
                <label className="flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={enableMessyGuard}
                    onChange={(e) => setEnableMessyGuard(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-white/20 bg-[#06070C] accent-amber-400"
                  />
                  <div>
                    <span className="font-medium text-slate-200">
                      Kèm giao thức chống đầu vào sơ sài / sai chính tả
                    </span>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      Tự động chèn chỉ thị chuẩn hóa ý định, chống hỏi vòng vo và chống bịa đặt.
                    </p>
                  </div>
                </label>
              )}
            </div>

            <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-3.5 text-[11.5px] leading-relaxed text-cyan-100/85">
              <div className="mb-1 flex items-center gap-1.5 font-semibold text-cyan-200">
                <Sparkles className="h-3.5 w-3.5" />
                Mẹo Đa Mô Hình ({adapted.profile.badge})
              </div>
              {adapted.profile.strengths}
            </div>
          </div>

          {/* Right: Multi-Model Adapter Bar + Live Compiled Output */}
          <div className="flex flex-col p-6 lg:col-span-7">
            {/* Multi-Model Adapter Bar */}
            <div className="mb-3 rounded-2xl border border-white/10 bg-[#070911]/90 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
                  <Cpu className="h-3.5 w-3.5 text-cyan-300" />
                  <span>Tối ưu cú pháp cho mô hình:</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {TARGET_MODELS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setTargetModel(m)}
                      aria-pressed={targetModel === m}
                      className={`rounded-lg border px-2 py-1 font-mono-code text-[11px] transition-all ${
                        targetModel === m
                          ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                          : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {adapted.appliedDirectives.map((dir) => (
                  <span
                    key={dir}
                    className="rounded-md border border-cyan-400/25 bg-cyan-400/[0.08] px-2 py-0.5 font-mono-code text-[10px] text-cyan-200"
                  >
                    {dir}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <FileCode2 className="h-3.5 w-3.5 text-cyan-300" />
                <span>Prompt đã biên dịch ({targetModel})</span>
              </div>
              <div className="flex items-center gap-3 font-mono-code text-[11px] text-slate-400">
                <span>
                  {adapted.adaptedPrompt.length.toLocaleString('vi-VN')} ký tự
                </span>
                <span className="text-cyan-300">~{tokenCount} tokens</span>
              </div>
            </div>

            <div className="mt-3 flex-1 overflow-y-auto rounded-2xl border border-white/10 bg-[#05060A] p-4 font-mono-code text-xs leading-relaxed text-slate-200 whitespace-pre-wrap">
              {adapted.adaptedPrompt}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => handleCopy('raw')}
                className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-slate-200 transition-all hover:border-white/30 hover:bg-white/[0.08]"
              >
                {copiedMode === 'raw' ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Đã chép bản gốc</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Chép Template gốc</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('compiled')}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_10px_28px_-8px_rgba(245,158,11,0.75)] transition-all hover:brightness-110"
              >
                {copiedMode === 'compiled' ? (
                  <>
                    <Check className="h-4 w-4 stroke-[2.5]" />
                    <span>Đã chép Prompt ({targetModel})!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 stroke-[2.2]" />
                    <span>Sao chép Prompt ({targetModel})</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
