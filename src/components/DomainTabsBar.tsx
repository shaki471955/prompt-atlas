import type { ComponentType } from 'react';
import {
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  Code2,
  Cpu,
  Feather,
  FolderKanban,
  Gamepad2,
  GraduationCap,
  Layers,
  Palette,
  Presentation,
  Workflow,
} from 'lucide-react';
import type { PromptCategory, WorkspaceTab } from '../types/prompt';
import { CATEGORY_META, DOMAIN_TAB_ORDER } from '../utils/promptTaxonomy';

interface DomainTabsBarProps {
  activeTab: WorkspaceTab;
  activeCategory: 'All' | PromptCategory;
  totalPromptsCount: number;
  pipelinesCount: number;
  assetBibleCount: number;
  assetBibleDoneCount: number;
  skillsCount: number;
  categoryCounts: Record<PromptCategory, number>;
  onSelectAllDomains: () => void;
  onSelectDomain: (category: PromptCategory) => void;
  onSelectPipelinesTab: () => void;
  onSelectAssetBibleTab: () => void;
  onSelectSkillsTab: () => void;
}

const DOMAIN_ICONS: Record<PromptCategory, ComponentType<{ className?: string }>> = {
  'Graphics & 3D': Palette,
  'Game & 3D Art': Gamepad2,
  Engineering: Code2,
  'Product & Business': Briefcase,
  'Writing & Content': Feather,
  'Research & Data': BarChart3,
  'AI Agents & Automation': Bot,
  'Office & Slides': Presentation,
  'Learning & Career': GraduationCap,
};

const ACTIVE_TAB_RING: Record<PromptCategory, string> = {
  'Graphics & 3D':
    'border-amber-400/60 bg-gradient-to-br from-amber-400/20 to-amber-500/10 text-amber-100 shadow-[0_0_24px_-10px_rgba(245,158,11,0.55)]',
  'Game & 3D Art':
    'border-fuchsia-400/60 bg-gradient-to-br from-fuchsia-500/22 to-purple-500/10 text-fuchsia-100 shadow-[0_0_24px_-10px_rgba(232,121,249,0.55)]',
  Engineering:
    'border-cyan-400/60 bg-gradient-to-br from-cyan-400/20 to-sky-500/10 text-cyan-100 shadow-[0_0_24px_-10px_rgba(34,211,238,0.5)]',
  'Product & Business':
    'border-orange-400/60 bg-gradient-to-br from-orange-400/20 to-amber-500/10 text-orange-100 shadow-[0_0_24px_-10px_rgba(251,146,60,0.5)]',
  'Writing & Content':
    'border-emerald-400/60 bg-gradient-to-br from-emerald-400/20 to-teal-500/10 text-emerald-100 shadow-[0_0_24px_-10px_rgba(52,211,153,0.45)]',
  'Research & Data':
    'border-sky-400/60 bg-gradient-to-br from-sky-400/20 to-blue-500/10 text-sky-100 shadow-[0_0_24px_-10px_rgba(56,189,248,0.45)]',
  'AI Agents & Automation':
    'border-teal-400/60 bg-gradient-to-br from-teal-400/20 to-emerald-500/10 text-teal-100 shadow-[0_0_24px_-10px_rgba(45,212,191,0.45)]',
  'Office & Slides':
    'border-indigo-400/60 bg-gradient-to-br from-indigo-400/20 to-violet-500/10 text-indigo-100 shadow-[0_0_24px_-10px_rgba(129,140,248,0.45)]',
  'Learning & Career':
    'border-rose-400/60 bg-gradient-to-br from-rose-400/20 to-pink-500/10 text-rose-100 shadow-[0_0_24px_-10px_rgba(251,113,133,0.45)]',
};

