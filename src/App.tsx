import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  ArrowDownWideNarrow,
  BookOpen,
  Cpu,
  Filter,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ShaderBackdrop } from './graphics/ShaderBackdrop';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { PromptCard } from './components/PromptCard';
import { PlaygroundModal } from './components/PlaygroundModal';
import { ComposeModal } from './components/ComposeModal';
import { SkillsVaultSection } from './components/SkillsVaultSection';
import { SEED_PROMPTS } from './data/seedPrompts';
import { SKILLS_CATALOG } from './data/skillsCatalog';
import type {
  GraphicsMode,
  PromptCategory,
  PromptItem,
  SortOption,
  TargetModel,
  WorkspaceTab,
} from './types/prompt';

const STORAGE_KEYS = {
  prompts: 'promptatlas_prompts_v3',
  legacyV2: 'promptatlas_prompts_v2',
  legacyPrompts: 'promptatlas_prompts_v1',
  upvoted: 'promptatlas_upvoted_v1',
  bookmarked: 'promptatlas_bookmarked_v1',
  mode: 'promptatlas_graphics_mode_v1',
};

const ALL_CATEGORIES: ('All' | PromptCategory)[] = [
  'All',
  'Graphics & 3D',
  'Engineering',
  'Product & Business',
  'Writing & Content',
  'Research & Data',
  'AI Agents & Automation',
  'Office & Slides',
  'Learning & Career',
];

const ALL_MODELS: ('All' | TargetModel)[] = [
  'All',
  'Universal',
  'Gemini',
  'Claude',
  'GPT',
  'DeepSeek',
];

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function loadInitialPrompts(): PromptItem[] {
  const existingV3 = loadJson<PromptItem[] | null>(STORAGE_KEYS.prompts, null);
  if (existingV3 && existingV3.length > 0) {
    return existingV3;
  }
  // Preserve any user-authored custom-* prompts from v2 / v1 while upgrading seed library
  const legacyV2 = loadJson<PromptItem[]>(STORAGE_KEYS.legacyV2, []);
  const legacyV1 = loadJson<PromptItem[]>(STORAGE_KEYS.legacyPrompts, []);
  const seenCustom = new Set<string>();
  const customOnes: PromptItem[] = [];
  for (const item of [...legacyV2, ...legacyV1]) {
    if (item.id.startsWith('custom-') && !seenCustom.has(item.id)) {
      seenCustom.add(item.id);
      customOnes.push(item);
    }
  }
  return [...customOnes, ...SEED_PROMPTS];
}

