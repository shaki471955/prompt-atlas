import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Award,
  ChevronDown,
  ChevronUp,
  Cpu,
  HelpCircle,
  Image as ImageIcon,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Unlock,
  Wrench,
  X,
} from 'lucide-react';
import type {
  AiToolTarget,
  AspectRatioPreset,
  CriticDefectCategory,
  PlaygroundOutputMode,
  ProjectStyleDna,
  PromptItem,
  TargetModel,
} from '../types/prompt';
import { adaptPromptForAiTool } from '../utils/aiToolAdapter';
import { buildAssetCriticPrompt } from '../utils/assetCriticBuilder';
import {
  buildColabNotebookFilename,
  buildSingleAssetColabNotebook,
  serializeColabNotebook,
} from '../utils/colabNotebookBuilder';
import {
  adaptPromptForModel,
  hasBuiltInMessyInputGuard,
} from '../utils/modelAdapter';
import { formatProjectStyleDnaBlock } from '../utils/projectStyleDna';
import { lintCompiledPromptInputs } from '../utils/promptInputLinter';
import {
  compilePrompt,
  estimateTokens,
  extractVariableKeys,
} from '../utils/promptParser';
import { evaluatePromptQuality } from '../utils/promptQuality';
import { AiToolOutputTab } from './playground/AiToolOutputTab';
import { CriticOutputTab } from './playground/CriticOutputTab';
import { LlmOutputTab } from './playground/LlmOutputTab';
import { ParamFinderTab } from './playground/ParamFinderTab';

interface PlaygroundModalProps {
  prompt: PromptItem;
  projectStyleDna?: ProjectStyleDna | null;
  onClose: () => void;
  onCopied: (promptId: string) => void;
  onNotify?: (
    message: string,
    options?: { variant?: 'success' | 'info' | 'error' }
  ) => void;
  initialDraftInput?: string;
  initialTargetModel?: TargetModel;
  initialValuesOverride?: Record<string, string>;
  initialOutputMode?: PlaygroundOutputMode;
  initialAiTool?: AiToolTarget;
  initialCriticCategory?: CriticDefectCategory;
  initialCriticNote?: string;
  initialParamIdea?: string;
}

const TARGET_MODELS: TargetModel[] = [
  'Universal',
  'Gemini',
  'Claude',
  'GPT',
  'DeepSeek',
];

const AI_TOOL_TARGETS: AiToolTarget[] = [
  'blender-cloud-bpy',
  'leonardo-web',
  'meshy-tripo-web',
  'midjourney',
  'hunyuan3d-space',
];

const GRADE_BADGE_STYLE: Record<'S' | 'A' | 'B' | 'C', string> = {
  S: 'border-amber-400/50 bg-amber-400/15 text-amber-200',
  A: 'border-cyan-400/45 bg-cyan-400/14 text-cyan-200',
  B: 'border-white/20 bg-white/[0.06] text-slate-200',
  C: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
};

function resolveInitialTab(
  requested: PlaygroundOutputMode | undefined,
  hasVariables: boolean
): PlaygroundOutputMode {
  if (!requested) return 'llm';
  if (requested === 'find-params' && !hasVariables) return 'llm';
  return requested;
}

