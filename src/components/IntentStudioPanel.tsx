import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Cpu,
  Eye,
  EyeOff,
  SlidersHorizontal,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import type { PromptItem, TargetModel } from '../types/prompt';
import { matchNaturalLanguageIntent } from '../utils/intentMatcher';
import {
  MODEL_ADAPTER_PROFILES,
  compileNaturalRequestWithPrompt,
} from '../utils/modelAdapter';
import { estimateTokens } from '../utils/promptParser';
import { evaluatePromptQuality } from '../utils/promptQuality';

interface IntentStudioPanelProps {
  prompts: PromptItem[];
  onOpenPlaygroundWithDraft: (
    prompt: PromptItem,
    draftInput: string,
    targetModel: TargetModel
  ) => void;
  onCopyCompiled: (compiledText: string, label: string) => void;
}

const SAMPLE_REQUESTS = [
  'lam boss va skill lua giong diablo 4 poe2 bang blender free',
  've nhan vat 2.5d line boil giong dont starve trong godot krita',
  'dung asset 3d hunyuan3d ve blender retopo va anim chem kiem',
  'code react lag qua khong biet sua sao',
];

const TARGET_MODELS: TargetModel[] = [
  'Universal',
  'Gemini',
  'Claude',
  'GPT',
  'DeepSeek',
];

const GRADE_STYLE: Record<'S' | 'A' | 'B' | 'C', string> = {
  S: 'border-amber-400/45 bg-amber-400/15 text-amber-200',
  A: 'border-cyan-400/45 bg-cyan-400/14 text-cyan-200',
  B: 'border-white/15 bg-white/[0.06] text-slate-200',
  C: 'border-rose-400/40 bg-rose-500/12 text-rose-200',
};

