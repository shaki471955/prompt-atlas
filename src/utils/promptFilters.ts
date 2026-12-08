import type {
  PromptCategory,
  PromptCollection,
  PromptItem,
  SortOption,
  TargetModel,
} from '../types/prompt';

export interface PromptFilterState {
  searchQuery: string;
  activeCategory: 'All' | PromptCategory;
  activeModel: 'All' | TargetModel;
  sortBy: SortOption;
  onlySaved: boolean;
  activeCollectionId: string | null;
  selectedTags: string[];
}

export interface SuggestedTag {
  tag: string;
  count: number;
}

export const DEFAULT_FILTER_STATE: PromptFilterState = {
  searchQuery: '',
  activeCategory: 'All',
  activeModel: 'All',
  sortBy: 'trending',
  onlySaved: false,
  activeCollectionId: null,
  selectedTags: [],
};

export function normalizeTag(raw: string): string {
  return raw.trim().toLowerCase().replace(/^#+/, '').trim();
}

function matchesSearchQuery(prompt: PromptItem, query: string): boolean {
  return (
    prompt.title.toLowerCase().includes(query) ||
    prompt.summary.toLowerCase().includes(query) ||
    prompt.content.toLowerCase().includes(query) ||
    prompt.author.toLowerCase().includes(query) ||
    prompt.category.toLowerCase().includes(query) ||
    prompt.model.toLowerCase().includes(query) ||
    prompt.tags.some((tag) => normalizeTag(tag).includes(query))
  );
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

export function filterAndSortPrompts(
  prompts: readonly PromptItem[],
  state: PromptFilterState,
  bookmarkedIds: readonly string[],
  collections: readonly PromptCollection[]
): PromptItem[] {
  const bookmarkedSet = new Set(bookmarkedIds);

  let collectionPromptSet: Set<string> | null = null;
  if (state.activeCollectionId !== null) {
    const activeCol = collections.find((c) => c.id === state.activeCollectionId);
    if (!activeCol) {
      return [];
    }
    collectionPromptSet = new Set(activeCol.promptIds);
  }

  const normalizedSelectedTags = Array.from(
    new Set(state.selectedTags.map(normalizeTag).filter(Boolean))
  );
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = prompts.filter((p) => {
    if (state.onlySaved && !bookmarkedSet.has(p.id)) return false;
    if (collectionPromptSet && !collectionPromptSet.has(p.id)) return false;
    if (state.activeCategory !== 'All' && p.category !== state.activeCategory) {
      return false;
    }
    if (state.activeModel !== 'All' && p.model !== state.activeModel) {
      return false;
    }

    if (normalizedSelectedTags.length > 0) {
      const promptTagSet = new Set(p.tags.map(normalizeTag).filter(Boolean));
      const matchesAllTags = normalizedSelectedTags.every((tag) =>
        promptTagSet.has(tag)
      );
      if (!matchesAllTags) return false;
    }

    return !query || matchesSearchQuery(p, query);
  });

  return [...filtered].sort((a, b) => {
    if (state.sortBy === 'votes') return b.votes - a.votes;
    if (state.sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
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
    const uniquePromptTags = new Set(prompt.tags.map(normalizeTag).filter(Boolean));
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
