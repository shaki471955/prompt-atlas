import { Check, Copy, FileCode2, Wrench } from 'lucide-react';
import type { CriticDefectCategory } from '../../types/prompt';
import { CRITIC_DEFECT_PROFILES } from '../../utils/assetCriticBuilder';

interface CriticOutputTabProps {
  criticCategory: CriticDefectCategory;
  onSelectCategory: (cat: CriticDefectCategory) => void;
  criticSymptoms: readonly string[];
  onToggleSymptom: (symptom: string) => void;
  criticNote: string;
  onChangeNote: (val: string) => void;
  criticErrorLog: string;
  onChangeErrorLog: (val: string) => void;
  criticPrompt: string;
  tokenCount: number;
  copiedMode: 'compiled' | 'raw' | 'ai-full' | 'ai-positive' | 'critic' | null;
  onCopyCritic: () => void;
}

export function CriticOutputTab({
  criticCategory,
  onSelectCategory,
  criticSymptoms,
  onToggleSymptom,
  criticNote,
  onChangeNote,
  criticErrorLog,
  onChangeErrorLog,
  criticPrompt,
  tokenCount,
  copiedMode,
  onCopyCritic,
}: CriticOutputTabProps) {
  const activeProfile = CRITIC_DEFECT_PROFILES[criticCategory];

  return (
    <div className="flex flex-1 flex-col">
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
                  onClick={() => onSelectCategory(catKey)}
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
          {activeProfile.description}
        </p>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {activeProfile.symptoms.map((symptom) => {
            const picked = criticSymptoms.includes(symptom);
            return (
              <button
                key={symptom}
                type="button"
                onClick={() => onToggleSymptom(symptom)}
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
          })}
        </div>

        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          <textarea
            rows={2}
            value={criticNote}
            onChange={(e) => onChangeNote(e.target.value)}
            placeholder="Ghi chú thêm (VD: tay cầm rìu dính vào giáp ngực, cần tách riêng)..."
            aria-label="Mô tả điểm lỗi cần sửa"
            className="w-full resize-none rounded-xl border border-white/10 bg-[#05060B] px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-rose-400/50 focus:outline-none"
          />
          {activeProfile.needsLogInput && (
            <textarea
              rows={2}
              value={criticErrorLog}
              onChange={(e) => onChangeErrorLog(e.target.value)}
              placeholder={activeProfile.logPlaceholder}
              aria-label="Dán log lỗi Traceback hoặc Console"
              className="w-full resize-none rounded-xl border border-white/10 bg-[#05060B] px-3 py-2 font-mono-code text-[11px] text-rose-100 placeholder-slate-500 focus:border-rose-400/50 focus:outline-none"
            />
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
          <FileCode2 className="h-3.5 w-3.5 text-cyan-300" />
          <span>Chẩn đoán &amp; Sửa lỗi ({activeProfile.shortLabel})</span>
        </div>
        <div className="flex items-center gap-3 font-mono-code text-[11px] text-slate-400">
          <span>{criticPrompt.length.toLocaleString('vi-VN')} ký tự</span>
          <span className="text-cyan-300">~{tokenCount} tokens</span>
        </div>
      </div>

      <div className="mt-3 max-h-[340px] flex-1 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-[#05060A] p-4 font-mono-code text-xs leading-relaxed text-slate-200">
        {criticPrompt}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={onCopyCritic}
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
    </div>
  );
}
