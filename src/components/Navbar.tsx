import {
  ArrowLeftRight,
  Bookmark,
  Command,
  Grid2x2,
  Orbit,
  Pause,
  Play,
  Plus,
  Sparkles,
} from 'lucide-react';
import type { GraphicsMode } from '../types/prompt';

interface NavbarProps {
  graphicsMode: GraphicsMode;
  onChangeGraphicsMode: (mode: GraphicsMode) => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  savedCount: number;
  onlySaved: boolean;
  onToggleOnlySaved: () => void;
  onOpenCompose: () => void;
  onOpenTransfer: () => void;
  onOpenCommandPalette?: () => void;
}

const MODE_ITEMS: { id: GraphicsMode; label: string; icon: typeof Sparkles }[] = [
  { id: 'prism', label: 'Prism', icon: Sparkles },
  { id: 'lattice', label: '3D Lattice', icon: Orbit },
  { id: 'grid', label: 'Grid', icon: Grid2x2 },
];

export function Navbar({
  graphicsMode,
  onChangeGraphicsMode,
  reducedMotion,
  onToggleReducedMotion,
  savedCount,
  onlySaved,
  onToggleOnlySaved,
  onOpenCompose,
  onOpenTransfer,
  onOpenCommandPalette,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#07080D]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-6 sm:py-3.5 lg:px-8">
        {/* Brand Emblem */}
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2 focus:outline-none sm:gap-3"
        >
          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-gradient-to-br from-amber-500/20 via-slate-900 to-cyan-500/20 shadow-[0_0_24px_-6px_rgba(245,158,11,0.55)] transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9">
            <span className="font-display text-xs font-extrabold tracking-tight text-amber-300 sm:text-sm">
              PA
            </span>
          </div>
          <div className="min-w-0 leading-none">
            <div className="flex items-center gap-2">
              <span className="truncate font-display text-sm font-bold tracking-tight text-[#F4F2EC] sm:text-base">
                PromptAtlas
              </span>
              <span className="hidden rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono-code text-[10px] font-medium uppercase tracking-wider text-cyan-300 sm:inline-block">
                WebGL Studio
              </span>
            </div>
            <p className="mt-0.5 hidden text-[11px] text-slate-400 sm:block">
              Kho Prompt Kỹ Thuật &amp; Playground
            </p>
          </div>
        </a>

        {/* Live WebGL Shader Mode HUD */}
        <div
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex"
          role="group"
          aria-label="Chế độ đồ họa WebGL"
        >
          {MODE_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = graphicsMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChangeGraphicsMode(id)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'bg-amber-400/15 text-amber-200 shadow-[inset_0_0_0_1px_rgba(245,158,11,0.4)]'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={onToggleReducedMotion}
            aria-label={reducedMotion ? 'Bật chuyển động GPU' : 'Giảm chuyển động'}
            aria-pressed={reducedMotion}
            title={reducedMotion ? 'Bật chuyển động GPU' : 'Giảm chuyển động'}
            className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            {reducedMotion ? (
              <Play className="h-3.5 w-3.5 text-amber-300" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              title="Tìm nhanh Prompt & Skill (Ctrl+K / Cmd+K)"
              aria-label="Mở Command Palette"
              className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-2 py-1.5 font-mono-code text-xs font-medium text-slate-300 transition-all hover:border-amber-400/45 hover:bg-amber-400/12 hover:text-amber-200 sm:px-2.5 sm:py-2"
            >
              <Command className="h-3.5 w-3.5" />
              <span>K</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleOnlySaved}
            className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-xs font-medium transition-all sm:px-3 sm:py-2 ${
              onlySaved
                ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white'
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${onlySaved ? 'fill-amber-300 text-amber-300' : ''}`}
            />
            <span className="hidden sm:inline">Đã lưu</span>
            <span className="font-mono-code tabular-nums text-[11px] opacity-80">
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenTransfer}
            title="Xuất / Nhập bộ Prompt (JSON & Markdown)"
            aria-label="Xuất / Nhập bộ Prompt"
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-2 py-1.5 text-xs font-medium text-slate-300 transition-all hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-100 sm:px-3 sm:py-2"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Xuất / Nhập</span>
          </button>

          <button
            type="button"
            onClick={onOpenCompose}
            aria-label="Đăng Prompt"
            className="flex items-center gap-1 whitespace-nowrap rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-2.5 py-1.5 text-xs font-semibold text-slate-950 shadow-[0_10px_28px_-8px_rgba(245,158,11,0.75)] transition-all hover:brightness-110 active:scale-[0.98] sm:gap-1.5 sm:px-3.5 sm:py-2"
          >
            <Plus className="h-3.5 w-3.5 stroke-[2.5] sm:h-4 sm:w-4" />
            <span>
              Đăng<span className="hidden sm:inline"> Prompt</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
