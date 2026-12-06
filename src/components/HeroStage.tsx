import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Command,
  Cpu,
  Layers,
  Search,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import type { GraphicsMode } from '../types/prompt';

interface HeroStageProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  totalPrompts: number;
  totalSkills: number;
  totalCopies: number;
  graphicsMode: GraphicsMode;
  onChangeGraphicsMode: (mode: GraphicsMode) => void;
  onOpenFeatured: () => void;
}

export function HeroStage({
  searchQuery,
  onSearchChange,
  totalPrompts,
  totalSkills,
  totalCopies,
  graphicsMode,
  onChangeGraphicsMode,
  onOpenFeatured,
}: HeroStageProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="top"
      className="relative mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8 lg:pt-16"
    >
      <div className="grid items-end gap-8 lg:grid-cols-12">
        {/* Left Thesis Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="lg:col-span-8"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/[0.08] px-3.5 py-1.5 text-xs font-medium text-amber-200 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_10px_#F59E0B]" />
            <span>Thiết kế bởi Rules &amp; Skills Vibe-Coding chuẩn Studio</span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-[#F4F2EC] sm:text-5xl lg:text-[3.85rem]">
            Thư viện Prompt{' '}
            <span className="font-editorial font-normal italic text-amber-300">
              chính xác
            </span>{' '}
            cho kỹ sư &amp; người sáng tạo.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
            Khám phá, tùy biến biến số{' '}
            <code className="rounded-md border border-amber-400/25 bg-amber-400/10 px-1.5 py-0.5 font-mono-code text-xs text-amber-200">
              {'{{variable}}'}
            </code>{' '}
            trực tiếp trên Playground và chia sẻ các mẫu prompt chất lượng cao —
            vận hành trên nền đồ họa WebGL thời gian thực 60fps.
          </p>

          {/* Command-style Search Bar */}
          <div className="mt-8 max-w-2xl">
            <div className="glass-panel group relative flex items-center rounded-2xl p-1.5 transition-all focus-within:border-amber-400/50 focus-within:shadow-[0_0_32px_-10px_rgba(245,158,11,0.4)]">
              <Search className="ml-3.5 h-4 w-4 shrink-0 text-slate-400 transition-colors group-focus-within:text-amber-300" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Tìm prompt theo kỹ năng, mô hình, từ khóa (vd: glsl, sql, prd, refactor)..."
                className="w-full bg-transparent px-3 py-2.5 text-sm text-[#F4F2EC] placeholder:text-slate-500 focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Xóa tìm kiếm"
                  className="mr-2 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <kbd className="mr-2.5 hidden items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 font-mono-code text-[11px] text-slate-400 sm:inline-flex">
                  <Command className="h-3 w-3" />K
                </kbd>
              )}
            </div>
          </div>
        </motion.div>

        {/* Right Interactive Telemetry & Graphics Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28, delay: 0.08 }}
          className="lg:col-span-4"
        >
          <div className="glass-panel relative overflow-hidden rounded-2xl p-5">
            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-amber-400/15 blur-3xl" />
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-cyan-300" />
                <span className="font-mono-code text-xs uppercase tracking-wider text-slate-300">
                  Graphics Engine
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono-code text-[10px] text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                GLSL LIVE
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-2.5">
                <div className="text-[10px] text-slate-400">Prompts</div>
                <div className="mt-1 font-display text-xl font-bold tabular-nums text-[#F4F2EC]">
                  {totalPrompts}
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-2.5">
                <div className="text-[10px] text-slate-400">Skills VI</div>
                <div className="mt-1 font-display text-xl font-bold tabular-nums text-cyan-300">
                  {totalSkills}
                </div>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-2.5">
                <div className="text-[10px] text-slate-400">Lượt chép</div>
                <div className="mt-1 font-display text-xl font-bold tabular-nums text-amber-300">
                  {(totalCopies / 1000).toFixed(1)}K
                </div>
              </div>
            </div>

            {/* Mobile/Quick Shader Mode Selector */}
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-amber-300" />
                  Đổi cảnh đồ họa nền
                </span>
                <span className="font-mono-code uppercase text-cyan-300">
                  {graphicsMode}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(['prism', 'lattice', 'grid'] as GraphicsMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onChangeGraphicsMode(m)}
                    className={`rounded-lg border py-1.5 font-mono-code text-[11px] uppercase transition-all ${
                      graphicsMode === m
                        ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenFeatured}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 transition-all hover:border-cyan-300/50 hover:bg-cyan-400/20"
            >
              <Wand2 className="h-3.5 w-3.5" />
              <span>Thử ngay Prompt GLSL nổi bật</span>
              <Sparkles className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
