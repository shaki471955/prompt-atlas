import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FolderKanban,
  FolderPlus,
  Lock,
  LockOpen,
  Sparkles,
  Wand2,
} from 'lucide-react';
import type {
  GameProjectProfile,
  ProjectStyleDna,
  ProjectStyleDnaPresetId,
} from '../types/prompt';
import {
  applyStyleDnaPreset,
  buildStyleDnaExtractorPrompt,
  parseStyleDnaJson,
} from '../utils/projectStyleDna';

interface ProjectStyleDnaBarProps {
  styleDna: ProjectStyleDna;
  projects: readonly GameProjectProfile[];
  activeProjectId: string;
  assetBibleCount: number;
  assetBibleDoneCount: number;
  onSelectProject: (projectId: string) => void;
  onCreateProject: (
    name: string,
    presetId: Exclude<ProjectStyleDnaPresetId, 'custom'>
  ) => void;
  onOpenAssetBible: () => void;
  onChangeStyleDna: (next: ProjectStyleDna) => void;
  onNotify: (
    message: string,
    options?: { variant?: 'success' | 'info' | 'error' }
  ) => void;
}

const KIT_OPTIONS: ReadonlyArray<{
  id: Exclude<ProjectStyleDnaPresetId, 'custom'>;
  label: string;
}> = [
  { id: 'dst-25d-ink', label: 'DST Kit' },
  { id: 'diablo4-grimdark', label: 'Diablo IV Kit' },
  { id: 'poe2-vaal-baroque', label: 'PoE 2 Kit' },
];

