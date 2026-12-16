import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownUp,
  Award,
  Bookmark,
  Check,
  CheckSquare,
  Compass,
  FolderPlus,
  Layers,
  LayoutGrid,
  List,
  Pencil,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import type {
  PromptCategory,
  PromptCollection,
  PromptItem,
  SortOption,
  TagMatchMode,
  TargetModel,
  ViewMode,
} from '../types/prompt';
import {
  COLLECTION_NAME_MAX_LEN,
  getCollectionPromptCount,
} from '../utils/collections';
import {
  countActiveFilters,
  type FacetCounts,
  type PromptFilterState,
} from '../utils/promptFilters';
import {
  CATEGORY_META,
  QUICK_USECASE_PRESETS,
  getSubtopicById,
  getSubtopicsForCategory,
  stripDiacriticsPreserveSpaces,
} from '../utils/promptTaxonomy';
import { StudioSelect, type StudioSelectOption } from './ui/StudioSelect';

interface FilterWorkbenchProps {
  state: PromptFilterState;
  facetCounts: FacetCounts;
  totalPromptsCount: number;
  filteredCount: number;
  visibleCount: number;
  collections: PromptCollection[];
  validPromptIds: ReadonlySet<string>;
  savedCount: number;
  viewMode: ViewMode;
  selectionMode: boolean;
  selectedCount: number;
  onSearchChange: (query: string) => void;
  onSelectCategory: (category: 'All' | PromptCategory) => void;
  onSelectSubtopic: (subtopicId: string | null) => void;
  onApplyUsecasePreset: (category: PromptCategory, subtopicId: string) => void;
  onChangeModels: (models: TargetModel[]) => void;
  onChangeDifficulties: (difficulties: PromptItem['difficulty'][]) => void;
  onToggleGradeS: () => void;
  onToggleFeatured: () => void;
  onChangeSort: (sort: SortOption) => void;
  onToggleOnlySaved: () => void;
  onSelectCollection: (collectionId: string | null) => void;
  onCreateCollection: (name: string) => { ok: boolean; error?: string };
  onRenameCollection: (
    id: string,
    name: string
  ) => { ok: boolean; error?: string };
  onDeleteCollection: (id: string) => void;
  onToggleTag: (tag: string) => void;
  onChangeTagMatchMode: (mode: TagMatchMode) => void;
  onChangeViewMode: (mode: ViewMode) => void;
  onToggleSelectionMode: () => void;
  onSelectVisibleAll: () => void;
  onClearSelection: () => void;
  onResetFilters: () => void;
}

const ORDERED_CATEGORIES: PromptCategory[] = [
  'Engineering',
  'Graphics & 3D',
  'Game & 3D Art',
  'Product & Business',
  'Writing & Content',
  'Research & Data',
  'AI Agents & Automation',
  'Office & Slides',
  'Learning & Career',
];

const MODEL_LIST: TargetModel[] = [
  'Universal',
  'Gemini',
  'Claude',
  'GPT',
  'DeepSeek',
];

const DIFFICULTY_META: {
  value: PromptItem['difficulty'];
  label: string;
  hint: string;
}[] = [
  { value: 'Starter', label: 'Starter · Cơ bản', hint: 'Chạy ngay, 1 bước' },
  { value: 'Pro', label: 'Pro · Thực chiến', hint: 'Đa bước & ràng buộc sâu' },
  {
    value: 'Studio',
    label: 'Studio · Chuyên sâu',
    hint: 'Kiến trúc & kiểm định toàn diện',
  },
];

const SORT_OPTIONS: StudioSelectOption[] = [
  { value: 'trending', label: 'Thịnh hành nhất', hint: 'Votes + Copy gần đây' },
  { value: 'quality', label: 'Chất lượng cao nhất', hint: 'Điểm audit 0–100' },
  { value: 'copies', label: 'Copy nhiều nhất', hint: 'Lượt dùng thực tế' },
  { value: 'votes', label: 'Nhiều vote nhất', hint: 'Đánh giá cộng đồng' },
  { value: 'newest', label: 'Mới cập nhật', hint: 'Theo ngày phát hành' },
];

