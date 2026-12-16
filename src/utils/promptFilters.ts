import type {
  PromptCategory,
  PromptCollection,
  PromptItem,
  QualityGradeFilter,
  SortOption,
  TagMatchMode,
  TargetModel,
} from '../types/prompt';
import { evaluatePromptQuality } from './promptQuality';
import {
  CATEGORY_META,
  getPromptSubtopics,
  getSubtopicById,
  stripDiacriticsPreserveSpaces,
} from './promptTaxonomy';

export interface PromptFilterState {
  searchQuery: string;
  activeCategory: 'All' | PromptCategory;
  activeSubtopic?: string | null;
  activeModel: 'All' | TargetModel;
  selectedModels?: TargetModel[];
  selectedDifficulties?: PromptItem['difficulty'][];
  minQualityGrade?: QualityGradeFilter;
  onlyFeatured?: boolean;
  sortBy: SortOption;
  onlySaved: boolean;
  activeCollectionId: string | null;
  selectedTags: string[];
  tagMatchMode?: TagMatchMode;
}

export interface SuggestedTag {
  tag: string;
  count: number;
}

export interface FacetCounts {
  categories: Record<PromptCategory, number>;
  subtopics: Record<string, number>;
  models: Record<TargetModel, number>;
  difficulties: Record<PromptItem['difficulty'], number>;
  gradeSCount: number;
  gradeACount: number;
  featuredCount: number;
  contextualTags: SuggestedTag[];
}

export const DEFAULT_FILTER_STATE: PromptFilterState = {
  searchQuery: '',
  activeCategory: 'All',
  activeSubtopic: null,
  activeModel: 'All',
  selectedModels: [],
  selectedDifficulties: [],
  minQualityGrade: 'All',
  onlyFeatured: false,
  sortBy: 'trending',
  onlySaved: false,
  activeCollectionId: null,
  selectedTags: [],
  tagMatchMode: 'and',
};

