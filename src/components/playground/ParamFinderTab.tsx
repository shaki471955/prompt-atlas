import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ClipboardPaste,
  Copy,
  HelpCircle,
  Lock,
  RotateCcw,
  Save,
  Sparkles,
  Unlock,
  Wand2,
  X,
} from 'lucide-react';
import type {
  ParamFinderMode,
  ParamSnapshot,
  ParamVariableDescriptor,
  ProjectStyleDna,
  PromptCategory,
} from '../../types/prompt';
import {
  buildMissingParamsFollowupPrompt,
  buildParamFinderPrompt,
  computeParamDiff,
  getQuickPresetsForVariables,
  parseAiParamsResponse,
  type ParamDiffSummary,
} from '../../utils/paramFinder';
import { estimateTokens } from '../../utils/promptParser';
import {
  loadParamSnapshots,
  saveParamSnapshots,
  type StorageLike,
} from '../../utils/storageMigration';

interface ParamFinderTabProps {
  promptId: string;
  targetTitle: string;
  targetSummary: string;
  targetCategory: PromptCategory;
  promptContent: string;
  variables: readonly ParamVariableDescriptor[];
  styleDna: ProjectStyleDna | null;
  currentValues: Record<string, string>;
  lockedKeys: readonly string[];
  initialIdea?: string;
  onToggleLockKey: (key: string) => void;
  onApplyValues: (values: Record<string, string>) => void;
  onApplyAndContinue: (values: Record<string, string>) => void;
  onCopiedHelper: () => void;
  onNotify?: (
    message: string,
    options?: { variant?: 'success' | 'info' | 'error' }
  ) => void;
}

interface PendingDiffState {
  diff: ParamDiffSummary;
  missingKeys: string[];
  acceptedValues: Record<string, string>;
}