export function ProjectStyleDnaBar({
  styleDna,
  projects,
  activeProjectId,
  assetBibleCount,
  assetBibleDoneCount,
  onSelectProject,
  onCreateProject,
  onOpenAssetBible,
  onChangeStyleDna,
  onNotify,
}: ProjectStyleDnaBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showNewProjectForm, setShowNewProjectForm] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectPreset, setNewProjectPreset] =
    useState<Exclude<ProjectStyleDnaPresetId, 'custom'>>('diablo4-grimdark');
  const [refNotes, setRefNotes] = useState('');
  const [pastedDnaJson, setPastedDnaJson] = useState('');
  const [copiedExtractor, setCopiedExtractor] = useState(false);

  const handleToggleEnabled = () => {
    const nextEnabled = !styleDna.enabled;
    onChangeStyleDna({ ...styleDna, enabled: nextEnabled });
    onNotify(
      nextEnabled
        ? `Đã bật khóa Style DNA: ${styleDna.projectName}`
        : 'Đã tạm tắt khóa Style DNA toàn cục',
      { variant: nextEnabled ? 'success' : 'info' }
    );
  };

  const handleSelectKit = (
    presetId: Exclude<ProjectStyleDnaPresetId, 'custom'>
  ) => {
    const next = applyStyleDnaPreset(presetId, true);
    onChangeStyleDna(next);
    onNotify(`Đã kích hoạt khóa Style DNA: ${next.projectName}`, {
      variant: 'success',
    });
  };

  const handleCreateNewProject = () => {
    const trimmed = newProjectName.trim();
    if (!trimmed) {
      onNotify('Hãy nhập tên cho Dự án Game mới.', { variant: 'error' });
      return;
    }
    onCreateProject(trimmed, newProjectPreset);
    setNewProjectName('');
    setShowNewProjectForm(false);
  };

  const updateField = (
    field: keyof Omit<ProjectStyleDna, 'enabled' | 'presetId'>,
    value: string
  ) => {
    onChangeStyleDna({
      ...styleDna,
      presetId: 'custom',
      [field]: value,
    });
  };

  const handleCopyExtractor = async () => {
    const promptText = buildStyleDnaExtractorPrompt(refNotes);
    try {
      await navigator.clipboard.writeText(promptText);
    } catch {
      const area = document.createElement('textarea');
      area.value = promptText;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopiedExtractor(true);
    onNotify('Đã chép Prompt Phân Tích Ảnh Mẫu sang Style DNA!', {
      variant: 'success',
    });
    window.setTimeout(() => setCopiedExtractor(false), 1800);
  };

  const handleImportDnaJson = () => {
    const res = parseStyleDnaJson(pastedDnaJson, styleDna);
    if (!res.ok) {
      onNotify(res.error ?? 'Không đọc được JSON Style DNA.', {
        variant: 'error',
      });
      return;
    }
    onChangeStyleDna(res.dna);
    setPastedDnaJson('');
    onNotify(
      `Đã nạp Style DNA (${res.updatedFields.length} trường) và tự bật khóa đồng bộ!`,
      { variant: 'success' }
    );
  };

  return (
    <section
      aria-label="Khóa Style DNA Dự Án Toàn Game"
      className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8"
    >
      <div
        className={`glass-panel overflow-hidden rounded-2xl border transition-all ${
          styleDna.enabled
            ? 'border-emerald-400/45 bg-gradient-to-r from-emerald-500/[0.08] via-[#0B0F1A]/95 to-cyan-500/[0.06] shadow-[0_0_24px_-12px_rgba(16,185,129,0.5)]'
            : 'border-white/10 bg-[#0A0E18]/88'
        }`}
      >
        {/* Top Compact Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-5">
          <div className="flex flex-wrap items-center gap-2">
            {/* Multi-Project Switcher */}
            <div className="flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#060912] px-2 py-1">
              <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                Dự án:
              </span>
              <select
                aria-label="Chọn dự án game đang làm việc"
                value={activeProjectId}
                onChange={(e) => onSelectProject(e.target.value)}
                className="max-w-[190px] bg-transparent text-xs font-semibold text-amber-200 focus:outline-none sm:max-w-[230px]"
              >
                {projects.map((proj) => (
                  <option
                    key={proj.id}
                    value={proj.id}
                    className="bg-[#0B0E18] text-slate-100"
                  >
                    {proj.name} ({proj.assets.length})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setShowNewProjectForm((v) => !v)}
                aria-expanded={showNewProjectForm}
                title="Tạo hồ sơ Dự án Game mới"
                className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-cyan-200 transition hover:border-cyan-400/45 hover:bg-cyan-400/12"
              >
                <FolderPlus className="h-3 w-3" />
                <span>+ Dự án</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleToggleEnabled}
              aria-pressed={styleDna.enabled}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                styleDna.enabled
                  ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
                  : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/30 hover:text-white'
              }`}
            >
              {styleDna.enabled ? (
                <Lock className="h-3.5 w-3.5 text-emerald-300" />
              ) : (
                <LockOpen className="h-3.5 w-3.5 text-slate-400" />
              )}
              <span>Khóa Style DNA Toàn Game</span>
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono-code text-[10px] ${
                  styleDna.enabled
                    ? 'bg-emerald-400/25 text-emerald-200'
                    : 'bg-white/10 text-slate-400'
                }`}
              >
                {styleDna.enabled
                  ? `ĐANG KHÓA · ${styleDna.vibeFocus}`
                  : 'Đang tắt'}
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="hidden font-mono-code text-[10px] uppercase tracking-wider text-slate-500 xl:inline">
                Kit:
              </span>
              {KIT_OPTIONS.map((kit) => {
                const isSelected =
                  styleDna.enabled && styleDna.presetId === kit.id;
                return (
                  <button
                    key={kit.id}
                    type="button"
                    onClick={() => handleSelectKit(kit.id)}
                    aria-pressed={isSelected}
                    className={`rounded-lg border px-2.5 py-1 font-mono-code text-[11px] font-semibold transition ${
                      isSelected
                        ? 'border-amber-400/60 bg-amber-400/20 text-amber-100'
                        : 'border-white/12 bg-[#070A13] text-slate-300 hover:border-amber-400/40 hover:text-amber-100'
                    }`}
                  >
                    {kit.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenAssetBible}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/12 px-3 py-1.5 text-xs font-semibold text-emerald-100 transition hover:bg-emerald-500/22"
            >
              <FolderKanban className="h-3.5 w-3.5 text-emerald-300" />
              <span>Asset Bible</span>
              <span className="rounded bg-black/30 px-1.5 py-0.5 font-mono-code text-[10px] tabular-nums">
                {assetBibleDoneCount}/{assetBibleCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsExpanded((v) => !v)}
              aria-expanded={isExpanded}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-100"
            >
              <span>Tùy chỉnh / Trích từ ảnh</span>
              {isExpanded ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Inline New Project Quick Drawer */}
        {showNewProjectForm && (
          <div className="flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] bg-[#060912]/90 px-4 py-2.5 sm:px-5">
            <span className="text-xs font-semibold text-cyan-200">
              Tạo Dự Án Game Mới:
            </span>
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="Tên dự án (VD: Hắc Ám Thánh Đường Demo)..."
              aria-label="Tên dự án game mới"
              className="min-w-[210px] flex-1 rounded-lg border border-white/15 bg-[#04060C] px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-cyan-400/55 focus:outline-none"
            />
            <select
              aria-label="Chọn bộ Kit khởi tạo cho dự án mới"
              value={newProjectPreset}
              onChange={(e) =>
                setNewProjectPreset(
                  e.target.value as Exclude<ProjectStyleDnaPresetId, 'custom'>
                )
              }
              className="rounded-lg border border-white/15 bg-[#04060C] px-2.5 py-1.5 text-xs text-slate-200 focus:border-cyan-400/55 focus:outline-none"
            >
              <option value="diablo4-grimdark">Starter: Diablo IV Kit (20 assets)</option>
              <option value="dst-25d-ink">Starter: DST Kit (18 assets)</option>
              <option value="poe2-vaal-baroque">Starter: PoE 2 Kit (20 assets)</option>
            </select>
            <button
              type="button"
              onClick={handleCreateNewProject}
              className="rounded-lg bg-gradient-to-r from-cyan-400 to-emerald-400 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:brightness-110"
            >
              Khởi tạo Dự án
            </button>
          </div>
        )}

        {/* Expanded DNA Customizer + Image Extractor */}
        {isExpanded && (
          <div className="space-y-4 border-t border-white/[0.08] bg-[#070A13]/80 p-4 sm:p-5">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              <label className="block text-xs">
                <span className="font-medium text-slate-300">Tên Dự Án</span>
                <input
                  type="text"
                  value={styleDna.projectName}
                  onChange={(e) => updateField('projectName', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-white/12 bg-[#04060C] px-2.5 py-1.5 text-xs text-white focus:border-emerald-400/55 focus:outline-none"
                />
              </label>

              <label className="block text-xs">
                <span className="font-medium text-slate-300">Vibe Chủ Đạo</span>
                <select
                  value={styleDna.vibeFocus}
                  onChange={(e) =>
                    onChangeStyleDna({
                      ...styleDna,
                      presetId: 'custom',
                      vibeFocus: e.target.value as ProjectStyleDna['vibeFocus'],
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-white/12 bg-[#04060C] px-2.5 py-1.5 text-xs text-white focus:border-emerald-400/55 focus:outline-none"
                >
                  <option value="DST">DST (2.5D Ink)</option>
                  <option value="Diablo IV">Diablo IV (Grimdark)</option>
                  <option value="PoE 2">PoE 2 (Vaal Baroque)</option>
                  <option value="Multi-Vibe">Multi-Vibe / Tùy chỉnh</option>
                </select>
              </label>

              <label className="block text-xs">
                <span className="font-medium text-slate-300">Engine Đích</span>
                <input
                  type="text"
                  value={styleDna.targetEngine}
                  onChange={(e) => updateField('targetEngine', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-white/12 bg-[#04060C] px-2.5 py-1.5 text-xs text-white focus:border-emerald-400/55 focus:outline-none"
                />
              </label>

              <label className="block text-xs">
                <span className="font-medium text-slate-300">
                  Khóa Seed / --sref Reference
                </span>
                <input
                  type="text"
                  value={styleDna.seedOrSrefLock}
                  onChange={(e) => updateField('seedOrSrefLock', e.target.value)}
                  className="mt-1 w-full rounded-lg border border-white/12 bg-[#04060C] px-2.5 py-1.5 text-xs text-white focus:border-emerald-400/55 focus:outline-none"
                />
              </label>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <label className="block text-xs">
                <span className="font-medium text-slate-300">
                  Camera &amp; Thang Value Sáng
                </span>
                <textarea
                  rows={2}
                  value={styleDna.cameraSpec}
                  onChange={(e) => updateField('cameraSpec', e.target.value)}
                  className="mt-1 w-full resize-none rounded-lg border border-white/12 bg-[#04060C] px-2.5 py-1.5 text-xs text-white focus:border-emerald-400/55 focus:outline-none"
                />
              </label>

              <label className="block text-xs">
                <span className="font-medium text-slate-300">
                  Bảng Màu Hex Chuẩn
                </span>
                <textarea
                  rows={2}
                  value={styleDna.paletteHex}
                  onChange={(e) => updateField('paletteHex', e.target.value)}
                  className="mt-1 w-full resize-none rounded-lg border border-white/12 bg-[#04060C] px-2.5 py-1.5 text-xs text-white focus:border-emerald-400/55 focus:outline-none"
                />
              </label>

              <label className="block text-xs">
                <span className="font-medium text-slate-300">
                  Luật Chất Liệu PBR / Nét Mực
                </span>
                <textarea
                  rows={2}
                  value={styleDna.materialAndLineRules}
                  onChange={(e) =>
                    updateField('materialAndLineRules', e.target.value)
                  }
                  className="mt-1 w-full resize-none rounded-lg border border-white/12 bg-[#04060C] px-2.5 py-1.5 text-xs text-white focus:border-emerald-400/55 focus:outline-none"
                />
              </label>

              <label className="block text-xs">
                <span className="font-medium text-slate-300">
                  Ngân Sách Poly / Grid / Lỗi Cấm
                </span>
                <textarea
                  rows={2}
                  value={styleDna.polyAndScaleBudget}
                  onChange={(e) =>
                    updateField('polyAndScaleBudget', e.target.value)
                  }
                  className="mt-1 w-full resize-none rounded-lg border border-white/12 bg-[#04060C] px-2.5 py-1.5 text-xs text-white focus:border-emerald-400/55 focus:outline-none"
                />
              </label>
            </div>

            <label className="block text-xs">
              <span className="font-medium text-rose-200">
                Ràng Buộc Cấm Phá Chuẩn Dự Án
              </span>
              <input
                type="text"
                value={styleDna.negativeGuardrails}
                onChange={(e) =>
                  updateField('negativeGuardrails', e.target.value)
                }
                className="mt-1 w-full rounded-lg border border-rose-400/25 bg-[#04060C] px-2.5 py-1.5 text-xs text-white focus:border-rose-400/55 focus:outline-none"
              />
            </label>

            {/* Reference Screenshot Extractor Mini-Pipeline */}
            <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/[0.04] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-200">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                  Trích xuất Style DNA từ ảnh mẫu của bạn (dán ảnh vào
                  ChatGPT/Claude/Gemini kèm prompt này)
                </span>
                <button
                  type="button"
                  onClick={handleCopyExtractor}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/45 bg-cyan-400/15 px-3 py-1 text-[11px] font-semibold text-cyan-100 hover:bg-cyan-400/25"
                >
                  {copiedExtractor ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                      <span>Đã chép Prompt Phân Tích Ảnh Mẫu</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Chép Prompt Phân Tích Ảnh Mẫu</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-2.5 grid gap-3 md:grid-cols-2">
                <textarea
                  rows={2}
                  value={refNotes}
                  onChange={(e) => setRefNotes(e.target.value)}
                  placeholder="Ghi chú ngắn về game hoặc bức ảnh bạn gửi AI (tùy chọn)..."
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#04060C] px-2.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-400/50 focus:outline-none"
                />
                <div className="flex flex-col gap-1.5">
                  <textarea
                    rows={2}
                    value={pastedDnaJson}
                    onChange={(e) => setPastedDnaJson(e.target.value)}
                    placeholder='Dán ```json { "projectName": "...", "paletteHex": "..." } ``` AI trả về để nạp ngay...'
                    className="w-full resize-none rounded-lg border border-white/10 bg-[#04060C] px-2.5 py-2 font-mono-code text-[11px] text-slate-200 placeholder-slate-500 focus:border-emerald-400/50 focus:outline-none"
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={!pastedDnaJson.trim()}
                      onClick={handleImportDnaJson}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/45 bg-emerald-500/20 px-3 py-1 text-[11px] font-semibold text-emerald-100 hover:bg-emerald-500/30 disabled:opacity-45"
                    >
                      <Wand2 className="h-3 w-3" />
                      <span>Nạp Style DNA từ JSON</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
