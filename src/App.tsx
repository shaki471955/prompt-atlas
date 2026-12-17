import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import {
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { DomainTabsBar } from './components/DomainTabsBar';
import { PromptCard } from './components/PromptCard';
import { PlaygroundModal } from './components/PlaygroundModal';
import { ComposeModal } from './components/ComposeModal';
import { SkillsVaultSection } from './components/SkillsVaultSection';
import {
  WorkflowPipelinesSection,
  type PipelineStepLaunchOptions,
} from './components/WorkflowPipelinesSection';
import { FilterWorkbench } from './components/FilterWorkbench';
import { BulkSelectionBar } from './components/BulkSelectionBar';
import { CommandPalette } from './components/CommandPalette';
import { TransferModal } from './components/TransferModal';
import { IntentStudioPanel } from './components/IntentStudioPanel';
import { ProjectStyleDnaBar } from './components/ProjectStyleDnaBar';
import { StudioErrorBoundary } from './components/ui/StudioErrorBoundary';
import { SEED_PROMPTS } from './data/seedPrompts';
import { PRODUCTION_PIPELINES } from './data/workflows';
import { SKILLS_CATALOG } from './data/skillsCatalog';
import { createProjectProfileFromPreset } from './data/assetBibleTemplates';
import {
  buildAssetPipelinePrefill,
  buildAssetPromptPrefill,
} from './utils/assetBible';
import type { ProjectKitImportResult } from './utils/projectKitTransfer';
import {
  STORAGE_KEYS,
  loadCollections,
  loadGameProjectsWorkspace,
  loadGraphicsMode,
  loadInitialPrompts,
  loadPipelineState,
  loadProjectStyleDna,
  loadStringArray,
  saveCompactPromptState,
  saveJsonSafe,
} from './utils/storageMigration';
import {
  createCollection,
  deleteCollection,
  getPromptCollectionIds,
  renameCollection,
  togglePromptInCollection,
} from './utils/collections';
import {
  computeFacetCounts,
  filterAndSortPrompts,
  toggleTag,
  type PromptFilterState,
} from './utils/promptFilters';
import {
  buildExportFilename,
  serializePromptsToJson,
  serializePromptsToMarkdown,
} from './utils/promptTransfer';
import type {
  AiToolTarget,
  AssetBibleItem,
  CriticDefectCategory,
  GameProjectProfile,
  GameProjectsWorkspace,
  GraphicsMode,
  ImportValidationResult,
  PlaygroundOutputMode,
  ProjectStyleDna,
  ProjectStyleDnaPresetId,
  PromptCategory,
  PromptCollection,
  PromptItem,
  QualityGradeFilter,
  SkillCatalogItem,
  SortOption,
  TagMatchMode,
  TargetModel,
  ViewMode,
  WorkspaceTab,
} from './types/prompt';

const ShaderBackdrop = lazy(() =>
  import('./graphics/ShaderBackdrop').then((m) => ({
    default: m.ShaderBackdrop,
  }))
);

const AssetBibleSection = lazy(() =>
  import('./components/AssetBibleSection').then((m) => ({
    default: m.AssetBibleSection,
  }))
);

interface ToastState {
  message: string;
  variant: 'info' | 'success' | 'error';
}

interface PlaygroundState {
  prompt: PromptItem;
  draftInput?: string;
  targetModel?: TargetModel;
  initialValuesOverride?: Record<string, string>;
  outputMode?: PlaygroundOutputMode;
  aiTool?: AiToolTarget;
  criticCategory?: CriticDefectCategory;
  criticNote?: string;
  paramIdea?: string;
}

const PAGE_SIZE = 24;

function getBrowserStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function App() {
  const [prompts, setPrompts] = useState<PromptItem[]>(() =>
    loadInitialPrompts(getBrowserStorage(), SEED_PROMPTS)
  );
  const [upvotedIds, setUpvotedIds] = useState<string[]>(() =>
    loadStringArray(getBrowserStorage(), STORAGE_KEYS.upvoted)
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    loadStringArray(getBrowserStorage(), STORAGE_KEYS.bookmarked)
  );
  const [collections, setCollections] = useState<PromptCollection[]>(() =>
    loadCollections(getBrowserStorage(), STORAGE_KEYS.collections)
  );
  const [graphicsMode, setGraphicsMode] = useState<GraphicsMode>(() =>
    loadGraphicsMode(getBrowserStorage(), STORAGE_KEYS.mode)
  );
  const [gameProjectsWorkspace, setGameProjectsWorkspace] =
    useState<GameProjectsWorkspace>(() => {
      const storage = getBrowserStorage();
      const legacyDna = loadProjectStyleDna(
        storage,
        STORAGE_KEYS.projectStyleDna
      );
      return loadGameProjectsWorkspace(
        storage,
        legacyDna,
        STORAGE_KEYS.gameProjects
      );
    });

  const activeProject = useMemo(
    () =>
      gameProjectsWorkspace.projects.find(
        (p) => p.id === gameProjectsWorkspace.activeProjectId
      ) ?? gameProjectsWorkspace.projects[0],
    [gameProjectsWorkspace]
  );

  const projectStyleDna = activeProject.styleDna;

  useEffect(() => {
    const storage = getBrowserStorage();
    saveJsonSafe(storage, STORAGE_KEYS.gameProjects, gameProjectsWorkspace);
    saveJsonSafe(storage, STORAGE_KEYS.projectStyleDna, activeProject.styleDna);
  }, [gameProjectsWorkspace, activeProject.styleDna]);

  const manualMotionOverrideRef = useRef(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      if (!manualMotionOverrideRef.current) {
        setReducedMotion(event.matches);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('prompts');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | PromptCategory>('All');
  const [activeSubtopic, setActiveSubtopic] = useState<string | null>(null);
  const [selectedModels, setSelectedModels] = useState<TargetModel[]>([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState<
    PromptItem['difficulty'][]
  >([]);
  const [minQualityGrade, setMinQualityGrade] =
    useState<QualityGradeFilter>('All');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('trending');
  const [onlySaved, setOnlySaved] = useState(false);
  const [activeCollectionId, setActiveCollectionId] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tagMatchMode, setTagMatchMode] = useState<TagMatchMode>('and');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedPromptIds, setSelectedPromptIds] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const [playgroundState, setPlaygroundState] = useState<PlaygroundState | null>(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [requestedSkillSlug, setRequestedSkillSlug] = useState<string | null>(null);
  const [requestedPipelineId, setRequestedPipelineId] = useState<string | null>(null);
  const [requestedPipelinePrefill, setRequestedPipelinePrefill] = useState<{
    pipelineId: string;
    values: Record<string, string>;
    assetLabel?: string;
  } | null>(null);
  const [pipelineSyncVersion, setPipelineSyncVersion] = useState(0);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const showToast = useCallback(
    (
      message: string,
      options?: { variant?: ToastState['variant']; durationMs?: number }
    ) => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      const variant = options?.variant ?? 'info';
      const durationMs =
        options?.durationMs ?? (variant === 'error' ? 5000 : 2600);
      setToast({ message, variant });
      toastTimerRef.current = window.setTimeout(() => {
        toastTimerRef.current = null;
        setToast(null);
      }, durationMs);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [
    searchQuery,
    activeCategory,
    activeSubtopic,
    selectedModels,
    selectedDifficulties,
    minQualityGrade,
    onlyFeatured,
    sortBy,
    onlySaved,
    activeCollectionId,
    selectedTags,
    tagMatchMode,
  ]);

  useEffect(() => {
    if (selectedPromptIds.length === 0 && !selectionMode) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (
        playgroundState ||
        isComposeOpen ||
        isTransferOpen ||
        isCommandPaletteOpen ||
        document.querySelector('[role="listbox"], [aria-label="Khám phá toàn bộ tag"]')
      ) {
        return;
      }
      setSelectedPromptIds([]);
      setSelectionMode(false);
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [
    selectedPromptIds.length,
    selectionMode,
    playgroundState,
    isComposeOpen,
    isTransferOpen,
    isCommandPaletteOpen,
  ]);

  useEffect(() => {
    const res = saveCompactPromptState(getBrowserStorage(), prompts, SEED_PROMPTS);
    if (!res.ok) {
      showToast(`Không thể lưu kho prompt: ${res.error}`, {
        variant: 'error',
        durationMs: 5000,
      });
    }
  }, [prompts, showToast]);

  useEffect(() => {
    const res = saveJsonSafe(getBrowserStorage(), STORAGE_KEYS.upvoted, upvotedIds);
    if (!res.ok) {
      showToast(`Không thể lưu lượt bình chọn: ${res.error}`, {
        variant: 'error',
        durationMs: 5000,
      });
    }
  }, [upvotedIds, showToast]);

  useEffect(() => {
    const res = saveJsonSafe(
      getBrowserStorage(),
      STORAGE_KEYS.bookmarked,
      bookmarkedIds
    );
    if (!res.ok) {
      showToast(`Không thể lưu danh sách đánh dấu: ${res.error}`, {
        variant: 'error',
        durationMs: 5000,
      });
    }
  }, [bookmarkedIds, showToast]);

  useEffect(() => {
    const res = saveJsonSafe(
      getBrowserStorage(),
      STORAGE_KEYS.collections,
      collections
    );
    if (!res.ok) {
      showToast(`Không thể lưu Collections: ${res.error}`, {
        variant: 'error',
        durationMs: 5000,
      });
    }
  }, [collections, showToast]);

  useEffect(() => {
    saveJsonSafe(getBrowserStorage(), STORAGE_KEYS.mode, graphicsMode);
  }, [graphicsMode]);

  // Single global Ctrl+K / Cmd+K shortcut for Command Palette (ADR-03 / F-02)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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

  const copyRawText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
  };

  const handleCopyPrompt = async (prompt: PromptItem) => {
    await copyRawText(prompt.content);
    incrementCopies(prompt.id);
    showToast(`Đã sao chép "${prompt.title}"`, { variant: 'success' });
  };

  const handleCopySkill = async (skill: SkillCatalogItem) => {
    await copyRawText(skill.activationExample);
    showToast(`Đã chép lệnh kích hoạt skill ${skill.slug}`, {
      variant: 'success',
    });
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

  const handleImportPrompts = (result: ImportValidationResult) => {
    if (result.fatalError) {
      showToast(`Nhập JSON thất bại: ${result.fatalError}`, {
        variant: 'error',
        durationMs: 5000,
      });
      return;
    }

    if (result.addedCount > 0) {
      setPrompts((prev) => [...result.validPrompts, ...prev]);
      setActiveTab('prompts');
    }

    const summary = `Nhập JSON: đã thêm ${result.addedCount}, bỏ qua trùng ${result.skippedDuplicateCount}, không hợp lệ ${result.invalidCount}.`;
    showToast(summary, {
      variant:
        result.addedCount > 0
          ? 'success'
          : result.invalidCount > 0
            ? 'error'
            : 'info',
      durationMs: 4800,
    });
  };

  const handleCreateCollection = (name: string) => {
    const res = createCollection(collections, name);
    if (!res.ok) return { ok: false, error: res.error };
    setCollections(res.collections);
    showToast(`Đã tạo Collection "${res.collection?.name ?? name}"`, {
      variant: 'success',
    });
    return { ok: true };
  };

  const handleCreateCollectionQuick = (name: string, promptId: string) => {
    const res = createCollection(collections, name);
    if (!res.ok) return { ok: false, error: res.error };
    const createdId = res.collection?.id;
    const nextCollections = createdId
      ? togglePromptInCollection(res.collections, createdId, promptId)
      : res.collections;
    setCollections(nextCollections);
    showToast(`Đã tạo & gán vào "${res.collection?.name ?? name}"`, {
      variant: 'success',
    });
    return { ok: true };
  };

  const handleRenameCollection = (id: string, name: string) => {
    const res = renameCollection(collections, id, name);
    if (!res.ok) return { ok: false, error: res.error };
    setCollections(res.collections);
    showToast(`Đã đổi tên Collection thành "${res.collection?.name ?? name}"`);
    return { ok: true };
  };

  const handleDeleteCollection = (id: string) => {
    const target = collections.find((c) => c.id === id);
    setCollections((prev) => deleteCollection(prev, id));
    if (activeCollectionId === id) {
      setActiveCollectionId(null);
    }
    if (target) {
      showToast(`Đã xóa Collection "${target.name}" (prompt vẫn được giữ nguyên)`);
    }
  };

  const handleTogglePromptCollection = (
    collectionId: string,
    promptId: string
  ) => {
    const col = collections.find((c) => c.id === collectionId);
    const alreadyIn = col ? col.promptIds.includes(promptId) : false;
    setCollections((prev) =>
      togglePromptInCollection(prev, collectionId, promptId)
    );
    if (col) {
      showToast(
        alreadyIn
          ? `Đã gỡ prompt khỏi "${col.name}"`
          : `Đã thêm prompt vào "${col.name}"`
      );
    }
  };

  const handleToggleTag = (tag: string) => {
    setSelectedTags((prev) => toggleTag(prev, tag));
  };

  const handleSelectCategory = (category: 'All' | PromptCategory) => {
    setActiveCategory(category);
    setActiveSubtopic(null);
  };

  const handleApplyUsecasePreset = (
    category: PromptCategory,
    subtopicId: string
  ) => {
    setActiveTab('prompts');
    setActiveCategory(category);
    setActiveSubtopic(subtopicId);
  };

  const handleToggleSelectPrompt = useCallback((id: string) => {
    setSelectedPromptIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleClearSelection = useCallback(() => {
    setSelectedPromptIds([]);
    setSelectionMode(false);
  }, []);

  const handleOpenPlayground = useCallback((prompt: PromptItem) => {
    setPlaygroundState({ prompt });
  }, []);

  const handleOpenPlaygroundWithDraft = useCallback(
    (prompt: PromptItem, draftInput: string, targetModel: TargetModel) => {
      setPlaygroundState({ prompt, draftInput, targetModel });
    },
    []
  );

  const handleOpenPipelineStepInPlayground = useCallback(
    (
      prompt: PromptItem,
      prefilledValues?: Record<string, string>,
      launchOptions?: PipelineStepLaunchOptions
    ) => {
      setPlaygroundState({
        prompt,
        initialValuesOverride: prefilledValues,
        outputMode: launchOptions?.outputMode,
        aiTool: launchOptions?.aiTool,
        criticCategory: launchOptions?.criticCategory,
        criticNote: launchOptions?.criticNote,
      });
    },
    []
  );

  const handleChangeActiveProjectStyleDna = useCallback(
    (nextDna: ProjectStyleDna) => {
      const now = new Date().toISOString();
      setGameProjectsWorkspace((prev) => ({
        ...prev,
        projects: prev.projects.map((proj) =>
          proj.id === prev.activeProjectId
            ? {
                ...proj,
                name: nextDna.projectName,
                updatedAt: now,
                styleDna: nextDna,
              }
            : proj
        ),
      }));
    },
    []
  );

  const handleSelectProject = useCallback(
    (projectId: string) => {
      setGameProjectsWorkspace((prev) => {
        const target = prev.projects.find((p) => p.id === projectId);
        if (!target) return prev;
        showToast(
          `Đã chuyển sang dự án "${target.name}" (${target.assets.length} assets)`,
          { variant: 'info' }
        );
        return {
          ...prev,
          activeProjectId: target.id,
        };
      });
    },
    [showToast]
  );

  const handleCreateProject = useCallback(
    (
      name: string,
      presetId: Exclude<ProjectStyleDnaPresetId, 'custom'>
    ) => {
      const created = createProjectProfileFromPreset(presetId, name, {
        enabled: true,
      });
      setGameProjectsWorkspace((prev) => ({
        activeProjectId: created.id,
        projects: [created, ...prev.projects],
      }));
      showToast(
        `Đã khởi tạo dự án "${created.name}" kèm ${created.assets.length} Starter Assets!`,
        { variant: 'success' }
      );
    },
    [showToast]
  );

  const handleUpdateProject = useCallback((nextProj: GameProjectProfile) => {
    setGameProjectsWorkspace((prev) => ({
      ...prev,
      projects: prev.projects.map((proj) =>
        proj.id === nextProj.id ? nextProj : proj
      ),
    }));
  }, []);

  const handleLaunchAssetInPlayground = useCallback(
    (
      item: AssetBibleItem,
      mode: PlaygroundOutputMode,
      aiTool?: AiToolTarget,
      criticCategory?: CriticDefectCategory,
      initialIdea?: string
    ) => {
      const targetPrompt =
        prompts.find((p) => p.id === item.promptId) ?? prompts[0];
      if (!targetPrompt) return;
      const prefilled = buildAssetPromptPrefill(
        item,
        targetPrompt,
        projectStyleDna
      );
      if (item.status === 'todo') {
        const now = new Date().toISOString();
        setGameProjectsWorkspace((prev) => ({
          ...prev,
          projects: prev.projects.map((proj) =>
            proj.id === prev.activeProjectId
              ? {
                  ...proj,
                  updatedAt: now,
                  assets: proj.assets.map((a) =>
                    a.id === item.id ? { ...a, status: 'prompted' } : a
                  ),
                }
              : proj
          ),
        }));
      }
      setPlaygroundState({
        prompt: targetPrompt,
        initialValuesOverride: prefilled,
        outputMode: mode,
        aiTool,
        criticCategory,
        criticNote: `[${item.code}] ${item.name} — ${item.brief}`,
        paramIdea: initialIdea,
      });
    },
    [prompts, projectStyleDna]
  );

  const handleLaunchAssetInPipeline = useCallback(
    (item: AssetBibleItem) => {
      const targetPipeline =
        PRODUCTION_PIPELINES.find((p) => p.id === item.pipelineId) ??
        PRODUCTION_PIPELINES[0];
      if (!targetPipeline) return;
      const values = buildAssetPipelinePrefill(
        item,
        targetPipeline,
        projectStyleDna
      );
      setRequestedPipelinePrefill({
        pipelineId: targetPipeline.id,
        values,
        assetLabel: item.code,
      });
      setActiveTab('pipelines');
      showToast(
        `Đã nạp [${item.code}] vào Dây chuyền "${targetPipeline.title}"`,
        { variant: 'success' }
      );
    },
    [projectStyleDna, showToast]
  );

  const handleRequestedPipelinePrefillHandled = useCallback(() => {
    setRequestedPipelinePrefill(null);
  }, []);

  const handleImportProjectKit = useCallback(
    (kit: Extract<ProjectKitImportResult, { ok: true }>) => {
      setGameProjectsWorkspace((prev) => {
        const byId = new Map(prev.projects.map((p) => [p.id, p]));
        for (const incoming of kit.projects) {
          byId.set(incoming.id, incoming);
        }
        return {
          activeProjectId: kit.activeProjectId,
          projects: Array.from(byId.values()),
        };
      });

      if (kit.pipelineState) {
        saveJsonSafe(
          getBrowserStorage(),
          STORAGE_KEYS.pipelineState,
          kit.pipelineState
        );
        setPipelineSyncVersion((v) => v + 1);
      }

      if (kit.promptImport.validPrompts.length > 0) {
        setPrompts((prev) => {
          const existingIds = new Set(prev.map((p) => p.id));
          const fresh = kit.promptImport.validPrompts.filter(
            (p) => !existingIds.has(p.id)
          );
          return fresh.length > 0 ? [...fresh, ...prev] : prev;
        });
      }

      showToast(
        `Đã khôi phục Project Kit (${kit.projects.length} dự án, ${kit.totalAssetsCount} assets)!`,
        { variant: 'success', durationMs: 4200 }
      );
    },
    [showToast]
  );

  const handleCopyCompiledText = useCallback(
    async (compiledText: string, label: string) => {
      await copyRawText(compiledText);
      showToast(`Đã biên dịch & sao chép: ${label}`, { variant: 'success' });
    },
    [showToast]
  );

  // ENG-F04: Selecting an item via Command Palette cleanly closes underlying z-50 modals
  const handleCommandSelectPrompt = (prompt: PromptItem) => {
    setIsCommandPaletteOpen(false);
    setIsComposeOpen(false);
    setIsTransferOpen(false);
    setActiveTab('prompts');
    setPlaygroundState({ prompt });
  };

  const handleCommandSelectSkill = (skill: SkillCatalogItem) => {
    setIsCommandPaletteOpen(false);
    setPlaygroundState(null);
    setIsComposeOpen(false);
    setIsTransferOpen(false);
    setActiveTab('skills');
    setRequestedSkillSlug(skill.slug);
  };

  const handleRequestedSkillHandled = useCallback(() => {
    setRequestedSkillSlug(null);
  }, []);

  const handleCommandSelectPipeline = useCallback((pipeline: { id: string }) => {
    setIsCommandPaletteOpen(false);
    setPlaygroundState(null);
    setIsComposeOpen(false);
    setIsTransferOpen(false);
    setActiveTab('pipelines');
    setRequestedPipelineId(pipeline.id);
  }, []);

  const handleRequestedPipelineHandled = useCallback(() => {
    setRequestedPipelineId(null);
  }, []);

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setActiveSubtopic(null);
    setSelectedModels([]);
    setSelectedDifficulties([]);
    setMinQualityGrade('All');
    setOnlyFeatured(false);
    setOnlySaved(false);
    setSortBy('trending');
    setActiveCollectionId(null);
    setSelectedTags([]);
    setTagMatchMode('and');
  };

  const validPromptIds = useMemo(
    () => new Set(prompts.map((p) => p.id)),
    [prompts]
  );

  const assetBibleDoneCount = useMemo(
    () => activeProject.assets.filter((a) => a.status === 'in-engine').length,
    [activeProject.assets]
  );

  const customPrompts = useMemo(() => {
    const seedIds = new Set(SEED_PROMPTS.map((p) => p.id));
    return prompts.filter((p) => !seedIds.has(p.id));
  }, [prompts]);

  const filterState = useMemo<PromptFilterState>(
    () => ({
      searchQuery,
      activeCategory,
      activeSubtopic,
      activeModel: 'All',
      selectedModels,
      selectedDifficulties,
      minQualityGrade,
      onlyFeatured,
      sortBy,
      onlySaved,
      activeCollectionId,
      selectedTags,
      tagMatchMode,
    }),
    [
      searchQuery,
      activeCategory,
      activeSubtopic,
      selectedModels,
      selectedDifficulties,
      minQualityGrade,
      onlyFeatured,
      sortBy,
      onlySaved,
      activeCollectionId,
      selectedTags,
      tagMatchMode,
    ]
  );

  const filteredPrompts = useMemo(
    () => filterAndSortPrompts(prompts, filterState, bookmarkedIds, collections),
    [prompts, filterState, bookmarkedIds, collections]
  );

  const facetCounts = useMemo(
    () => computeFacetCounts(prompts, filterState, bookmarkedIds, collections),
    [prompts, filterState, bookmarkedIds, collections]
  );

  const totalCopies = useMemo(
    () => prompts.reduce((sum, p) => sum + p.copies, 0),
    [prompts]
  );

  const visiblePrompts = useMemo(
    () => filteredPrompts.slice(0, visibleCount),
    [filteredPrompts, visibleCount]
  );

  const selectedIdSet = useMemo(
    () => new Set(selectedPromptIds),
    [selectedPromptIds]
  );

  const selectedPrompts = useMemo(
    () => prompts.filter((p) => selectedIdSet.has(p.id)),
    [prompts, selectedIdSet]
  );

  const handleSelectVisibleAll = () => {
    const visibleIds = visiblePrompts.map((p) => p.id);
    setSelectedPromptIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    setSelectionMode(true);
  };

  const handleBulkBookmarkAll = () => {
    if (selectedPromptIds.length === 0) return;
    setBookmarkedIds((prev) =>
      Array.from(new Set([...prev, ...selectedPromptIds]))
    );
    showToast(`Đã lưu ${selectedPromptIds.length} mẫu vào kho cá nhân`, {
      variant: 'success',
    });
  };

  const handleBulkAssignCollection = (collectionId: string) => {
    const targetCol = collections.find((c) => c.id === collectionId);
    if (!targetCol) return;
    const existingSet = new Set(targetCol.promptIds);
    const toAdd = selectedPromptIds.filter((id) => !existingSet.has(id));
    if (toAdd.length === 0) {
      showToast(
        `Tất cả ${selectedPromptIds.length} mẫu đã nằm trong "${targetCol.name}"`
      );
      return;
    }
    setCollections((prev) => {
      let next = prev;
      for (const pid of toAdd) {
        next = togglePromptInCollection(next, collectionId, pid);
      }
      return next;
    });
    showToast(`Đã thêm ${toAdd.length} mẫu vào "${targetCol.name}"`, {
      variant: 'success',
    });
  };

  const handleBulkCreateCollectionAndAssign = (name: string) => {
    const res = createCollection(collections, name);
    if (!res.ok) return { ok: false, error: res.error };
    const createdId = res.collection?.id;
    let nextCollections = res.collections;
    if (createdId) {
      for (const pid of selectedPromptIds) {
        nextCollections = togglePromptInCollection(
          nextCollections,
          createdId,
          pid
        );
      }
    }
    setCollections(nextCollections);
    showToast(
      `Đã tạo "${res.collection?.name ?? name}" & gán ${selectedPromptIds.length} mẫu`,
      { variant: 'success' }
    );
    return { ok: true };
  };

  const handleBulkExportJson = () => {
    if (selectedPrompts.length === 0) return;
    const content = serializePromptsToJson(selectedPrompts, 'filtered');
    const filename = buildExportFilename('filtered', 'json');
    const blob = new Blob([content], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Đã xuất ${selectedPrompts.length} mẫu ra tệp JSON`, {
      variant: 'success',
    });
  };

  const handleBulkCopyMarkdown = async () => {
    if (selectedPrompts.length === 0) return;
    const md = serializePromptsToMarkdown(selectedPrompts, 'filtered');
    await copyRawText(md);
    showToast(`Đã chép ${selectedPrompts.length} mẫu dạng Markdown`, {
      variant: 'success',
    });
  };

  const shaderFallback = (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background:
          'radial-gradient(circle at 20% 20%, rgba(245,158,11,0.16), transparent 45%), radial-gradient(circle at 80% 30%, rgba(34,211,238,0.14), transparent 50%), #07080D',
      }}
      aria-hidden="true"
    />
  );

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="relative min-h-screen text-[#F4F2EC]">
        {/* Layer 0 + 1: Lazy-loaded Three.js WebGL GLSL Backdrop */}
        <StudioErrorBoundary fallback={shaderFallback}>
          <Suspense fallback={shaderFallback}>
            <ShaderBackdrop mode={graphicsMode} reducedMotion={reducedMotion} />
          </Suspense>
        </StudioErrorBoundary>

        {/* Layer 2: Interactive Studio Shell */}
        <div className="relative z-20 flex min-h-screen flex-col">
          <Navbar
            graphicsMode={graphicsMode}
            onChangeGraphicsMode={setGraphicsMode}
            reducedMotion={reducedMotion}
            onToggleReducedMotion={() => {
              manualMotionOverrideRef.current = true;
              setReducedMotion((v) => !v);
            }}
            savedCount={bookmarkedIds.length}
            onlySaved={onlySaved}
            onToggleOnlySaved={() => {
              setActiveTab('prompts');
              setOnlySaved((v) => !v);
            }}
            onOpenCompose={() => setIsComposeOpen(true)}
            onOpenTransfer={() => setIsTransferOpen(true)}
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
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
              onOpenFeatured={() => {
                const featured =
                  prompts.find(
                    (p) => p.id === 'universal-messy-intent-compiler'
                  ) ?? prompts[0];
                if (featured) handleOpenPlayground(featured);
              }}
              onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            />

            {/* Dedicated Per-Domain Studio Tab Bar + Asset Pipelines + Asset Bible + SkillHub Switcher */}
            <DomainTabsBar
              activeTab={activeTab}
              activeCategory={activeCategory}
              totalPromptsCount={prompts.length}
              pipelinesCount={PRODUCTION_PIPELINES.length}
              assetBibleCount={activeProject.assets.length}
              assetBibleDoneCount={assetBibleDoneCount}
              skillsCount={SKILLS_CATALOG.length}
              categoryCounts={facetCounts.categories}
              onSelectAllDomains={() => {
                setActiveTab('prompts');
                handleSelectCategory('All');
              }}
              onSelectDomain={(category) => {
                setActiveTab('prompts');
                handleSelectCategory(category);
              }}
              onSelectPipelinesTab={() => setActiveTab('pipelines')}
              onSelectAssetBibleTab={() => setActiveTab('bible')}
              onSelectSkillsTab={() => setActiveTab('skills')}
            />

            {/* Global Game Project Style DNA Lock + Multi-Project Switcher */}
            {activeTab !== 'skills' && (
              <ProjectStyleDnaBar
                styleDna={projectStyleDna}
                projects={gameProjectsWorkspace.projects}
                activeProjectId={gameProjectsWorkspace.activeProjectId}
                assetBibleCount={activeProject.assets.length}
                assetBibleDoneCount={assetBibleDoneCount}
                onSelectProject={handleSelectProject}
                onCreateProject={handleCreateProject}
                onOpenAssetBible={() => setActiveTab('bible')}
                onChangeStyleDna={handleChangeActiveProjectStyleDna}
                onNotify={showToast}
              />
            )}

            {activeTab === 'skills' ? (
              <SkillsVaultSection
                skills={SKILLS_CATALOG}
                searchQuery={searchQuery}
                onNotify={showToast}
                requestedSkillSlug={requestedSkillSlug}
                onRequestedSkillHandled={handleRequestedSkillHandled}
              />
            ) : activeTab === 'bible' ? (
              <StudioErrorBoundary
                resetKey={activeProject.id}
                label="Asset Bible Studio"
              >
                <Suspense
                  fallback={
                    <div className="mx-auto max-w-7xl px-4 py-12 text-center font-mono-code text-xs text-slate-400 sm:px-6 lg:px-8">
                      Đang mở xưởng Asset Bible &amp; Batch Studio...
                    </div>
                  }
                >
                  <AssetBibleSection
                    project={activeProject}
                    onUpdateProject={handleUpdateProject}
                    onLaunchAssetInPlayground={handleLaunchAssetInPlayground}
                    onLaunchAssetInPipeline={handleLaunchAssetInPipeline}
                    onNotify={showToast}
                  />
                </Suspense>
              </StudioErrorBoundary>
            ) : activeTab === 'pipelines' ? (
            <WorkflowPipelinesSection
              pipelines={PRODUCTION_PIPELINES}
              prompts={prompts}
              projectStyleDna={projectStyleDna}
              onOpenStepInPlayground={handleOpenPipelineStepInPlayground}
              onCopyCompiled={async (text, prompt) => {
                await handleCopyCompiledText(
                  text,
                  prompt ? prompt.title : 'Trọn bộ SOP Dây chuyền'
                );
              }}
              onNotify={showToast}
              requestedPipelineId={requestedPipelineId}
              onRequestedPipelineHandled={handleRequestedPipelineHandled}
              requestedPipelinePrefill={requestedPipelinePrefill}
              onRequestedPipelinePrefillHandled={
                handleRequestedPipelinePrefillHandled
              }
              pipelineSyncVersion={pipelineSyncVersion}
            />
          ) : (
            <>
              {/* Natural-Language Messy-Input Intent Router & Compiler */}
              <IntentStudioPanel
                prompts={prompts}
                pipelines={PRODUCTION_PIPELINES}
                onOpenPlaygroundWithDraft={handleOpenPlaygroundWithDraft}
                onOpenPipeline={handleCommandSelectPipeline}
                onCopyCompiled={handleCopyCompiledText}
              />

              {/* Unified 4-Tier Faceted Discovery Workbench */}
              <FilterWorkbench
                state={filterState}
                facetCounts={facetCounts}
                totalPromptsCount={prompts.length}
                filteredCount={filteredPrompts.length}
                visibleCount={visiblePrompts.length}
                collections={collections}
                validPromptIds={validPromptIds}
                savedCount={bookmarkedIds.length}
                viewMode={viewMode}
                selectionMode={selectionMode}
                selectedCount={selectedPromptIds.length}
                onSearchChange={setSearchQuery}
                onSelectCategory={handleSelectCategory}
                onSelectSubtopic={setActiveSubtopic}
                onApplyUsecasePreset={handleApplyUsecasePreset}
                onChangeModels={setSelectedModels}
                onChangeDifficulties={setSelectedDifficulties}
                onToggleGradeS={() =>
                  setMinQualityGrade((g) => (g === 'S' ? 'All' : 'S'))
                }
                onToggleFeatured={() => setOnlyFeatured((v) => !v)}
                onChangeSort={setSortBy}
                onToggleOnlySaved={() => setOnlySaved((v) => !v)}
                onSelectCollection={setActiveCollectionId}
                onCreateCollection={handleCreateCollection}
                onRenameCollection={handleRenameCollection}
                onDeleteCollection={handleDeleteCollection}
                onToggleTag={handleToggleTag}
                onChangeTagMatchMode={setTagMatchMode}
                onChangeViewMode={setViewMode}
                onToggleSelectionMode={() => setSelectionMode((v) => !v)}
                onSelectVisibleAll={handleSelectVisibleAll}
                onClearSelection={handleClearSelection}
                onResetFilters={resetFilters}
              />

              {/* Prompt Grid / List */}
              <section
                className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
                  selectedPromptIds.length > 0 ? 'pb-28' : 'pb-20'
                }`}
              >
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
                  <>
                    <div
                      className={
                        viewMode === 'list'
                          ? 'flex flex-col gap-3'
                          : 'grid gap-5 md:grid-cols-2 lg:grid-cols-3'
                      }
                    >
                      <AnimatePresence mode="popLayout">
                        {visiblePrompts.map((prompt) => (
                          <PromptCard
                            key={prompt.id}
                            prompt={prompt}
                            upvoted={upvotedIds.includes(prompt.id)}
                            bookmarked={bookmarkedIds.includes(prompt.id)}
                            onUpvote={handleUpvote}
                            onBookmark={handleBookmark}
                            onCopy={handleCopyPrompt}
                            onOpenPlayground={handleOpenPlayground}
                            selectedTags={selectedTags}
                            onToggleTag={handleToggleTag}
                            collections={collections}
                            promptCollectionIds={getPromptCollectionIds(
                              collections,
                              prompt.id
                            )}
                            onTogglePromptCollection={handleTogglePromptCollection}
                            onCreateCollectionQuick={handleCreateCollectionQuick}
                            viewMode={viewMode}
                            isSelected={selectedIdSet.has(prompt.id)}
                            selectionMode={selectionMode}
                            onToggleSelect={handleToggleSelectPrompt}
                            onSelectSubtopic={handleApplyUsecasePreset}
                          />
                        ))}
                      </AnimatePresence>
                    </div>
                    {filteredPrompts.length > visiblePrompts.length && (
                      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-amber-400/20 bg-[#111216]/90 px-5 py-4 backdrop-blur-md sm:flex-row">
                        <p className="font-mono text-xs text-zinc-300">
                          Đang hiển thị{' '}
                          <span className="font-semibold text-amber-300">
                            {visiblePrompts.length}
                          </span>{' '}
                          /{' '}
                          <span className="font-semibold text-zinc-100">
                            {filteredPrompts.length}
                          </span>{' '}
                          mẫu
                        </p>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() =>
                              setVisibleCount((prev) =>
                                Math.min(prev + PAGE_SIZE, filteredPrompts.length)
                              )
                            }
                            className="cursor-pointer rounded-xl border border-amber-400/40 bg-amber-400/15 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:border-amber-300/70 hover:bg-amber-400/25"
                          >
                            Tải thêm +24 mẫu
                          </button>
                          {filteredPrompts.length - visiblePrompts.length >
                            PAGE_SIZE && (
                            <button
                              type="button"
                              onClick={() =>
                                setVisibleCount((prev) =>
                                  Math.min(
                                    prev + PAGE_SIZE * 3,
                                    filteredPrompts.length
                                  )
                                )
                              }
                              className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/10"
                            >
                              +72 mẫu
                            </button>
                          )}
                          {filteredPrompts.length - visiblePrompts.length <=
                            120 && (
                            <button
                              type="button"
                              onClick={() =>
                                setVisibleCount(filteredPrompts.length)
                              }
                              className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-amber-400/40 hover:text-amber-200"
                            >
                              Hiện tất cả
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </>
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
                {prompts.length} Prompts · {PRODUCTION_PIPELINES.length} Pipelines · {SKILLS_CATALOG.length} Skills VI · Three.js GLSL
              </span>
            </div>
            <div className="font-mono-code text-[11px] text-slate-500">
              Vibe-Coding Ready · SkillHub Việt Hóa trong .agents/skills/
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Bulk Selection Bar (z-40, below Modals z-50) */}
      {activeTab === 'prompts' && (
        <BulkSelectionBar
          selectedCount={selectedPromptIds.length}
          collections={collections}
          onBookmarkAll={handleBulkBookmarkAll}
          onAssignCollection={handleBulkAssignCollection}
          onCreateCollectionAndAssign={handleBulkCreateCollectionAndAssign}
          onExportJson={handleBulkExportJson}
          onCopyMarkdown={handleBulkCopyMarkdown}
          onClearSelection={handleClearSelection}
        />
      )}

      {/* Modals */}
      <AnimatePresence>
        {playgroundState && (
          <PlaygroundModal
            prompt={playgroundState.prompt}
            projectStyleDna={projectStyleDna}
            initialDraftInput={playgroundState.draftInput}
            initialTargetModel={playgroundState.targetModel}
            initialValuesOverride={playgroundState.initialValuesOverride}
            initialOutputMode={playgroundState.outputMode}
            initialAiTool={playgroundState.aiTool}
            initialCriticCategory={playgroundState.criticCategory}
            initialCriticNote={playgroundState.criticNote}
            initialParamIdea={playgroundState.paramIdea}
            onClose={() => setPlaygroundState(null)}
            onCopied={incrementCopies}
            onNotify={showToast}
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

      <AnimatePresence>
        {isTransferOpen && (
          <TransferModal
            prompts={prompts}
            filteredPrompts={filteredPrompts}
            bookmarkedIds={bookmarkedIds}
            gameProjectsWorkspace={gameProjectsWorkspace}
            pipelineState={loadPipelineState(getBrowserStorage())}
            customPrompts={customPrompts}
            onClose={() => setIsTransferOpen(false)}
            onImportPrompts={handleImportPrompts}
            onImportProjectKit={handleImportProjectKit}
            onNotify={showToast}
          />
        )}
      </AnimatePresence>

      {/* Global Command Palette (z-[60], Capture-phase Esc) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        prompts={prompts}
        pipelines={PRODUCTION_PIPELINES}
        skills={SKILLS_CATALOG}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectPrompt={handleCommandSelectPrompt}
        onSelectPipeline={handleCommandSelectPipeline}
        onSelectSkill={handleCommandSelectSkill}
        onCopyPrompt={handleCopyPrompt}
        onCopySkill={handleCopySkill}
      />

      {/* Floating Toast (z-[70] above CommandPalette z-[60]) */}
      <AnimatePresence>
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className={`fixed bottom-5 right-5 z-[70] flex max-w-md items-center gap-3 rounded-xl border px-4 py-2.5 text-xs font-medium shadow-[0_14px_40px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl ${
              toast.variant === 'error'
                ? 'border-rose-400/50 bg-[#1B0D14]/95 text-rose-100'
                : toast.variant === 'success'
                  ? 'border-emerald-400/45 bg-[#0C1915]/95 text-emerald-100'
                  : 'border-amber-400/40 bg-[#0D101B]/95 text-amber-100'
            }`}
          >
            <span className="leading-relaxed">{toast.message}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Đóng thông báo"
              className="shrink-0 rounded-md p-0.5 text-current/70 transition-colors hover:bg-white/10 hover:text-current"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