export function DomainTabsBar({
  activeTab,
  activeCategory,
  totalPromptsCount,
  pipelinesCount,
  assetBibleCount,
  assetBibleDoneCount,
  skillsCount,
  categoryCounts,
  onSelectAllDomains,
  onSelectDomain,
  onSelectPipelinesTab,
  onSelectAssetBibleTab,
  onSelectSkillsTab,
}: DomainTabsBarProps) {
  const isAllDomains = activeTab === 'prompts' && activeCategory === 'All';
  const isPipelinesActive = activeTab === 'pipelines';
  const isBibleActive = activeTab === 'bible';
  const isSkillsActive = activeTab === 'skills';

  return (
    <section
      aria-label="Không gian làm việc theo từng lĩnh vực"
      className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8"
    >
      <div
        role="tablist"
        aria-label="Tab không gian theo từng lĩnh vực"
        className="glass-panel rounded-3xl border border-white/10 bg-[#0B0E18]/85 p-3 backdrop-blur-xl sm:p-4"
      >
        {/* Top strip: Overview Tab vs Production Pipelines Tab vs Asset Bible vs SkillHub Tab */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <Layers className="h-3.5 w-3.5 text-amber-400" />
              Tab Lĩnh Vực
            </span>

            <button
              type="button"
              role="tab"
              aria-selected={isAllDomains}
              onClick={onSelectAllDomains}
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 sm:text-sm ${
                isAllDomains
                  ? 'border-amber-400/55 bg-gradient-to-r from-amber-400/20 to-amber-500/10 text-amber-100 shadow-[0_0_20px_-8px_rgba(245,158,11,0.5)]'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-300" />
              <span>Tất cả</span>
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono-code text-[11px] tabular-nums">
                {totalPromptsCount}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={isPipelinesActive}
              onClick={onSelectPipelinesTab}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/60 sm:text-sm ${
                isPipelinesActive
                  ? 'border-fuchsia-400/60 bg-gradient-to-r from-fuchsia-500/24 to-amber-400/15 text-fuchsia-100 shadow-[0_0_22px_-8px_rgba(232,121,249,0.55)]'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-fuchsia-400/40 hover:bg-fuchsia-400/10 hover:text-fuchsia-100'
              }`}
            >
              <Workflow className="h-3.5 w-3.5 text-fuchsia-300" />
              <span>Dây chuyền Asset</span>
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono-code text-[11px] tabular-nums">
                {pipelinesCount}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={isBibleActive}
              onClick={onSelectAssetBibleTab}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 sm:text-sm ${
                isBibleActive
                  ? 'border-emerald-400/60 bg-gradient-to-r from-emerald-500/24 to-cyan-400/15 text-emerald-100 shadow-[0_0_22px_-8px_rgba(16,185,129,0.55)]'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-100'
              }`}
            >
              <FolderKanban className="h-3.5 w-3.5 text-emerald-300" />
              <span>Asset Bible</span>
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono-code text-[11px] tabular-nums">
                {assetBibleDoneCount}/{assetBibleCount}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={isSkillsActive}
              onClick={onSelectSkillsTab}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 sm:text-sm ${
                isSkillsActive
                  ? 'border-cyan-400/55 bg-gradient-to-r from-cyan-400/22 to-amber-400/12 text-cyan-100 shadow-[0_0_22px_-8px_rgba(34,211,238,0.5)]'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/35 hover:bg-cyan-400/10 hover:text-cyan-100'
              }`}
            >
              <Cpu className="h-3.5 w-3.5 text-cyan-300" />
              <span>SkillHub Việt Hóa</span>
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono-code text-[11px] tabular-nums">
                {skillsCount}
              </span>
            </button>
          </div>
        </div>

        {/* Dedicated 9 Individual Domain Tabs (Creative/Design/Game first) */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {DOMAIN_TAB_ORDER.map((category) => {
            const meta = CATEGORY_META[category];
            const Icon = DOMAIN_ICONS[category];
            const isActive =
              activeTab === 'prompts' && activeCategory === category;
            const count = categoryCounts[category] ?? 0;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectDomain(category)}
                title={meta.tagline}
                className={`group inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 ${
                  isActive
                    ? `${ACTIVE_TAB_RING[category]} font-semibold`
                    : 'border-white/10 bg-[#080B13]/85 text-slate-300 hover:border-white/25 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span className={`h-2 w-2 shrink-0 rounded-full ${meta.dotClass}`} />
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                    isActive ? 'text-current' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                />
                <span>{meta.viLabel}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono-code text-[11px] tabular-nums ${
                    isActive
                      ? 'bg-black/25 text-current'
                      : 'bg-white/[0.06] text-slate-400 group-hover:text-slate-200'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
