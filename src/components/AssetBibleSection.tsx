import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  FolderKanban,
  Globe,
  Play,
  Plus,
  Search,
  Sparkles,
  Terminal,
  Trash2,
  Wand2,
  Workflow,
  Wrench,
} from 'lucide-react';
import type {
  AiToolTarget,
  AssetBibleItem,
  AssetItemCategory,
  AssetProductionStatus,
  CriticDefectCategory,
  GameProjectProfile,
  PlaygroundOutputMode,
  ProductionTrack,
} from '../types/prompt';
import {
  ASSET_CATEGORY_META,
  ASSET_STATUS_META,
} from '../data/assetBibleTemplates';
import {
  buildAssetBibleGeneratorPrompt,
  computeAssetBibleStats,
  cycleAssetStatus,
  exportAssetBibleToMarkdown,
  parseAssetBibleJson,
  resolveDefaultAssetBindings,
} from '../utils/assetBible';
import {
  buildBatchAssetBibleColabNotebook,
  buildColabNotebookFilename,
  serializeColabNotebook,
} from '../utils/colabNotebookBuilder';

interface AssetBibleSectionProps {
  project: GameProjectProfile;
  onUpdateProject: (next: GameProjectProfile) => void;
  onLaunchAssetInPlayground: (
    item: AssetBibleItem,
    mode: PlaygroundOutputMode,
    aiTool?: AiToolTarget,
    criticCategory?: CriticDefectCategory,
    initialIdea?: string
  ) => void;
  onLaunchAssetInPipeline: (item: AssetBibleItem) => void;
  onNotify: (
    message: string,
    options?: { variant?: 'success' | 'info' | 'error' }
  ) => void;
}

const CATEGORY_FILTER_OPTIONS: ReadonlyArray<{
  id: AssetItemCategory | 'all';
  label: string;
}> = [
  { id: 'all', label: 'Tất cả nhóm' },
  { id: 'character', label: 'Nhân vật' },
  { id: 'mob-boss', label: 'Quái / Boss' },
  { id: 'prop', label: 'Đạo cụ / Vũ khí' },
  { id: 'environment', label: 'Môi trường / Tile' },
  { id: 'vfx-anim', label: 'VFX / Anim' },
  { id: 'ui-icon', label: 'UI / Icon' },
];

function inferCriticCategoryForAsset(
  item: AssetBibleItem
): CriticDefectCategory {
  if (item.track === 'free-cloud-code') {
    return item.category === 'ui-icon' ? 'image-2d' : 'blender-bpy';
  }
  if (item.category === 'mob-boss' || item.category === 'character') {
    return 'mesh-3d';
  }
  return 'image-2d';
}

