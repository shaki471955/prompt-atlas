import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Cpu,
  Download,
  FileCode2,
  Globe,
  Image as ImageIcon,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Terminal,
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
import {
  AI_TOOL_PROFILES,
  ASPECT_RATIO_PRESETS,
  adaptPromptForAiTool,
} from '../utils/aiToolAdapter';
import {
  CRITIC_DEFECT_PROFILES,
  buildAssetCriticPrompt,
} from '../utils/assetCriticBuilder';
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
import { ParamFinderDrawer } from './ParamFinderDrawer';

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
  initialOpenParamFinder?: boolean;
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
  initialOpenParamFinder,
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

  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [lockedKeys, setLockedKeys] = useState<string[]>([]);
  const [paramFinderTrigger, setParamFinderTrigger] = useState(0);
  const [targetModel, setTargetModel] = useState<TargetModel>(
    initialTargetModel ?? prompt.model
  );
  const [enableMessyGuard, setEnableMessyGuard] = useState<boolean>(
    () => !builtInGuard
  );
  const [outputMode, setOutputMode] = useState<PlaygroundOutputMode>(
    () => initialOutputMode ?? 'llm'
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
    setOutputMode(initialOutputMode ?? 'llm');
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
    [compiledBase, targetModel, builtInGuard, enableMessyGuard, prompt.title, prompt.framework]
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

  const activeOutputText =
    outputMode === 'ai-tool'
      ? aiAdapted.fullCopyText
      : outputMode === 'critic'
        ? criticResult.criticPrompt
        : compiledLlmOutput;

  const tokenCount = useMemo(
    () => estimateTokens(activeOutputText),
    [activeOutputText]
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

            {variableList.length > 0 && (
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

                  {inputLint.issues.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setParamFinderTrigger((k) => k + 1)}
                      className="rounded-lg border border-cyan-400/40 bg-cyan-400/15 px-2.5 py-1 text-[10.5px] font-semibold text-cyan-100 transition hover:bg-cyan-400/25"
                    >
                      Nhờ AI hỏi chốt Params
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

            {variableList.length > 0 && (
              <ParamFinderDrawer
                promptId={prompt.id}
                targetTitle={prompt.title}
                targetSummary={prompt.summary}
                targetCategory={prompt.category}
                promptContent={prompt.content}
                variables={variableList}
                styleDna={effectiveStyleDna}
                currentValues={values}
                lockedKeys={lockedKeys}
                defaultOpen={Boolean(initialOpenParamFinder)}
                openTriggerKey={paramFinderTrigger}
                initialIdea={initialParamIdea}
                onApplyValues={handleApplyFoundParams}
                onCopiedHelper={() => onCopied(prompt.id)}
              />
            )}

            {variableList.length === 0 ? (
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
                        <label htmlFor={`var-${v.key}`} className="min-w-0 truncate">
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

          {/* Right: Output Mode Switcher + Multi-Model / AI Image & 3D Adapter + Live Output */}
          <div className="flex flex-col p-6 lg:col-span-7">
            {/* Output Mode Toggle */}
            <div
              role="tablist"
              aria-label="Chế độ đầu ra Playground"
              className="mb-3 grid grid-cols-1 gap-2 rounded-2xl border border-white/10 bg-[#06080F] p-1.5 sm:grid-cols-3"
            >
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
                <span>Chat LLM (5 mô hình)</span>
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
                <span>Cloud &amp; Script (2 T.Phái)</span>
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
                <span>Sửa lỗi &amp; Tinh chỉnh (Critic)</span>
              </button>
            </div>

            {outputMode === 'llm' ? (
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
            ) : outputMode === 'ai-tool' ? (
              <div className="mb-3 rounded-2xl border border-fuchsia-400/25 bg-[#0A0C16]/95 p-3.5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-200">
                      <Terminal className="h-3.5 w-3.5 text-emerald-300" />
                      <span>Trường phái 1 · Free/Cloud Code:</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {AI_TOOL_TARGETS.filter(
                        (toolId) =>
                          AI_TOOL_PROFILES[toolId].track === 'free-cloud-code'
                      ).map((toolId) => {
                        const profile = AI_TOOL_PROFILES[toolId];
                        const active = aiTool === toolId;
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() => setAiTool(toolId)}
                            aria-pressed={active}
                            className={`rounded-lg border px-2.5 py-1 font-mono-code text-[11px] transition-all ${
                              active
                                ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
                                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            {profile.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-fuchsia-200">
                      <Globe className="h-3.5 w-3.5 text-fuchsia-300" />
                      <span>Trường phái 2 · Plugin Web Ngoài:</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {AI_TOOL_TARGETS.filter(
                        (toolId) =>
                          AI_TOOL_PROFILES[toolId].track === 'external-web-plugins'
                      ).map((toolId) => {
                        const profile = AI_TOOL_PROFILES[toolId];
                        const active = aiTool === toolId;
                        return (
                          <button
                            key={toolId}
                            type="button"
                            onClick={() => setAiTool(toolId)}
                            aria-pressed={active}
                            className={`rounded-lg border px-2.5 py-1 font-mono-code text-[11px] transition-all ${
                              active
                                ? 'border-fuchsia-400/60 bg-fuchsia-500/20 text-fuchsia-100'
                                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            {profile.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5">
                  <span className="font-mono-code text-[11px] text-slate-400">
                    Tỷ lệ khung hình / Render:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {ASPECT_RATIO_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setAspectRatio(preset.id)}
                        aria-pressed={aspectRatio === preset.id}
                        title={preset.label}
                        className={`rounded-lg border px-2 py-0.5 font-mono-code text-[11px] transition-all ${
                          aspectRatio === preset.id
                            ? 'border-cyan-400/60 bg-cyan-400/18 text-cyan-100'
                            : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {preset.id}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono-code text-[10px] text-amber-200">
                    Vibe: {aiAdapted.vibeDetected}
                  </span>
                  <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono-code text-[10px] text-cyan-200">
                    {aiAdapted.tool.badge}
                  </span>
                </div>
                {aiTool === 'blender-cloud-bpy' && (
                  <p className="mt-2 rounded-lg border border-emerald-400/25 bg-emerald-500/[0.06] px-2.5 py-1.5 text-[11px] text-emerald-100/90">
                    Không cần cài Blender hay GPU Local: bấm{' '}
                    <strong className="text-emerald-200">
                      Tải Colab (.ipynb)
                    </strong>{' '}
                    bên dưới → mở Google Colab → <code className="font-mono-code">Run All</code>{' '}
                    để tự xuất <code className="font-mono-code">.glb</code> + ảnh kiểm lỗi 4 góc.
                  </p>
                )}
              </div>
            ) : (
              <div className="mb-3 rounded-2xl border border-rose-400/25 bg-[#100A10]/95 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-rose-200">
                    <Wrench className="h-3.5 w-3.5 text-rose-300" />
                    <span>Loại lỗi đang gặp (Critic &amp; Repair):</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      Object.keys(CRITIC_DEFECT_PROFILES) as CriticDefectCategory[]
                    ).map((catKey) => {
                      const cat = CRITIC_DEFECT_PROFILES[catKey];
                      const active = criticCategory === catKey;
                      return (
                        <button
                          key={catKey}
                          type="button"
                          onClick={() => {
                            setCriticCategory(catKey);
                            setCriticSymptoms([]);
                          }}
                          aria-pressed={active}
                          className={`rounded-lg border px-2.5 py-1 font-mono-code text-[11px] transition-all ${
                            active
                              ? 'border-rose-400/60 bg-rose-500/20 text-rose-100'
                              : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {cat.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="mt-2 text-[11px] text-slate-300">
                  {CRITIC_DEFECT_PROFILES[criticCategory].description}
                </p>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {CRITIC_DEFECT_PROFILES[criticCategory].symptoms.map(
                    (symptom) => {
                      const picked = criticSymptoms.includes(symptom);
                      return (
                        <button
                          key={symptom}
                          type="button"
                          onClick={() => toggleCriticSymptom(symptom)}
                          aria-pressed={picked}
                          className={`rounded-lg border px-2.5 py-1 text-left text-[11px] transition-all ${
                            picked
                              ? 'border-amber-400/60 bg-amber-400/18 text-amber-100'
                              : 'border-white/10 bg-black/30 text-slate-300 hover:border-white/25'
                          }`}
                        >
                          {picked ? '✓ ' : '+ '}
                          {symptom}
                        </button>
                      );
                    }
                  )}
                </div>

                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  <textarea
                    rows={2}
                    value={criticNote}
                    onChange={(e) => setCriticNote(e.target.value)}
                    placeholder="Ghi chú thêm (VD: tay cầm rìu dính vào giáp ngực, cần tách riêng)..."
                    aria-label="Mô tả điểm lỗi cần sửa"
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#05060B] px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-rose-400/50 focus:outline-none"
                  />
                  {CRITIC_DEFECT_PROFILES[criticCategory].needsLogInput && (
                    <textarea
                      rows={2}
                      value={criticErrorLog}
                      onChange={(e) => setCriticErrorLog(e.target.value)}
                      placeholder={
                        CRITIC_DEFECT_PROFILES[criticCategory].logPlaceholder
                      }
                      aria-label="Dán log lỗi Traceback hoặc Console"
                      className="w-full resize-none rounded-xl border border-white/10 bg-[#05060B] px-3 py-2 font-mono-code text-[11px] text-rose-100 placeholder-slate-500 focus:border-rose-400/50 focus:outline-none"
                    />
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <FileCode2 className="h-3.5 w-3.5 text-cyan-300" />
                <span>
                  {outputMode === 'ai-tool'
                    ? `Preset ${aiAdapted.tool.shortLabel} (${aiAdapted.aspectRatio.id})`
                    : outputMode === 'critic'
                      ? `Chẩn đoán & Sửa lỗi (${CRITIC_DEFECT_PROFILES[criticCategory].shortLabel})`
                      : `Prompt đã biên dịch (${targetModel})`}
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono-code text-[11px] text-slate-400">
                <span>
                  {activeOutputText.length.toLocaleString('vi-VN')} ký tự
                </span>
                <span className="text-cyan-300">~{tokenCount} tokens</span>
              </div>
            </div>

            <div className="mt-3 flex-1 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-[#05060A] p-4 font-mono-code text-xs leading-relaxed text-slate-200">
              {activeOutputText}
            </div>

            {outputMode === 'llm' ? (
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
            ) : outputMode === 'ai-tool' ? (
              <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
                {aiAdapted.blenderScript && (
                  <>
                    <button
                      type="button"
                      onClick={handleDownloadColabNotebook}
                      className="flex items-center gap-1.5 rounded-xl border border-cyan-400/45 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 px-4 py-2.5 text-xs font-semibold text-emerald-100 transition-all hover:brightness-110"
                    >
                      <Download className="h-4 w-4 text-cyan-300" />
                      <span>Tải Colab (.ipynb)</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadBlenderScript}
                      className="flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-100 transition-all hover:bg-emerald-500/25"
                    >
                      <Download className="h-4 w-4" />
                      <span>Tải script .py</span>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => handleCopy('ai-positive')}
                  className="flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/12 px-4 py-2.5 text-xs font-semibold text-cyan-100 transition-all hover:bg-cyan-400/22"
                >
                  {copiedMode === 'ai-positive' ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span className="text-emerald-300">Đã chép Positive!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Chỉ chép Prompt Positive</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('ai-full')}
                  className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-fuchsia-400 to-amber-400 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_10px_28px_-8px_rgba(232,121,249,0.65)] transition-all hover:brightness-110"
                >
                  {copiedMode === 'ai-full' ? (
                    <>
                      <Check className="h-4 w-4 stroke-[2.5]" />
                      <span>Đã chép Preset {aiAdapted.tool.shortLabel}!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 stroke-[2.2]" />
                      <span>Chép Toàn bộ Preset ({aiAdapted.tool.shortLabel})</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopy('critic')}
                  className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-400 to-amber-400 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_10px_28px_-8px_rgba(251,113,133,0.55)] transition-all hover:brightness-110"
                >
                  {copiedMode === 'critic' ? (
                    <>
                      <Check className="h-4 w-4 stroke-[2.5]" />
                      <span>Đã chép Prompt Sửa Lỗi!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 stroke-[2.2]" />
                      <span>Chép Prompt Sửa Lỗi</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
