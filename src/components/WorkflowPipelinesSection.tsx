import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Copy,
  Download,
  ExternalLink,
  Filter,
  GitMerge,
  Globe,
  Layers,
  Lock,
  RotateCcw,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import type {
  AiToolTarget,
  CriticDefectCategory,
  PlaygroundOutputMode,
  ProductionPipeline,
  ProductionTrack,
  ProjectStyleDna,
  PromptItem,
  VibeFocus,
} from '../types/prompt';
import { formatProjectStyleDnaBlock } from '../utils/projectStyleDna';
import { evaluatePromptQuality } from '../utils/promptQuality';
import {
  STORAGE_KEYS,
  loadPipelineState,
  saveJsonSafe,
} from '../utils/storageMigration';
import {
  buildDefaultSharedValues,
  buildPipelineMarkdownFilename,
  exportPipelineToMarkdown,
  resolvePipelineSteps,
} from '../utils/workflowCompiler';
import { ParamFinderDrawer } from './ParamFinderDrawer';

export interface PipelineStepLaunchOptions {
  outputMode?: PlaygroundOutputMode;
  aiTool?: AiToolTarget;
  criticCategory?: CriticDefectCategory;
  criticNote?: string;
}

interface WorkflowPipelinesSectionProps {
  pipelines: readonly ProductionPipeline[];
  prompts: readonly PromptItem[];
  projectStyleDna?: ProjectStyleDna | null;
  onOpenStepInPlayground: (
    prompt: PromptItem,
    prefilledValues?: Record<string, string>,
    launchOptions?: PipelineStepLaunchOptions
  ) => void;
  onCopyCompiled: (text: string, prompt?: PromptItem) => Promise<void>;
  onNotify: (message: string, options?: { variant?: 'success' | 'info' | 'error' }) => void;
  requestedPipelineId?: string | null;
  onRequestedPipelineHandled?: () => void;
  requestedPipelinePrefill?: {
    pipelineId: string;
    values: Record<string, string>;
    assetLabel?: string;
  } | null;
  onRequestedPipelinePrefillHandled?: () => void;
  pipelineSyncVersion?: number;
}

function inferStepLaunchProfile(
  step: { promptId: string; stageLabel: string; freeToolNote: string },
  pipeline: ProductionPipeline
): { aiTool: AiToolTarget; criticCategory: CriticDefectCategory } {
  const hay = `${step.promptId} ${step.stageLabel} ${step.freeToolNote}`.toLowerCase();

  let aiTool: AiToolTarget = 'blender-cloud-bpy';
  if (hay.includes('meshy') || hay.includes('tripo') || hay.includes('mixamo')) {
    aiTool = 'meshy-tripo-web';
  } else if (hay.includes('hunyuan')) {
    aiTool = 'hunyuan3d-space';
  } else if (hay.includes('midjourney')) {
    aiTool = 'midjourney';
  } else if (
    hay.includes('leonardo') ||
    hay.includes('photopea') ||
    hay.includes('ideogram') ||
    hay.includes('recraft')
  ) {
    aiTool = 'leonardo-web';
  } else if (pipeline.productionTrack === 'external-web-plugins' && !hay.includes('blender')) {
    aiTool = 'leonardo-web';
  }

  let criticCategory: CriticDefectCategory = 'image-2d';
  if (hay.includes('godot') || hay.includes('unity') || hay.includes('lookdev') || hay.includes('import')) {
    criticCategory = 'engine-lookdev';
  } else if (
    hay.includes('bpy') ||
    hay.includes('blender') ||
    hay.includes('shader') ||
    hay.includes('colab')
  ) {
    criticCategory = 'blender-bpy';
  } else if (
    hay.includes('meshy') ||
    hay.includes('tripo') ||
    hay.includes('hunyuan') ||
    hay.includes('mixamo') ||
    hay.includes('3d') ||
    hay.includes('mesh') ||
    hay.includes('rig')
  ) {
    criticCategory = 'mesh-3d';
  }

  return { aiTool, criticCategory };
}

