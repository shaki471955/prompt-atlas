import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileJson,
  FileText,
  Upload,
  X,
} from 'lucide-react';
import type {
  ExportFormat,
  ExportScope,
  ImportValidationResult,
  PromptItem,
} from '../types/prompt';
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
  onClose: () => void;
  onImportPrompts: (result: ImportValidationResult) => void;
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
  onClose,
  onImportPrompts,
  onNotify,
}: TransferModalProps) {
  const [scope, setScope] = useState<ExportScope>('all');
  const [lastImportResult, setLastImportResult] =
    useState<ImportValidationResult | null>(null);
  const [importing, setImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    onNotify(
      `Đã xuất ${activeScopePrompts.length} prompt ra tệp ${filename}`,
      { variant: 'success', durationMs: 3600 }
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
      // Always reset input so selecting the same file again triggers onChange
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
        aria-label="Xuất và nhập bộ Prompt"
        className="glass-panel flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0D16]/96"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#F4F2EC]">
              Xuất / Nhập Bộ Prompt
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Sao lưu ra JSON / Markdown có cấu trúc hoặc gộp bộ Prompt từ tệp
              JSON với kiểm định schema chặt chẽ.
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
                      <span className="text-xs font-semibold">{opt.label}</span>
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
                <span>Tải xuống .Markdown ({activeScopePrompts.length})</span>
              </button>
            </div>

            {activeScopePrompts.length === 0 && (
              <p className="mt-2 text-[11px] text-amber-300/80">
                Phạm vi này hiện có 0 prompt. Hãy chọn phạm vi khác hoặc đánh dấu
                thêm prompt trước khi xuất.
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
                Hỗ trợ tệp xuất PromptAtlas v1.5, bản sao lưu Vault v1.0 và mảng{' '}
                <code className="font-mono-code text-amber-300">
                  PromptItem[]
                </code>
                . Tự động bỏ qua prompt trùng ID &amp; lọc bỏ dữ liệu sai schema.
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
                          {lastImportResult.errors.slice(0, 4).map((err, i) => (
                            <li key={i}>{err}</li>
                          ))}
                          {lastImportResult.errors.length > 4 && (
                            <li>
                              ...và {lastImportResult.errors.length - 4} lỗi khác.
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
      </motion.div>
    </motion.div>
  );
}
