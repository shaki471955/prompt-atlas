export type PromptCategory =
  | 'Engineering'
  | 'Graphics & 3D'
  | 'Game & 3D Art'
  | 'Product & Business'
  | 'Writing & Content'
  | 'Research & Data'
  | 'AI Agents & Automation'
  | 'Office & Slides'
  | 'Learning & Career';

export type TargetModel =
  | 'Universal'
  | 'Gemini'
  | 'Claude'
  | 'GPT'
  | 'DeepSeek';

export type GraphicsMode = 'prism' | 'lattice' | 'grid';

export type SortOption = 'trending' | 'quality' | 'copies' | 'votes' | 'newest';

export type ViewMode = 'grid' | 'list';

export type TagMatchMode = 'and' | 'or';

export type QualityGradeFilter = 'All' | 'S' | 'A';

export type WorkspaceTab = 'prompts' | 'pipelines' | 'bible' | 'skills';

export interface PromptVariable {
  key: string;
  label: string;
  placeholder: string;
  defaultValue: string;
}

export interface PromptItem {
  id: string;
  title: string;
  summary: string;
  category: PromptCategory;
  model: TargetModel;
  difficulty: 'Starter' | 'Pro' | 'Studio';
  author: string;
  authorRole: string;
  tags: string[];
  framework?: string;
  content: string;
  variables: PromptVariable[];
  votes: number;
  copies: number;
  createdAt: string;
  featured?: boolean;
}

export interface SkillFileEntry {
  path: string;
  name: string;
  sizeBytes: number;
  lines: number;
  isBinary?: boolean;
  content: string;
}

export interface SkillFilePreview {
  path: string;
  name: string;
  sizeBytes: number;
  lines: number;
}

export interface SkillIndexEntry {
  slug: string;
  fileCount: number;
  folderCount: number;
  folders: string[];
  totalBytes: number;
  zipBytes: number;
  zipUrl: string;
  detailUrl: string;
  previewFiles: SkillFilePreview[];
}

export interface SkillDetailPayload {
  slug: string;
  fileCount: number;
  folderCount: number;
  folders: string[];
  totalBytes: number;
  zipBytes: number;
  zipUrl: string;
  files: SkillFileEntry[];
}

export interface SkillsIndexPayload {
  generatedAt: string;
  totalSkills: number;
  totalFiles: number;
  totalBytes: number;
  allZipBytes: number;
  allZipUrl: string;
  skills: Record<string, SkillIndexEntry>;
}

export interface SkillCatalogItem {
  slug: string;
  nameVi: string;
  originHandle: string;
  originUrl?: string;
  originZipUrl?: string;
  source: 'SkillHub.cn' | 'Studio Built-in';
  domain: PromptCategory;
  downloads: string;
  aiScore: string;
  summary: string;
  highlights: string[];
  activationExample: string;
  localPath: string;
  skillMarkdown: string;
}

export interface PromptCollection {
  id: string;
  name: string;
  promptIds: string[];
  createdAt: string;
}

export type ExportScope = 'all' | 'filtered' | 'saved';

export type ExportFormat = 'json' | 'md';

export interface PromptExportEnvelope {
  schemaVersion: 1;
  exportedAt: string;
  scope: ExportScope;
  promptsCount: number;
  prompts: PromptItem[];
}

export interface ImportValidationResult {
  validPrompts: PromptItem[];
  addedCount: number;
  skippedDuplicateCount: number;
  invalidCount: number;
  errors: string[];
  fatalError?: string;
}

export type ProductionTrack = 'free-cloud-code' | 'external-web-plugins';

export type VibeFocus = 'DST' | 'Diablo IV' | 'PoE 2' | 'Multi-Vibe';

export type AiToolTarget =
  | 'blender-cloud-bpy'
  | 'leonardo-web'
  | 'meshy-tripo-web'
  | 'midjourney'
  | 'hunyuan3d-space';

export type AspectRatioPreset = '1:1' | '16:9' | '4:5' | '3:2';

export interface PipelineSharedVariable {
  key: string;
  label: string;
  placeholder: string;
  defaultValue: string;
}

export interface PipelineStepSpec {
  stepNumber: number;
  promptId: string;
  stageLabel: string;
  deliverable: string;
  freeToolNote: string;
  variableBindings: Record<string, string>;
}

