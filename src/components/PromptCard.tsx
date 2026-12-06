import { useState, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Bookmark,
  Check,
  Copy,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import type { PromptCategory, PromptItem } from '../types/prompt';
import { tokenizePrompt } from '../utils/promptParser';

interface PromptCardProps {
  prompt: PromptItem;
  upvoted: boolean;
  bookmarked: boolean;
  onUpvote: (id: string) => void;
  onBookmark: (id: string) => void;
  onCopy: (prompt: PromptItem) => void;
  onOpenPlayground: (prompt: PromptItem) => void;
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

export function PromptCard({
  prompt,
  upvoted,
  bookmarked,
  onUpvote,
  onBookmark,
  onCopy,
  onOpenPlayground,
}: PromptCardProps) {
  const [copied, setCopied] = useState(false);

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

  const snippet =
    prompt.content.length > 210
      ? `${prompt.content.slice(0, 210)}…`
      : prompt.content;
  const segments = tokenizePrompt(snippet);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      onPointerMove={handlePointerMove}
      className="specular-card group flex flex-col justify-between rounded-2xl p-5 hover:-translate-y-0.5"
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

        {/* Tags */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          {prompt.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono-code text-[10px] text-slate-400"
            >
              #{tag}
            </span>
          ))}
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
}