const ALL_CATEGORIES_LIST: PromptCategory[] = [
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

const ALL_MODELS_LIST: TargetModel[] = [
  'Universal',
  'Gemini',
  'Claude',
  'GPT',
  'DeepSeek',
];

const ALL_DIFFICULTIES_LIST: PromptItem['difficulty'][] = [
  'Starter',
  'Pro',
  'Studio',
];

const promptSearchHaystackCache = new WeakMap<PromptItem, string>();

export function normalizeTag(raw: string): string {
  return raw.trim().toLowerCase().replace(/^#+/, '').trim();
}

function getSearchHaystack(prompt: PromptItem): string {
  const cached = promptSearchHaystackCache.get(prompt);
  if (cached !== undefined) return cached;

  const catMeta = CATEGORY_META[prompt.category];
  const subtopicLabels = getPromptSubtopics(prompt)
    .map((id) => getSubtopicById(id)?.label ?? '')
    .filter(Boolean)
    .join(' ');
  const tagsNormalized = prompt.tags.map(normalizeTag).join(' ');

  const normalized = stripDiacriticsPreserveSpaces(
    `${prompt.title} ${prompt.summary} ${prompt.content} ${prompt.author} ${prompt.authorRole} ${prompt.framework ?? ''} ${prompt.category} ${catMeta?.viLabel ?? ''} ${catMeta?.shortLabel ?? ''} ${subtopicLabels} ${prompt.model} ${prompt.difficulty} ${tagsNormalized}`
  );
  promptSearchHaystackCache.set(prompt, normalized);
  return normalized;
}

function matchesSearchQuery(prompt: PromptItem, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  return getSearchHaystack(prompt).includes(normalizedQuery);
}

export function toggleTag(
  selectedTags: readonly string[],
  rawTag: string
): string[] {
  const normalized = normalizeTag(rawTag);
  if (!normalized) return [...selectedTags];

  const cleanList: string[] = [];
  const seen = new Set<string>();
  for (const item of selectedTags) {
    const n = normalizeTag(item);
    if (n && !seen.has(n)) {
      seen.add(n);
      cleanList.push(n);
    }
  }

  if (seen.has(normalized)) {
    return cleanList.filter((t) => t !== normalized);
  }
  return [...cleanList, normalized];
}

interface NormalizedFilterContext {
  normalizedQuery: string;
  bookmarkedSet: Set<string>;
  collectionPromptSet: Set<string> | null;
  collectionMissing: boolean;
  selectedModelsSet: Set<TargetModel>;
  selectedDifficultiesSet: Set<PromptItem['difficulty']>;
  minQualityGrade: QualityGradeFilter;
  onlyFeatured: boolean;
  normalizedSelectedTags: string[];
  tagMatchMode: TagMatchMode;
}

function buildFilterContext(
  state: PromptFilterState,
  bookmarkedIds: readonly string[],
  collections: readonly PromptCollection[]
): NormalizedFilterContext {
  const bookmarkedSet = new Set(bookmarkedIds);
  let collectionPromptSet: Set<string> | null = null;
  let collectionMissing = false;

  if (state.activeCollectionId !== null) {
    const activeCol = collections.find((c) => c.id === state.activeCollectionId);
    if (!activeCol) {
      collectionMissing = true;
    } else {
      collectionPromptSet = new Set(activeCol.promptIds);
    }
  }

  const normalizedSelectedTags = Array.from(
    new Set(state.selectedTags.map(normalizeTag).filter(Boolean))
  );

  return {
    normalizedQuery: stripDiacriticsPreserveSpaces(state.searchQuery.trim()),
    bookmarkedSet,
    collectionPromptSet,
    collectionMissing,
    selectedModelsSet: new Set(state.selectedModels ?? []),
    selectedDifficultiesSet: new Set(state.selectedDifficulties ?? []),
    minQualityGrade: state.minQualityGrade ?? 'All',
    onlyFeatured: Boolean(state.onlyFeatured),
    normalizedSelectedTags,
    tagMatchMode: state.tagMatchMode ?? 'and',
  };
}

interface MatchOptions {
  ignoreCategoryAndSubtopic?: boolean;
  ignoreSubtopic?: boolean;
  ignoreModel?: boolean;
  ignoreDifficulty?: boolean;
  ignoreGrade?: boolean;
  ignoreFeatured?: boolean;
  ignoreTags?: boolean;
}

function matchesPromptWithOptions(
  p: PromptItem,
  state: PromptFilterState,
  ctx: NormalizedFilterContext,
  opts: MatchOptions = {}
): boolean {
  if (ctx.collectionMissing) return false;
  if (state.onlySaved && !ctx.bookmarkedSet.has(p.id)) return false;
  if (ctx.collectionPromptSet && !ctx.collectionPromptSet.has(p.id)) return false;

  if (!opts.ignoreCategoryAndSubtopic) {
    if (state.activeCategory !== 'All' && p.category !== state.activeCategory) {
      return false;
    }
    if (!opts.ignoreSubtopic && state.activeSubtopic) {
      if (!getPromptSubtopics(p).includes(state.activeSubtopic)) {
        return false;
      }
    }
  }

  if (!opts.ignoreModel) {
    if (state.activeModel !== 'All' && p.model !== state.activeModel) {
      return false;
    }
    if (ctx.selectedModelsSet.size > 0 && !ctx.selectedModelsSet.has(p.model)) {
      return false;
    }
  }

  if (!opts.ignoreDifficulty && ctx.selectedDifficultiesSet.size > 0) {
    if (!ctx.selectedDifficultiesSet.has(p.difficulty)) {
      return false;
    }
  }

  if (!opts.ignoreGrade && ctx.minQualityGrade !== 'All') {
    const grade = evaluatePromptQuality(p).grade;
    if (ctx.minQualityGrade === 'S' && grade !== 'S') return false;
    if (ctx.minQualityGrade === 'A' && grade !== 'S' && grade !== 'A') {
      return false;
    }
  }

  if (!opts.ignoreFeatured && ctx.onlyFeatured && !p.featured) {
    return false;
  }

  if (!opts.ignoreTags && ctx.normalizedSelectedTags.length > 0) {
    const promptTagSet = new Set(p.tags.map(normalizeTag).filter(Boolean));
    const matchesTags =
      ctx.tagMatchMode === 'or'
        ? ctx.normalizedSelectedTags.some((tag) => promptTagSet.has(tag))
        : ctx.normalizedSelectedTags.every((tag) => promptTagSet.has(tag));
    if (!matchesTags) return false;
  }

  return matchesSearchQuery(p, ctx.normalizedQuery);
}

export function filterAndSortPrompts(
  prompts: readonly PromptItem[],
  state: PromptFilterState,
  bookmarkedIds: readonly string[],
  collections: readonly PromptCollection[]
): PromptItem[] {
  const ctx = buildFilterContext(state, bookmarkedIds, collections);
  if (ctx.collectionMissing) return [];

  const filtered = prompts.filter((p) => matchesPromptWithOptions(p, state, ctx));

  return [...filtered].sort((a, b) => {
    if (state.sortBy === 'votes') return b.votes - a.votes;
    if (state.sortBy === 'copies') return b.copies - a.copies;
    if (state.sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
    if (state.sortBy === 'quality') {
      const scoreDiff =
        evaluatePromptQuality(b).totalScore - evaluatePromptQuality(a).totalScore;
      return scoreDiff !== 0 ? scoreDiff : b.votes - a.votes;
    }
    const scoreA = a.votes * 2 + a.copies * 0.4 + (a.featured ? 180 : 0);
    const scoreB = b.votes * 2 + b.copies * 0.4 + (b.featured ? 180 : 0);
    return scoreB - scoreA;
  });
}

export function getTopSuggestedTags(
  prompts: readonly PromptItem[],
  limit = 12
): SuggestedTag[] {
  if (limit <= 0) return [];
  const counts = new Map<string, number>();

  for (const prompt of prompts) {
    const uniquePromptTags = new Set(
      prompt.tags.map(normalizeTag).filter(Boolean)
    );
    for (const tag of uniquePromptTags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.tag.localeCompare(b.tag);
    })
    .slice(0, limit);
}

export function computeFacetCounts(
  prompts: readonly PromptItem[],
  state: PromptFilterState,
  bookmarkedIds: readonly string[],
  collections: readonly PromptCollection[]
): FacetCounts {
  const categories = Object.fromEntries(
    ALL_CATEGORIES_LIST.map((cat) => [cat, 0])
  ) as Record<PromptCategory, number>;
  const subtopics: Record<string, number> = {};
  const models = Object.fromEntries(
    ALL_MODELS_LIST.map((m) => [m, 0])
  ) as Record<TargetModel, number>;
  const difficulties = Object.fromEntries(
    ALL_DIFFICULTIES_LIST.map((d) => [d, 0])
  ) as Record<PromptItem['difficulty'], number>;

  let gradeSCount = 0;
  let gradeACount = 0;
  let featuredCount = 0;
  const tagCounts = new Map<string, number>();

  const ctx = buildFilterContext(state, bookmarkedIds, collections);
  if (ctx.collectionMissing) {
    return {
      categories,
      subtopics,
      models,
      difficulties,
      gradeSCount: 0,
      gradeACount: 0,
      featuredCount: 0,
      contextualTags: [],
    };
  }

  for (const p of prompts) {
    if (
      matchesPromptWithOptions(p, state, ctx, {
        ignoreCategoryAndSubtopic: true,
      })
    ) {
      categories[p.category] = (categories[p.category] ?? 0) + 1;
    }

    if (matchesPromptWithOptions(p, state, ctx, { ignoreSubtopic: true })) {
      for (const subId of getPromptSubtopics(p)) {
        subtopics[subId] = (subtopics[subId] ?? 0) + 1;
      }
    }

    if (matchesPromptWithOptions(p, state, ctx, { ignoreModel: true })) {
      models[p.model] = (models[p.model] ?? 0) + 1;
    }

    if (matchesPromptWithOptions(p, state, ctx, { ignoreDifficulty: true })) {
      difficulties[p.difficulty] = (difficulties[p.difficulty] ?? 0) + 1;
    }

    if (matchesPromptWithOptions(p, state, ctx, { ignoreGrade: true })) {
      const grade = evaluatePromptQuality(p).grade;
      if (grade === 'S') {
        gradeSCount += 1;
        gradeACount += 1;
      } else if (grade === 'A') {
        gradeACount += 1;
      }
    }

    if (matchesPromptWithOptions(p, state, ctx, { ignoreFeatured: true })) {
      if (p.featured) featuredCount += 1;
    }

    if (matchesPromptWithOptions(p, state, ctx, { ignoreTags: true })) {
      const uniqueTags = new Set(p.tags.map(normalizeTag).filter(Boolean));
      for (const tag of uniqueTags) {
        tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
      }
    }
  }

  const contextualTags = Array.from(tagCounts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.tag.localeCompare(b.tag);
    });

  return {
    categories,
    subtopics,
    models,
    difficulties,
    gradeSCount,
    gradeACount,
    featuredCount,
    contextualTags,
  };
}

export function countActiveFilters(state: PromptFilterState): number {
  let count = 0;
  if (state.searchQuery.trim().length > 0) count += 1;
  if (state.activeCategory !== 'All') count += 1;
  if (state.activeSubtopic) count += 1;
  if (state.activeModel !== 'All') count += 1;
  if (state.selectedModels && state.selectedModels.length > 0) count += 1;
  if (state.selectedDifficulties && state.selectedDifficulties.length > 0) {
    count += 1;
  }
  if (state.minQualityGrade && state.minQualityGrade !== 'All') count += 1;
  if (state.onlyFeatured) count += 1;
  if (state.onlySaved) count += 1;
  if (state.activeCollectionId !== null) count += 1;
  if (state.selectedTags.length > 0) count += 1;
  return count;
}