export function PlaygroundModal({
  prompt,
  projectStyleDna,
  onClose,
  onCopied,
  onNotify,
  initialDraftInput,
  initialTargetModel,
  initialValuesOverride,
  initialOutputMode,
  initialAiTool,
  initialCriticCategory,
  initialCriticNote,
  initialParamIdea,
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
    if (initialValuesOverride) {
      for (const key of Object.keys(map)) {
        if (
          Object.prototype.hasOwnProperty.call(initialValuesOverride, key) &&
          typeof initialValuesOverride[key] === 'string' &&
          initialValuesOverride[key].trim().length > 0
        ) {
          map[key] = initialValuesOverride[key];
        }
      }
    }
    const cleanDraft = initialDraftInput?.trim();
    const firstKey = variableList[0]?.key;
    if (cleanDraft && firstKey) {
      map[firstKey] = cleanDraft;
    }
    return map;
  }, [prompt, initialDraftInput, initialValuesOverride, variableList]);

  const builtInGuard = useMemo(
    () => hasBuiltInMessyInputGuard(prompt.content),
    [prompt.content]
  );

  const hasVariables = variableList.length > 0;

  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [lockedKeys, setLockedKeys] = useState<string[]>([]);
  const [targetModel, setTargetModel] = useState<TargetModel>(
    initialTargetModel ?? prompt.model
  );
  const [enableMessyGuard, setEnableMessyGuard] = useState<boolean>(
    () => !builtInGuard
  );
  const [outputMode, setOutputMode] = useState<PlaygroundOutputMode>(() =>
    resolveInitialTab(initialOutputMode, hasVariables)
  );
  const [aiTool, setAiTool] = useState<AiToolTarget>(
    () => initialAiTool ?? 'blender-cloud-bpy'
  );
  const [aspectRatio, setAspectRatio] = useState<AspectRatioPreset>('1:1');
  const [applyStyleDna, setApplyStyleDna] = useState<boolean>(() =>
    Boolean(projectStyleDna?.enabled)
  );
  const [criticCategory, setCriticCategory] = useState<CriticDefectCategory>(
    () => initialCriticCategory ?? 'image-2d'
  );
  const [criticSymptoms, setCriticSymptoms] = useState<string[]>([]);
  const [criticNote, setCriticNote] = useState<string>(
    () => initialCriticNote ?? ''
  );
  const [criticErrorLog, setCriticErrorLog] = useState('');
  const [showScorecard, setShowScorecard] = useState(false);
  const [copiedMode, setCopiedMode] = useState<
    'compiled' | 'raw' | 'ai-full' | 'ai-positive' | 'critic' | null
  >(null);

  useEffect(() => {
    setValues(initialValues);
    setLockedKeys([]);
    setTargetModel(initialTargetModel ?? prompt.model);
    setEnableMessyGuard(!builtInGuard);
    setApplyStyleDna(Boolean(projectStyleDna?.enabled));
    setCriticCategory(initialCriticCategory ?? 'image-2d');
    setCriticSymptoms([]);
    setCriticNote(initialCriticNote ?? '');
    setCriticErrorLog('');
    setShowScorecard(false);
    setOutputMode(resolveInitialTab(initialOutputMode, hasVariables));
    if (initialAiTool) {
      setAiTool(initialAiTool);
    }
  }, [
    initialValues,
    initialTargetModel,
    initialOutputMode,
    initialAiTool,
    initialCriticCategory,
    initialCriticNote,
    hasVariables,
    prompt.id,
    prompt.model,
    builtInGuard,
    projectStyleDna?.enabled,
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const effectiveStyleDna = useMemo(
    () => (applyStyleDna && projectStyleDna?.enabled ? projectStyleDna : null),
    [applyStyleDna, projectStyleDna]
  );

  const styleDnaBlock = useMemo(
    () => formatProjectStyleDnaBlock(effectiveStyleDna),
    [effectiveStyleDna]
  );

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
    [
      compiledBase,
      targetModel,
      builtInGuard,
      enableMessyGuard,
      prompt.title,
      prompt.framework,
    ]
  );

  const compiledLlmOutput = useMemo(
    () =>
      styleDnaBlock
        ? `${adapted.adaptedPrompt}\n\n${styleDnaBlock}`
        : adapted.adaptedPrompt,
    [adapted.adaptedPrompt, styleDnaBlock]
  );

  const aiAdapted = useMemo(
    () =>
      adaptPromptForAiTool(
        prompt,
        values,
        aiTool,
        aspectRatio,
        effectiveStyleDna
      ),
    [prompt, values, aiTool, aspectRatio, effectiveStyleDna]
  );

  const criticResult = useMemo(
    () =>
      buildAssetCriticPrompt({
        prompt,
        values,
        category: criticCategory,
        selectedSymptoms: criticSymptoms,
        userNote: criticNote,
        errorLog: criticErrorLog,
        styleDna: effectiveStyleDna,
      }),
    [
      prompt,
      values,
      criticCategory,
      criticSymptoms,
      criticNote,
      criticErrorLog,
      effectiveStyleDna,
    ]
  );

  const qualityReport = useMemo(() => evaluatePromptQuality(prompt), [prompt]);

  const inputLint = useMemo(
    () =>
      lintCompiledPromptInputs({
        variables: variableList,
        values,
        styleDna: effectiveStyleDna,
      }),
    [variableList, values, effectiveStyleDna]
  );

  const llmTokens = useMemo(
    () => estimateTokens(compiledLlmOutput),
    [compiledLlmOutput]
  );
  const aiToolTokens = useMemo(
    () => estimateTokens(aiAdapted.fullCopyText),
    [aiAdapted.fullCopyText]
  );
  const criticTokens = useMemo(
    () => estimateTokens(criticResult.criticPrompt),
    [criticResult.criticPrompt]
  );

  const toggleLockedKey = (key: string) => {
    setLockedKeys((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleApplyFoundParams = (incoming: Record<string, string>) => {
    const lockedSet = new Set(lockedKeys);
    setValues((prev) => {
      const next = Object.create(null) as Record<string, string>;
      Object.assign(next, prev);
      for (const [k, v] of Object.entries(incoming)) {
        if (!lockedSet.has(k)) {
          next[k] = v;
        }
      }
      return next;
    });
  };

  const handleApplyAndContinue = (incoming: Record<string, string>) => {
    handleApplyFoundParams(incoming);
    setOutputMode('llm');
    onNotify?.('Đã áp dụng params & chuyển sang Prompt chính!', {
      variant: 'success',
    });
  };

  const toggleCriticSymptom = (symptom: string) => {
    setCriticSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((item) => item !== symptom)
        : [...prev, symptom]
    );
  };

  const handleCopy = async (
    mode: 'compiled' | 'raw' | 'ai-full' | 'ai-positive' | 'critic'
  ) => {
    const text =
      mode === 'raw'
        ? prompt.content
        : mode === 'ai-positive'
          ? aiAdapted.positivePrompt
          : mode === 'ai-full'
            ? aiAdapted.fullCopyText
            : mode === 'critic'
              ? criticResult.criticPrompt
              : compiledLlmOutput;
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

  const handleDownloadBlenderScript = () => {
    if (!aiAdapted.blenderScript) return;
    const filename =
      aiAdapted.scriptFilename ?? 'promptatlas_blender_cloud.py';
    const blob = new Blob([aiAdapted.blenderScript], {
      type: 'text/x-python;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onCopied(prompt.id);
  };

  const handleDownloadColabNotebook = () => {
    if (!aiAdapted.blenderScript) return;
    const doc = buildSingleAssetColabNotebook({
      prompt,
      values,
      aspectRatio,
      styleDna: effectiveStyleDna,
      blenderScript: aiAdapted.blenderScript,
    });
    const filename = buildColabNotebookFilename(prompt.id);
    const blob = new Blob([serializeColabNotebook(doc)], {
      type: 'application/x-ipynb+json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onCopied(prompt.id);
    onNotify?.(
      `Đã tải Notebook Colab (${filename}) — mở trên Google Colab bấm Runtime → Run all!`,
      { variant: 'success' }
    );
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
        className="glass-panel flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0D16]/95"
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

        {/* Body Split: Left Variable Inspector + Right 4-Tab Workspace */}
        <div className="grid flex-1 overflow-y-auto lg:grid-cols-12">
          {/* Left: Variable Inspector */}
          <div className="border-b border-white/[0.08] p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-200">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Biến số trực tiếp ({variableList.length})</span>
              </div>
              {hasVariables && (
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

            {/* Compact Input Readiness Linter Banner */}
            {hasVariables && (
              <div
                className={`mt-3 rounded-2xl border p-3 text-xs ${
                  inputLint.status === 'conflict'
                    ? 'border-rose-400/40 bg-rose-500/[0.07]'
                    : inputLint.status === 'needs-review'
                      ? 'border-amber-400/35 bg-amber-400/[0.06]'
                      : 'border-emerald-400/30 bg-emerald-500/[0.06]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold ${
                      inputLint.status === 'conflict'
                        ? 'text-rose-200'
                        : inputLint.status === 'needs-review'
                          ? 'text-amber-200'
                          : 'text-emerald-200'
                    }`}
                  >
                    {inputLint.status === 'conflict' ? (
                      <ShieldAlert className="h-3.5 w-3.5 text-rose-300" />
                    ) : inputLint.status === 'needs-review' ? (
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-300" />
                    ) : (
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                    )}
                    <span>
                      {inputLint.status === 'ready'
                        ? `Đầu vào sẵn sàng · ${inputLint.readyScore}/100`
                        : inputLint.status === 'needs-review'
                          ? `Cần rà soát · ${inputLint.readyScore}/100`
                          : `Cảnh báo đầu vào · ${inputLint.readyScore}/100`}
                    </span>
                  </span>

                  {inputLint.issues.length > 0 && outputMode !== 'find-params' && (
                    <button
                      type="button"
                      onClick={() => setOutputMode('find-params')}
                      className="rounded-lg border border-cyan-400/40 bg-cyan-400/15 px-2.5 py-1 text-[10.5px] font-semibold text-cyan-100 transition hover:bg-cyan-400/25"
                    >
                      Mở tab Tìm Params
                    </button>
                  )}
                </div>

                {inputLint.issues.length > 0 && (
                  <ul className="mt-2 space-y-1 text-[11px] leading-snug">
                    {inputLint.issues.slice(0, 3).map((issue) => (
                      <li
                        key={issue.id}
                        className={
                          issue.severity === 'error'
                            ? 'text-rose-200/95'
                            : 'text-amber-100/90'
                        }
                      >
                        • {issue.message}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {!hasVariables ? (
              <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-4 text-xs text-slate-400">
                Prompt này không có biến động{' '}
                <code className="font-mono-code text-amber-300">{'{{var}}'}</code> —
                bạn có thể sao chép và dùng ngay.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {variableList.map((v) => {
                  const currentVal = Object.prototype.hasOwnProperty.call(
                    values,
                    v.key
                  )
                    ? values[v.key]
                    : '';
                  const isLocked = lockedKeys.includes(v.key);
                  const isSampleDefault =
                    v.defaultValue.trim().length > 0 &&
                    currentVal.trim() === v.defaultValue.trim();

                  return (
                    <div key={v.key}>
                      <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-medium text-slate-200">
                        <label
                          htmlFor={`var-${v.key}`}
                          className="min-w-0 truncate"
                        >
                          {v.label}
                        </label>
                        <div className="flex shrink-0 items-center gap-1.5">
                          {isLocked ? (
                            <span className="rounded bg-emerald-400/20 px-1.5 py-0.5 font-mono-code text-[9.5px] text-emerald-200">
                              Đã khóa
                            </span>
                          ) : (
                            isSampleDefault && (
                              <span
                                title="Đang dùng giá trị mẫu mặc định"
                                className="rounded bg-amber-400/15 px-1.5 py-0.5 font-mono-code text-[9.5px] text-amber-300/90"
                              >
                                mẫu
                              </span>
                            )
                          )}
                          <code className="font-mono-code text-[10px] text-amber-300/90">
                            {`{{${v.key}}}`}
                          </code>
                          <button
                            type="button"
                            onClick={() => toggleLockedKey(v.key)}
                            aria-pressed={isLocked}
                            aria-label={
                              isLocked
                                ? `Bỏ khóa biến ${v.key}`
                                : `Khóa biến ${v.key} để không bị ghi đè`
                            }
                            title={
                              isLocked
                                ? 'Đang khóa — Auto-Fill và AI sẽ giữ nguyên biến này'
                                : 'Khóa biến này khi hỏi AI / Auto-Fill'
                            }
                            className={`rounded-md border p-1 transition ${
                              isLocked
                                ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            {isLocked ? (
                              <Lock className="h-3 w-3" />
                            ) : (
                              <Unlock className="h-3 w-3" />
                            )}
                          </button>
                        </div>
                      </div>
                      <textarea
                        id={`var-${v.key}`}
                        rows={2}
                        value={currentVal}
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
                        className={`w-full resize-none rounded-xl border bg-[#06070C] px-3.5 py-2.5 text-xs leading-relaxed text-[#F4F2EC] placeholder:text-slate-600 focus:outline-none ${
                          isLocked
                            ? 'border-emerald-400/40 focus:border-emerald-400/70'
                            : 'border-white/10 focus:border-amber-400/50'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {/* Style DNA Lock Toggle when Global DNA active */}
            {projectStyleDna?.enabled && (
              <div className="mt-4 rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.06] p-3 text-xs">
                <button
                  type="button"
                  onClick={() => setApplyStyleDna((v) => !v)}
                  aria-pressed={applyStyleDna}
                  className="flex w-full items-center justify-between gap-2 text-left"
                >
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-200">
                    <Lock className="h-3.5 w-3.5 text-emerald-300" />
                    <span>Áp dụng Khóa Style DNA ({projectStyleDna.vibeFocus})</span>
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono-code text-[10px] ${
                      applyStyleDna
                        ? 'bg-emerald-400/25 text-emerald-100'
                        : 'bg-white/10 text-slate-400'
                    }`}
                  >
                    {applyStyleDna ? 'BẬT' : 'TẮT'}
                  </span>
                </button>
              </div>
            )}

            {/* Messy-Input Guard Toggle / Indicator */}
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-xs">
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

          {/* Right: 4-Tab Unified Studio Workspace */}
          <div className="flex flex-col p-6 lg:col-span-7">
            <div
              role="tablist"
              aria-label="Không gian làm việc Playground"
              className={`mb-3 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-[#06080F] p-1.5 ${
                hasVariables ? 'sm:grid-cols-4' : 'sm:grid-cols-3'
              }`}
            >
              {hasVariables && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={outputMode === 'find-params'}
                  onClick={() => setOutputMode('find-params')}
                  className={`relative inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all ${
                    outputMode === 'find-params'
                      ? 'border border-cyan-400/55 bg-cyan-400/18 text-cyan-100 shadow-[0_0_16px_-6px_rgba(34,211,238,0.55)]'
                      : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <HelpCircle className="h-3.5 w-3.5 text-cyan-300" />
                  <span>1. Tìm Params</span>
                  {inputLint.issues.length > 0 && outputMode !== 'find-params' && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22D3EE]"
                    />
                  )}
                </button>
              )}

              <button
                type="button"
                role="tab"
                aria-selected={outputMode === 'llm'}
                onClick={() => setOutputMode('llm')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all ${
                  outputMode === 'llm'
                    ? 'border border-amber-400/45 bg-amber-400/15 text-amber-100 shadow-[0_0_16px_-6px_rgba(245,158,11,0.5)]'
                    : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <Cpu className="h-3.5 w-3.5 text-amber-300" />
                <span>{hasVariables ? '2. Prompt Chính' : 'Prompt Chính'}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={outputMode === 'ai-tool'}
                onClick={() => setOutputMode('ai-tool')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all ${
                  outputMode === 'ai-tool'
                    ? 'border border-fuchsia-400/50 bg-fuchsia-500/18 text-fuchsia-100 shadow-[0_0_16px_-6px_rgba(232,121,249,0.55)]'
                    : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5 text-fuchsia-300" />
                <span>{hasVariables ? '3. Công cụ / Colab' : 'Công cụ / Colab'}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={outputMode === 'critic'}
                onClick={() => setOutputMode('critic')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all ${
                  outputMode === 'critic'
                    ? 'border border-rose-400/50 bg-rose-500/18 text-rose-100 shadow-[0_0_16px_-6px_rgba(251,113,133,0.5)]'
                    : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <Wrench className="h-3.5 w-3.5 text-rose-300" />
                <span>{hasVariables ? '4. Sửa lỗi' : 'Sửa lỗi'}</span>
              </button>
            </div>

            {outputMode === 'find-params' && hasVariables ? (
              <ParamFinderTab
                promptId={prompt.id}
                targetTitle={prompt.title}
                targetSummary={prompt.summary}
                targetCategory={prompt.category}
                promptContent={prompt.content}
                variables={variableList}
                styleDna={effectiveStyleDna}
                currentValues={values}
                lockedKeys={lockedKeys}
                initialIdea={initialParamIdea}
                onToggleLockKey={toggleLockedKey}
                onApplyValues={handleApplyFoundParams}
                onApplyAndContinue={handleApplyAndContinue}
                onCopiedHelper={() => onCopied(prompt.id)}
                onNotify={onNotify}
              />
            ) : outputMode === 'ai-tool' ? (
              <AiToolOutputTab
                aiToolTargets={AI_TOOL_TARGETS}
                aiTool={aiTool}
                onSelectAiTool={setAiTool}
                aspectRatio={aspectRatio}
                onSelectAspectRatio={setAspectRatio}
                aiAdapted={aiAdapted}
                tokenCount={aiToolTokens}
                copiedMode={copiedMode}
                onCopy={(m) => handleCopy(m)}
                onDownloadColabNotebook={handleDownloadColabNotebook}
                onDownloadBlenderScript={handleDownloadBlenderScript}
              />
            ) : outputMode === 'critic' ? (
              <CriticOutputTab
                criticCategory={criticCategory}
                onSelectCategory={(cat) => {
                  setCriticCategory(cat);
                  setCriticSymptoms([]);
                }}
                criticSymptoms={criticSymptoms}
                onToggleSymptom={toggleCriticSymptom}
                criticNote={criticNote}
                onChangeNote={setCriticNote}
                criticErrorLog={criticErrorLog}
                onChangeErrorLog={setCriticErrorLog}
                criticPrompt={criticResult.criticPrompt}
                tokenCount={criticTokens}
                copiedMode={copiedMode}
                onCopyCritic={() => handleCopy('critic')}
              />
            ) : (
              <LlmOutputTab
                targetModels={TARGET_MODELS}
                targetModel={targetModel}
                onSelectModel={setTargetModel}
                appliedDirectives={adapted.appliedDirectives}
                compiledOutput={compiledLlmOutput}
                tokenCount={llmTokens}
                copiedMode={copiedMode}
                onCopy={(m) => handleCopy(m)}
              />
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