const TRACK_FILTER_OPTIONS: ReadonlyArray<{
  id: ProductionTrack | 'all';
  label: string;
}> = [
  { id: 'all', label: 'Tất cả Trường phái' },
  { id: 'free-cloud-code', label: 'Trường phái 1 · Free / Cloud Code' },
  { id: 'external-web-plugins', label: 'Trường phái 2 · Plugin Web Ngoài' },
];

const VIBE_FILTER_OPTIONS: ReadonlyArray<{
  id: VibeFocus | 'all';
  label: string;
}> = [
  { id: 'all', label: 'Tất cả Vibe' },
  { id: 'DST', label: 'DST' },
  { id: 'Diablo IV', label: 'Diablo IV' },
  { id: 'PoE 2', label: 'PoE 2' },
  { id: 'Multi-Vibe', label: 'Đa Vibe & Studio' },
];

function getBrowserStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function WorkflowPipelinesSection({
  pipelines,
  prompts,
  projectStyleDna,
  onOpenStepInPlayground,
  onCopyCompiled,
  onNotify,
  requestedPipelineId,
  onRequestedPipelineHandled,
  requestedPipelinePrefill,
  onRequestedPipelinePrefillHandled,
  pipelineSyncVersion = 0,
}: WorkflowPipelinesSectionProps) {
  const initialPersisted = useMemo(
    () => loadPipelineState(getBrowserStorage()),
    []
  );

  const [trackFilter, setTrackFilter] = useState<ProductionTrack | 'all'>(
    () => initialPersisted.trackFilter
  );
  const [vibeFilter, setVibeFilter] = useState<VibeFocus | 'all'>(
    () => initialPersisted.vibeFilter
  );
  const [selectedPipelineId, setSelectedPipelineId] = useState<string>(() => {
    const exists = pipelines.some(
      (p) => p.id === initialPersisted.activePipelineId
    );
    return exists ? initialPersisted.activePipelineId : (pipelines[0]?.id ?? '');
  });

  const [sharedValuesByPipeline, setSharedValuesByPipeline] = useState<
    Record<string, Record<string, string>>
  >(() => {
    const initial: Record<string, Record<string, string>> = {};
    for (const pipeline of pipelines) {
      const defaults = buildDefaultSharedValues(pipeline);
      const saved = initialPersisted.valuesByPipeline[pipeline.id];
      initial[pipeline.id] = saved ? { ...defaults, ...saved } : defaults;
    }
    return initial;
  });

  const [completedByPipeline, setCompletedByPipeline] = useState<
    Record<string, number[]>
  >(() => initialPersisted.completedByPipeline);

  const [handoffNotesByPipeline, setHandoffNotesByPipeline] = useState<
    Record<string, Record<number, string>>
  >(() => initialPersisted.handoffNotesByPipeline);

  const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>(() => {
    const initialId = pipelines.some(
      (p) => p.id === initialPersisted.activePipelineId
    )
      ? initialPersisted.activePipelineId
      : pipelines[0]?.id;
    return initialId ? { [`${initialId}:1`]: true } : {};
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Sync reloaded pipeline state after Project Kit import
  useEffect(() => {
    if (pipelineSyncVersion === 0) return;
    const synced = loadPipelineState(getBrowserStorage());
    setTrackFilter(synced.trackFilter);
    setVibeFilter(synced.vibeFilter);
    if (pipelines.some((p) => p.id === synced.activePipelineId)) {
      setSelectedPipelineId(synced.activePipelineId);
    }
    const merged: Record<string, Record<string, string>> = {};
    for (const pipeline of pipelines) {
      const defaults = buildDefaultSharedValues(pipeline);
      const saved = synced.valuesByPipeline[pipeline.id];
      merged[pipeline.id] = saved ? { ...defaults, ...saved } : defaults;
    }
    setSharedValuesByPipeline(merged);
    setCompletedByPipeline(synced.completedByPipeline);
    setHandoffNotesByPipeline(synced.handoffNotesByPipeline);
  }, [pipelineSyncVersion, pipelines]);

  // Sync external navigation jumps (from CommandPalette Ctrl+K or Intent Studio)
  useEffect(() => {
    if (!requestedPipelineId) return;
    const target = pipelines.find((p) => p.id === requestedPipelineId);
    if (!target) {
      onRequestedPipelineHandled?.();
      return;
    }
    setSelectedPipelineId(target.id);
    if (trackFilter !== 'all' && target.productionTrack !== trackFilter) {
      setTrackFilter('all');
    }
    if (vibeFilter !== 'all' && target.vibeFocus !== vibeFilter) {
      setVibeFilter('all');
    }
    setExpandedSteps((prev) => ({
      ...prev,
      [`${target.id}:1`]: true,
    }));
    onRequestedPipelineHandled?.();
  }, [
    requestedPipelineId,
    pipelines,
    trackFilter,
    vibeFilter,
    onRequestedPipelineHandled,
  ]);

  // Sync deep-link prefill launched from Asset Bible
  useEffect(() => {
    if (!requestedPipelinePrefill) return;
    const target = pipelines.find(
      (p) => p.id === requestedPipelinePrefill.pipelineId
    );
    if (!target) {
      onRequestedPipelinePrefillHandled?.();
      return;
    }
    setSelectedPipelineId(target.id);
    if (trackFilter !== 'all' && target.productionTrack !== trackFilter) {
      setTrackFilter('all');
    }
    if (vibeFilter !== 'all' && target.vibeFocus !== vibeFilter) {
      setVibeFilter('all');
    }
    setSharedValuesByPipeline((prev) => {
      const base = prev[target.id] ?? buildDefaultSharedValues(target);
      return {
        ...prev,
        [target.id]: {
          ...base,
          ...requestedPipelinePrefill.values,
        },
      };
    });
    setExpandedSteps((prev) => ({
      ...prev,
      [`${target.id}:1`]: true,
    }));
    onRequestedPipelinePrefillHandled?.();
  }, [
    requestedPipelinePrefill,
    pipelines,
    trackFilter,
    vibeFilter,
    onRequestedPipelinePrefillHandled,
  ]);

  // Persist pipeline workspace state safely to localStorage
  useEffect(() => {
    saveJsonSafe(getBrowserStorage(), STORAGE_KEYS.pipelineState, {
      activePipelineId: selectedPipelineId,
      completedByPipeline,
      valuesByPipeline: sharedValuesByPipeline,
      handoffNotesByPipeline,
      trackFilter,
      vibeFilter,
    });
  }, [
    selectedPipelineId,
    completedByPipeline,
    sharedValuesByPipeline,
    handoffNotesByPipeline,
    trackFilter,
    vibeFilter,
  ]);

  const promptsById = useMemo(() => {
    const map = new Map<string, PromptItem>();
    for (const prompt of prompts) {
      map.set(prompt.id, prompt);
    }
    return map;
  }, [prompts]);

  const filteredPipelines = useMemo(() => {
    return pipelines.filter((pipeline) => {
      if (trackFilter !== 'all' && pipeline.productionTrack !== trackFilter) {
        return false;
      }
      if (vibeFilter !== 'all' && pipeline.vibeFocus !== vibeFilter) {
        return false;
      }
      return true;
    });
  }, [pipelines, trackFilter, vibeFilter]);

  const activePipeline = useMemo(() => {
    const listToSearch =
      filteredPipelines.length > 0 ? filteredPipelines : pipelines;
    return (
      listToSearch.find((p) => p.id === selectedPipelineId) ?? listToSearch[0]
    );
  }, [filteredPipelines, pipelines, selectedPipelineId]);

  const currentSharedValues = useMemo(() => {
    if (!activePipeline) return {};
    return (
      sharedValuesByPipeline[activePipeline.id] ??
      buildDefaultSharedValues(activePipeline)
    );
  }, [activePipeline, sharedValuesByPipeline]);

  const currentHandoffNotes = useMemo(() => {
    if (!activePipeline) return {};
    return handoffNotesByPipeline[activePipeline.id] ?? {};
  }, [activePipeline, handoffNotesByPipeline]);

  const styleDnaBlock = useMemo(
    () => formatProjectStyleDnaBlock(projectStyleDna),
    [projectStyleDna]
  );

  const resolvedSteps = useMemo(() => {
    if (!activePipeline) return [];
    return resolvePipelineSteps(
      activePipeline,
      currentSharedValues,
      promptsById,
      currentHandoffNotes,
      styleDnaBlock
    );
  }, [
    activePipeline,
    currentSharedValues,
    promptsById,
    currentHandoffNotes,
    styleDnaBlock,
  ]);

  if (!activePipeline) {
    return null;
  }

  const activeCompletedSet = new Set<number>(
    completedByPipeline[activePipeline.id] ?? []
  );
  const completedCount = resolvedSteps.filter((step) =>
    activeCompletedSet.has(step.stepNumber)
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

  const handleChangeHandoffNote = (stepNumber: number, value: string) => {
    setHandoffNotesByPipeline((prev) => {
      const currentMap = { ...(prev[activePipeline.id] ?? {}) };
      if (value.trim().length === 0 && value.length === 0) {
        delete currentMap[stepNumber];
      } else {
        currentMap[stepNumber] = value;
      }
      return {
        ...prev,
        [activePipeline.id]: currentMap,
      };
    });
  };

  const handleApplySharedVarsBulk = (incoming: Record<string, string>) => {
    setSharedValuesByPipeline((prev) => ({
      ...prev,
      [activePipeline.id]: {
        ...(prev[activePipeline.id] ?? buildDefaultSharedValues(activePipeline)),
        ...incoming,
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
    setCompletedByPipeline((prev) => {
      const existing = prev[activePipeline.id] ?? [];
      const has = existing.includes(stepNumber);
      const nextList = has
        ? existing.filter((n) => n !== stepNumber)
        : [...existing, stepNumber].sort((a, b) => a - b);
      return {
        ...prev,
        [activePipeline.id]: nextList,
      };
    });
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
      resolvedSteps,
      styleDnaBlock
    );
    await onCopyCompiled(markdown);
    markCopied('full-md');
  };

  const handleDownloadMarkdown = () => {
    const markdown = exportPipelineToMarkdown(
      activePipeline,
      currentSharedValues,
      resolvedSteps,
      styleDnaBlock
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
              Dual-Track Cloud Asset Studio · {pipelines.length} Dây chuyền · Zero Local GPU
            </span>
            <h2 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Dây chuyền 2 Trường phái · DST · Diablo IV · PoE 2
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-300">
              Chọn <strong className="text-emerald-300">Trường phái 1 (Free/Cloud Code)</strong> hoặc{' '}
              <strong className="text-fuchsia-300">Trường phái 2 (AI + Plugin Web Ngoài)</strong>, điền bối cảnh chung và ghi kết quả chuyển tiếp Output Chaining từ Bước 1→5.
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

        {/* Dual-Track + Vibe Filter Rows */}
        <div className="mt-4 space-y-2.5 rounded-2xl border border-white/[0.08] bg-[#070A12]/80 p-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <Filter className="h-3 w-3 text-cyan-300" />
              Trường phái:
            </span>
            {TRACK_FILTER_OPTIONS.map((opt) => {
              const count =
                opt.id === 'all'
                  ? pipelines.length
                  : pipelines.filter((p) => p.productionTrack === opt.id).length;
              const isActive = trackFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTrackFilter(opt.id)}
                  aria-pressed={isActive}
                  className={`rounded-lg border px-2.5 py-1 font-mono-code text-[11px] transition-all ${
                    isActive
                      ? opt.id === 'free-cloud-code'
                        ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
                        : opt.id === 'external-web-plugins'
                          ? 'border-fuchsia-400/60 bg-fuchsia-500/20 text-fuchsia-100'
                          : 'border-amber-400/60 bg-amber-400/18 text-amber-100'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {opt.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Vibe Game:
            </span>
            {VIBE_FILTER_OPTIONS.map((opt) => {
              const count =
                opt.id === 'all'
                  ? pipelines.length
                  : pipelines.filter((p) => p.vibeFocus === opt.id).length;
              const isActive = vibeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVibeFilter(opt.id)}
                  aria-pressed={isActive}
                  className={`rounded-lg border px-2.5 py-1 font-mono-code text-[11px] transition-all ${
                    isActive
                      ? 'border-cyan-400/60 bg-cyan-400/18 text-cyan-100'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {opt.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered Pipeline Picker Cards */}
        {filteredPipelines.length === 0 ? (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-5 text-sm text-slate-300">
            <span>
              Không có dây chuyền nào khớp cả bộ lọc Trường phái + Vibe đang chọn.
            </span>
            <button
              type="button"
              onClick={() => {
                setTrackFilter('all');
                setVibeFilter('all');
              }}
              className="rounded-xl border border-amber-400/45 bg-amber-400/15 px-3.5 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-400/25"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <div
            role="listbox"
            aria-label="Chọn dây chuyền sản xuất"
            className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredPipelines.map((pipeline) => {
              const isSelected = pipeline.id === activePipeline.id;
              const doneSet = new Set(completedByPipeline[pipeline.id] ?? []);
              const doneForCard = pipeline.steps.filter((s) =>
                doneSet.has(s.stepNumber)
              ).length;
              const isSchool1 = pipeline.productionTrack === 'free-cloud-code';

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
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono-code text-[10px] font-semibold ${
                            isSchool1
                              ? 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200'
                              : 'border-fuchsia-400/40 bg-fuchsia-500/12 text-fuchsia-200'
                          }`}
                        >
                          {isSchool1 ? (
                            <Terminal className="h-2.5 w-2.5" />
                          ) : (
                            <Globe className="h-2.5 w-2.5" />
                          )}
                          {isSchool1 ? 'T.Phái 1' : 'T.Phái 2'}
                        </span>
                        <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono-code text-[10px] font-semibold text-amber-200">
                          {pipeline.vibeFocus}
                        </span>
                      </div>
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
        )}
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
              Chỉnh sửa các ô dưới đây để tự động đồng bộ toàn bộ{' '}
              {resolvedSteps.length} bước và lưu vào trình duyệt.
            </p>

            {projectStyleDna?.enabled && (
              <div className="mt-2.5 flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3 py-2 text-[11px] font-medium text-emerald-200">
                <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                <span className="truncate">
                  Đang khóa Style DNA: {projectStyleDna.projectName}
                </span>
              </div>
            )}

            <ParamFinderDrawer
              promptId={`pipeline:${activePipeline.id}`}
              targetTitle={activePipeline.title}
              targetSummary={activePipeline.summary}
              targetCategory="Game & 3D Art"
              variables={activePipeline.sharedVariables}
              styleDna={projectStyleDna}
              currentValues={currentSharedValues}
              onApplyValues={handleApplySharedVarsBulk}
              onCopiedHelper={() =>
                onNotify('Đã chép Prompt Tìm Params cho Dây chuyền!', {
                  variant: 'success',
                })
              }
            />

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
                  Toolchain Cloud / Web / 0đ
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
                  2. Chuỗi Thực Thi {resolvedSteps.length} Bước · Output Chaining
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
              {resolvedSteps.map((step, stepIndex) => {
                const stateKey = `${activePipeline.id}:${step.stepNumber}`;
                const isDone = activeCompletedSet.has(step.stepNumber);
                const isExpanded = Boolean(expandedSteps[stateKey]);
                const quality = step.prompt
                  ? evaluatePromptQuality(step.prompt)
                  : null;
                const copyBtnKey = `step-${step.stepNumber}`;
                const isLastStep = stepIndex === resolvedSteps.length - 1;
                const prevHandoffText =
                  step.inheritedFromStep !== null
                    ? (currentHandoffNotes[step.inheritedFromStep] ?? '').trim()
                    : '';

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
                            {step.inheritedFromStep !== null && (
                              <span className="inline-flex items-center gap-1 rounded-md border border-fuchsia-400/40 bg-fuchsia-500/15 px-2 py-0.5 font-mono-code text-[11px] font-semibold text-fuchsia-200">
                                <GitMerge className="h-3 w-3" />
                                Kế thừa output từ Bước {step.inheritedFromStep}
                              </span>
                            )}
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

                        {step.prompt && (() => {
                          const buildPrefilled = () => {
                            const prefilled = { ...step.resolvedVariables };
                            const firstKey = step.prompt?.variables[0]?.key;
                            if (
                              firstKey &&
                              step.inheritedFromStep !== null &&
                              prevHandoffText
                            ) {
                              prefilled[firstKey] = `${prefilled[firstKey] ?? ''}\n\n[Kế thừa output từ Bước ${step.inheritedFromStep}]: ${prevHandoffText}`.trim();
                            }
                            return prefilled;
                          };
                          const launchProfile = inferStepLaunchProfile(
                            step,
                            activePipeline
                          );
                          const stepPrompt = step.prompt;
                          return (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  onOpenStepInPlayground(
                                    stepPrompt,
                                    buildPrefilled(),
                                    { outputMode: 'llm' }
                                  )
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl border border-fuchsia-400/40 bg-fuchsia-400/12 px-3 py-1.5 text-xs font-semibold text-fuchsia-100 transition hover:bg-fuchsia-400/25"
                              >
                                <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
                                <span>Mở Playground</span>
                                <ExternalLink className="h-3 w-3 opacity-75" />
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  onOpenStepInPlayground(
                                    stepPrompt,
                                    buildPrefilled(),
                                    {
                                      outputMode: 'ai-tool',
                                      aiTool: launchProfile.aiTool,
                                    }
                                  )
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/12 px-2.5 py-1.5 text-xs font-semibold text-emerald-100 transition hover:bg-emerald-500/24"
                              >
                                <Terminal className="h-3.5 w-3.5 text-emerald-300" />
                                <span>Công cụ / Colab</span>
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  onOpenStepInPlayground(
                                    stepPrompt,
                                    buildPrefilled(),
                                    {
                                      outputMode: 'critic',
                                      criticCategory:
                                        launchProfile.criticCategory,
                                      criticNote: `[${activePipeline.title} · Bước ${step.stepNumber}] ${step.stageLabel}`,
                                    }
                                  )
                                }
                                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/40 bg-rose-500/12 px-2.5 py-1.5 text-xs font-semibold text-rose-100 transition hover:bg-rose-500/24"
                              >
                                <Wrench className="h-3.5 w-3.5 text-rose-300" />
                                <span>Lỗi? Sửa Critic</span>
                              </button>
                            </>
                          );
                        })()}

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

                    {/* Output Chaining Handoff Box */}
                    {!isLastStep && (
                      <div className="mt-3 rounded-xl border border-white/[0.08] bg-[#060811]/90 p-3">
                        <label
                          htmlFor={`handoff-${activePipeline.id}-${step.stepNumber}`}
                          className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-300"
                        >
                          <span className="inline-flex items-center gap-1.5 text-fuchsia-200">
                            <GitMerge className="h-3.5 w-3.5 text-fuchsia-300" />
                            Ghi chú / Kết quả chuyển sang Bước {step.stepNumber + 1} (Output Chaining)
                          </span>
                          {step.handoffNoteForNext.length > 0 && (
                            <span className="font-mono-code text-[10px] text-emerald-300">
                              Đang nối tự động vào Bước {step.stepNumber + 1}
                            </span>
                          )}
                        </label>
                        <textarea
                          id={`handoff-${activePipeline.id}-${step.stepNumber}`}
                          rows={2}
                          value={currentHandoffNotes[step.stepNumber] ?? ''}
                          onChange={(e) =>
                            handleChangeHandoffNote(
                              step.stepNumber,
                              e.target.value
                            )
                          }
                          placeholder={`Dán kết quả chốt từ Bước ${step.stepNumber} (VD: Bảng màu Hex, Seed đã khóa, Poly budget...) để tự động truyền vào Prompt Bước ${step.stepNumber + 1}...`}
                          className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#04050A] px-2.5 py-2 text-xs text-slate-100 placeholder-slate-500 transition focus:border-fuchsia-400/60 focus:outline-none"
                        />
                      </div>
                    )}

                    {isExpanded && (
                      <div className="mt-3.5 border-t border-white/[0.08] pt-3">
                        <div className="flex items-center justify-between font-mono-code text-[11px] text-slate-400">
                          <span>
                            Compiled Prompt (Đồng bộ Bối cảnh Chung
                            {step.inheritedFromStep !== null
                              ? ` + Output Bước ${step.inheritedFromStep}`
                              : ''}
                            )
                          </span>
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
