import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Check,
  Copy,
  CornerDownLeft,
  Cpu,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  CommandPaletteItem,
  ProductionPipeline,
  PromptItem,
  SkillCatalogItem,
} from '../types/prompt';
import {
  getNextActiveIndex,
  searchCommandPalette,
} from '../utils/commandPalette';

interface CommandPaletteProps {
  isOpen: boolean;
  prompts: PromptItem[];
  pipelines?: readonly ProductionPipeline[];
  skills: SkillCatalogItem[];
  onClose: () => void;
  onSelectPrompt: (prompt: PromptItem) => void;
  onSelectPipeline?: (pipeline: ProductionPipeline) => void;
  onSelectSkill: (skill: SkillCatalogItem) => void;
  onCopyPrompt: (prompt: PromptItem) => void;
  onCopySkill: (skill: SkillCatalogItem) => void;
}

export function CommandPalette({
  isOpen,
  prompts,
  pipelines = [],
  skills,
  onClose,
  onSelectPrompt,
  onSelectPipeline,
  onSelectSkill,
  onCopyPrompt,
  onCopySkill,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const items = useMemo<CommandPaletteItem[]>(
    () => searchCommandPalette(query, prompts, skills, {}, pipelines),
    [query, prompts, skills, pipelines]
  );

  const promptItems = useMemo(
    () => items.filter((item) => item.kind === 'prompt'),
    [items]
  );
  const pipelineItems = useMemo(
    () => items.filter((item) => item.kind === 'pipeline'),
    [items]
  );
  const skillItems = useMemo(
    () => items.filter((item) => item.kind === 'skill'),
    [items]
  );

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIndex(0);
    setCopiedKey(null);
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(items.length > 0 ? 0 : -1);
  }, [query, items.length]);

  useEffect(() => {
    if (!isOpen || activeIndex < 0) return;
    itemRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, isOpen]);

  // Capture-phase keyboard handler (ADR-03 / F-04):
  // Intercepts Escape before bubble-phase listeners in underlying z-50 modals.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopImmediatePropagation();
        setActiveIndex((prev) => getNextActiveIndex(prev, 1, items.length));
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopImmediatePropagation();
        setActiveIndex((prev) => getNextActiveIndex(prev, -1, items.length));
        return;
      }

      if (e.key === 'Enter') {
        if (e.target instanceof HTMLButtonElement) {
          return;
        }
        if (items.length === 0 || activeIndex < 0 || activeIndex >= items.length) {
          return;
        }
        e.preventDefault();
        e.stopImmediatePropagation();
        const selected = items[activeIndex];
        if (selected.kind === 'prompt') {
          onSelectPrompt(selected.prompt);
        } else if (selected.kind === 'pipeline') {
          onSelectPipeline?.(selected.pipeline);
        } else {
          onSelectSkill(selected.skill);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [
    isOpen,
    items,
    activeIndex,
    onClose,
    onSelectPrompt,
    onSelectPipeline,
    onSelectSkill,
  ]);

  const handleQuickCopy = (item: CommandPaletteItem) => {
    if (item.kind === 'prompt') {
      onCopyPrompt(item.prompt);
    } else if (item.kind === 'pipeline') {
      const summary = [
        `Dây chuyền: ${item.pipeline.title}`,
        `Vibe: ${item.pipeline.vibeFocus} · ${item.pipeline.vibeStyle}`,
        `Toolchain: ${item.pipeline.zeroCostToolchain.join(' · ')}`,
        `Mô tả: ${item.pipeline.summary}`,
      ].join('\n');
      void navigator.clipboard?.writeText(summary).catch(() => {});
    } else {
      onCopySkill(item.skill);
    }
    setCopiedKey(item.id);
    window.setTimeout(() => {
      setCopiedKey((curr) => (curr === item.id ? null : curr));
    }, 1500);
  };

  const renderRow = (item: CommandPaletteItem, flatIndex: number) => {
    const isActive = flatIndex === activeIndex;
    const isCopied = copiedKey === item.id;

    return (
      <div
        key={item.id}
        ref={(el) => {
          itemRefs.current[flatIndex] = el;
        }}
        role="option"
        aria-selected={isActive}
        onMouseEnter={() => setActiveIndex(flatIndex)}
        onClick={() => {
          if (item.kind === 'prompt') {
            onSelectPrompt(item.prompt);
          } else if (item.kind === 'pipeline') {
            onSelectPipeline?.(item.pipeline);
          } else {
            onSelectSkill(item.skill);
          }
        }}
        className={`group flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-all ${
          isActive
            ? 'border-amber-400/45 bg-amber-400/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
            : 'border-transparent bg-transparent hover:bg-white/[0.04]'
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {item.kind === 'prompt' ? (
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            ) : item.kind === 'pipeline' ? (
              <Layers className="h-3.5 w-3.5 shrink-0 text-fuchsia-300" />
            ) : (
              <Cpu className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
            )}
            <span className="truncate font-display text-sm font-semibold text-[#F4F2EC]">
              {item.kind === 'prompt'
                ? item.prompt.title
                : item.kind === 'pipeline'
                  ? item.pipeline.title
                  : item.skill.nameVi}
            </span>
          </div>
          <p className="mt-0.5 truncate text-[11.5px] text-slate-400">
            {item.kind === 'prompt'
              ? item.prompt.summary
              : item.kind === 'pipeline'
                ? item.pipeline.summary
                : item.skill.summary}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-1.5 font-mono-code text-[10px]">
            {item.kind === 'prompt' ? (
              <>
                <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-slate-300">
                  {item.prompt.category}
                </span>
                <span className="rounded bg-amber-400/10 px-1.5 py-0.5 text-amber-200">
                  {item.prompt.model}
                </span>
                {item.prompt.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-slate-500">
                    #{tag}
                  </span>
                ))}
              </>
            ) : item.kind === 'pipeline' ? (
              <>
                <span className="rounded bg-fuchsia-400/15 px-1.5 py-0.5 text-fuchsia-200">
                  Dây chuyền 5 Bước
                </span>
                <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-slate-200">
                  {item.pipeline.productionTrack === 'free-cloud-code'
                    ? 'T.Phái 1 · Cloud/Code'
                    : 'T.Phái 2 · Plugin Web'}
                </span>
                <span className="rounded bg-amber-400/12 px-1.5 py-0.5 text-amber-200">
                  {item.pipeline.vibeFocus}
                </span>
              </>
            ) : (
              <>
                <span className="rounded bg-cyan-400/10 px-1.5 py-0.5 text-cyan-200">
                  {item.skill.slug}
                </span>
                <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-slate-300">
                  {item.skill.domain}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleQuickCopy(item);
            }}
            title={
              item.kind === 'prompt'
                ? 'Sao chép nhanh nội dung prompt'
                : item.kind === 'pipeline'
                  ? 'Sao chép tóm tắt dây chuyền'
                  : 'Sao chép lệnh kích hoạt skill'
            }
            className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-slate-200 transition-colors hover:border-amber-400/40 hover:bg-amber-400/15 hover:text-amber-100"
          >
            {isCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="hidden text-emerald-300 sm:inline">Đã chép</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>
          {isActive && (
            <span className="hidden items-center gap-1 rounded-md border border-amber-400/30 bg-amber-400/10 px-1.5 py-1 font-mono-code text-[10px] text-amber-200 sm:inline-flex">
              <CornerDownLeft className="h-3 w-3" />
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/75 px-3 pt-[8vh] backdrop-blur-md sm:px-4 sm:pt-[11vh]"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette tìm kiếm nhanh Prompt, Dây chuyền và Skill"
            className="glass-panel flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0A0D16]/96 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)]"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-amber-300" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm nhanh Prompt, Dây chuyền hoặc Skill (vd: diablo 4, dst, poe2, blender cloud, meshy)..."
                className="w-full bg-transparent text-sm text-[#F4F2EC] placeholder:text-slate-500 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Xóa từ khóa"
                  className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng Command Palette"
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 font-mono-code text-[10px] text-slate-400 hover:text-white"
              >
                ESC
              </button>
            </div>

            {/* Results List */}
            <div
              role="listbox"
              aria-label="Kết quả Command Palette"
              className="flex-1 space-y-4 overflow-y-auto p-3"
            >
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Sparkles className="h-6 w-6 text-amber-300/60" />
                  <p className="mt-3 text-sm font-medium text-slate-200">
                    Không tìm thấy Prompt, Dây chuyền hoặc Skill khớp &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Thử tìm theo vibe (dst, diablo, poe2), công cụ (blender, meshy, leonardo) hoặc skill (ui-ux, pm-master).
                  </p>
                </div>
              ) : (
                <>
                  {promptItems.length > 0 && (
                    <div>
                      <div className="mb-1.5 flex items-center justify-between px-2 font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                        <span>Kho Prompt ({promptItems.length})</span>
                        <span>Enter mở Playground</span>
                      </div>
                      <div className="space-y-1">
                        {promptItems.map((item, idx) => renderRow(item, idx))}
                      </div>
                    </div>
                  )}

                  {pipelineItems.length > 0 && (
                    <div>
                      <div className="mb-1.5 flex items-center justify-between px-2 font-mono-code text-[10px] uppercase tracking-wider text-fuchsia-300/90">
                        <span>Dây chuyền Sản xuất ({pipelineItems.length})</span>
                        <span>Enter mở Dây chuyền</span>
                      </div>
                      <div className="space-y-1">
                        {pipelineItems.map((item, idx) =>
                          renderRow(item, promptItems.length + idx)
                        )}
                      </div>
                    </div>
                  )}

                  {skillItems.length > 0 && (
                    <div>
                      <div className="mb-1.5 flex items-center justify-between px-2 font-mono-code text-[10px] uppercase tracking-wider text-cyan-300/80">
                        <span>SkillHub Việt Hóa ({skillItems.length})</span>
                        <span>Enter mở Explorer</span>
                      </div>
                      <div className="space-y-1">
                        {skillItems.map((item, idx) =>
                          renderRow(
                            item,
                            promptItems.length + pipelineItems.length + idx
                          )
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer Shortcuts Legend */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#070910]/90 px-4 py-2.5 font-mono-code text-[10px] text-slate-400">
              <div className="flex items-center gap-3">
                <span>↑↓ Di chuyển</span>
                <span>Enter Mở ngay</span>
                <span>Esc Đóng</span>
              </div>
              <span className="tabular-nums text-slate-500">
                {items.length} mục khớp
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