function getBrowserStorage(): StorageLike | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function ParamFinderTab({
  promptId,
  targetTitle,
  targetSummary,
  targetCategory,
  promptContent,
  variables,
  styleDna,
  currentValues,
  lockedKeys,
  initialIdea = '',
  onToggleLockKey,
  onApplyValues,
  onApplyAndContinue,
  onCopiedHelper,
  onNotify,
}: ParamFinderTabProps) {
  const [userIdea, setUserIdea] = useState<string>(() => initialIdea);
  const [mode, setMode] = useState<ParamFinderMode>('clarify-interview');
  const [showAllInOneJsonStep, setShowAllInOneJsonStep] = useState(false);
  const [copiedHelper, setCopiedHelper] = useState(false);
  const [copiedFollowup, setCopiedFollowup] = useState(false);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [pastedAiJson, setPastedAiJson] = useState('');
  const [pendingDiff, setPendingDiff] = useState<PendingDiffState | null>(null);
  const [missingKeysAfterParse, setMissingKeysAfterParse] = useState<string[]>(
    []
  );
  const [acceptedMapForFollowup, setAcceptedMapForFollowup] = useState<
    Record<string, string>
  >({});
  const [undoSnapshot, setUndoSnapshot] = useState<Record<string, string> | null>(
    null
  );
  const [parseFeedback, setParseFeedback] = useState<{
    variant: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  const [allSnapshots, setAllSnapshots] = useState<ParamSnapshot[]>(() =>
    loadParamSnapshots(getBrowserStorage())
  );
  const [snapshotName, setSnapshotName] = useState('');

  useEffect(() => {
    setUserIdea(initialIdea);
    setPendingDiff(null);
    setMissingKeysAfterParse([]);
    setAcceptedMapForFollowup({});
    setUndoSnapshot(null);
    setParseFeedback(null);
    setPastedAiJson('');
    setShowAllInOneJsonStep(false);
  }, [initialIdea, promptId]);

  const promptSnapshots = useMemo(
    () => allSnapshots.filter((item) => item.promptId === promptId),
    [allSnapshots, promptId]
  );

  const quickPresets = useMemo(
    () => getQuickPresetsForVariables(variables, targetTitle, targetCategory),
    [variables, targetTitle, targetCategory]
  );

  const helperPrompt = useMemo(
    () =>
      buildParamFinderPrompt({
        targetTitle,
        targetSummary,
        targetCategory,
        promptContent,
        variables,
        userIdea,
        mode,
        styleDna,
        currentValues,
        lockedKeys,
      }),
    [
      targetTitle,
      targetSummary,
      targetCategory,
      promptContent,
      variables,
      userIdea,
      mode,
      styleDna,
      currentValues,
      lockedKeys,
    ]
  );

  const helperTokens = useMemo(
    () => estimateTokens(helperPrompt),
    [helperPrompt]
  );

  const missingVariables = useMemo(() => {
    const missingSet = new Set(missingKeysAfterParse);
    return variables.filter((v) => missingSet.has(v.key));
  }, [missingKeysAfterParse, variables]);

  const followupPrompt = useMemo(
    () =>
      buildMissingParamsFollowupPrompt({
        targetTitle,
        missingVariables,
        existingValues: acceptedMapForFollowup,
      }),
    [targetTitle, missingVariables, acceptedMapForFollowup]
  );

  const copyText = async (text: string) => {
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
  };

  const captureUndoForKeys = (keys: readonly string[]) => {
    const snap = Object.create(null) as Record<string, string>;
    for (const k of keys) {
      snap[k] = Object.prototype.hasOwnProperty.call(currentValues, k)
        ? currentValues[k]
        : '';
    }
    setUndoSnapshot(snap);
  };

  const applyWithLockGuard = (incoming: Record<string, string>) => {
    const diff = computeParamDiff(
      variables,
      currentValues,
      incoming,
      lockedKeys
    );
    if (Object.keys(diff.applicable).length === 0) {
      return { appliedCount: 0, skippedLocked: diff.skippedLockedKeys.length };
    }
    captureUndoForKeys(Object.keys(diff.applicable));
    onApplyValues(diff.applicable);
    return {
      appliedCount: diff.changes.length || Object.keys(diff.applicable).length,
      skippedLocked: diff.skippedLockedKeys.length,
    };
  };

  const handleCopyHelper = async () => {
    await copyText(helperPrompt);
    setCopiedHelper(true);
    onCopiedHelper();
    onNotify?.(
      mode === 'all-in-one'
        ? 'Đã chép Prompt All-in-One — dán vào AI, trả lời 1 lượt là chạy luôn!'
        : 'Đã chép Prompt Hỏi Chốt Params — dán sang ChatGPT/Claude/Gemini!',
      { variant: 'success' }
    );
    window.setTimeout(() => setCopiedHelper(false), 1800);
  };

  const handleCopyFollowup = async () => {
    if (!followupPrompt) return;
    await copyText(followupPrompt);
    setCopiedFollowup(true);
    onNotify?.('Đã chép câu nhắc AI điền nốt các biến thiếu!', {
      variant: 'success',
    });
    window.setTimeout(() => setCopiedFollowup(false), 1800);
  };

  const handleApplyPreset = (
    presetId: string,
    values: Record<string, string>
  ) => {
    const { appliedCount, skippedLocked } = applyWithLockGuard(values);
    setPendingDiff(null);
    setMissingKeysAfterParse([]);
    setActivePresetId(presetId);
    setParseFeedback({
      variant: appliedCount > 0 ? 'success' : 'info',
      message:
        appliedCount > 0
          ? `Đã nạp preset mẫu cho ${appliedCount}/${variables.length} biến${skippedLocked > 0 ? ` (giữ ${skippedLocked} biến khóa)` : ''}.`
          : 'Không có thay đổi vì toàn bộ biến phù hợp đã bị khóa.',
    });
    window.setTimeout(() => setActivePresetId(null), 1600);
  };

  const inspectParsedParamsText = (rawText: string) => {
    const expectedKeys = variables.map((v) => v.key);
    const result = parseAiParamsResponse(rawText, expectedKeys);
    if (!result.ok) {
      setPendingDiff(null);
      setMissingKeysAfterParse([]);
      setParseFeedback({
        variant: 'error',
        message: result.error ?? 'Không đọc được JSON từ phản hồi AI.',
      });
      return;
    }

    const diff = computeParamDiff(
      variables,
      currentValues,
      result.values,
      lockedKeys
    );

    const openMissing = result.missingKeys.filter(
      (k) => !lockedKeys.includes(k)
    );
    setMissingKeysAfterParse(openMissing);
    setAcceptedMapForFollowup(result.values);

    if (diff.changes.length === 0) {
      setPendingDiff(null);
      setParseFeedback({
        variant: 'info',
        message:
          diff.skippedLockedKeys.length > 0
            ? `Giá trị khớp hiện tại hoặc đang bị khóa (${diff.skippedLockedKeys.length} biến khóa được giữ nguyên).`
            : 'Các giá trị AI trả về giống hệt giá trị đang điền.',
      });
      return;
    }

    setPendingDiff({
      diff,
      missingKeys: openMissing,
      acceptedValues: result.values,
    });
    setParseFeedback({
      variant: 'info',
      message: `Tìm thấy ${diff.changes.length} biến sẽ cập nhật — xem Diff bên dưới rồi bấm Áp dụng.`,
    });
  };

  const handlePasteFromClipboard = async () => {
    if (
      typeof navigator === 'undefined' ||
      !navigator.clipboard ||
      typeof navigator.clipboard.readText !== 'function'
    ) {
      setParseFeedback({
        variant: 'error',
        message:
          'Trình duyệt không hỗ trợ đọc Clipboard tự động — hãy Ctrl+V vào ô bên dưới.',
      });
      return;
    }
    try {
      const clipText = await navigator.clipboard.readText();
      if (!clipText.trim()) {
        setParseFeedback({
          variant: 'error',
          message:
            'Clipboard đang trống — hãy copy JSON từ câu trả lời AI trước.',
        });
        return;
      }
      setPastedAiJson(clipText);
      inspectParsedParamsText(clipText);
    } catch {
      setParseFeedback({
        variant: 'error',
        message:
          'Chưa được cấp quyền đọc Clipboard — hãy Ctrl+V vào ô bên dưới rồi bấm Kiểm tra Diff.',
      });
    }
  };

  const handleApplyDiff = (continueToMain: boolean) => {
    if (!pendingDiff) return;
    const { diff, missingKeys } = pendingDiff;
    captureUndoForKeys(Object.keys(diff.applicable));
    if (continueToMain) {
      onApplyAndContinue(diff.applicable);
    } else {
      onApplyValues(diff.applicable);
    }
    setPendingDiff(null);
    const missingHint =
      missingKeys.length > 0 ? ` (Còn thiếu: ${missingKeys.join(', ')})` : '';
    const lockHint =
      diff.skippedLockedKeys.length > 0
        ? ` · giữ ${diff.skippedLockedKeys.length} biến khóa`
        : '';
    setParseFeedback({
      variant: 'success',
      message: `Đã cập nhật ${diff.changes.length} biến số${lockHint}.${missingHint}`,
    });
  };

  const handleUndoApply = () => {
    if (!undoSnapshot) return;
    onApplyValues(undoSnapshot);
    setUndoSnapshot(null);
    setParseFeedback({
      variant: 'info',
      message: 'Đã hoàn tác về giá trị trước khi áp dụng.',
    });
  };

  const handleSaveSnapshot = () => {
    const cleanName =
      snapshotName.trim().slice(0, 60) ||
      `Bộ #${promptSnapshots.length + 1} (${new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })})`;

    const cleanValues = Object.create(null) as Record<string, string>;
    for (const v of variables) {
      cleanValues[v.key] = Object.prototype.hasOwnProperty.call(
        currentValues,
        v.key
      )
        ? currentValues[v.key]
        : '';
    }

    const nextEntry: ParamSnapshot = {
      id: `snap-${Date.now().toString(36)}`,
      promptId,
      name: cleanName,
      values: cleanValues,
      createdAt: new Date().toISOString(),
    };
    const nextList = [nextEntry, ...allSnapshots].slice(0, 60);
    setAllSnapshots(nextList);
    saveParamSnapshots(getBrowserStorage(), nextList);
    setSnapshotName('');
    setParseFeedback({
      variant: 'success',
      message: `Đã lưu bộ param "${cleanName}" cho lần dùng sau.`,
    });
  };

  const handleApplySnapshot = (snap: ParamSnapshot) => {
    const { appliedCount, skippedLocked } = applyWithLockGuard(snap.values);
    setPendingDiff(null);
    setMissingKeysAfterParse([]);
    setParseFeedback({
      variant: appliedCount > 0 ? 'success' : 'info',
      message: `Đã nạp "${snap.name}" (${appliedCount} biến${skippedLocked > 0 ? `, giữ ${skippedLocked} biến khóa` : ''}).`,
    });
  };

  const handleDeleteSnapshot = (snapId: string) => {
    const nextList = allSnapshots.filter((item) => item.id !== snapId);
    setAllSnapshots(nextList);
    saveParamSnapshots(getBrowserStorage(), nextList);
  };

  const modeHelperDesc =
    mode === 'clarify-interview'
      ? 'AI tự động bóc tách mọi giả định ngầm, đặt câu hỏi A (Khuyên dùng)/B/C có trade-off rõ ràng rồi xuất 1 block JSON sạch để dán lại.'
      : mode === 'all-in-one'
        ? '1 prompt tự chứa toàn phần: Lượt 1 AI hỏi chốt giả định, bạn trả lời xong là AI tự lắp biến & chạy luôn Prompt Chính ngay trong cùng cuộc chat.'
        : 'AI tự chọn bộ thông số tối ưu kèm bảng giả định [GIẢ ĐỊNH] và xuất thẳng block JSON.';

  return (
    <div className="flex flex-1 flex-col gap-3 text-xs">
      {/* Mode switcher + Idea + Scope pills */}
      <div className="rounded-2xl border border-cyan-400/25 bg-[#070B14]/95 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-100">
            <HelpCircle className="h-3.5 w-3.5 text-cyan-300" />
            <span>Bước 1 · Tạo Prompt Hỏi Chốt Giả Định &amp; Params</span>
          </span>
          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setMode('clarify-interview')}
              aria-pressed={mode === 'clarify-interview'}
              className={`rounded-lg border px-2.5 py-1 font-mono-code text-[10.5px] transition ${
                mode === 'clarify-interview'
                  ? 'border-fuchsia-400/60 bg-fuchsia-500/20 text-fuchsia-100'
                  : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              Hỏi chốt giả định → JSON
            </button>
            <button
              type="button"
              onClick={() => setMode('all-in-one')}
              aria-pressed={mode === 'all-in-one'}
              className={`rounded-lg border px-2.5 py-1 font-mono-code text-[10.5px] transition ${
                mode === 'all-in-one'
                  ? 'border-amber-400/60 bg-amber-400/20 text-amber-100'
                  : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              1-Chat: Hỏi xong chạy luôn
            </button>
            <button
              type="button"
              onClick={() => setMode('quick-json')}
              aria-pressed={mode === 'quick-json'}
              className={`rounded-lg border px-2.5 py-1 font-mono-code text-[10.5px] transition ${
                mode === 'quick-json'
                  ? 'border-cyan-400/55 bg-cyan-400/18 text-cyan-100'
                  : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              1 phát ra JSON
            </button>
          </div>
        </div>

        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
          {modeHelperDesc}
        </p>

        {/* Interactive variable scope lock pills */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
            Phạm vi biến ({variables.length}):
          </span>
          {variables.map((v) => {
            const isLocked = lockedKeys.includes(v.key);
            return (
              <button
                key={v.key}
                type="button"
                onClick={() => onToggleLockKey(v.key)}
                aria-pressed={isLocked}
                title={
                  isLocked
                    ? `Biến {{${v.key}}} đang khóa — bấm để mở cho AI hỏi/điền`
                    : `AI sẽ hỏi & điền {{${v.key}}} — bấm để khóa giữ giá trị hiện tại`
                }
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono-code text-[10px] transition ${
                  isLocked
                    ? 'border-emerald-400/50 bg-emerald-500/18 text-emerald-100'
                    : 'border-white/12 bg-white/[0.03] text-slate-300 hover:border-cyan-400/45 hover:text-cyan-100'
                }`}
              >
                {isLocked ? (
                  <Lock className="h-2.5 w-2.5 text-emerald-300" />
                ) : (
                  <Unlock className="h-2.5 w-2.5 text-slate-400" />
                )}
                <span>{v.key}</span>
              </button>
            );
          })}
        </div>

        <textarea
          rows={2}
          value={userIdea}
          onChange={(e) => setUserIdea(e.target.value)}
          placeholder="Nhập mô tả sơ sài ý muốn của bạn (VD: muốn tạo boss quỷ băng cầm rìu đá cho map hầm ngục, dùng Godot 4 máy yếu)..."
          aria-label="Ý tưởng thô để AI hỏi chốt params"
          className="mt-2.5 w-full resize-none rounded-xl border border-white/12 bg-[#04060C] px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-400/55 focus:outline-none"
        />

        {quickPresets.length > 0 && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-500">
              Preset 1-Click:
            </span>
            {quickPresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset.id, preset.values)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[10.5px] font-medium transition ${
                  activePresetId === preset.id
                    ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
                    : 'border-white/12 bg-[#04060C] text-slate-300 hover:border-amber-400/45 hover:text-amber-100'
                }`}
              >
                <Sparkles className="h-2.5 w-2.5 text-amber-300" />
                <span>{preset.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Spacious live helper prompt preview */}
        <div className="mt-2.5 flex items-center justify-between text-[10.5px] font-mono-code text-slate-400">
          <span>
            Prompt Hỏi Params ({helperPrompt.length.toLocaleString('vi-VN')} ký tự · ~
            <span className="text-cyan-300">{helperTokens}</span> tokens)
          </span>
          <button
            type="button"
            onClick={handleCopyHelper}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-400 px-3.5 py-1.5 font-sans text-xs font-semibold text-slate-950 shadow-[0_8px_24px_-8px_rgba(34,211,238,0.65)] transition hover:brightness-110"
          >
            {copiedHelper ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>Đã chép Prompt!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 stroke-[2.2]" />
                <span>
                  {mode === 'all-in-one'
                    ? 'Chép Prompt All-in-One'
                    : 'Chép Prompt Hỏi Params'}
                </span>
              </>
            )}
          </button>
        </div>

        <pre className="mt-2 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#040509] p-3 font-mono-code text-[11px] leading-relaxed text-slate-200">
          {helperPrompt}
        </pre>
      </div>

      {/* Step 2: Paste JSON + Missing-Key Recovery + Diff Preview */}
      {mode === 'all-in-one' && !showAllInOneJsonStep ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-400/25 bg-amber-500/[0.06] px-3.5 py-2.5 text-[11.5px] text-amber-100">
          <span>
            <strong>Chế độ 1-Chat All-in-One:</strong> dán prompt trên vào AI, trả lời 1 lượt các câu hỏi A/B/C là AI tự điền &amp; thực thi luôn prompt chính.
          </span>
          <button
            type="button"
            onClick={() => setShowAllInOneJsonStep(true)}
            className="font-mono-code text-[11px] text-cyan-300 underline hover:text-cyan-200"
          >
            Vẫn muốn dán JSON
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-white/12 bg-[#070911]/95 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={`tab-autofill-${promptId.slice(0, 16)}`}
              className="font-semibold text-emerald-200"
            >
              Bước 2 · Dán kết quả JSON từ AI → Xem Diff &amp; Chuyển sang Prompt Chính
            </label>
            <button
              type="button"
              onClick={handlePasteFromClipboard}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-100 transition hover:bg-emerald-500/25"
            >
              <ClipboardPaste className="h-3.5 w-3.5" />
              <span>Dán từ Clipboard</span>
            </button>
          </div>

          <textarea
            id={`tab-autofill-${promptId.slice(0, 16)}`}
            rows={2}
            value={pastedAiJson}
            onChange={(e) => setPastedAiJson(e.target.value)}
            placeholder='Dán câu trả lời từ AI có chứa ```json { ... } ``` vào đây...'
            className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#04050A] px-3 py-2 font-mono-code text-[11px] text-slate-100 placeholder-slate-500 focus:border-emerald-400/50 focus:outline-none"
          />

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {parseFeedback ? (
                <span
                  className={`text-[11px] font-medium ${
                    parseFeedback.variant === 'success'
                      ? 'text-emerald-300'
                      : parseFeedback.variant === 'error'
                        ? 'text-rose-300'
                        : 'text-cyan-200'
                  }`}
                >
                  {parseFeedback.message}
                </span>
              ) : (
                <span className="text-[11px] text-slate-500">
                  Hỗ trợ đọc JSON bọc trong Markdown hoặc text giải thích.
                </span>
              )}
              {undoSnapshot && (
                <button
                  type="button"
                  onClick={handleUndoApply}
                  className="inline-flex items-center gap-1 rounded-md border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 text-[10.5px] font-medium text-amber-200 hover:bg-amber-400/20"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Hoàn tác</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => inspectParsedParamsText(pastedAiJson)}
              disabled={!pastedAiJson.trim()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/45 bg-emerald-500/20 px-3 py-1.5 text-[11px] font-semibold text-emerald-100 transition hover:bg-emerald-500/30 disabled:opacity-45"
            >
              <Wand2 className="h-3.5 w-3.5" />
              <span>Kiểm tra Diff</span>
            </button>
          </div>

          {/* Missing-key recovery callout */}
          {missingVariables.length > 0 && followupPrompt && (
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400/35 bg-amber-400/[0.08] px-3 py-2 text-[11px] text-amber-100">
              <div className="flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                <span>
                  Còn thiếu {missingVariables.length} biến:{' '}
                  <code className="font-mono-code text-amber-200">
                    {missingVariables.map((v) => v.key).join(', ')}
                  </code>
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyFollowup}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-400/45 bg-amber-400/18 px-2.5 py-1 font-semibold text-amber-100 transition hover:bg-amber-400/28"
              >
                {copiedFollowup ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-300" />
                    <span>Đã chép câu nhắc!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>
                      Chép câu nhắc AI điền nốt {missingVariables.length} biến thiếu
                    </span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Diff preview before apply */}
          {pendingDiff && (
            <div className="mt-3 rounded-xl border border-emerald-400/35 bg-emerald-500/[0.06] p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-[10.5px] font-semibold text-emerald-200">
                  XEM TRƯỚC THAY ĐỔI ({pendingDiff.diff.changes.length} biến)
                </span>
                {pendingDiff.diff.skippedLockedKeys.length > 0 && (
                  <span className="font-mono-code text-[10px] text-amber-200">
                    Giữ nguyên {pendingDiff.diff.skippedLockedKeys.length} biến khóa
                  </span>
                )}
              </div>
              <div className="mt-2 max-h-40 space-y-1.5 overflow-y-auto pr-1">
                {pendingDiff.diff.changes.map((entry) => (
                  <div
                    key={entry.key}
                    className="rounded-lg border border-white/10 bg-[#04060D] p-2 text-[10.5px]"
                  >
                    <div className="font-mono-code font-semibold text-amber-200">
                      {`{{${entry.key}}}`}{' '}
                      <span className="font-sans font-normal text-slate-400">
                        · {entry.label}
                      </span>
                    </div>
                    {entry.before && (
                      <div className="mt-0.5 line-clamp-1 text-rose-300/80 line-through">
                        Cũ: {entry.before}
                      </div>
                    )}
                    <div className="mt-0.5 line-clamp-2 text-emerald-200">
                      Mới: {entry.after}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPendingDiff(null)}
                  className="rounded-lg border border-white/15 px-2.5 py-1.5 text-[11px] text-slate-300 hover:bg-white/[0.06]"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyDiff(false)}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/45 bg-emerald-500/20 px-3 py-1.5 text-[11px] font-semibold text-emerald-100 hover:bg-emerald-500/30"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Chỉ áp dụng</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyDiff(true)}
                  className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-3.5 py-1.5 text-[11px] font-semibold text-slate-950 hover:brightness-110"
                >
                  <span>Áp dụng &amp; sang Prompt chính</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Saved Param Snapshots */}
      <div className="rounded-2xl border border-white/10 bg-[#060912]/80 p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <input
            type="text"
            value={snapshotName}
            onChange={(e) => setSnapshotName(e.target.value)}
            placeholder="Đặt tên bộ param hiện tại để lưu lại..."
            aria-label="Tên bộ param đã lưu"
            className="min-w-[180px] flex-1 rounded-xl border border-white/10 bg-[#04050A] px-3 py-1.5 text-[11px] text-slate-100 placeholder-slate-500 focus:border-amber-400/50 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleSaveSnapshot}
            className="inline-flex items-center gap-1 rounded-xl border border-amber-400/35 bg-amber-400/12 px-3 py-1.5 text-[11px] font-medium text-amber-100 transition hover:bg-amber-400/22"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Lưu bộ param</span>
          </button>
        </div>
        {promptSnapshots.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {promptSnapshots.map((snap) => (
              <div
                key={snap.id}
                className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] pl-2.5 pr-1 py-0.5 text-[10.5px] text-slate-200"
              >
                <button
                  type="button"
                  onClick={() => handleApplySnapshot(snap)}
                  className="hover:text-amber-200"
                  title="Nạp bộ param đã lưu này"
                >
                  {snap.name}
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteSnapshot(snap.id)}
                  aria-label={`Xóa bộ param ${snap.name}`}
                  className="rounded p-0.5 text-slate-500 hover:bg-white/10 hover:text-rose-300"
                >
                  <X className="h-2.5 w-2.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
