import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileJson,
  FileText,
  FolderKanban,
  Upload,
  X,
} from 'lucide-react';
import type {
  ExportFormat,
  ExportScope,
  GameProjectsWorkspace,
  ImportValidationResult,
  PipelinePersistedState,
  PromptItem,
} from '../types/prompt';
import {
  buildProjectKitFilename,
  parseAndValidateProjectKitText,
  serializeProjectKitToJson,
  type ProjectKitImportResult,
} from '../utils/projectKitTransfer';
import {
  MAX_IMPORT_BYTES,
  buildExportFilename,
  getScopedPrompts,
  parseAndValidateImportText,
  serializePromptsToJson,
  serializePromptsToMarkdown,
} from '../utils/promptTransfer';

interface TransferModalProps {
  prompts: PromptItem[];
  filteredPrompts: PromptItem[];
  bookmarkedIds: string[];
  gameProjectsWorkspace: GameProjectsWorkspace;
  pipelineState: PipelinePersistedState;
  customPrompts: PromptItem[];
  onClose: () => void;
  onImportPrompts: (result: ImportValidationResult) => void;
  onImportProjectKit: (
    result: Extract<ProjectKitImportResult, { ok: true }>
  ) => void;
  onNotify: (
    message: string,
    options?: { variant?: 'info' | 'success' | 'error'; durationMs?: number }
  ) => void;
}

const SCOPE_OPTIONS: { id: ExportScope; label: string; hint: string }[] = [
  {
    id: 'all',
    label: 'Toàn bộ kho',
    hint: 'Tất cả prompt gốc + prompt tự tạo & đã nhập',
  },
  {
    id: 'filtered',
    label: 'Đang lọc hiện tại',
    hint: 'Đúng danh sách đang hiển thị theo bộ lọc & tag',
  },
  {
    id: 'saved',
    label: 'Danh sách đã lưu',
    hint: 'Các prompt bạn đã bấm đánh dấu Bookmark',
  },
];

