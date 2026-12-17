import { Check, Copy, Download, FileCode2, Globe, Terminal } from 'lucide-react';
import type { AiToolTarget, AspectRatioPreset } from '../../types/prompt';
import {
  AI_TOOL_PROFILES,
  ASPECT_RATIO_PRESETS,
  type AiToolAdaptedResult,
} from '../../utils/aiToolAdapter';

interface AiToolOutputTabProps {
  aiToolTargets: readonly AiToolTarget[];
  aiTool: AiToolTarget;
  onSelectAiTool: (tool: AiToolTarget) => void;
  aspectRatio: AspectRatioPreset;
  onSelectAspectRatio: (ratio: AspectRatioPreset) => void;
  aiAdapted: AiToolAdaptedResult;
  tokenCount: number;
  copiedMode: 'compiled' | 'raw' | 'ai-full' | 'ai-positive' | 'critic' | null;
  onCopy: (mode: 'ai-full' | 'ai-positive') => void;
  onDownloadColabNotebook: () => void;
  onDownloadBlenderScript: () => void;
}

export function AiToolOutputTab({
  aiToolTargets,
  aiTool,
  onSelectAiTool,
  aspectRatio,
  onSelectAspectRatio,
  aiAdapted,
  tokenCount,
  copiedMode,
  onCopy,
  onDownloadColabNotebook,
  onDownloadBlenderScript,
}: AiToolOutputTabProps) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="mb-3 rounded-2xl border border-fuchsia-400/25 bg-[#0A0C16]/95 p-3.5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-200">
              <Terminal className="h-3.5 w-3.5 text-emerald-300" />
              <span>Trường phái 1 · Free/Cloud Code:</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {aiToolTargets
                .filter(
                  (toolId) =>
                    AI_TOOL_PROFILES[toolId].track === 'free-cloud-code'
                )
                .map((toolId) => {
                  const profile = AI_TOOL_PROFILES[toolId];
                  const active = aiTool === toolId;
                  return (
                    <button
                      key={toolId}
                      type="button"
                      onClick={() => onSelectAiTool(toolId)}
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
              {aiToolTargets
                .filter(
                  (toolId) =>
                    AI_TOOL_PROFILES[toolId].track === 'external-web-plugins'
                )
                .map((toolId) => {
                  const profile = AI_TOOL_PROFILES[toolId];
                  const active = aiTool === toolId;
                  return (
                    <button
                      key={toolId}
                      type="button"
                      onClick={() => onSelectAiTool(toolId)}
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
                onClick={() => onSelectAspectRatio(preset.id)}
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
            <strong className="text-emerald-200">Tải Colab (.ipynb)</strong>{' '}
            bên dưới → mở Google Colab →{' '}
            <code className="font-mono-code">Run All</code> để tự xuất{' '}
            <code className="font-mono-code">.glb</code> + ảnh kiểm lỗi 4 góc.
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
          <FileCode2 className="h-3.5 w-3.5 text-cyan-300" />
          <span>
            Preset {aiAdapted.tool.shortLabel} ({aiAdapted.aspectRatio.id})
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono-code text-[11px] text-slate-400">
          <span>
            {aiAdapted.fullCopyText.length.toLocaleString('vi-VN')} ký tự
          </span>
          <span className="text-cyan-300">~{tokenCount} tokens</span>
        </div>
      </div>

      <div className="mt-3 max-h-[340px] flex-1 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-[#05060A] p-4 font-mono-code text-xs leading-relaxed text-slate-200">
        {aiAdapted.fullCopyText}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
        {aiAdapted.blenderScript && (
          <>
            <button
              type="button"
              onClick={onDownloadColabNotebook}
              className="flex items-center gap-1.5 rounded-xl border border-cyan-400/45 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 px-4 py-2.5 text-xs font-semibold text-emerald-100 transition-all hover:brightness-110"
            >
              <Download className="h-4 w-4 text-cyan-300" />
              <span>Tải Colab (.ipynb)</span>
            </button>

            <button
              type="button"
              onClick={onDownloadBlenderScript}
              className="flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-100 transition-all hover:bg-emerald-500/25"
            >
              <Download className="h-4 w-4" />
              <span>Tải script .py</span>
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => onCopy('ai-positive')}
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
          onClick={() => onCopy('ai-full')}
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
    </div>
  );
}
