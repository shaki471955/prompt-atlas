import { memo, useEffect, useMemo, useRef, useState, type FormEvent, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Bookmark,
  Check,
  Copy,
  FolderPlus,
  Plus,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import type {
  PromptCategory,
  PromptCollection,
  PromptItem,
} from '../types/prompt';
import { tokenizePrompt } from '../utils/promptParser';
import { normalizeTag } from '../utils/promptFilters';
import { evaluatePromptQuality } from '../utils/promptQuality';

interface PromptCardProps {
  prompt: PromptItem;
  upvoted: boolean;
  bookmarked: boolean;
  onUpvote: (id: string) => void;
  onBookmark: (id: string) => void;
  onCopy: (prompt: PromptItem) => void;
  onOpenPlayground: (prompt: PromptItem) => void;
  selectedTags?: string[];
  onToggleTag?: (tag: string) => void;
  collections?: PromptCollection[];
  promptCollectionIds?: string[];
  onTogglePromptCollection?: (collectionId: string, promptId: string) => void;
  onCreateCollectionQuick?: (
    name: string,
    promptId: string
  ) => { ok: boolean; error?: string };
}

const CATEGORY_DOT: Record<PromptCategory, string> = {
  Engineering: 'bg-cyan-400 shadow-[0_0_8px_#22D3EE]',
  'Graphics & 3D': 'bg-amber-400 shadow-[0_0_8px_#F59E0B]',
  'Product & Business': 'bg-orange-400 shadow-[0_0_8px_#FB923C]',
  'Writing & Content': 'bg-emerald-400 shadow-[0_0_8px_#34D399]',
  'Research & Data': 'bg-sky-400 shadow-[0_0_8px_#38BDF8]',
  'AI Agents & Automation': 'bg-teal-400 shadow-[0_0_8px_#2DD4BF]',
  'Office & Slides': 'bg-indigo-400 shadow-[0_0_8px_#818CF8]',
  'Learning & Career': 'bg-rose-400 shadow-[0_0_8px_#FB7185]',
};

export const PromptCard = memo(function PromptCard({
  prompt,
  upvoted,
  bookmarked,
  onUpvote,
  onBookmark,
  onCopy,
  onOpenPlayground,
  selectedTags = [],
  onToggleTag,
  collections = [],
  promptCollectionIds = [],
  onTogglePromptCollection,
  onCreateCollectionQuick,
}: PromptCardProps) {
  const [copied, setCopied] = useState(false);
  const [isCollectionMenuOpen, setIsCollectionMenuOpen] = useState(false);
  const [quickColName, setQuickColName] = useState('');
  const [quickColError, setQuickColError] = useState<string | null>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isCollectionMenuOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setIsCollectionMenuOpen(false);
        setQuickColError(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsCollectionMenuOpen(false);
        setQuickColError(null);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCollectionMenuOpen]);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  };

  const handleQuickCopy = () => {
    onCopy(prompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleQuickCreateCollection = (e: FormEvent) => {
    e.preventDefault();
    if (!onCreateCollectionQuick) return;
    const res = onCreateCollectionQuick(quickColName, prompt.id);
    if (!res.ok) {
      setQuickColError(res.error ?? 'Tên Collection không hợp lệ.');
      return;
    }
    setQuickColName('');
    setQuickColError(null);
  };

  const snippet =
    prompt.content.length > 210
      ? `${prompt.content.slice(0, 210)}…`
      : prompt.content;
  const segments = tokenizePrompt(snippet);

  // QA-F03: Show up to 5 tags, always prioritizing active selectedTags first
  const visibleTags = useMemo(() => {
    const selectedSet = new Set(selectedTags.map(normalizeTag));
    const deduped: string[] = [];
    const seen = new Set<string>();
    for (const rawTag of prompt.tags) {
      const normalized = normalizeTag(rawTag);
      if (normalized && !seen.has(normalized)) {
        seen.add(normalized);
        deduped.push(normalized);
      }
    }
    const activeFirst = deduped.filter((t) => selectedSet.has(t));
    const others = deduped.filter((t) => !selectedSet.has(t));
    return [...activeFirst, ...others].slice(0, 5);
  }, [prompt.tags, selectedTags]);

  const selectedTagSet = useMemo(
    () => new Set(selectedTags.map(normalizeTag)),
    [selectedTags]
  );

  const inCollectionCount = promptCollectionIds.length;

  const qualityReport = useMemo(() => evaluatePromptQuality(prompt), [prompt]);

  const gradeChipClass =
    qualityReport.grade === 'S'
      ? 'border-amber-400/40 bg-amber-400/12 text-amber-200'
      : qualityReport.grade === 'A'
        ? 'border-cyan-400/35 bg-cyan-400/12 text-cyan-200'
        : 'border-white/15 bg-white/[0.05] text-slate-300';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      onPointerMove={handlePointerMove}
      className={`specular-card group relative flex flex-col justify-between rounded-2xl p-5 hover:-translate-y-0.5 ${
        isCollectionMenuOpen ? 'z-30' : 'z-0'
      }`}
    >
      <div>
        {/* Top Meta Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-300">
            <span className={`h-2 w-2 rounded-full ${CATEGORY_DOT[prompt.category]}`} />
            <span>{prompt.category}</span>
            {prompt.featured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono-code text-[10px] text-amber-300">
                <Sparkles className="h-2.5 w-2.5" />
                Nổi bật
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            {prompt.framework && (
              <span className="hidden rounded-md border border-amber-400/25 bg-amber-400/[0.08] px-2 py-0.5 font-mono-code text-[10px] text-amber-200 sm:inline-block">
                {prompt.framework}
              </span>
            )}
            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono-code text-[10px] text-slate-300">
              {prompt.model}
            </span>
            <span className="rounded-md border border-cyan-400/20 bg-cyan-400/[0.07] px-2 py-0.5 font-mono-code text-[10px] text-cyan-200">
              {prompt.difficulty}
            </span>
            <span
              title={`Điểm kiểm định: ${qualityReport.totalScore}/100 (${qualityReport.strengths.join(', ')})`}
              className={`rounded-md border px-1.5 py-0.5 font-mono-code text-[10px] tabular-nums ${gradeChipClass}`}
            >
              {qualityReport.grade}·{qualityReport.totalScore}
            </span>
          </div>
        </div>

        {/* Title & Summary */}
        <button
          type="button"
          onClick={() => onOpenPlayground(prompt)}
          className="mt-3.5 block text-left focus:outline-none"
        >
          <h3 className="font-display text-lg font-bold leading-snug text-[#F4F2EC] transition-colors group-hover:text-amber-200">
            {prompt.title}
          </h3>
        </button>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
          {prompt.summary}
        </p>

        {/* Prompt Code Preview Box */}
        <div
          onClick={() => onOpenPlayground(prompt)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenPlayground(prompt);
            }
          }}
          className="mt-4 cursor-pointer rounded-xl border border-white/[0.07] bg-[#06070B]/80 p-3.5 font-mono-code text-[11.5px] leading-relaxed text-slate-300 transition-colors hover:border-amber-400/30"
        >
          <p className="line-clamp-4 whitespace-pre-wrap break-words">
            {segments.map((seg, idx) =>
              seg.type === 'variable' ? (
                <span
                  key={idx}
                  className="mx-0.5 inline-block rounded bg-amber-400/15 px-1 text-amber-300 ring-1 ring-amber-400/30"
                >
                  {`{{${seg.value}}}`}
                </span>
              ) : (
                <span key={idx}>{seg.value}</span>
              )
            )}
          </p>
        </div>

        {/* Clickable Multi-Tag Filter Chips (up to 5 tags, selectedTags prioritized) */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          {visibleTags.map((tag) => {
            const isSelected = selectedTagSet.has(tag);
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onToggleTag?.(tag)}
                className={`rounded-md border px-2 py-0.5 font-mono-code text-[10px] transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 ${
                  isSelected
                    ? 'border-cyan-400/50 bg-cyan-400/18 text-cyan-100'
                    : 'border-transparent bg-white/[0.04] text-slate-400 hover:border-white/15 hover:bg-white/[0.08] hover:text-slate-100'
                }`}
              >
                #{tag}
              </button>
            );
          })}
          {prompt.variables.length > 0 && (
            <span className="ml-auto font-mono-code text-[10px] text-amber-300/80">
              {prompt.variables.length} biến động
            </span>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-3.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onUpvote(prompt.id)}
            aria-label="Bình chọn prompt"
            className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all ${
              upvoted
                ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
            }`}
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span className="font-mono-code tabular-nums">{prompt.votes}</span>
          </button>

          <button
            type="button"
            onClick={() => onBookmark(prompt.id)}
            aria-label="Lưu prompt"
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-all ${
              bookmarked
                ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? 'fill-amber-300' : ''}`} />
          </button>

          {/* Assign to Collection Popover (ARCH-F02: parent article elevates to z-30) */}
          {onTogglePromptCollection && (
            <div ref={popoverRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsCollectionMenuOpen((open) => !open);
                  setQuickColError(null);
                }}
                aria-expanded={isCollectionMenuOpen}
                aria-label="Gán vào Collection"
                title="Gán prompt vào Collection"
                className={`flex h-8 items-center gap-1 rounded-lg border px-2 text-xs font-medium transition-all ${
                  inCollectionCount > 0 || isCollectionMenuOpen
                    ? 'border-cyan-400/45 bg-cyan-400/14 text-cyan-200'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                }`}
              >
                <FolderPlus className="h-3.5 w-3.5" />
                {inCollectionCount > 0 && (
                  <span className="font-mono-code text-[10px] tabular-nums">
                    {inCollectionCount}
                  </span>
                )}
              </button>

              {isCollectionMenuOpen && (
                <div className="glass-panel absolute bottom-10 left-0 z-40 w-60 rounded-xl border border-white/15 bg-[#0A0E18]/98 p-2.5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.95)]">
                  <div className="mb-2 flex items-center justify-between font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                    <span>Gán vào Collection</span>
                    <span className="tabular-nums text-cyan-300">
                      {inCollectionCount} đã chọn
                    </span>
                  </div>

                  {collections.length === 0 ? (
                    <p className="py-1.5 text-[11px] text-slate-500">
                      Chưa có Collection nào. Tạo nhanh bên dưới:
                    </p>
                  ) : (
                    <div className="max-h-40 space-y-1 overflow-y-auto pr-0.5">
                      {collections.map((col) => {
                        const checked = promptCollectionIds.includes(col.id);
                        return (
                          <button
                            key={col.id}
                            type="button"
                            onClick={() =>
                              onTogglePromptCollection(col.id, prompt.id)
                            }
                            className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors ${
                              checked
                                ? 'bg-cyan-400/15 text-cyan-100'
                                : 'text-slate-300 hover:bg-white/[0.06]'
                            }`}
                          >
                            <span className="truncate">{col.name}</span>
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                checked
                                  ? 'border-cyan-400 bg-cyan-400/25 text-cyan-200'
                                  : 'border-white/20'
                              }`}
                            >
                              {checked && <Check className="h-3 w-3" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {onCreateCollectionQuick && (
                    <form
                      onSubmit={handleQuickCreateCollection}
                      className="mt-2 border-t border-white/[0.08] pt-2"
                    >
                      <div className="flex items-center gap-1">
                        <input
                          type="text"
                          value={quickColName}
                          onChange={(e) => setQuickColName(e.target.value)}
                          placeholder="Tạo Collection mới..."
                          aria-label="Tạo Collection nhanh"
                          className="w-full rounded-lg border border-white/10 bg-[#06080F] px-2 py-1 text-[11px] text-[#F4F2EC] placeholder:text-slate-500 focus:border-amber-400/45 focus:outline-none"
                        />
                        <button
                          type="submit"
                          aria-label="Thêm Collection mới"
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-amber-400/20 text-amber-200 hover:bg-amber-400/30"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {quickColError && (
                        <p className="mt-1 text-[10px] text-rose-300">
                          {quickColError}
                        </p>
                      )}
                    </form>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleQuickCopy}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-all hover:border-white/25 hover:bg-white/[0.08]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Đã chép</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenPlayground(prompt)}
            className="flex items-center gap-1.5 rounded-lg border border-amber-400/35 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-all hover:border-amber-300/60 hover:bg-amber-400/20"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Playground</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
});