export function IntentStudioPanel({
  prompts,
  onOpenPlaygroundWithDraft,
  onCopyCompiled,
}: IntentStudioPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [rawRequest, setRawRequest] = useState('');
  const [targetModel, setTargetModel] = useState<TargetModel>('Universal');
  const [showPreview, setShowPreview] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const hasInput = rawRequest.trim().length > 0;

  const intentOutput = useMemo(
    () => matchNaturalLanguageIntent(rawRequest, prompts, 3),
    [rawRequest, prompts]
  );

  const masterCompilerPrompt = useMemo(
    () =>
      prompts.find((p) => p.id === 'universal-messy-intent-compiler') ??
      intentOutput.matches[0]?.prompt ??
      prompts[0],
    [prompts, intentOutput.matches]
  );

  const masterCompiled = useMemo(() => {
    if (!hasInput || !masterCompilerPrompt) return null;
    return compileNaturalRequestWithPrompt(
      rawRequest,
      masterCompilerPrompt,
      targetModel
    );
  }, [hasInput, masterCompilerPrompt, rawRequest, targetModel]);

  const masterTokenCount = useMemo(
    () => (masterCompiled ? estimateTokens(masterCompiled.adapted.adaptedPrompt) : 0),
    [masterCompiled]
  );

  const triggerCopiedBadge = (key: string) => {
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, 1800);
  };

  const handleCompileMasterAndCopy = () => {
    if (!masterCompiled || !masterCompilerPrompt) return;
    onCopyCompiled(
      masterCompiled.adapted.adaptedPrompt,
      `Master Prompt (${targetModel})`
    );
    triggerCopiedBadge('master');
    setShowPreview(true);
  };

  const handleCompileMatchedAndCopy = (prompt: PromptItem) => {
    const compiled = compileNaturalRequestWithPrompt(
      rawRequest,
      prompt,
      targetModel
    );
    onCopyCompiled(
      compiled.adapted.adaptedPrompt,
      `${prompt.title} (${targetModel})`
    );
    triggerCopiedBadge(`match:${prompt.id}`);
  };

  const handleRequestInputChange = (nextValue: string) => {
    setRawRequest(nextValue);
    if (nextValue.trim().length > 0) {
      setIsExpanded(true);
    }
  };

  return (
    <section
      aria-label="Intent Compiler Studio"
      className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8"
    >
      <div className="glass-panel relative overflow-hidden rounded-2xl border border-amber-400/25 bg-[#0A0E18]/88">
        <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-amber-400/10 blur-3xl" />

        {/* Header Toggle Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-400/15 text-amber-300">
              <Wand2 className="h-3.5 w-3.5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-sm font-bold text-[#F4F2EC]">
                  Intent Compiler · Hiểu ngôn ngữ tự nhiên &amp; Sửa lỗi gõ
                </h2>
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono-code text-[10px] text-cyan-200">
                  Messy-Input Ready
                </span>
              </div>
              <p className="hidden text-[11px] text-slate-400 sm:block">
                Gõ nhu cầu sơ sài, không dấu hoặc sai chính tả — tự định tuyến phương pháp, chọn mẫu chuẩn &amp; biên dịch theo mô hình AI.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((v) => !v)}
            aria-expanded={isExpanded}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
          >
            <span>{isExpanded ? 'Thu gọn' : 'Mở rộng'}</span>
            {isExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Sleek Compact Bar when Idle */}
        {!isExpanded && (
          <div className="flex flex-col gap-2.5 px-4 py-2.5 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <input
                type="text"
                value={rawRequest}
                onChange={(e) => handleRequestInputChange(e.target.value)}
                placeholder="Gõ nhanh nhu cầu thô (vd: code react lag, ban hang shopee, hop dong thue nha)..."
                aria-label="Nhập nhanh yêu cầu tự nhiên vào Intent Compiler"
                className="w-full rounded-xl border border-white/10 bg-[#06080F]/95 px-3 py-1.5 text-xs text-[#F4F2EC] placeholder:text-slate-500 focus:border-amber-400/50 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-500">
                Mẫu nhanh:
              </span>
              {SAMPLE_REQUESTS.slice(0, 3).map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => handleRequestInputChange(sample)}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] text-slate-300 transition-colors hover:border-amber-400/40 hover:bg-amber-400/10 hover:text-amber-100"
                >
                  &ldquo;{sample}&rdquo;
                </button>
              ))}
            </div>
          </div>
        )}

        {isExpanded && (
          <div className="space-y-4 p-4 sm:p-5">
            {/* Natural Language Input + Model Switcher */}
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="relative rounded-xl border border-white/10 bg-[#06080F]/95 transition-colors focus-within:border-amber-400/50">
                  <textarea
                    rows={2}
                    value={rawRequest}
                    onChange={(e) => setRawRequest(e.target.value)}
                    placeholder="Mô tả nhu cầu của bạn bằng ngôn ngữ tự nhiên — kể cả ngắn gọn, không dấu hoặc sai chính tả (vd: code react lag qua khong biet sua sao)..."
                    aria-label="Nhập yêu cầu tự nhiên vào Intent Compiler"
                    className="w-full resize-none bg-transparent px-3.5 py-2.5 pr-9 text-xs leading-relaxed text-[#F4F2EC] placeholder:text-slate-500 focus:outline-none sm:text-sm"
                  />
                  {hasInput && (
                    <button
                      type="button"
                      onClick={() => {
                        setRawRequest('');
                        setShowPreview(false);
                      }}
                      aria-label="Xóa yêu cầu nháp"
                      className="absolute right-2 top-2 rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Sample Messy Chips */}
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-500">
                    Thử mẫu thô:
                  </span>
                  {SAMPLE_REQUESTS.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => handleRequestInputChange(sample)}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300 transition-colors hover:border-amber-400/40 hover:bg-amber-400/10 hover:text-amber-100"
                    >
                      &ldquo;{sample}&rdquo;
                    </button>
                  ))}
                </div>
              </div>

              {/* Target AI Model Selector + Primary Master Compile CTA */}
              <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#070911]/80 p-3.5 lg:col-span-4">
                <div>
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5 font-medium text-slate-300">
                      <Cpu className="h-3.5 w-3.5 text-cyan-300" />
                      Mô hình AI đích
                    </span>
                    <span className="font-mono-code text-[10px] text-cyan-300">
                      {MODEL_ADAPTER_PROFILES[targetModel].badge}
                    </span>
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

                <button
                  type="button"
                  disabled={!hasInput || !masterCompiled}
                  onClick={handleCompileMasterAndCopy}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-3.5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_10px_28px_-10px_rgba(245,158,11,0.75)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {copiedKey === 'master' ? (
                    <>
                      <Check className="h-4 w-4 stroke-[2.5]" />
                      <span>Đã biên dịch &amp; chép Master Prompt!</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Biên dịch thành Master Prompt ngay</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Live Intent Detection & Top 3 Matched Templates */}
            {hasInput && (
              <div className="space-y-3 border-t border-white/[0.08] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono-code text-[10px] uppercase ${
                        intentOutput.confidence === 'high'
                          ? 'border-emerald-400/40 bg-emerald-400/12 text-emerald-200'
                          : intentOutput.confidence === 'medium'
                            ? 'border-cyan-400/40 bg-cyan-400/12 text-cyan-200'
                            : 'border-white/15 bg-white/[0.05] text-slate-300'
                      }`}
                    >
                      Độ khớp: {intentOutput.confidence}
                    </span>

                    {intentOutput.detectedIntents.map((intent) => (
                      <span
                        key={intent}
                        className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[11px] font-medium text-amber-200"
                      >
                        {intent}
                      </span>
                    ))}

                    <span className="text-[11px] text-slate-400">
                      Phương pháp:{' '}
                      <strong className="text-slate-200">
                        {intentOutput.inferredMethod}
                      </strong>
                    </span>
                  </div>

                  {masterCompiled && (
                    <button
                      type="button"
                      onClick={() => setShowPreview((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200"
                    >
                      {showPreview ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Ẩn bản biên dịch</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Xem trước Master Prompt (~{masterTokenCount} tokens)</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Expandable Live Master Prompt Preview */}
                {showPreview && masterCompiled && (
                  <div className="rounded-xl border border-cyan-400/25 bg-[#05070C] p-3.5">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="font-mono-code text-cyan-200">
                        {masterCompiled.adapted.profile.label} · ~{masterTokenCount} tokens
                      </span>
                      <button
                        type="button"
                        onClick={handleCompileMasterAndCopy}
                        className="inline-flex items-center gap-1 rounded-lg border border-amber-400/35 bg-amber-400/12 px-2.5 py-1 font-medium text-amber-200 hover:bg-amber-400/20"
                      >
                        <Copy className="h-3 w-3" />
                        <span>Chép bản này</span>
                      </button>
                    </div>
                    <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap font-mono-code text-[11px] leading-relaxed text-slate-300">
                      {masterCompiled.adapted.adaptedPrompt}
                    </pre>
                  </div>
                )}

                {/* Top 3 Matched Templates */}
                {intentOutput.matches.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-white/12 bg-white/[0.02] p-3.5 text-xs text-slate-400">
                    Chưa khớp mẫu chuyên biệt theo từ khóa — hãy dùng nút{' '}
                    <strong className="text-amber-200">
                      Biên dịch thành Master Prompt ngay
                    </strong>{' '}
                    ở bên trên để chuẩn hóa trực tiếp yêu cầu của bạn cho {targetModel}.
                  </div>
                ) : (
                  <div className="grid gap-3 md:grid-cols-3">
                    {intentOutput.matches.map(({ prompt, score, matchReasons }) => {
                      const quality = evaluatePromptQuality(prompt);
                      const isRowCopied = copiedKey === `match:${prompt.id}`;

                      return (
                        <div
                          key={prompt.id}
                          className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#070A13]/90 p-3.5 transition-colors hover:border-amber-400/35"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 font-mono-code text-[10px]">
                              <span className="text-slate-400">
                                {prompt.category} · khớp {Math.round(score)}đ
                              </span>
                              <span
                                className={`rounded border px-1.5 py-0.5 ${GRADE_STYLE[quality.grade]}`}
                              >
                                {quality.grade} · {quality.totalScore}
                              </span>
                            </div>
                            <h3 className="mt-1.5 line-clamp-2 font-display text-sm font-bold text-[#F4F2EC]">
                              {prompt.title}
                            </h3>
                            <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">
                              {prompt.summary}
                            </p>
                            {matchReasons.length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-1">
                                {matchReasons.map((reason) => (
                                  <span
                                    key={reason}
                                    className="rounded bg-cyan-400/10 px-1.5 py-0.5 font-mono-code text-[10px] text-cyan-200"
                                  >
                                    {reason}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="mt-3 flex items-center gap-1.5 border-t border-white/[0.07] pt-2.5">
                            <button
                              type="button"
                              onClick={() =>
                                onOpenPlaygroundWithDraft(
                                  prompt,
                                  rawRequest,
                                  targetModel
                                )
                              }
                              className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-amber-400/35 bg-amber-400/12 px-2.5 py-1.5 text-[11px] font-semibold text-amber-200 hover:bg-amber-400/20"
                            >
                              <SlidersHorizontal className="h-3 w-3" />
                              <span>Mở Playground</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCompileMatchedAndCopy(prompt)}
                              className="flex items-center justify-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-slate-200 hover:border-white/25 hover:text-white"
                            >
                              {isRowCopied ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-400" />
                                  <span className="text-emerald-300">Đã chép</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  <span>Biên dịch</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
