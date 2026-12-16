import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Download,
  FolderPlus,
  Plus,
  X,
} from 'lucide-react';
import type { PromptCollection } from '../types/prompt';

interface BulkSelectionBarProps {
  selectedCount: number;
  collections: PromptCollection[];
  onBookmarkAll: () => void;
  onAssignCollection: (collectionId: string) => void;
  onCreateCollectionAndAssign: (
    name: string
  ) => { ok: boolean; error?: string };
  onExportJson: () => void;
  onCopyMarkdown: () => void;
  onClearSelection: () => void;
}

export function BulkSelectionBar({
  selectedCount,
  collections,
  onBookmarkAll,
  onAssignCollection,
  onCreateCollectionAndAssign,
  onExportJson,
  onCopyMarkdown,
  onClearSelection,
}: BulkSelectionBarProps) {
  const [isCollectionOpen, setIsCollectionOpen] = useState(false);
  const [newColName, setNewColName] = useState('');
  const [colError, setColError] = useState<string | null>(null);
  const [copiedMd, setCopiedMd] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isCollectionOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setIsCollectionOpen(false);
        setColError(null);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isCollectionOpen]);

  if (selectedCount === 0) return null;

  const handleCreateSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = onCreateCollectionAndAssign(newColName);
    if (!res.ok) {
      setColError(res.error ?? 'Tên Collection không hợp lệ.');
      return;
    }
    setNewColName('');
    setColError(null);
    setIsCollectionOpen(false);
  };

  const handleCopyMd = () => {
    onCopyMarkdown();
    setCopiedMd(true);
    window.setTimeout(() => setCopiedMd(false), 1600);
  };

  return (
    <div
      role="region"
      aria-label="Thanh thao tác hàng loạt"
      className="fixed bottom-4 left-1/2 z-40 w-[min(95vw,56rem)] -translate-x-1/2"
    >
      <div className="glass-panel flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-amber-400/40 bg-[#0A0E18]/95 px-4 py-3 shadow-[0_24px_60px_-10px_rgba(0,0,0,0.95),0_0_32px_-10px_rgba(245,158,11,0.35)] backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 min-w-[28px] items-center justify-center rounded-lg bg-amber-400/20 px-2 font-mono-code text-xs font-bold tabular-nums text-amber-200 ring-1 ring-amber-400/45">
            {selectedCount}
          </span>
          <span className="text-xs font-semibold text-[#F4F2EC] sm:text-sm">
            Đã chọn {selectedCount} mẫu
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onBookmarkAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/45 hover:bg-amber-400/15 hover:text-amber-100"
          >
            <Bookmark className="h-3.5 w-3.5 text-amber-300" />
            <span>Lưu tất cả</span>
          </button>

          <div ref={popoverRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setIsCollectionOpen((v) => !v);
                setColError(null);
              }}
              aria-expanded={isCollectionOpen}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/12 px-3 py-1.5 text-xs font-medium text-cyan-100 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/20"
            >
              <FolderPlus className="h-3.5 w-3.5" />
              <span>Thêm vào Collection</span>
            </button>

            {isCollectionOpen && (
              <div className="glass-panel absolute bottom-full right-0 z-50 mb-2.5 w-64 rounded-2xl border border-white/15 bg-[#0A0E18]/98 p-3 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.95)]">
                <div className="mb-2 font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                  Gán {selectedCount} mẫu vào Collection
                </div>

                {collections.length > 0 && (
                  <div className="mb-2 max-h-40 space-y-1 overflow-y-auto pr-0.5">
                    {collections.map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => {
                          onAssignCollection(col.id);
                          setIsCollectionOpen(false);
                        }}
                        className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs text-slate-200 transition-colors hover:bg-cyan-400/15 hover:text-cyan-100"
                      >
                        <span className="truncate">{col.name}</span>
                        <span className="font-mono-code text-[10px] text-slate-400 tabular-nums">
                          {col.promptIds.length}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                <form
                  onSubmit={handleCreateSubmit}
                  className="border-t border-white/[0.08] pt-2"
                >
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={newColName}
                      onChange={(e) => setNewColName(e.target.value)}
                      placeholder="Tạo Collection mới..."
                      aria-label="Tạo Collection mới cho các mẫu đã chọn"
                      className="w-full rounded-lg border border-white/10 bg-[#06080F] px-2.5 py-1.5 text-xs text-[#F4F2EC] placeholder:text-slate-500 focus:border-amber-400/45 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Tạo và thêm vào Collection"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-400/20 text-amber-200 hover:bg-amber-400/35"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {colError && (
                    <p className="mt-1 text-[10px] text-rose-300">{colError}</p>
                  )}
                </form>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Xuất JSON</span>
          </button>

          <button
            type="button"
            onClick={handleCopyMd}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/18 px-3 py-1.5 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-400/28"
          >
            {copiedMd ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-300" />
                <span>Đã chép MD</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Sao chép Markdown</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClearSelection}
            aria-label="Bỏ chọn tất cả"
            className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:border-rose-400/40 hover:bg-rose-500/15 hover:text-rose-200"
          >
            <X className="h-3.5 w-3.5" />
            <span>Bỏ chọn</span>
          </button>
        </div>
      </div>
    </div>
  );
}
