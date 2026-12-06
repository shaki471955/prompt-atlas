export type PromptCategory =
  | 'Engineering'
  | 'Graphics & 3D'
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

export type SortOption = 'trending' | 'votes' | 'newest';

export type WorkspaceTab = 'prompts' | 'skills';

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