export function TransferModal({
  prompts,
  filteredPrompts,
  bookmarkedIds,
  gameProjectsWorkspace,
  pipelineState,
  customPrompts,
  onClose,
  onImportPrompts,
  onImportProjectKit,
  onNotify,
}: TransferModalProps) {
  const [transferTab, setTransferTab] = useState<'prompts' | 'project-kit'>(
    'prompts'
  );
  const [scope, setScope] = useState<ExportScope>('all');
  const [lastImportResult, setLastImportResult] =
    useState<ImportValidationResult | null>(null);
  const [lastKitResult, setLastKitResult] =
    useState<ProjectKitImportResult | null>(null);
  const [importing, setImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const kitFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const countsByScope = useMemo<Record<ExportScope, number>>(
    () => ({
      all: prompts.length,
      filtered: filteredPrompts.length,
      saved: getScopedPrompts('saved', prompts, filteredPrompts, bookmarkedIds)
        .length,
    }),
    [prompts, filteredPrompts, bookmarkedIds]
  );

  const activeScopePrompts = useMemo(
    () => getScopedPrompts(scope, prompts, filteredPrompts, bookmarkedIds),
    [scope, prompts, filteredPrompts, bookmarkedIds]
  );

  const activeProject = useMemo(
    () =>
      gameProjectsWorkspace.projects.find(
        (p) => p.id === gameProjectsWorkspace.activeProjectId
      ) ?? gameProjectsWorkspace.projects[0],
    [gameProjectsWorkspace]
  );

  const totalAssetsCount = useMemo(
    () =>
      gameProjectsWorkspace.projects.reduce(
        (sum, proj) => sum + proj.assets.length,
        0
      ),
    [gameProjectsWorkspace.projects]
  );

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

  const handleExport = (format: ExportFormat) => {
    if (activeScopePrompts.length === 0) {
      onNotify('Phạm vi đang chọn có 0 prompt — không thể xuất tệp rỗng.', {
        variant: 'error',
        durationMs: 4500,
      });
      return;
    }

    const content =
      format === 'json'
        ? serializePromptsToJson(activeScopePrompts, scope)
        : serializePromptsToMarkdown(activeScopePrompts, scope);

    const mimeType =
      format === 'json'
        ? 'application/json;charset=utf-8'
        : 'text/markdown;charset=utf-8';
    const filename = buildExportFilename(scope, format);

    triggerDownload(content, mimeType, filename);

    onNotify(
      `Đã xuất ${activeScopePrompts.length} prompt ra tệp ${filename}`,
      { variant: 'success', durationMs: 3600 }
    );
  };

  const handleExportProjectKit = () => {
    const json = serializeProjectKitToJson({
      workspace: gameProjectsWorkspace,
      pipelineState,
      customPrompts,
    });
    const filename = buildProjectKitFilename(
      activeProject?.name ?? 'promptatlas-studio'
    );
    triggerDownload(json, 'application/json;charset=utf-8', filename);
    onNotify(
      `Đã xuất Full Project Kit (${gameProjectsWorkspace.projects.length} dự án, ${totalAssetsCount} assets) -> ${filename}`,
      { variant: 'success', durationMs: 4000 }
    );
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    try {
      if (file.size > MAX_IMPORT_BYTES) {
        const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
        const oversized: ImportValidationResult = {
          validPrompts: [],
          addedCount: 0,
          skippedDuplicateCount: 0,
          invalidCount: 0,
          errors: [
            `Tệp "${file.name}" nặng ${sizeMb} MB, vượt giới hạn tối đa 5 MB.`,
          ],
          fatalError: `Tệp vượt giới hạn tối đa 5 MB (${sizeMb} MB).`,
        };
        setLastImportResult(oversized);
        onImportPrompts(oversized);
        return;
      }

      const text = await file.text();
      const existingIds = new Set(prompts.map((p) => p.id));
      const result = parseAndValidateImportText(text, existingIds);
      setLastImportResult(result);
      onImportPrompts(result);
    } catch {
      const readErr: ImportValidationResult = {
        validPrompts: [],
        addedCount: 0,
        skippedDuplicateCount: 0,
        invalidCount: 0,
        errors: ['Không thể đọc tệp từ thiết bị.'],
        fatalError: 'Không thể đọc tệp đã chọn.',
      };
      setLastImportResult(readErr);
      onImportPrompts(readErr);
    } finally {
      setImporting(false);
      e.target.value = '';
    }
  };

  const handleKitFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    try {
      if (file.size > MAX_IMPORT_BYTES) {
        const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
        const errRes: ProjectKitImportResult = {
          ok: false,
          fatalError: `Tệp Project Kit vượt giới hạn 5 MB (${sizeMb} MB).`,
          errors: [`Tệp "${file.name}" quá lớn.`],
        };
        setLastKitResult(errRes);
        onNotify(errRes.fatalError, { variant: 'error' });
        return;
      }

      const text = await file.text();
      const existingPromptIds = new Set(prompts.map((p) => p.id));
      const result = parseAndValidateProjectKitText(text, existingPromptIds);
      setLastKitResult(result);
      if (result.ok) {
        onImportProjectKit(result);
      } else {
        onNotify(result.fatalError, { variant: 'error' });
      }
    } catch {
      const readErr: ProjectKitImportResult = {
        ok: false,
        fatalError: 'Không thể đọc tệp Project Kit đã chọn.',
        errors: ['Lỗi đọc tệp trên thiết bị.'],
      };
      setLastKitResult(readErr);
      onNotify(readErr.fatalError, { variant: 'error' });
    } finally {
      setImporting(false);
      e.target.value = '';
    }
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
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Xuất và nhập bộ Prompt và Full Project Kit"
        className="glass-panel flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0D16]/96"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#F4F2EC]">
              Xuất / Nhập Prompt &amp; Project Kit
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Sao lưu bộ Prompt lẻ hoặc đóng gói toàn bộ Dự án Game (Style DNA
              + Asset Bible + Tiến độ Dây chuyền).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ Xuất / Nhập"
            className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-400 transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="border-b border-white/[0.08] bg-[#070911] px-6 py-2.5">
          <div
            role="tablist"
            aria-label="Chế độ Xuất Nhập"
            className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#05070D] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={transferTab === 'prompts'}
              onClick={() => setTransferTab('prompts')}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                transferTab === 'prompts'
                  ? 'border border-amber-400/50 bg-amber-400/15 text-amber-100'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileJson className="h-3.5 w-3.5" />
              <span>Bộ Prompt (.JSON / .MD)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={transferTab === 'project-kit'}
              onClick={() => setTransferTab('project-kit')}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                transferTab === 'project-kit'
                  ? 'border border-emerald-400/50 bg-emerald-500/18 text-emerald-100'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FolderKanban className="h-3.5 w-3.5" />
              <span>Full Project Kit (v4.3)</span>
            </button>
          </div>
        </div>

        {transferTab === 'prompts' ? (
          <div className="space-y-6 overflow-y-auto px-6 py-5">
            {/* Export Section */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-200">
                  <Download className="h-3.5 w-3.5" />
                  <span>1. Xuất bộ Prompt (.JSON / .MD)</span>
                </h3>
                <span className="font-mono-code text-[11px] tabular-nums text-slate-400">
                  Đang chọn: {activeScopePrompts.length} prompt
                </span>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-3">
                {SCOPE_OPTIONS.map((opt) => {
                  const active = scope === opt.id;
                  const count = countsByScope[opt.id];
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setScope(opt.id)}
                      aria-pressed={active}
                      className={`rounded-2xl border p-3 text-left transition-all ${
                        active
                          ? 'border-amber-400/50 bg-amber-400/12 text-[#F4F2EC]'
                          : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold">
                          {opt.label}
                        </span>
                        <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono-code text-[10px] tabular-nums">
                          {count}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-400">
                        {opt.hint}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={activeScopePrompts.length === 0}
                  onClick={() => handleExport('json')}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_10px_28px_-8px_rgba(245,158,11,0.65)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FileJson className="h-4 w-4" />
                  <span>Tải xuống .JSON ({activeScopePrompts.length})</span>
                </button>

                <button
                  type="button"
                  disabled={activeScopePrompts.length === 0}
                  onClick={() => handleExport('md')}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/12 px-4 py-2.5 text-xs font-semibold text-cyan-100 transition-all hover:border-cyan-300/60 hover:bg-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FileText className="h-4 w-4" />
                  <span>
                    Tải xuống .Markdown ({activeScopePrompts.length})
                  </span>
                </button>
              </div>

              {activeScopePrompts.length === 0 && (
                <p className="mt-2 text-[11px] text-amber-300/80">
                  Phạm vi này hiện có 0 prompt. Hãy chọn phạm vi khác hoặc đánh
                  dấu thêm prompt trước khi xuất.
                </p>
              )}
            </div>

            {/* Import Section */}
            <div className="border-t border-white/[0.08] pt-5">
              <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-200">
                <Upload className="h-3.5 w-3.5" />
                <span>2. Nhập bộ Prompt từ tệp .JSON (Tối đa 5 MB)</span>
              </h3>

              <div className="rounded-2xl border border-dashed border-white/15 bg-[#06080F]/85 p-5 text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label="Chọn tệp JSON để nhập prompt"
                />
                <p className="text-xs text-slate-300">
                  Hỗ trợ tệp xuất PromptAtlas v1.5, bản sao lưu Vault v1.0 và
                  mảng{' '}
                  <code className="font-mono-code text-amber-300">
                    PromptItem[]
                  </code>
                  . Tự động bỏ qua prompt trùng ID &amp; lọc bỏ dữ liệu sai
                  schema.
                </p>
                <button
                  type="button"
                  disabled={importing}
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-3.5 inline-flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/12 px-4 py-2 text-xs font-semibold text-amber-200 transition-all hover:border-amber-300/60 hover:bg-amber-400/20 disabled:opacity-50"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>
                    {importing ? 'Đang kiểm định schema...' : 'Chọn tệp .JSON'}
                  </span>
                </button>
              </div>

              {lastImportResult && (
                <div
                  className={`mt-3.5 rounded-2xl border p-3.5 text-xs ${
                    lastImportResult.fatalError
                      ? 'border-rose-400/40 bg-rose-500/10 text-rose-100'
                      : lastImportResult.addedCount > 0
                        ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-100'
                        : 'border-amber-400/40 bg-amber-500/10 text-amber-100'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {lastImportResult.fatalError ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    )}
                    <div className="min-w-0 flex-1">
                      {lastImportResult.fatalError ? (
                        <p className="font-medium">
                          {lastImportResult.fatalError}
                        </p>
                      ) : (
                        <p className="font-medium">
                          Kết quả gộp: đã thêm{' '}
                          <strong className="font-mono-code">
                            {lastImportResult.addedCount}
                          </strong>{' '}
                          · bỏ qua trùng ID{' '}
                          <strong className="font-mono-code">
                            {lastImportResult.skippedDuplicateCount}
                          </strong>{' '}
                          · không hợp lệ{' '}
                          <strong className="font-mono-code">
                            {lastImportResult.invalidCount}
                          </strong>
                          .
                        </p>
                      )}

                      {!lastImportResult.fatalError &&
                        lastImportResult.errors.length > 0 && (
                          <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[11px] text-slate-300">
                            {lastImportResult.errors
                              .slice(0, 4)
                              .map((err, i) => (
                                <li key={i}>{err}</li>
                              ))}
                            {lastImportResult.errors.length > 4 && (
                              <li>
                                ...và {lastImportResult.errors.length - 4} lỗi
                                khác.
                              </li>
                            )}
                          </ul>
                        )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-5 overflow-y-auto px-6 py-5">
            <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.05] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-200">
                  <FolderKanban className="h-4 w-4 text-emerald-300" />
                  <span>Gói Toàn Bộ Studio Dự Án Game</span>
                </h3>
                <span className="rounded-md bg-emerald-400/20 px-2 py-0.5 font-mono-code text-[10px] text-emerald-200">
                  Schema v2 · Backup 1 file
                </span>
              </div>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-4">
                <div className="rounded-xl border border-white/10 bg-[#05070D] p-3">
                  <div className="font-mono-code text-[10px] text-slate-400">
                    Dự án Game
                  </div>
                  <div className="mt-1 font-mono-code text-base font-bold text-white">
                    {gameProjectsWorkspace.projects.length}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#05070D] p-3">
                  <div className="font-mono-code text-[10px] text-slate-400">
                    Tổng Assets
                  </div>
                  <div className="mt-1 font-mono-code text-base font-bold text-cyan-200">
                    {totalAssetsCount}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#05070D] p-3">
                  <div className="font-mono-code text-[10px] text-slate-400">
                    Style DNA Active
                  </div>
                  <div className="mt-1 truncate font-mono-code text-xs font-bold text-emerald-200">
                    {activeProject?.styleDna.vibeFocus ?? 'Diablo IV'}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#05070D] p-3">
                  <div className="font-mono-code text-[10px] text-slate-400">
                    Custom Prompts
                  </div>
                  <div className="mt-1 font-mono-code text-base font-bold text-amber-200">
                    {customPrompts.length}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleExportProjectKit}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_10px_28px_-8px_rgba(16,185,129,0.55)] transition hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                <span>Tải Full Project Kit (.json)</span>
              </button>
            </div>

            <div className="border-t border-white/[0.08] pt-5">
              <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-200">
                <Upload className="h-3.5 w-3.5" />
                <span>Khôi Phục / Chuyển Máy Từ Project Kit (.json)</span>
              </h3>

              <div className="rounded-2xl border border-dashed border-cyan-400/25 bg-[#06080F]/85 p-5 text-center">
                <input
                  ref={kitFileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleKitFileChange}
                  className="hidden"
                  aria-label="Chọn tệp Full Project Kit JSON"
                />
                <p className="text-xs text-slate-300">
                  Khôi phục toàn bộ{' '}
                  <strong className="text-white">
                    Style DNA, danh sách Asset Bible, tiến độ Dây chuyền
                  </strong>{' '}
                  và gộp thêm custom prompts từ máy khác hoặc đồng đội.
                </p>
                <button
                  type="button"
                  disabled={importing}
                  onClick={() => kitFileInputRef.current?.click()}
                  className="mt-3.5 inline-flex items-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-400/12 px-4 py-2 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-400/22 disabled:opacity-50"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>
                    {importing
                      ? 'Đang kiểm định Project Kit...'
                      : 'Chọn tệp Project Kit .JSON'}
                  </span>
                </button>
              </div>

              {lastKitResult && (
                <div
                  className={`mt-3.5 rounded-2xl border p-3.5 text-xs ${
                    lastKitResult.ok
                      ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-100'
                      : 'border-rose-400/40 bg-rose-500/10 text-rose-100'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {lastKitResult.ok ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                    )}
                    <div className="min-w-0 flex-1">
                      {lastKitResult.ok ? (
                        <p className="font-medium">
                          Đã nạp{' '}
                          <strong className="font-mono-code">
                            {lastKitResult.projects.length}
                          </strong>{' '}
                          dự án ({lastKitResult.totalAssetsCount} assets) · thêm{' '}
                          <strong className="font-mono-code">
                            {lastKitResult.promptImport.addedCount}
                          </strong>{' '}
                          custom prompt.
                        </p>
                      ) : (
                        <p className="font-medium">
                          {lastKitResult.fatalError}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
