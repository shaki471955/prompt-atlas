import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Copy,
  Download,
  ExternalLink,
  Layers,
  RotateCcw,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { ProductionPipeline, PromptItem } from '../types/prompt';
import { evaluatePromptQuality } from '../utils/promptQuality';
import {
  buildDefaultSharedValues,
  buildPipelineMarkdownFilename,
  exportPipelineToMarkdown,
  resolvePipelineSteps,
} from '../utils/workflowCompiler';

interface WorkflowPipelinesSectionProps {
  pipelines: readonly ProductionPipeline[];
  prompts: readonly PromptItem[];
  onOpenStepInPlayground: (
    prompt: PromptItem,
    prefilledValues?: Record<string, string>
  ) => void;
  onCopyCompiled: (text: string, prompt?: PromptItem) => Promise<void>;
  onNotify: (message: string, options?: { variant?: 'success' | 'info' | 'error' }) => void;
}

export function WorkflowPipelinesSection({
  pipelines,
  prompts,
  onOpenStepInPlayground,
  onCopyCompiled,
  onNotify,
}: WorkflowPipelinesSectionProps) {
  const [selectedPipelineId, setSelectedPipelineId] = useState<string>(
    () => pipelines[0]?.id ?? ''
  );
  const [sharedValuesByPipeline, setSharedValuesByPipeline] = useState<
    Record<string, Record<string, string>>
  >(() => {
    const initial: Record<string, Record<string, string>> = {};
    for (const pipeline of pipelines) {
      initial[pipeline.id] = buildDefaultSharedValues(pipeline);
    }
    return initial;
  });
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>(() => {
    const first = pipelines[0];
    return first ? { [`${first.id}:1`]: true } : {};
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const promptsById = useMemo(() => {
    const map = new Map<string, PromptItem>();
    for (const prompt of prompts) {
      map.set(prompt.id, prompt);
    }
    return map;
  }, [prompts]);

  const activePipeline = useMemo(
    () => pipelines.find((p) => p.id === selectedPipelineId) ?? pipelines[0],
    [pipelines, selectedPipelineId]
  );

  const currentSharedValues = useMemo(() => {
    if (!activePipeline) return {};
    return (
      sharedValuesByPipeline[activePipeline.id] ??
      buildDefaultSharedValues(activePipeline)
    );
  }, [activePipeline, sharedValuesByPipeline]);

  const resolvedSteps = useMemo(() => {
    if (!activePipeline) return [];
    return resolvePipelineSteps(activePipeline, currentSharedValues, promptsById);
  }, [activePipeline, currentSharedValues, promptsById]);

  if (!activePipeline) {
    return null;
  }

  const completedCount = resolvedSteps.filter(
    (step) => completedSteps[`${activePipeline.id}:${step.stepNumber}`]
  ).length;
  const progressPct =
    resolvedSteps.length > 0
      ? Math.round((completedCount / resolvedSteps.length) * 100)
      : 0;

  const markCopied = (key: string) => {
    setCopiedId(key);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const handleSelectPipeline = (pipeline: ProductionPipeline) => {
    setSelectedPipelineId(pipeline.id);
    setExpandedSteps((prev) => {
      const firstKey = `${pipeline.id}:1`;
      return prev[firstKey] !== undefined ? prev : { ...prev, [firstKey]: true };
    });
  };

  const handleChangeSharedVar = (key: string, value: string) => {
    setSharedValuesByPipeline((prev) => ({
      ...prev,
      [activePipeline.id]: {
        ...(prev[activePipeline.id] ?? buildDefaultSharedValues(activePipeline)),
        [key]: value,
      },
    }));
  };

  const handleResetSharedVars = () => {
    setSharedValuesByPipeline((prev) => ({
      ...prev,
      [activePipeline.id]: buildDefaultSharedValues(activePipeline),
    }));
    onNotify('Đã khôi phục thông số bối cảnh mặc định cho dây chuyền', {
      variant: 'info',
    });
  };

  const toggleStepCompleted = (stepNumber: number) => {
    const key = `${activePipeline.id}:${stepNumber}`;
    setCompletedSteps((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleStepExpanded = (stepNumber: number) => {
    const key = `${activePipeline.id}:${stepNumber}`;
    setExpandedSteps((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleCopyFullMarkdown = async () => {
    const markdown = exportPipelineToMarkdown(
      activePipeline,
      currentSharedValues,
      resolvedSteps
    );
    await onCopyCompiled(markdown);
    markCopied('full-md');
  };

  const handleDownloadMarkdown = () => {
    const markdown = exportPipelineToMarkdown(
      activePipeline,
      currentSharedValues,
      resolvedSteps
    );
    const filename = buildPipelineMarkdownFilename(activePipeline);
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    onNotify(`Đã tải SOP dây chuyền: ${filename}`, { variant: 'success' });
  };

  return (
    <section
      aria-label="Dây chuyền Sản xuất Asset và Kỹ thuật Đa Bước"
      className="mx-auto max-w-7xl px-4 pb-20 pt-2 sm:px-6 lg:px-8"
    >
      {/* Pipeline Selector Deck */}
      <div className="glass-panel rounded-3xl border border-white/10 bg-[#0B0E18]/90 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/35 bg-fuchsia-400/10 px-3 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-fuchsia-200">
              <Layers className="h-3.5 w-3.5 text-fuchsia-300" />
              Asset &amp; Studio Production Pipelines · 0đ Toolchain
            </span>
            <h2 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Dây chuyền Sản xuất Đa bước Khép kín
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-300">
              Điền bối cảnh chung 1 lần duy nhất ở dưới — toàn bộ 5 bước từ Art Bible, Concept 2D, Mesh 3D,
              Animation/VFX/Audio tới Engine LookDev tự động đồng bộ theo thời gian thực.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyFullMarkdown}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-400/45 bg-amber-400/15 px-4 py-2 text-xs font-semibold text-amber-100 transition hover:bg-amber-400/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 sm:text-sm"
            >
              {copiedId === 'full-md' ? (
                <Check className="h-4 w-4 text-emerald-300" />
              ) : (
                <Copy className="h-4 w-4 text-amber-300" />
              )}
              <span>
                {copiedId === 'full-md'
                  ? 'Đã chép SOP Markdown'
                  : 'Chép trọn bộ SOP Markdown'}
              </span>
            </button>
            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/12 px-4 py-2 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-400/22 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 sm:text-sm"
            >
              <Download className="h-4 w-4 text-cyan-300" />
              <span>Tải tệp .md</span>
            </button>
          </div>
        </div>

        {/* 8 Pipeline Picker Cards */}
        <div
          role="listbox"
          aria-label="Chọn dây chuyền sản xuất"
          className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {pipelines.map((pipeline) => {
            const isSelected = pipeline.id === activePipeline.id;
            const doneForCard = pipeline.steps.filter(
              (s) => completedSteps[`${pipeline.id}:${s.stepNumber}`]
            ).length;

            return (
              <button
                key={pipeline.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelectPipeline(pipeline)}
                className={`group flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/60 ${
                  isSelected
                    ? 'border-fuchsia-400/60 bg-gradient-to-br from-fuchsia-500/18 via-[#121629] to-amber-500/10 shadow-[0_0_26px_-10px_rgba(232,121,249,0.55)]'
                    : 'border-white/10 bg-[#080B13]/85 hover:border-white/25 hover:bg-white/[0.05]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono-code text-[10px] font-semibold ${
                        isSelected
                          ? 'border-fuchsia-300/45 bg-fuchsia-400/15 text-fuchsia-100'
                          : 'border-white/10 bg-white/[0.04] text-slate-300'
                      }`}
                    >
                      {pipeline.badge}
                    </span>
                    <span className="font-mono-code text-[11px] tabular-nums text-slate-400">
                      {doneForCard}/{pipeline.steps.length}
                    </span>
                  </div>
                  <h3 className="mt-2 line-clamp-2 text-sm font-semibold text-white">
                    {pipeline.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 font-mono-code text-[11px] text-amber-200/80">
                    {pipeline.vibeStyle}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1">
                  {pipeline.zeroCostToolchain.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-white/10 bg-black/30 px-1.5 py-0.5 font-mono-code text-[10px] text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Pipeline Workspace: Shared Context + 5-Step Timeline */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left column: Shared Context Form & Pipeline Meta */}
        <div className="space-y-4 lg:col-span-4">
          <div className="glass-panel rounded-3xl border border-white/10 bg-[#0B0E18]/90 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-amber-300">
                1. Bối cảnh Chung (Live Sync)
              </span>
              <button
                type="button"
                onClick={handleResetSharedVars}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-code text-[11px] text-slate-300 transition hover:border-white/25 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                Khôi phục
              </button>
            </div>

            <p className="mt-1.5 text-xs text-slate-400">
              Chỉnh sửa các ô dưới đây để cập nhật tự động toàn bộ {resolvedSteps.length} bước bên phải.
            </p>

            <div className="mt-4 space-y-3.5">
              {activePipeline.sharedVariables.map((variable) => (
                <label key={variable.key} className="block">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-200">
                    <span>{variable.label}</span>
                    <span className="font-mono-code text-[10px] text-slate-500">
                      {`{{${variable.key}}}`}
                    </span>
                  </div>
                  <textarea
                    rows={2}
                    value={currentSharedValues[variable.key] ?? ''}
                    onChange={(e) =>
                      handleChangeSharedVar(variable.key, e.target.value)
                    }
                    placeholder={variable.placeholder}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#070910] px-3 py-2 text-xs text-white placeholder-slate-500 transition focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
                  />
                </label>
              ))}
            </div>

            {/* Progress Tracker */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-black/30 p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">
                  Tiến độ dây chuyền
                </span>
                <span className="font-mono-code font-bold tabular-nums text-emerald-300">
                  {completedCount}/{resolvedSteps.length} bước hoàn tất ({progressPct}%)
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 via-fuchsia-400 to-emerald-400 transition-transform duration-300"
                  style={{
                    width: '100%',
                    transform: `scaleX(${progressPct / 100})`,
                    transformOrigin: 'left center',
                  }}
                />
              </div>
            </div>

            {/* Toolchain & Engine Meta */}
            <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-white/[0.02] p-3.5 text-xs">
              <div>
                <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                  Đích Engine / Kênh xuất
                </span>
                <p className="mt-0.5 font-medium text-cyan-200">
                  {activePipeline.targetEngineOrChannel}
                </p>
              </div>
              <div>
                <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                  Thời lượng ước tính
                </span>
                <p className="mt-0.5 text-slate-200">{activePipeline.estimatedTime}</p>
              </div>
              <div>
                <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                  Công cụ 0đ khuyên dùng
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {activePipeline.zeroCostToolchain.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-1 rounded-md border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono-code text-[11px] text-emerald-200"
                    >
                      <Wrench className="h-2.5 w-2.5" />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: 5-Step Production Timeline */}
        <div className="space-y-4 lg:col-span-8">
          <div className="glass-panel rounded-3xl border border-white/10 bg-[#0B0E18]/90 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
              <div>
                <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  2. Chuỗi Thực Thi {resolvedSteps.length} Bước Tuần Tự
                </span>
                <p className="mt-1 text-sm font-medium text-white">
                  {activePipeline.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {activePipeline.summary}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {resolvedSteps.map((step) => {
                const stateKey = `${activePipeline.id}:${step.stepNumber}`;
                const isDone = Boolean(completedSteps[stateKey]);
                const isExpanded = Boolean(expandedSteps[stateKey]);
                const quality = step.prompt
                  ? evaluatePromptQuality(step.prompt)
                  : null;
                const copyBtnKey = `step-${step.stepNumber}`;

                return (
                  <article
                    key={step.stepNumber}
                    className={`rounded-2xl border p-4 transition-all ${
                      isDone
                        ? 'border-emerald-400/40 bg-emerald-500/[0.05]'
                        : 'border-white/10 bg-[#080B14]/90 hover:border-white/20'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-1 items-start gap-3">
                        <button
                          type="button"
                          aria-pressed={isDone}
                          aria-label={`Đánh dấu hoàn tất Bước ${step.stepNumber}`}
                          onClick={() => toggleStepCompleted(step.stepNumber)}
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 ${
                            isDone
                              ? 'border-emerald-400/60 bg-emerald-400/20 text-emerald-200'
                              : 'border-white/15 bg-white/[0.03] text-slate-400 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <Circle className="h-4 w-4" />
                          )}
                        </button>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-amber-400/15 px-2 py-0.5 font-mono-code text-[11px] font-bold text-amber-200">
                              Bước {step.stepNumber}
                            </span>
                            <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono-code text-[11px] text-cyan-200">
                              {step.freeToolNote}
                            </span>
                            {quality && (
                              <span className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono-code text-[11px] text-emerald-200">
                                {quality.totalScore}/100 · Hạng {quality.grade}
                              </span>
                            )}
                            <span className="font-mono-code text-[11px] text-slate-400">
                              ~{step.estimatedTokens} tokens
                            </span>
                          </div>

                          <h3 className="mt-1.5 text-base font-semibold text-white">
                            {step.stageLabel}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-slate-300">
                            <span className="font-semibold text-slate-200">
                              Đầu ra:
                            </span>{' '}
                            {step.deliverable}
                          </p>
                          {step.prompt && (
                            <p className="mt-1 font-mono-code text-[11px] text-slate-400">
                              Prompt liên kết: {step.prompt.title}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Step Action Controls */}
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await onCopyCompiled(
                              step.compiledPrompt,
                              step.prompt ?? undefined
                            );
                            markCopied(copyBtnKey);
                          }}
                          disabled={!step.compiledPrompt}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/12 px-3 py-1.5 text-xs font-semibold text-amber-100 transition hover:bg-amber-400/25 disabled:opacity-40"
                        >
                          {copiedId === copyBtnKey ? (
                            <Check className="h-3.5 w-3.5 text-emerald-300" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-amber-300" />
                          )}
                          <span>
                            {copiedId === copyBtnKey
                              ? `Đã chép Bước ${step.stepNumber}`
                              : `Chép Bước ${step.stepNumber}`}
                          </span>
                        </button>

                        {step.prompt && (
                          <button
                            type="button"
                            onClick={() =>
                              step.prompt &&
                              onOpenStepInPlayground(
                                step.prompt,
                                step.resolvedVariables
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl border border-fuchsia-400/40 bg-fuchsia-400/12 px-3 py-1.5 text-xs font-semibold text-fuchsia-100 transition hover:bg-fuchsia-400/25"
                          >
                            <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
                            <span>Mở trong Playground</span>
                            <ExternalLink className="h-3 w-3 opacity-75" />
                          </button>
                        )}

                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => toggleStepExpanded(step.stepNumber)}
                          className="inline-flex items-center gap-1 rounded-xl border border-white/12 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
                        >
                          <span>{isExpanded ? 'Thu gọn' : 'Xem Prompt'}</span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="mt-3.5 border-t border-white/[0.08] pt-3">
                        <div className="flex items-center justify-between text-[11px] font-mono-code text-slate-400">
                          <span>Compiled Prompt (Đồng bộ trực tiếp với Bối cảnh Chung)</span>
                          <span>ID: {step.promptId}</span>
                        </div>
                        <pre className="font-mono-code mt-2 max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#05070D] p-3.5 text-xs leading-relaxed text-slate-200">
                          {step.compiledPrompt}
                        </pre>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
