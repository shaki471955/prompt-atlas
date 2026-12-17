import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  EyeOff,
  HelpCircle,
  Sparkles,
  Wand2,
} from 'lucide-react';
import type {
  ParamFinderMode,
  ParamVariableDescriptor,
  ProjectStyleDna,
  PromptCategory,
} from '../types/prompt';
import {
  buildParamFinderPrompt,
  getQuickPresetsForVariables,
  parseAiParamsResponse,
} from '../utils/paramFinder';

interface ParamFinderDrawerProps {
  targetTitle: string;
  targetSummary: string;
  targetCategory?: PromptCategory;
  variables: readonly ParamVariableDescriptor[];
  styleDna?: ProjectStyleDna | null;
  onApplyValues: (values: Record<string, string>) => void;
  onCopiedHelper?: () => void;
}

export function ParamFinderDrawer({
  targetTitle,
  targetSummary,
  targetCategory,
  variables,
  styleDna,
  onApplyValues,
  onCopiedHelper,
}: ParamFinderDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [userIdea, setUserIdea] = useState('');
  const [mode, setMode] = useState<ParamFinderMode>('quick-json');
  const [showHelperPreview, setShowHelperPreview] = useState(false);
  const [copiedHelper, setCopiedHelper] = useState(false);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [pastedAiJson, setPastedAiJson] = useState('');
  const [parseFeedback, setParseFeedback] = useState<{
    variant: 'success' | 'error';
    message: string;
  } | null>(null);

  const quickPresets = useMemo(
    () => getQuickPresetsForVariables(variables, targetTitle, targetCategory),
    [variables, targetTitle, targetCategory]
  );

  const helperPrompt = useMemo(
    () =>
      buildParamFinderPrompt({
        targetTitle,
        targetSummary,
        variables,
        userIdea,
        mode,
        styleDna,
      }),
    [targetTitle, targetSummary, variables, userIdea, mode, styleDna]
  );

  if (variables.length === 0) {
    return null;
  }

  const handleCopyHelper = async () => {
    try {
      await navigator.clipboard.writeText(helperPrompt);
    } catch {
      const area = document.createElement('textarea');
      area.value = helperPrompt;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopiedHelper(true);
    onCopiedHelper?.();
    window.setTimeout(() => setCopiedHelper(false), 1800);
  };

  const handleApplyPreset = (presetId: string, values: Record<string, string>) => {
    onApplyValues(values);
    setActivePresetId(presetId);
    setParseFeedback({
      variant: 'success',
      message: `Đã nạp preset mẫu cho ${Object.keys(values).length}/${variables.length} biến số.`,
    });
    window.setTimeout(() => setActivePresetId(null), 1600);
  };

  const handleAutoFillJson = () => {
    const expectedKeys = variables.map((v) => v.key);
    const result = parseAiParamsResponse(pastedAiJson, expectedKeys);
    if (!result.ok) {
      setParseFeedback({
        variant: 'error',
        message: result.error ?? 'Không đọc được JSON từ phản hồi AI.',
      });
      return;
    }
    onApplyValues(result.values);
    const missingHint =
      result.missingKeys.length > 0
        ? ` (Còn trống: ${result.missingKeys.join(', ')})`
        : '';
    setParseFeedback({
      variant: 'success',
      message: `Đã tự động điền ${result.matchedKeys.length}/${variables.length} biến số.${missingHint}`,
    });
  };

  return (
    <div className="mt-3 rounded-2xl border border-cyan-400/25 bg-cyan-500/[0.05]">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-semibold text-cyan-100 transition hover:bg-cyan-400/10"
      >
        <span className="inline-flex items-center gap-2">
          <HelpCircle className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
          <span>Chưa biết điền biến số? Trợ lý Tìm Params (AI) &amp; Preset nhanh</span>
        </span>
        {isOpen ? (
          <ChevronUp className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
        )}
      </button>

      {isOpen && (
        <div className="space-y-3 border-t border-cyan-400/20 p-3.5 text-xs">
          {/* Quick Presets Row */}
          {quickPresets.length > 0 && (
            <div>
              <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                Điền nhanh bằng Preset 1-Click:
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {quickPresets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleApplyPreset(preset.id, preset.values)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                      activePresetId === preset.id
                        ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
                        : 'border-white/12 bg-[#070A13] text-slate-200 hover:border-amber-400/45 hover:text-amber-100'
                    }`}
                  >
                    <Sparkles className="h-3 w-3 text-amber-300" />
                    <span>{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Copy helper prompt to find params */}
          <div className="rounded-xl border border-white/10 bg-[#060912]/90 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-amber-200">
                Bước 1. Nhờ AI (ChatGPT/Claude/Gemini) chọn thông số giúp bạn
              </span>
              <div className="flex flex-wrap gap-1">
                <button
                  type="button"
                  onClick={() => setMode('quick-json')}
                  aria-pressed={mode === 'quick-json'}
                  className={`rounded-md border px-2 py-0.5 font-mono-code text-[10px] transition ${
                    mode === 'quick-json'
                      ? 'border-cyan-400/55 bg-cyan-400/18 text-cyan-100'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                  }`}
                >
                  1 phát ra JSON (Nhanh)
                </button>
                <button
                  type="button"
                  onClick={() => setMode('interview-3q')}
                  aria-pressed={mode === 'interview-3q'}
                  className={`rounded-md border px-2 py-0.5 font-mono-code text-[10px] transition ${
                    mode === 'interview-3q'
                      ? 'border-fuchsia-400/55 bg-fuchsia-400/18 text-fuchsia-100'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                  }`}
                >
                  AI hỏi 3 câu A/B/C
                </button>
              </div>
            </div>

            <textarea
              rows={2}
              value={userIdea}
              onChange={(e) => setUserIdea(e.target.value)}
              placeholder="Mô tả nôm na ý bạn (VD: tạo boss người sói cầm búa băng kiểu Diablo IV, dùng Godot 4 máy yếu)..."
              aria-label="Ý tưởng thô để tìm params"
              className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-[#04050A] px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-400/50 focus:outline-none"
            />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowHelperPreview((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300 hover:text-white"
              >
                {showHelperPreview ? (
                  <EyeOff className="h-3 w-3" />
                ) : (
                  <Eye className="h-3 w-3" />
                )}
                <span>{showHelperPreview ? 'Ẩn preview' : 'Xem trước'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyHelper}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/45 bg-cyan-400/15 px-3 py-1.5 text-[11px] font-semibold text-cyan-100 transition hover:bg-cyan-400/25"
              >
                {copiedHelper ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span>Đã chép Prompt Tìm Params!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Chép Prompt Tìm Params</span>
                  </>
                )}
              </button>
            </div>

            {showHelperPreview && (
              <pre className="mt-2 max-h-40 overflow-y-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-[#030408] p-2.5 font-mono-code text-[10.5px] leading-relaxed text-slate-300">
                {helperPrompt}
              </pre>
            )}
          </div>

          {/* Step 2: Paste JSON reply -> Auto-fill */}
          <div className="rounded-xl border border-white/10 bg-[#060912]/90 p-3">
            <label
              htmlFor={`autofill-json-${targetTitle.slice(0, 12)}`}
              className="block font-semibold text-emerald-200"
            >
              Bước 2. Dán kết quả AI trả về → Tự động điền biến số
            </label>
            <textarea
              id={`autofill-json-${targetTitle.slice(0, 12)}`}
              rows={2}
              value={pastedAiJson}
              onChange={(e) => setPastedAiJson(e.target.value)}
              placeholder='Dán câu trả lời từ AI có chứa ```json { ... } ``` vào đây...'
              className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-[#04050A] px-3 py-2 font-mono-code text-[11px] text-slate-100 placeholder-slate-500 focus:border-emerald-400/50 focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              {parseFeedback ? (
                <span
                  className={`text-[11px] font-medium ${
                    parseFeedback.variant === 'success'
                      ? 'text-emerald-300'
                      : 'text-rose-300'
                  }`}
                >
                  {parseFeedback.message}
                </span>
              ) : (
                <span className="text-[11px] text-slate-500">
                  Hỗ trợ đọc JSON bọc trong Markdown hoặc text giải thích.
                </span>
              )}

              <button
                type="button"
                onClick={handleAutoFillJson}
                disabled={!pastedAiJson.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/45 bg-emerald-500/20 px-3 py-1.5 text-[11px] font-semibold text-emerald-100 transition hover:bg-emerald-500/30 disabled:opacity-45"
              >
                <Wand2 className="h-3.5 w-3.5" />
                <span>Tự điền biến số (Auto-Fill)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
