import { Check, Copy, Cpu, FileCode2 } from 'lucide-react';
import type { TargetModel } from '../../types/prompt';

interface LlmOutputTabProps {
  targetModels: readonly TargetModel[];
  targetModel: TargetModel;
  onSelectModel: (model: TargetModel) => void;
  appliedDirectives: readonly string[];
  compiledOutput: string;
  tokenCount: number;
  copiedMode: 'compiled' | 'raw' | 'ai-full' | 'ai-positive' | 'critic' | null;
  onCopy: (mode: 'compiled' | 'raw') => void;
}

export function LlmOutputTab({
  targetModels,
  targetModel,
  onSelectModel,
  appliedDirectives,
  compiledOutput,
  tokenCount,
  copiedMode,
  onCopy,
}: LlmOutputTabProps) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="mb-3 rounded-2xl border border-white/10 bg-[#070911]/90 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
            <Cpu className="h-3.5 w-3.5 text-cyan-300" />
            <span>Tối ưu cú pháp cho mô hình:</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {targetModels.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onSelectModel(m)}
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
          {appliedDirectives.map((dir) => (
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
          <span>{compiledOutput.length.toLocaleString('vi-VN')} ký tự</span>
          <span className="text-cyan-300">~{tokenCount} tokens</span>
        </div>
      </div>

      <div className="mt-3 max-h-[340px] flex-1 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-[#05060A] p-4 font-mono-code text-xs leading-relaxed text-slate-200">
        {compiledOutput}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={() => onCopy('raw')}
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
          onClick={() => onCopy('compiled')}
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
  );
}