export function AssetBibleSection({
  project,
  onUpdateProject,
  onLaunchAssetInPlayground,
  onLaunchAssetInPipeline,
  onNotify,
}: AssetBibleSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<
    AssetItemCategory | 'all'
  >('all');
  const [trackFilter, setTrackFilter] = useState<ProductionTrack | 'all'>(
    'all'
  );
  const [statusFilter, setStatusFilter] = useState<
    AssetProductionStatus | 'all'
  >('all');

  const [showAiGenerator, setShowAiGenerator] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [gameIdeaInput, setGameIdeaInput] = useState('');
  const [pastedBibleJson, setPastedBibleJson] = useState('');
  const [copiedAiPrompt, setCopiedAiPrompt] = useState(false);

  const [newCode, setNewCode] = useState('');
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<AssetItemCategory>('prop');
  const [newTrack, setNewTrack] = useState<ProductionTrack>('free-cloud-code');
  const [newBudget, setNewBudget] = useState('< 3,500 tris · PBR 1K');
  const [newBrief, setNewBrief] = useState('');

  const stats = useMemo(
    () => computeAssetBibleStats(project.assets),
    [project.assets]
  );

  const filteredAssets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return project.assets.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) {
        return false;
      }
      if (trackFilter !== 'all' && item.track !== trackFilter) {
        return false;
      }
      if (statusFilter !== 'all' && item.status !== statusFilter) {
        return false;
      }
      if (q) {
        const hay = `${item.code} ${item.name} ${item.brief} ${item.budget}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [project.assets, categoryFilter, trackFilter, statusFilter, searchQuery]);

  const commitAssets = (nextAssets: AssetBibleItem[]) => {
    onUpdateProject({
      ...project,
      updatedAt: new Date().toISOString(),
      assets: nextAssets,
    });
  };

  const handleCycleStatus = (itemId: string) => {
    const next = project.assets.map((item) =>
      item.id === itemId
        ? { ...item, status: cycleAssetStatus(item.status) }
        : item
    );
    commitAssets(next);
  };

  const handleDeleteAsset = (item: AssetBibleItem) => {
    const next = project.assets.filter((a) => a.id !== item.id);
    commitAssets(next);
    onNotify(`Đã xóa ${item.code} khỏi Asset Bible`, { variant: 'info' });
  };

  const handleCopyAiBiblePrompt = async () => {
    const text = buildAssetBibleGeneratorPrompt(
      gameIdeaInput,
      project.styleDna
    );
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
    setCopiedAiPrompt(true);
    onNotify('Đã chép Prompt nhờ AI lập Asset Bible JSON!', {
      variant: 'success',
    });
    window.setTimeout(() => setCopiedAiPrompt(false), 1800);
  };

  const handleApplyAiBibleJson = (mode: 'append' | 'replace') => {
    const res = parseAssetBibleJson(pastedBibleJson, project.styleDna.vibeFocus);
    if (!res.ok) {
      onNotify(res.error, { variant: 'error' });
      return;
    }
    const nextAssets =
      mode === 'replace' ? res.items : [...project.assets, ...res.items];
    commitAssets(nextAssets);
    setPastedBibleJson('');
    setShowAiGenerator(false);
    onNotify(
      mode === 'replace'
        ? `Đã thay thế danh sách bằng ${res.items.length} asset mới từ AI!`
        : `Đã thêm ${res.items.length} asset từ AI vào Asset Bible!`,
      { variant: 'success' }
    );
  };

  const handleAddManualAsset = () => {
    const nameTrim = newName.trim();
    const codeTrim = newCode.trim() || `AST_${project.assets.length + 1}`;
    if (!nameTrim) {
      onNotify('Hãy nhập tên Asset muốn thêm.', { variant: 'error' });
      return;
    }
    const bindings = resolveDefaultAssetBindings(
      newCategory,
      newTrack,
      project.styleDna.vibeFocus
    );
    const created: AssetBibleItem = {
      id: `manual-${Date.now().toString(36)}`,
      code: codeTrim,
      name: nameTrim,
      category: newCategory,
      track: newTrack,
      status: 'todo',
      budget: newBudget.trim() || '< 4,000 tris · PBR 1K',
      brief:
        newBrief.trim() ||
        `${nameTrim} — đồng bộ theo Style DNA (${project.styleDna.vibeFocus}).`,
      promptId: bindings.promptId,
      pipelineId: bindings.pipelineId,
      recommendedTool: bindings.recommendedTool,
    };
    commitAssets([created, ...project.assets]);
    setNewCode('');
    setNewName('');
    setNewBrief('');
    setShowAddForm(false);
    onNotify(`Đã thêm [${created.code}] vào Asset Bible`, {
      variant: 'success',
    });
  };

  const triggerDownload = (
    content: string,
    mimeType: string,
    filename: string
  ) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadBatchColab = () => {
    const notebook = buildBatchAssetBibleColabNotebook(project);
    const filename = buildColabNotebookFilename(`batch_${project.name}`);
    triggerDownload(
      serializeColabNotebook(notebook),
      'application/x-ipynb+json;charset=utf-8',
      filename
    );
    onNotify(
      `Đã tải Batch Colab Notebook (${filename}) — mở trên Google Colab và bấm Run All!`,
      { variant: 'success' }
    );
  };

  const handleExportBibleMarkdown = () => {
    const md = exportAssetBibleToMarkdown(project);
    const slug = project.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 32);
    triggerDownload(
      md,
      'text/markdown;charset=utf-8',
      `asset-bible-${slug || 'game'}.md`
    );
    onNotify(`Đã xuất bảng Asset Bible Markdown (${project.assets.length} món)`, {
      variant: 'success',
    });
  };

  return (
    <section
      aria-label="Xưởng Quản Lý Asset Bible Cả Game"
      className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
    >
      {/* Header Panel */}
      <div className="glass-panel rounded-3xl border border-white/10 bg-[#0B0E18]/92 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-emerald-200">
              <FolderKanban className="h-3.5 w-3.5 text-emerald-300" />
              <span>Asset Bible &amp; Batch Studio · {project.styleDna.vibeFocus}</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-[#F4F2EC]">
              {project.name}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Quản lý trọn bộ nhân vật, quái, đạo cụ, môi trường, VFX và UI cho
              1 màn chơi hoàn chỉnh. Bấm thẳng từng dòng để mở Prompt/Colab/Dây
              chuyền đã điền sẵn Style DNA &amp; ngân sách.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadBatchColab}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-[0_8px_22px_-8px_rgba(16,185,129,0.6)] transition hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Tải Batch Colab (.ipynb)</span>
            </button>

            <button
              type="button"
              onClick={handleExportBibleMarkdown}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/12 px-3 py-2 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-400/22"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>Xuất Bible (.MD)</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAiGenerator((v) => !v)}
              aria-expanded={showAiGenerator}
              className="inline-flex items-center gap-1.5 rounded-xl border border-fuchsia-400/40 bg-fuchsia-500/14 px-3 py-2 text-xs font-semibold text-fuchsia-100 transition hover:bg-fuchsia-500/24"
            >
              <Wand2 className="h-3.5 w-3.5" />
              <span>AI lập Danh sách</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              aria-expanded={showAddForm}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/14 px-3 py-2 text-xs font-semibold text-amber-100 transition hover:bg-amber-400/24"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Thêm Asset</span>
            </button>
          </div>
        </div>

        {/* Summary Metrics Bar */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-2xl border border-white/10 bg-[#070912] p-3">
            <div className="font-mono-code text-[10px] uppercase text-slate-400">
              Tổng Asset Bible
            </div>
            <div className="mt-1 font-mono-code text-lg font-bold text-white">
              {stats.total} món
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.06] p-3">
            <div className="font-mono-code text-[10px] uppercase text-emerald-300">
              Đã vào Engine
            </div>
            <div className="mt-1 font-mono-code text-lg font-bold text-emerald-200">
              {stats.inEngine}/{stats.total} ({stats.completedPercent}%)
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#070912] p-3">
            <div className="font-mono-code text-[10px] uppercase text-slate-400">
              Đang xử lý (Prompt/Asset)
            </div>
            <div className="mt-1 font-mono-code text-lg font-bold text-amber-200">
              {stats.prompted + stats.generated}
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-400/20 bg-[#070912] p-3">
            <div className="font-mono-code text-[10px] uppercase text-slate-400">
              T.Phái 1 (Cloud/bpy)
            </div>
            <div className="mt-1 font-mono-code text-lg font-bold text-emerald-200">
              {stats.school1Count}
            </div>
          </div>
          <div className="rounded-2xl border border-fuchsia-400/20 bg-[#070912] p-3">
            <div className="font-mono-code text-[10px] uppercase text-slate-400">
              T.Phái 2 (Plugin Web)
            </div>
            <div className="mt-1 font-mono-code text-lg font-bold text-fuchsia-200">
              {stats.school2Count}
            </div>
          </div>
        </div>

        {/* AI Asset Bible JSON Generator Drawer */}
        {showAiGenerator && (
          <div className="mt-4 rounded-2xl border border-fuchsia-400/35 bg-fuchsia-500/[0.05] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-fuchsia-200">
                <Sparkles className="h-4 w-4" />
                Nhờ AI lập danh sách Asset Bible riêng cho ý tưởng game của bạn
              </span>
              <button
                type="button"
                onClick={handleCopyAiBiblePrompt}
                className="inline-flex items-center gap-1.5 rounded-lg border border-fuchsia-400/45 bg-fuchsia-500/20 px-3 py-1 text-xs font-semibold text-fuchsia-100 hover:bg-fuchsia-500/30"
              >
                {copiedAiPrompt ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span>Đã chép Prompt!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Chép Prompt Hỏi AI</span>
                  </>
                )}
              </button>
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <textarea
                rows={3}
                value={gameIdeaInput}
                onChange={(e) => setGameIdeaInput(e.target.value)}
                placeholder="Nhập ý tưởng màn chơi của bạn (VD: Màn Đầm Lầy Huyết Nguyệt, 1 Hero Cung Thủ, 3 loại quái, 1 Trùm Nhện Khổng Lồ)..."
                className="w-full rounded-xl border border-white/12 bg-[#05070E] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-fuchsia-400/55 focus:outline-none"
              />
              <div className="space-y-2">
                <textarea
                  rows={3}
                  value={pastedBibleJson}
                  onChange={(e) => setPastedBibleJson(e.target.value)}
                  placeholder='Dán mảng ```json [ { "code": "...", "name": "...", "category": "prop", ... } ] ``` AI trả về...'
                  className="w-full rounded-xl border border-white/12 bg-[#05070E] px-3 py-2 font-mono-code text-[11px] text-white placeholder-slate-500 focus:border-emerald-400/55 focus:outline-none"
                />
                <div className="flex flex-wrap justify-end gap-2">
                  <button
                    type="button"
                    disabled={!pastedBibleJson.trim()}
                    onClick={() => handleApplyAiBibleJson('append')}
                    className="rounded-lg border border-emerald-400/45 bg-emerald-500/20 px-3 py-1.5 text-xs font-semibold text-emerald-100 hover:bg-emerald-500/30 disabled:opacity-45"
                  >
                    + Thêm vào bảng hiện tại
                  </button>
                  <button
                    type="button"
                    disabled={!pastedBibleJson.trim()}
                    onClick={() => handleApplyAiBibleJson('replace')}
                    className="rounded-lg border border-amber-400/45 bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-500/30 disabled:opacity-45"
                  >
                    Thay toàn bộ bảng bằng JSON này
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Manual Add Asset Drawer */}
        {showAddForm && (
          <div className="mt-4 rounded-2xl border border-amber-400/35 bg-amber-500/[0.05] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-200">
              Thêm Asset Mới Vào {project.name}
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                type="text"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                placeholder="Mã (VD: PR_Obsidian_Chest)"
                className="rounded-lg border border-white/15 bg-[#05070E] px-2.5 py-2 font-mono-code text-xs text-white placeholder-slate-500 focus:border-amber-400/55 focus:outline-none"
              />
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Tên Asset Tiếng Việt*"
                className="rounded-lg border border-white/15 bg-[#05070E] px-2.5 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-400/55 focus:outline-none"
              />
              <select
                aria-label="Chọn nhóm Asset"
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(e.target.value as AssetItemCategory)
                }
                className="rounded-lg border border-white/15 bg-[#05070E] px-2.5 py-2 text-xs text-slate-200 focus:border-amber-400/55 focus:outline-none"
              >
                <option value="character">Nhân vật</option>
                <option value="mob-boss">Quái / Boss</option>
                <option value="prop">Đạo cụ / Vũ khí</option>
                <option value="environment">Môi trường / Tile</option>
                <option value="vfx-anim">VFX / Anim</option>
                <option value="ui-icon">UI / Icon</option>
              </select>
              <select
                aria-label="Chọn Trường phái tạo Asset"
                value={newTrack}
                onChange={(e) =>
                  setNewTrack(e.target.value as ProductionTrack)
                }
                className="rounded-lg border border-white/15 bg-[#05070E] px-2.5 py-2 text-xs text-slate-200 focus:border-amber-400/55 focus:outline-none"
              >
                <option value="free-cloud-code">Trường phái 1 (Cloud / bpy)</option>
                <option value="external-web-plugins">
                  Trường phái 2 (Web Plugin)
                </option>
              </select>
            </div>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={newBudget}
                onChange={(e) => setNewBudget(e.target.value)}
                placeholder="Ngân sách (VD: < 3,500 tris · PBR 1K)"
                className="rounded-lg border border-white/15 bg-[#05070E] px-2.5 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-400/55 focus:outline-none"
              />
              <input
                type="text"
                value={newBrief}
                onChange={(e) => setNewBrief(e.target.value)}
                placeholder="Mô tả ngắn hình dáng & chất liệu..."
                className="rounded-lg border border-white/15 bg-[#05070E] px-2.5 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-400/55 focus:outline-none"
              />
            </div>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={handleAddManualAsset}
                className="rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:brightness-110"
              >
                Lưu Asset vào Bible
              </button>
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_FILTER_OPTIONS.map((opt) => {
              const active = categoryFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCategoryFilter(opt.id)}
                  aria-pressed={active}
                  className={`rounded-xl border px-2.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Lọc theo Trường phái"
              value={trackFilter}
              onChange={(e) =>
                setTrackFilter(e.target.value as ProductionTrack | 'all')
              }
              className="rounded-xl border border-white/12 bg-[#070912] px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
            >
              <option value="all">Mọi Trường phái</option>
              <option value="free-cloud-code">T.Phái 1 (Cloud / bpy)</option>
              <option value="external-web-plugins">
                T.Phái 2 (Plugin Web)
              </option>
            </select>

            <select
              aria-label="Lọc theo Trạng thái"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value as AssetProductionStatus | 'all'
                )
              }
              className="rounded-xl border border-white/12 bg-[#070912] px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
            >
              <option value="all">Mọi trạng thái</option>
              <option value="todo">Chưa làm</option>
              <option value="prompted">Đã tạo Prompt</option>
              <option value="generated">Đã sinh Asset</option>
              <option value="in-engine">Đã vào Engine</option>
            </select>

            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm mã hoặc tên asset..."
                aria-label="Tìm kiếm trong Asset Bible"
                className="w-48 rounded-xl border border-white/12 bg-[#070912] py-1.5 pl-8 pr-3 text-xs text-white placeholder-slate-500 focus:border-emerald-400/55 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Asset List Cards */}
      <div className="mt-5 grid gap-3.5 md:grid-cols-2">
        {filteredAssets.map((item) => {
          const catMeta = ASSET_CATEGORY_META[item.category];
          const statusMeta = ASSET_STATUS_META[item.status];
          const isSchool1 = item.track === 'free-cloud-code';

          return (
            <article
              key={item.id}
              className="glass-panel flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A0D16]/90 p-4 transition hover:border-white/25"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <code className="rounded-md border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono-code text-[11px] font-bold text-amber-200">
                      {item.code}
                    </code>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono-code text-[10px] font-semibold ${catMeta.badgeClass}`}
                    >
                      {catMeta.shortLabel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono-code text-[10px] ${
                        isSchool1
                          ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                          : 'border-fuchsia-400/35 bg-fuchsia-500/10 text-fuchsia-200'
                      }`}
                    >
                      {isSchool1 ? (
                        <Terminal className="h-2.5 w-2.5" />
                      ) : (
                        <Globe className="h-2.5 w-2.5" />
                      )}
                      {isSchool1 ? 'T.Phái 1' : 'T.Phái 2'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCycleStatus(item.id)}
                      title="Bấm để chuyển nhanh trạng thái tiến độ"
                      className={`rounded-lg border px-2.5 py-0.5 font-mono-code text-[11px] font-semibold transition hover:brightness-110 ${statusMeta.badgeClass}`}
                    >
                      {statusMeta.label} ↻
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteAsset(item)}
                      aria-label={`Xóa ${item.code}`}
                      className="rounded-lg border border-white/10 p-1 text-slate-500 transition hover:border-rose-400/45 hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-2.5 text-sm font-bold text-[#F4F2EC]">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {item.brief}
                </p>
                <p className="mt-2 font-mono-code text-[11px] text-cyan-200/90">
                  Ngân sách: {item.budget}
                </p>
              </div>

              {/* Direct Action Buttons */}
              {(() => {
                const assetIdea = `[${item.code}] ${item.name} (${catMeta.shortLabel}): ${item.brief} | Ngân sách: ${item.budget} | Engine: ${project.styleDna.targetEngine}`;
                return (
                  <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        onLaunchAssetInPlayground(
                          item,
                          item.status === 'todo' ? 'find-params' : 'llm',
                          undefined,
                          undefined,
                          assetIdea
                        )
                      }
                      title={
                        item.status === 'todo'
                          ? 'Mở Studio ở Tab 1 (Tìm Params) để chốt giả định cho asset mới'
                          : 'Mở Studio biên dịch Prompt cho asset này'
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/45 bg-amber-400/14 px-3 py-1.5 text-xs font-semibold text-amber-100 transition hover:bg-amber-400/24"
                    >
                      <Play className="h-3 w-3" />
                      <span>Mở Studio</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onLaunchAssetInPlayground(
                          item,
                          'ai-tool',
                          item.recommendedTool,
                          undefined,
                          assetIdea
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/45 bg-emerald-500/14 px-3 py-1.5 text-xs font-semibold text-emerald-100 transition hover:bg-emerald-500/24"
                    >
                      <Terminal className="h-3 w-3" />
                      <span>
                        {item.recommendedTool === 'blender-cloud-bpy'
                          ? 'Colab / Script .py'
                          : 'Công cụ Web AI'}
                      </span>
                    </button>

                    {item.pipelineId && (
                      <button
                        type="button"
                        onClick={() => onLaunchAssetInPipeline(item)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-fuchsia-400/45 bg-fuchsia-500/14 px-3 py-1.5 text-xs font-semibold text-fuchsia-100 transition hover:bg-fuchsia-500/24"
                      >
                        <Workflow className="h-3 w-3" />
                        <span>Dây chuyền 5B</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        onLaunchAssetInPlayground(
                          item,
                          'critic',
                          undefined,
                          inferCriticCategoryForAsset(item),
                          assetIdea
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/45 bg-rose-500/14 px-3 py-1.5 text-xs font-semibold text-rose-100 transition hover:bg-rose-500/24"
                    >
                      <Wrench className="h-3 w-3" />
                      <span>Sửa lỗi (Critic)</span>
                    </button>
                  </div>
                );
              })()}
            </article>
          );
        })}
      </div>
    </section>
  );
}