export function FilterWorkbench({
  state,
  facetCounts,
  totalPromptsCount,
  filteredCount,
  visibleCount,
  collections,
  validPromptIds,
  savedCount,
  viewMode,
  selectionMode,
  selectedCount,
  onSearchChange,
  onSelectCategory,
  onSelectSubtopic,
  onApplyUsecasePreset,
  onChangeModels,
  onChangeDifficulties,
  onToggleGradeS,
  onToggleFeatured,
  onChangeSort,
  onToggleOnlySaved,
  onSelectCollection,
  onCreateCollection,
  onRenameCollection,
  onDeleteCollection,
  onToggleTag,
  onChangeTagMatchMode,
  onChangeViewMode,
  onToggleSelectionMode,
  onSelectVisibleAll,
  onClearSelection,
  onResetFilters,
}: FilterWorkbenchProps) {
  const [tagExplorerOpen, setTagExplorerOpen] = useState(false);
  const [tagQuery, setTagQuery] = useState('');
  const tagPopoverRef = useRef<HTMLDivElement>(null);
  const tagSearchInputRef = useRef<HTMLInputElement>(null);

  const [isCreatingCollection, setIsCreatingCollection] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [editingCollectionId, setEditingCollectionId] = useState<string | null>(
    null
  );
  const [editingCollectionName, setEditingCollectionName] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [collectionError, setCollectionError] = useState<string | null>(null);

  useEffect(() => {
    if (!tagExplorerOpen) return;

    const timer = window.setTimeout(() => {
      tagSearchInputRef.current?.focus();
    }, 30);

    const handlePointerDown = (e: MouseEvent) => {
      if (
        tagPopoverRef.current &&
        !tagPopoverRef.current.contains(e.target as Node)
      ) {
        setTagExplorerOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setTagExplorerOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [tagExplorerOpen]);

  const activeFilterCount = countActiveFilters(state);
  const tagMode: TagMatchMode = state.tagMatchMode ?? 'and';

  const selectedModels = useMemo<TargetModel[]>(() => {
    if (state.selectedModels && state.selectedModels.length > 0) {
      return state.selectedModels;
    }
    if (state.activeModel && state.activeModel !== 'All') {
      return [state.activeModel];
    }
    return [];
  }, [state.selectedModels, state.activeModel]);

  const selectedDifficulties = state.selectedDifficulties ?? [];

  const modelOptions = useMemo<StudioSelectOption[]>(
    () =>
      MODEL_LIST.map((model) => ({
        value: model,
        label: model,
        count: facetCounts.models[model] ?? 0,
      })),
    [facetCounts.models]
  );

  const difficultyOptions = useMemo<StudioSelectOption[]>(
    () =>
      DIFFICULTY_META.map((item) => ({
        value: item.value,
        label: item.label,
        hint: item.hint,
        count: facetCounts.difficulties[item.value] ?? 0,
      })),
    [facetCounts.difficulties]
  );

  const categorySubtopics = useMemo(
    () =>
      state.activeCategory === 'All'
        ? []
        : getSubtopicsForCategory(state.activeCategory),
    [state.activeCategory]
  );

  const visibleTags = useMemo(() => {
    const countMap = new Map<string, number>();
    for (const item of facetCounts.contextualTags) {
      countMap.set(item.tag, item.count);
    }

    const pinned = state.selectedTags.map((tag) => ({
      tag,
      count: countMap.get(tag) ?? 0,
    }));

    const selectedSet = new Set(state.selectedTags);
    const extras = facetCounts.contextualTags.filter(
      (item) => !selectedSet.has(item.tag)
    );

    return [...pinned, ...extras].slice(0, 14);
  }, [facetCounts.contextualTags, state.selectedTags]);

  const filteredExplorerTags = useMemo(() => {
    const cleanQuery = stripDiacriticsPreserveSpaces(tagQuery.trim());
    const base = cleanQuery
      ? facetCounts.contextualTags.filter((item) =>
          stripDiacriticsPreserveSpaces(item.tag).includes(cleanQuery)
        )
      : facetCounts.contextualTags;
    return base.slice(0, 120);
  }, [facetCounts.contextualTags, tagQuery]);

  const activeSubtopicObj = getSubtopicById(state.activeSubtopic);
  const activeCollectionObj = useMemo(
    () => collections.find((c) => c.id === state.activeCollectionId) ?? null,
    [collections, state.activeCollectionId]
  );

  const handleCreateSubmit = () => {
    const res = onCreateCollection(newCollectionName);
    if (!res.ok) {
      setCollectionError(res.error ?? 'Không thể tạo Collection.');
      return;
    }
    setCollectionError(null);
    setNewCollectionName('');
    setIsCreatingCollection(false);
  };

  const handleRenameSubmit = (id: string) => {
    const res = onRenameCollection(id, editingCollectionName);
    if (!res.ok) {
      setCollectionError(res.error ?? 'Không thể đổi tên Collection.');
      return;
    }
    setCollectionError(null);
    setEditingCollectionId(null);
    setEditingCollectionName('');
  };

  return (
    <section
      aria-label="Bộ lọc và điều hướng kho prompt"
      className="relative z-30 mx-auto max-w-7xl px-4 pb-5 sm:px-6 lg:px-8"
    >
      <div className="glass-panel rounded-2xl border border-white/10 p-4 sm:p-5">
        {/* TIER 1: Search + Structured Facets + Sort + View/Selection Mode */}
        <div className="flex flex-col gap-2.5">
          {/* Sub-row 1A: Wide Search Input + Sort + View Mode + Selection Mode */}
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={state.searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder='Tìm tự do (không cần dấu): "hop dong thue nha", "sql etl", "shopee", "rust"...'
                aria-label="Tìm kiếm prompt theo từ khóa, thẻ hoặc mô tả"
                className="w-full rounded-xl border border-white/10 bg-[#07090F]/85 py-2.5 pl-10 pr-9 text-sm text-[#F4F2EC] placeholder:text-slate-500 focus:border-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
              />
              {state.searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <StudioSelect
                label="Xếp"
                mode="single"
                options={SORT_OPTIONS}
                selectedValues={[state.sortBy]}
                icon={ArrowDownUp}
                align="right"
                onChange={(vals) => {
                  if (vals[0]) onChangeSort(vals[0] as SortOption);
                }}
              />

              {/* View Switcher */}
              <div
                role="group"
                aria-label="Chế độ hiển thị danh sách"
                className="inline-flex items-center rounded-xl border border-white/10 bg-[#0B0E16]/90 p-0.5"
              >
                <button
                  type="button"
                  onClick={() => onChangeViewMode('grid')}
                  aria-label="Chế độ lưới"
                  aria-pressed={viewMode === 'grid'}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-amber-400/20 text-amber-200'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Lưới</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeViewMode('list')}
                  aria-label="Chế độ danh sách"
                  aria-pressed={viewMode === 'list'}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    viewMode === 'list'
                      ? 'bg-amber-400/20 text-amber-200'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Danh sách</span>
                </button>
              </div>

              {/* Selection Mode Toggle */}
              <button
                type="button"
                onClick={onToggleSelectionMode}
                aria-pressed={selectionMode}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50 ${
                  selectionMode || selectedCount > 0
                    ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                    : 'border-white/10 bg-[#0B0E16]/90 text-slate-300 hover:border-white/20 hover:text-white'
                }`}
              >
                <CheckSquare className="h-3.5 w-3.5" />
                <span>Chọn nhiều</span>
                {selectedCount > 0 && (
                  <span className="rounded-full bg-cyan-400/25 px-1.5 py-0.5 font-mono-code text-[10px] font-semibold tabular-nums text-cyan-100">
                    {selectedCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Sub-row 1B: Structured Quick Facet Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
              Lọc nhanh:
            </span>

            <StudioSelect
              label="Model"
              mode="multi"
              options={modelOptions}
              selectedValues={selectedModels}
              allLabel="Mọi model"
              icon={SlidersHorizontal}
              onChange={(vals) => onChangeModels(vals as TargetModel[])}
            />

            <StudioSelect
              label="Độ khó"
              mode="multi"
              options={difficultyOptions}
              selectedValues={selectedDifficulties}
              allLabel="Mọi cấp độ"
              onChange={(vals) =>
                onChangeDifficulties(vals as PromptItem['difficulty'][])
              }
            />

            <button
              type="button"
              onClick={onToggleGradeS}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50 ${
                state.minQualityGrade === 'S'
                  ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200'
                  : 'border-white/10 bg-[#0B0E16]/90 text-slate-300 hover:border-white/20 hover:text-white'
              }`}
              title="Chỉ hiển thị prompt đạt chuẩn Grade S (>= 90/100 điểm kiểm định)"
            >
              <Award className="h-3.5 w-3.5 text-emerald-400" />
              <span>Grade S (90+)</span>
              <span className="font-mono-code text-[11px] tabular-nums opacity-75">
                {facetCounts.gradeSCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleFeatured}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50 ${
                state.onlyFeatured
                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                  : 'border-white/10 bg-[#0B0E16]/90 text-slate-300 hover:border-white/20 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>Nổi bật</span>
              <span className="font-mono-code text-[11px] tabular-nums opacity-75">
                {facetCounts.featuredCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleOnlySaved}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50 ${
                state.onlySaved
                  ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                  : 'border-white/10 bg-[#0B0E16]/90 text-slate-300 hover:border-white/20 hover:text-white'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5 text-cyan-400" />
              <span>Đã lưu</span>
              <span className="font-mono-code text-[11px] tabular-nums opacity-75">
                {savedCount}
              </span>
            </button>
          </div>
        </div>

        {/* TIER 2: 8 Bilingual Domain Categories + Contextual Presets / Sub-Topics */}
        <div className="mt-4 border-t border-white/[0.07] pt-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                state.activeCategory === 'All'
                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5 text-amber-400" />
              <span>Tất cả lĩnh vực</span>
              <span className="font-mono-code text-[11px] tabular-nums opacity-75">
                {totalPromptsCount}
              </span>
            </button>

            {ORDERED_CATEGORIES.map((category) => {
              const meta = CATEGORY_META[category];
              const isActive = state.activeCategory === category;
              const count = facetCounts.categories[category] ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  title={meta.tagline}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                      : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${meta.dotClass}`}
                  />
                  <span>{meta.viLabel}</span>
                  <span className="font-mono-code text-[11px] tabular-nums opacity-70">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Drilldown Strip: Quick Presets (when All) OR Curated Sub-Topics (when Category active) */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.06] bg-[#07090F]/70 px-3 py-2.5">
            {state.activeCategory === 'All' ? (
              <>
                <span className="mr-1 inline-flex items-center gap-1 font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                  <Compass className="h-3.5 w-3.5 text-cyan-400" />
                  Nhu cầu nhanh:
                </span>
                {QUICK_USECASE_PRESETS.map((preset) => {
                  const catMeta = CATEGORY_META[preset.category];
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        onApplyUsecasePreset(preset.category, preset.subtopicId)
                      }
                      title={`${catMeta.viLabel} — ${preset.hint}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-100"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${catMeta.dotClass}`}
                      />
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
              </>
            ) : (
              <>
                <span className="mr-1 inline-flex items-center gap-1 font-mono-code text-[11px] uppercase tracking-wider text-amber-300">
                  <Compass className="h-3.5 w-3.5" />
                  Chuyên đề · {CATEGORY_META[state.activeCategory].shortLabel}:
                </span>
                <button
                  type="button"
                  onClick={() => onSelectSubtopic(null)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                    !state.activeSubtopic
                      ? 'border-amber-400/45 bg-amber-400/15 text-amber-200'
                      : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:text-white'
                  }`}
                >
                  Tất cả chuyên đề
                </button>
                {categorySubtopics.map((sub) => {
                  const isActive = state.activeSubtopic === sub.id;
                  const count = facetCounts.subtopics[sub.id] ?? 0;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() =>
                        onSelectSubtopic(isActive ? null : sub.id)
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                        isActive
                          ? 'border-amber-400/50 bg-amber-400/15 font-medium text-amber-200'
                          : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      <span>{sub.label}</span>
                      <span className="font-mono-code text-[11px] tabular-nums opacity-70">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </>
            )}
          </div>
        </div>

        {/* TIER 3: Contextual Top Tags + Tag Explorer + Inline Collections */}
        <div className="mt-3 flex flex-col gap-3 border-t border-white/[0.07] pt-3 lg:flex-row lg:items-start lg:justify-between">
          {/* Tags + Tag Explorer */}
          <div className="relative flex flex-1 flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
              <Tag className="h-3 w-3 text-amber-400" />
              Tag theo ngữ cảnh:
            </span>

            {visibleTags.map(({ tag, count }) => {
              const isSelected = state.selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onToggleTag(tag)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-mono-code text-[11px] transition-colors ${
                    isSelected
                      ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                      : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <span>#{tag}</span>
                  <span className="tabular-nums opacity-60">({count})</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() =>
                onChangeTagMatchMode(tagMode === 'and' ? 'or' : 'and')
              }
              title="AND: prompt chứa mọi tag đã chọn · OR: prompt chứa ít nhất 1 tag đã chọn"
              className={`rounded-lg border px-2 py-1 font-mono-code text-[11px] font-medium transition-colors ${
                tagMode === 'or'
                  ? 'border-cyan-400/45 bg-cyan-400/15 text-cyan-200'
                  : 'border-white/10 bg-[#0B0E16] text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              Khớp: {tagMode.toUpperCase()}
            </button>

            <div ref={tagPopoverRef} className="static sm:relative">
              <button
                type="button"
                aria-expanded={tagExplorerOpen}
                onClick={() => setTagExplorerOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B0E16]/90 px-2.5 py-1 font-mono-code text-[11px] text-slate-200 transition-colors hover:border-amber-400/40 hover:text-amber-200"
              >
                <Search className="h-3 w-3 text-amber-400" />
                <span>
                  Tất cả tag ({facetCounts.contextualTags.length})
                </span>
              </button>

              {tagExplorerOpen && (
                <div
                  role="dialog"
                  aria-label="Khám phá toàn bộ tag"
                  className="glass-panel absolute left-0 right-0 top-[calc(100%+8px)] z-50 w-full rounded-2xl border border-white/15 bg-[#0A0E18]/98 p-3 shadow-2xl sm:right-auto sm:w-[420px]"
                >
                  <div className="flex items-center justify-between gap-2 pb-2">
                    <span className="font-mono-code text-xs font-medium text-[#F4F2EC]">
                      Khám phá {facetCounts.contextualTags.length} tag khả dụng
                    </span>
                    <button
                      type="button"
                      onClick={() => setTagExplorerOpen(false)}
                      aria-label="Đóng bảng tag"
                      className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="relative">
                    <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      ref={tagSearchInputRef}
                      type="text"
                      value={tagQuery}
                      onChange={(e) => setTagQuery(e.target.value)}
                      placeholder="Gõ tên tag (vd: shopee, sql, rust, rag...)"
                      className="w-full rounded-xl border border-white/10 bg-[#07090F] py-1.5 pl-8 pr-3 font-mono-code text-xs text-[#F4F2EC] placeholder:text-slate-500 focus:border-amber-400/50 focus:outline-none"
                    />
                  </div>

                  <div className="mt-2.5 flex max-h-60 flex-wrap gap-1.5 overflow-y-auto pr-1">
                    {filteredExplorerTags.length === 0 ? (
                      <p className="py-4 text-xs text-slate-400">
                        Không có tag nào khớp "{tagQuery}".
                      </p>
                    ) : (
                      filteredExplorerTags.map(({ tag, count }) => {
                        const isSelected = state.selectedTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => onToggleTag(tag)}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-mono-code text-[11px] transition-colors ${
                              isSelected
                                ? 'border-amber-400/50 bg-amber-400/20 text-amber-200'
                                : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            {isSelected && <Check className="h-3 w-3" />}
                            <span>#{tag}</span>
                            <span className="tabular-nums opacity-60">
                              {count}
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Inline Collections Bar */}
          <div className="flex flex-wrap items-center gap-1.5 lg:justify-end">
            <span className="mr-0.5 font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
              Bộ sưu tập:
            </span>
            <button
              type="button"
              onClick={() => onSelectCollection(null)}
              className={`rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                state.activeCollectionId === null
                  ? 'border-cyan-400/45 bg-cyan-400/15 text-cyan-200'
                  : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:text-white'
              }`}
            >
              Tất cả
            </button>

            {collections.map((col) => {
              const isActive = state.activeCollectionId === col.id;
              const colCount = getCollectionPromptCount(col, validPromptIds);

              if (editingCollectionId === col.id) {
                return (
                  <div
                    key={col.id}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-400/40 bg-[#07090F] px-2 py-0.5"
                  >
                    <input
                      type="text"
                      value={editingCollectionName}
                      maxLength={COLLECTION_NAME_MAX_LEN}
                      onChange={(e) => setEditingCollectionName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleRenameSubmit(col.id);
                        if (e.key === 'Escape') {
                          setEditingCollectionId(null);
                          setCollectionError(null);
                        }
                      }}
                      className="w-28 bg-transparent text-xs text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleRenameSubmit(col.id)}
                      aria-label="Lưu tên collection"
                      className="text-emerald-400 hover:text-emerald-300"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCollectionId(null);
                        setCollectionError(null);
                      }}
                      aria-label="Hủy đổi tên"
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              }

              return (
                <div
                  key={col.id}
                  className={`group inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                    isActive
                      ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-100'
                      : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      onSelectCollection(isActive ? null : col.id)
                    }
                    className="inline-flex items-center gap-1.5"
                  >
                    <span>{col.name}</span>
                    <span className="font-mono-code text-[11px] tabular-nums opacity-70">
                      {colCount}
                    </span>
                  </button>

                  {confirmDeleteId === col.id ? (
                    <span className="ml-1 inline-flex items-center gap-1 border-l border-white/15 pl-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteCollection(col.id);
                          setConfirmDeleteId(null);
                        }}
                        className="text-[11px] font-medium text-rose-400 hover:text-rose-300"
                      >
                        Xóa
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="text-[11px] text-slate-400 hover:text-white"
                      >
                        Hủy
                      </button>
                    </span>
                  ) : (
                    <span className="ml-0.5 inline-flex items-center gap-1 opacity-70 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCollectionId(col.id);
                          setEditingCollectionName(col.name);
                          setConfirmDeleteId(null);
                          setCollectionError(null);
                        }}
                        aria-label={`Đổi tên ${col.name}`}
                        className="text-slate-400 hover:text-amber-300"
                      >
                        <Pencil className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmDeleteId(col.id);
                          setEditingCollectionId(null);
                        }}
                        aria-label={`Xóa ${col.name}`}
                        className="text-slate-400 hover:text-rose-400"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </span>
                  )}
                </div>
              );
            })}

            {isCreatingCollection ? (
              <div className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/45 bg-[#07090F] px-2 py-0.5">
                <input
                  type="text"
                  value={newCollectionName}
                  maxLength={COLLECTION_NAME_MAX_LEN}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCreateSubmit();
                    if (e.key === 'Escape') {
                      setIsCreatingCollection(false);
                      setCollectionError(null);
                    }
                  }}
                  placeholder="Tên bộ sưu tập..."
                  className="w-32 bg-transparent text-xs text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCreateSubmit}
                  aria-label="Xác nhận tạo bộ sưu tập"
                  className="text-emerald-400 hover:text-emerald-300"
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingCollection(false);
                    setCollectionError(null);
                  }}
                  aria-label="Hủy tạo bộ sưu tập"
                  className="text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setIsCreatingCollection(true);
                  setCollectionError(null);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-dashed border-white/20 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
              >
                <FolderPlus className="h-3.5 w-3.5 text-cyan-400" />
                <span>Tạo</span>
              </button>
            )}
          </div>
        </div>

        {collectionError && (
          <p className="mt-2 text-xs text-rose-400">{collectionError}</p>
        )}

        {/* TIER 4: Result Summary + Batch Select Shortcuts + Active Filter Chips */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <span>
              Đang hiển thị{' '}
              <strong className="font-mono-code tabular-nums text-[#F4F2EC]">
                {visibleCount}
              </strong>{' '}
              /{' '}
              <strong className="font-mono-code tabular-nums text-amber-300">
                {filteredCount}
              </strong>{' '}
              mẫu phù hợp
            </span>

            {(selectionMode || selectedCount > 0) && visibleCount > 0 && (
              <div className="inline-flex items-center gap-1.5 border-l border-white/10 pl-2">
                <button
                  type="button"
                  onClick={onSelectVisibleAll}
                  className="rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-2 py-0.5 text-[11px] font-medium text-cyan-200 transition-colors hover:bg-cyan-400/20"
                >
                  Chọn {visibleCount} mẫu đang hiện
                </button>
                {selectedCount > 0 && (
                  <button
                    type="button"
                    onClick={onClearSelection}
                    className="rounded-lg border border-white/15 bg-white/[0.04] px-2 py-0.5 text-[11px] text-slate-300 transition-colors hover:text-white"
                  >
                    Bỏ chọn ({selectedCount})
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Removable Active Filter Chips + Reset */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {state.searchQuery.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-slate-200 hover:border-rose-400/40"
                >
                  <span>Tìm: "{state.searchQuery.trim()}"</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {state.activeCategory !== 'All' && (
                <button
                  type="button"
                  onClick={() => onSelectCategory('All')}
                  className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 text-[11px] text-amber-200 hover:border-rose-400/40"
                >
                  <span>{CATEGORY_META[state.activeCategory].viLabel}</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {activeSubtopicObj && (
                <button
                  type="button"
                  onClick={() => onSelectSubtopic(null)}
                  className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 text-[11px] text-amber-200 hover:border-rose-400/40"
                >
                  <span>Chuyên đề: {activeSubtopicObj.shortLabel}</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {selectedModels.map((model) => (
                <button
                  key={model}
                  type="button"
                  onClick={() =>
                    onChangeModels(selectedModels.filter((m) => m !== model))
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-slate-200 hover:border-rose-400/40"
                >
                  <span>Model: {model}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}

              {selectedDifficulties.map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() =>
                    onChangeDifficulties(
                      selectedDifficulties.filter((d) => d !== diff)
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-slate-200 hover:border-rose-400/40"
                >
                  <span>Độ khó: {diff}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}

              {state.minQualityGrade === 'S' && (
                <button
                  type="button"
                  onClick={onToggleGradeS}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] text-emerald-200 hover:border-rose-400/40"
                >
                  <span>Grade S (90+)</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {state.onlyFeatured && (
                <button
                  type="button"
                  onClick={onToggleFeatured}
                  className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 text-[11px] text-amber-200 hover:border-rose-400/40"
                >
                  <span>Nổi bật</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {state.onlySaved && (
                <button
                  type="button"
                  onClick={onToggleOnlySaved}
                  className="inline-flex items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] text-cyan-200 hover:border-rose-400/40"
                >
                  <span>Đã lưu</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {activeCollectionObj && (
                <button
                  type="button"
                  onClick={() => onSelectCollection(null)}
                  className="inline-flex items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] text-cyan-200 hover:border-rose-400/40"
                >
                  <span>Bộ: {activeCollectionObj.name}</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {state.selectedTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onToggleTag(tag)}
                  className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 font-mono-code text-[11px] text-amber-200 hover:border-rose-400/40"
                >
                  <span>#{tag}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}

              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 rounded-full border border-rose-400/30 bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-medium text-rose-200 transition-colors hover:bg-rose-500/20"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Đặt lại tất cả</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