export interface ProductionPipeline {
  id: string;
  title: string;
  badge: string;
  productionTrack: ProductionTrack;
  vibeFocus: VibeFocus;
  vibeStyle: string;
  summary: string;
  targetEngineOrChannel: string;
  zeroCostToolchain: string[];
  estimatedTime: string;
  sharedVariables: PipelineSharedVariable[];
  steps: PipelineStepSpec[];
}

export interface PipelinePersistedState {
  activePipelineId: string;
  completedByPipeline: Record<string, number[]>;
  valuesByPipeline: Record<string, Record<string, string>>;
  handoffNotesByPipeline: Record<string, Record<number, string>>;
  trackFilter: ProductionTrack | 'all';
  vibeFilter: VibeFocus | 'all';
}

export type CommandPaletteItem =
  | { kind: 'prompt'; id: string; prompt: PromptItem; score: number }
  | { kind: 'skill'; id: string; skill: SkillCatalogItem; score: number }
  | { kind: 'pipeline'; id: string; pipeline: ProductionPipeline; score: number };

export type ParamFinderMode =
  | 'clarify-interview'
  | 'quick-json'
  | 'all-in-one'
  | 'interview-3q';

export interface ParamVariableDescriptor {
  key: string;
  label: string;
  placeholder: string;
  defaultValue: string;
}

export interface ParamSnapshot {
  id: string;
  promptId: string;
  name: string;
  values: Record<string, string>;
  createdAt: string;
}

export type CompiledInputIssueSeverity = 'warning' | 'error';

export interface CompiledInputLintIssue {
  id: string;
  severity: CompiledInputIssueSeverity;
  fieldKey?: string;
  code:
    | 'empty-param'
    | 'unchanged-default'
    | 'thin-input'
    | 'style-dna-conflict';
  message: string;
  suggestion: string;
}

export interface CompiledInputLintReport {
  readyScore: number;
  status: 'ready' | 'needs-review' | 'conflict';
  totalVars: number;
  customizedCount: number;
  unchangedDefaultKeys: string[];
  emptyKeys: string[];
  issues: CompiledInputLintIssue[];
}

export type ProjectStyleDnaPresetId =
  | 'dst-25d-ink'
  | 'diablo4-grimdark'
  | 'poe2-vaal-baroque'
  | 'custom';

export interface ProjectStyleDna {
  enabled: boolean;
  presetId: ProjectStyleDnaPresetId;
  projectName: string;
  vibeFocus: VibeFocus;
  targetEngine: string;
  cameraSpec: string;
  paletteHex: string;
  materialAndLineRules: string;
  polyAndScaleBudget: string;
  seedOrSrefLock: string;
  negativeGuardrails: string;
}

export type CriticDefectCategory =
  | 'image-2d'
  | 'mesh-3d'
  | 'blender-bpy'
  | 'engine-lookdev';

export type PlaygroundOutputMode =
  | 'find-params'
  | 'llm'
  | 'ai-tool'
  | 'critic';

export type AssetItemCategory =
  | 'character'
  | 'mob-boss'
  | 'prop'
  | 'environment'
  | 'vfx-anim'
  | 'ui-icon';

export type AssetProductionStatus =
  | 'todo'
  | 'prompted'
  | 'generated'
  | 'in-engine';

export interface AssetBibleItem {
  id: string;
  code: string;
  name: string;
  category: AssetItemCategory;
  track: ProductionTrack;
  status: AssetProductionStatus;
  budget: string;
  brief: string;
  promptId: string;
  pipelineId?: string;
  recommendedTool: AiToolTarget;
  notes?: string;
}

export interface GameProjectProfile {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  styleDna: ProjectStyleDna;
  assets: AssetBibleItem[];
}

export interface GameProjectsWorkspace {
  activeProjectId: string;
  projects: GameProjectProfile[];
}

export interface ProjectKitExportEnvelope {
  schemaVersion: 2;
  kind: 'promptatlas-project-kit';
  exportedAt: string;
  activeProjectId: string;
  projects: GameProjectProfile[];
  pipelineState?: PipelinePersistedState;
  customPrompts: PromptItem[];
}