export function App() {
  const [prompts, setPrompts] = useState<PromptItem[]>(loadInitialPrompts);
  const [upvotedIds, setUpvotedIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.upvoted, [])
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.bookmarked, [])
  );
  const [graphicsMode, setGraphicsMode] = useState<GraphicsMode>(() =>
    loadJson<GraphicsMode>(STORAGE_KEYS.mode, 'prism')
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('prompts');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | PromptCategory>('All');
  const [activeModel, setActiveModel] = useState<'All' | TargetModel>('All');
  const [sortBy, setSortBy] = useState<SortOption>('trending');
  const [onlySaved, setOnlySaved] = useState(false);

  const [selectedPrompt, setSelectedPrompt] = useState<PromptItem | null>(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.prompts, JSON.stringify(prompts));
  }, [prompts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.upvoted, JSON.stringify(upvotedIds));
  }, [upvotedIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.bookmarked, JSON.stringify(bookmarkedIds));
  }, [bookmarkedIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.mode, JSON.stringify(graphicsMode));
  }, [graphicsMode]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2400);
  };

  const handleUpvote = (id: string) => {
    const already = upvotedIds.includes(id);
    setUpvotedIds((prev) =>
      already ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setPrompts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, votes: Math.max(0, p.votes + (already ? -1 : 1)) } : p
      )
    );
  };

  const handleBookmark = (id: string) => {
    const already = bookmarkedIds.includes(id);
    setBookmarkedIds((prev) =>
      already ? prev.filter((item) => item !== id) : [...prev, id]
    );
    showToast(already ? 'Đã bỏ khỏi danh sách lưu' : 'Đã lưu vào kho cá nhân');
  };

  const handleCopyPrompt = async (prompt: PromptItem) => {
    try {
      await navigator.clipboard.writeText(prompt.content);
    } catch {
      const area = document.createElement('textarea');
      area.value = prompt.content;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    incrementCopies(prompt.id);
    showToast(`Đã sao chép "${prompt.title}"`);
  };

  const incrementCopies = (promptId: string) => {
    setPrompts((prev) =>
      prev.map((p) => (p.id === promptId ? { ...p, copies: p.copies + 1 } : p))
    );
  };

  const handlePublish = (newPrompt: PromptItem) => {
    setPrompts((prev) => [newPrompt, ...prev]);
    setUpvotedIds((prev) => [...prev, newPrompt.id]);
    setActiveTab('prompts');
    showToast('Đã xuất bản prompt mới lên PromptAtlas!');
  };

  const handleExportVault = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      promptsCount: prompts.length,
      skillsCount: SKILLS_CATALOG.length,
      prompts,
      skills: SKILLS_CATALOG,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `promptatlas-vault-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã tải xuống bản sao lưu Prompts + Skills JSON');
  };

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setActiveModel('All');
    setOnlySaved(false);
    setSortBy('trending');
  };

  const filteredPrompts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = prompts.filter((p) => {
      if (onlySaved && !bookmarkedIds.includes(p.id)) return false;
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (activeModel !== 'All' && p.model !== activeModel) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'votes') return b.votes - a.votes;
      if (sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
      const scoreA = a.votes * 2 + a.copies * 0.4 + (a.featured ? 180 : 0);
      const scoreB = b.votes * 2 + b.copies * 0.4 + (b.featured ? 180 : 0);
      return scoreB - scoreA;
    });
  }, [
    prompts,
    searchQuery,
    activeCategory,
    activeModel,
    sortBy,
    onlySaved,
    bookmarkedIds,
  ]);

  const totalCopies = useMemo(
    () => prompts.reduce((sum, p) => sum + p.copies, 0),
    [prompts]
  );

  return (
    <div className="relative min-h-screen text-[#F4F2EC]">
      {/* Layer 0 + 1: Real-time Three.js WebGL GLSL Backdrop */}
      <ShaderBackdrop mode={graphicsMode} reducedMotion={reducedMotion} />

      {/* Layer 2: Interactive Studio Shell */}
      <div className="relative z-20 flex min-h-screen flex-col">
        <Navbar
          graphicsMode={graphicsMode}
          onChangeGraphicsMode={setGraphicsMode}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={() => setReducedMotion((v) => !v)}
          savedCount={bookmarkedIds.length}
          onlySaved={onlySaved}
          onToggleOnlySaved={() => {
            setActiveTab('prompts');
            setOnlySaved((v) => !v);
          }}
          onOpenCompose={() => setIsComposeOpen(true)}
          onExportVault={handleExportVault}
        />

        <main className="flex-1">
          <HeroStage
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            totalPrompts={prompts.length}
            totalSkills={SKILLS_CATALOG.length}
            totalCopies={totalCopies}
            graphicsMode={graphicsMode}
            onChangeGraphicsMode={setGraphicsMode}
            onOpenFeatured={() => setSelectedPrompt(prompts[0] ?? null)}
          />

          {/* Primary Workspace Mode Switcher: Prompts vs SkillHub Vietnamese */}
          <section className="mx-auto max-w-7xl px-4 pb-5 sm:px-6 lg:px-8">
            <div className="inline-flex rounded-2xl border border-white/10 bg-[#0B0E18]/80 p-1.5 backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setActiveTab('prompts')}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  activeTab === 'prompts'
                    ? 'bg-gradient-to-r from-amber-400/20 to-amber-500/15 text-amber-200 ring-1 ring-amber-400/45'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>Kho Prompt Đa Lĩnh Vực</span>
                <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono-code text-[11px] tabular-nums">
                  {prompts.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('skills')}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  activeTab === 'skills'
                    ? 'bg-gradient-to-r from-cyan-400/20 to-amber-400/15 text-cyan-200 ring-1 ring-cyan-400/45'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Cpu className="h-4 w-4" />
                <span>SkillHub Việt Hóa</span>
                <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono-code text-[11px] tabular-nums">
                  {SKILLS_CATALOG.length}
                </span>
              </button>
            </div>
          </section>

          {activeTab === 'skills' ? (
            <SkillsVaultSection
              skills={SKILLS_CATALOG}
              searchQuery={searchQuery}
              onNotify={showToast}
            />
          ) : (
            <>
              {/* Filter & Control Bar */}
              <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
                <div className="glass-panel flex flex-col gap-3 rounded-2xl p-3.5 lg:flex-row lg:items-center lg:justify-between">
                  {/* Category Pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {ALL_CATEGORIES.map((cat) => {
                      const active = activeCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setActiveCategory(cat)}
                          className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                            active
                              ? 'bg-amber-400/18 text-amber-200 ring-1 ring-amber-400/45'
                              : 'bg-white/[0.03] text-slate-400 hover:bg-white/[0.07] hover:text-slate-100'
                          }`}
                        >
                          {cat === 'All' ? 'Tất cả (8 lĩnh vực)' : cat}
                        </button>
                      );
                    })}
                  </div>

                  {/* Model & Sort Selects */}
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
                      <Filter className="h-3.5 w-3.5 text-slate-400" />
                      <select
                        aria-label="Lọc theo mô hình AI"
                        value={activeModel}
                        onChange={(e) =>
                          setActiveModel(e.target.value as 'All' | TargetModel)
                        }
                        className="bg-transparent text-xs text-slate-200 focus:outline-none"
                      >
                        {ALL_MODELS.map((m) => (
                          <option key={m} value={m} className="bg-[#0B0E17]">
                            {m === 'All' ? 'Mọi mô hình' : m}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
                      <ArrowDownWideNarrow className="h-3.5 w-3.5 text-slate-400" />
                      <select
                        aria-label="Sắp xếp prompt"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="bg-transparent text-xs text-slate-200 focus:outline-none"
                      >
                        <option value="trending" className="bg-[#0B0E17]">
                          Thịnh hành
                        </option>
                        <option value="votes" className="bg-[#0B0E17]">
                          Bình chọn cao nhất
                        </option>
                        <option value="newest" className="bg-[#0B0E17]">
                          Mới nhất
                        </option>
                      </select>
                    </div>

                    <span className="ml-1 font-mono-code text-[11px] tabular-nums text-slate-400">
                      {filteredPrompts.length} kết quả
                    </span>
                  </div>
                </div>
              </section>

              {/* Prompt Grid */}
              <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
                {filteredPrompts.length === 0 ? (
                  <div className="glass-panel flex flex-col items-center justify-center rounded-3xl px-6 py-16 text-center">
                    <Sparkles className="h-8 w-8 text-amber-300/70" />
                    <h3 className="mt-4 font-display text-lg font-bold text-[#F4F2EC]">
                      Không tìm thấy prompt phù hợp
                    </h3>
                    <p className="mt-1.5 max-w-md text-xs text-slate-400">
                      Thử đổi từ khóa, tắt bộ lọc &ldquo;Đã lưu&rdquo; hoặc tự đăng một
                      mẫu prompt mới cho cộng đồng.
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-400/20"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Đặt lại bộ lọc
                    </button>
                  </div>
                ) : (
                  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    <AnimatePresence mode="popLayout">
                      {filteredPrompts.map((prompt) => (
                        <PromptCard
                          key={prompt.id}
                          prompt={prompt}
                          upvoted={upvotedIds.includes(prompt.id)}
                          bookmarked={bookmarkedIds.includes(prompt.id)}
                          onUpvote={handleUpvote}
                          onBookmark={handleBookmark}
                          onCopy={handleCopyPrompt}
                          onOpenPlayground={setSelectedPrompt}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </section>
            </>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-white/[0.07] bg-[#07080D]/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-[#F4F2EC]">
                PromptAtlas
              </span>
              <span>·</span>
              <span>
                {prompts.length} Prompts · {SKILLS_CATALOG.length} Skills VI · Three.js GLSL
              </span>
            </div>
            <div className="font-mono-code text-[11px] text-slate-500">
              Vibe-Coding Ready · SkillHub Việt Hóa trong .agents/skills/
            </div>
          </div>
        </footer>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {selectedPrompt && (
          <PlaygroundModal
            prompt={selectedPrompt}
            onClose={() => setSelectedPrompt(null)}
            onCopied={incrementCopies}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isComposeOpen && (
          <ComposeModal
            onClose={() => setIsComposeOpen(false)}
            onPublish={handlePublish}
          />
        )}
      </AnimatePresence>

      {/* Floating Toast */}
      <AnimatePresence>
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-amber-400/40 bg-[#0D101B]/95 px-4 py-2.5 text-xs font-medium text-amber-100 shadow-[0_14px_40px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            {toast}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
