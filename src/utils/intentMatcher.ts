import type { PromptCategory, PromptItem } from '../types/prompt';
import { normalizeTag } from './promptFilters';
import { evaluatePromptQuality } from './promptQuality';

export interface IntentLexiconEntry {
  intentLabel: string;
  categoryHint?: PromptCategory;
  methodHint: string;
  boostTags: string[];
  boostPromptIds?: string[];
  triggers: string[];
}

export interface IntentMatchResult {
  prompt: PromptItem;
  score: number;
  matchReasons: string[];
  matchedTokens: string[];
}

export interface NaturalLanguageMatchOutput {
  rawQuery: string;
  normalizedQuery: string;
  tokens: string[];
  detectedIntents: string[];
  inferredCategory: PromptCategory | null;
  inferredMethod: string;
  confidence: 'high' | 'medium' | 'low';
  matches: IntentMatchResult[];
}

const STOPWORDS = new Set([
  'toi',
  'minh',
  'ban',
  'em',
  'anh',
  'chi',
  'can',
  'muon',
  'giup',
  'cho',
  'voi',
  'cua',
  'la',
  'mot',
  'nhung',
  'cac',
  'hay',
  'nay',
  'do',
  've',
  'va',
  'hoac',
  'ma',
  'thi',
  'bi',
  'ra',
  'vao',
  'len',
  'xuong',
  'qua',
  'nhat',
  'rat',
  'nhieu',
  'duoc',
  'khong',
  'sao',
  'nhu',
  'the',
  'nao',
  'gi',
  'dang',
  'roi',
  'xong',
  'luon',
  'nhe',
  'nha',
  'a',
  'an',
  'to',
  'for',
  'with',
  'and',
  'how',
  'make',
  'please',
  'need',
  'want',
  'help',
  'about',
  'that',
  'this',
  'from',
  'into',
  'my',
  'me',
]);

export const SHORT_TECH_TOKENS = new Set([
  'ai',
  'ui',
  'ux',
  'qa',
  'cv',
  'hr',
  'bi',
  'db',
  'pr',
  'go',
  'js',
  'ts',
  '3d',
  'vr',
  'ar',
  'ok',
  'k8s',
  'sql',
  'api',
  'seo',
  'cro',
  'rag',
  'sre',
  'sop',
  'okr',
  'nda',
  'sla',
  'dpa',
  'prd',
  'mvp',
  'gtm',
  'b2b',
  'b2c',
  'ci',
  'cd',
  'e2e',
  'rca',
  'pdf',
  'ppt',
  'jd',
]);

export const INTENT_LEXICON: IntentLexiconEntry[] = [
  {
    intentLabel: 'Chuẩn hóa Yêu cầu Thô & Master Prompt',
    categoryHint: 'AI Agents & Automation',
    methodHint: 'Intent-Normalize-Execute (Chuan hoa -> Suy luan -> Xuat ket qua ngay)',
    boostTags: ['metaprompt', 'xml-tags', 'prompt-engineering', 'workflow'],
    boostPromptIds: ['universal-messy-intent-compiler', 'anthropic-xml-metaprompt'],
    triggers: [
      'khong biet bat dau',
      'khong biet hoi sao',
      'viet prompt',
      'tao prompt',
      'master prompt',
      'toi uu prompt',
      'prompt yeu',
      'prompt loi',
      'yeu cau so sai',
      'lam giup minh',
      'huong dan chung',
    ],
  },
  {
    intentLabel: 'Sửa chữa & Nâng cấp Prompt Yếu',
    categoryHint: 'AI Agents & Automation',
    methodHint: 'Prompt RCA + Multi-Model Tuning',
    boostTags: ['prompt-engineering', 'metaprompt', 'evals'],
    boostPromptIds: ['universal-prompt-upgrade-doctor', 'anthropic-xml-metaprompt'],
    triggers: [
      'sua prompt',
      'nang cap prompt',
      'ai tra loi sai',
      'ai ao giac',
      'ai tra loi chung chung',
      'prompt doctor',
      'prompt khong hieu',
    ],
  },
  {
    intentLabel: 'Gỡ lỗi Bug & Tối ưu Hiệu năng Code',
    categoryHint: 'Engineering',
    methodHint: 'Evidence-Based Root Cause Analysis (Gia thuyet -> Repro -> Patch)',
    boostTags: ['debugging', 'rca', 'refactoring', 'clean-code'],
    boostPromptIds: ['root-cause-debugger', 'clean-refactor-surgeon'],
    triggers: [
      'sua bug',
      'loi code',
      'code lag',
      'chay cham',
      'giat lag',
      'crash',
      'timeout',
      'race condition',
      'khong biet sua sao',
      'debug',
      'bug kho',
      'state bi mat',
      're-render',
    ],
  },
  {
    intentLabel: 'Tiếp quản & Bản đồ hóa Codebase Cũ',
    categoryHint: 'Engineering',
    methodHint: 'Codebase X-Ray + Blast Radius Mapping',
    boostTags: ['architecture', 'refactoring', 'documentation'],
    boostPromptIds: ['codebase-legacy-takeover-map', 'principal-arch-review'],
    triggers: [
      'code cu',
      'du an la',
      'codebase',
      'doc code',
      'moi vao team',
      'tiep quan du an',
      'legacy code',
      'khong hieu code',
    ],
  },
  {
    intentLabel: 'Kiểm thử Tự động, Unit & E2E Playwright',
    categoryHint: 'Engineering',
    methodHint: 'Testing Pyramid + Anti-Flaky Playwright Suite',
    boostTags: ['testing', 'e2e', 'playwright', 'qa'],
    boostPromptIds: ['e2e-test-strategy-playwright', 'root-cause-debugger'],
    triggers: [
      'viet test',
      'kiem thu',
      'playwright',
      'vitest',
      'e2e',
      'unit test',
      'flaky test',
      'test hoi quy',
    ],
  },
  {
    intentLabel: 'Database, SQL & Migration Không Downtime',
    categoryHint: 'Engineering',
    methodHint: 'Expand-Contract Migration & PostgreSQL Query Optimization',
    boostTags: ['sql', 'postgresql', 'indexing', 'data', 'bi'],
    boostPromptIds: [
      'zero-downtime-db-migration',
      'sql-query-turbo',
      'data-sql-datamart-kpi-architect',
    ],
    triggers: [
      'sql',
      'postgres',
      'postgresql',
      'database',
      'migration',
      'doi bang',
      'them cot',
      'truy van cham',
      'index',
      'zero downtime',
      'data mart',
      'datamart',
    ],
  },
  {
    intentLabel: 'Thiết kế UI/UX Studio & WebGL 3D',
    categoryHint: 'Graphics & 3D',
    methodHint: 'Boutique UI Pro Max + GPU Motion / GLSL 60fps',
    boostTags: ['ui-ux', 'frontend-design', 'ui-ux-pro-max', 'webgl', 'threejs', 'framer-motion'],
    boostPromptIds: [
      'boutique-ui-director',
      'ui-ux-pro-max-audit',
      'glsl-shader-architect',
      'threejs-webgpu-3d-showcase',
      'motion-spring-choreographer',
    ],
    triggers: [
      'giao dien',
      'thiet ke web',
      'ui',
      'ux',
      'ai slop',
      'giao dien xau',
      'shader',
      'glsl',
      'webgl',
      'threejs',
      '3d',
      'animation',
      'chuyen dong',
      'design token',
      'usability',
    ],
  },
  {
    intentLabel: 'Khử mùi AI & Biên tập Văn bản Tự nhiên',
    categoryHint: 'Writing & Content',
    methodHint: 'Humanizer v4 (Go cau truc gia tao -> Giu chuan ky thuat)',
    boostTags: ['humanizer', 'anti-ai-slop', 'editing', 'writing'],
    boostPromptIds: ['humanizer-de-ai-editor', 'social-thread-viral-hook'],
    triggers: [
      'mui ai',
      'do bi mui ai',
      'giong ai',
      'van ai',
      'khu mui ai',
      'viet lai tu nhien',
      'sua cau chu',
      'humanize',
      'humanizer',
    ],
  },
  {
    intentLabel: 'Viết Copy, Landing Page, SEO & Blog Kỹ thuật',
    categoryHint: 'Writing & Content',
    methodHint: 'PAS + StoryBrand / Google E-E-A-T / Technical Engineering Blog',
    boostTags: ['copywriting', 'landing-page', 'seo', 'technical-writing', 'email'],
    boostPromptIds: [
      'pas-storybrand-landing-page',
      'eeat-topical-seo-blueprint',
      'deep-technical-blog-writer',
      'launch-copy-architect',
      'executive-negotiation-email',
    ],
    triggers: [
      'landing page',
      'copywriting',
      'ban hang',
      'seo',
      'bai blog',
      'viet bai',
      'email dam phan',
      'viet email',
      'thuong luong',
      'thread',
      'facebook',
      'linkedin',
    ],
  },
  {
    intentLabel: 'Chuyển Ghi chú Rời / Voice Note thành Tài liệu Chuẩn',
    categoryHint: 'Office & Slides',
    methodHint: 'Voice-to-Spec Normalizer + RACI Action Matrix',
    boostTags: ['productivity', 'raci', 'summary', 'sop', 'operations'],
    boostPromptIds: ['messy-notes-to-pro-spec', 'meeting-transcript-to-raci', 'sop-runbook-builder'],
    triggers: [
      'ghi chu roi',
      'roi ram',
      'voice note',
      'ghi am',
      'bien ban',
      'cuoc hop',
      'ke hoach hanh dong',
      'sop',
      'runbook',
      'chuan hoa quy trinh',
      'raci',
    ],
  },
  {
    intentLabel: 'Làm Slide Thuyết trình & Pitch Deck Gọi vốn',
    categoryHint: 'Office & Slides',
    methodHint: 'Action Titles + Evidence-Backed Pitch Deck Architect',
    boostTags: ['ppt', 'pitch-deck', 'slides', 'executive'],
    boostPromptIds: ['executive-pitch-deck-architect', 'quarterly-okr-alignment'],
    triggers: [
      'slide',
      'ppt',
      'powerpoint',
      'pitch deck',
      'goi von',
      'thuyet trinh',
      'okr',
      'bao cao sep',
    ],
  },
  {
    intentLabel: 'Truyền thông Khủng hoảng & Ứng phó Sự cố',
    categoryHint: 'Office & Slides',
    methodHint: 'Synchronized Incident Comms + SRE Blameless Post-Mortem',
    boostTags: ['incident', 'sre', 'postmortem', 'communication'],
    boostPromptIds: ['crisis-comms-incident-shield', 'sre-blameless-postmortem'],
    triggers: [
      'khung hoang',
      'su co he thong',
      'xin loi khach',
      'sap server',
      'post mortem',
      'postmortem',
      'thong bao su co',
    ],
  },
  {
    intentLabel: 'Trích xuất PDF & Tổng hợp Đa tài liệu',
    categoryHint: 'Research & Data',
    methodHint: 'Schema-Locked Extraction + Cross-Doc Truth Map',
    boostTags: ['pdf-extract', 'json-schema', 'synthesis', 'chain-of-density', 'research'],
    boostPromptIds: [
      'strict-pdf-json-extractor',
      'multi-doc-synthesis-truth-map',
      'chain-of-density-distiller',
      'multi-source-cross-verify',
    ],
    triggers: [
      'pdf',
      'trich xuat',
      'tom tat dai',
      'tong hop tai lieu',
      'nhieu tai lieu',
      'mau thuan so lieu',
      'kiem chung',
      'paper',
      'nghien cuu',
    ],
  },
  {
    intentLabel: 'Rà soát Hợp đồng, NDA, SLA & Pháp lý Tham khảo',
    categoryHint: 'Office & Slides',
    methodHint: 'Contract Risk Matrix + Redline Commercial Suggestions',
    boostTags: ['legal', 'contract', 'nda', 'sla', 'review'],
    boostPromptIds: [
      'legal-nda-contract-risk-review',
      'legal-sla-dpa-framework-draft',
      'document-clause-risk-scanner',
    ],
    triggers: [
      'hop dong',
      'dieu khoan',
      'nda',
      'sla',
      'dpa',
      'phap ly',
      'luat',
      'soat hop dong',
      'bay hop dong',
    ],
  },
  {
    intentLabel: 'Ra quyết định Phức tạp, PRD & Chiến lược Sản phẩm',
    categoryHint: 'Product & Business',
    methodHint: 'Weighted Decision Matrix + PM Master 9 Goc Nhin / Working Backwards',
    boostTags: ['decision-making', 'prd', 'mvp', 'strategy', 'pm-master', 'jtbd'],
    boostPromptIds: [
      'universal-decision-matrix-engine',
      'product-spec-architect',
      'pm-master-9-perspectives',
      'amazon-6pager-narrative',
      'council-of-experts-debate',
    ],
    triggers: [
      'phan van',
      'quyet dinh',
      'nen chon',
      'so sanh phuong an',
      'prd',
      'mvp',
      'y tuong san pham',
      'doi thu',
      'dinh gia',
      'saas',
      'insight nguoi dung',
      'phong van nguoi dung',
    ],
  },
  {
    intentLabel: 'Marketing, Tăng trưởng, CRO & Sales / CSKH',
    categoryHint: 'Product & Business',
    methodHint: 'AARRR + ICE / CRO Funnel Audit / MEDDIC Sales / HEART CSKH',
    boostTags: ['marketing', 'growth', 'cro', 'sales', 'cskh', 'paid-media', 'aarrr'],
    boostPromptIds: [
      'ecommerce-cro-checkout-auditor',
      'growth-aarrr-retention-lab',
      'omnichannel-paid-media-brief',
      'b2b-sales-objection-playbook',
      'cskh-churn-rescue-script',
      'gtm-30day-launch-warroom',
    ],
    triggers: [
      'marketing',
      'quang cao',
      'paid media',
      'chay ads',
      'cro',
      'chuyen doi',
      'checkout',
      'gio hang',
      'rot don',
      'sales',
      'tu choi',
      'chot don',
      'cskh',
      'khieu nai',
      'huy goi',
      'giu chan',
      'gtm',
    ],
  },
  {
    intentLabel: 'DevOps, Docker, Cloud Security & AI Agents / Eval',
    categoryHint: 'AI Agents & Automation',
    methodHint: 'Zero-Trust Hardening + Orchestrator-Worker + LLM Eval Harness',
    boostTags: ['devops', 'docker', 'kubernetes', 'security', 'rag', 'evals', 'automation'],
    boostPromptIds: [
      'docker-cicd-hardening',
      'devops-terraform-k8s-hardening',
      'secops-defensive-incident-playbook',
      'defensive-security-code-audit',
      'ai-eval-redteam-defense-harness',
      'llm-as-a-judge-eval',
      'multi-agent-orchestrator-spec',
      'rag-pipeline-architect',
      'n8n-webhook-automation-spec',
    ],
    triggers: [
      'docker',
      'cicd',
      'ci cd',
      'terraform',
      'k8s',
      'kubernetes',
      'finops',
      'bao mat',
      'owasp',
      'prompt injection',
      'eval',
      'rag',
      'n8n',
      'webhook',
      'multi agent',
      'skill',
    ],
  },
  {
    intentLabel: 'Kịch bản Video, Storyboard & Sáng tạo Đa phương tiện',
    categoryHint: 'Graphics & 3D',
    methodHint: 'Hook-Retain-Reward + Multimodal Continuity Storyboard',
    boostTags: ['video', 'storyboard', 'video-script', 'image-gen', 'creative'],
    boostPromptIds: [
      'creative-video-hook-script-engine',
      'creative-storyboard-audio-director',
      'short-video-storyboard-director',
      'cinematic-ai-image-director',
    ],
    triggers: [
      'video',
      'youtube',
      'tiktok',
      'shorts',
      'reels',
      'storyboard',
      'kich ban quay',
      'tao anh',
      'midjourney',
      'flux',
      'voiceover',
    ],
  },
  {
    intentLabel: 'Học nhanh, Ngoại ngữ, Phỏng vấn, HR & Tài chính Cá nhân',
    categoryHint: 'Learning & Career',
    methodHint: 'Diagnostic Mastery / STAR + XYZ / Structured Hiring / Zero-Based Budget',
    boostTags: ['learning', 'interview', 'career', 'ielts', 'hr', 'personal-finance'],
    boostPromptIds: [
      'adaptive-diagnostic-skill-tutor',
      'feynman-first-principles',
      'edu-ielts-language-coach',
      'career-star-system-interview-mentor',
      'socratic-system-design-coach',
      'xyz-impact-cv-rewriter',
      'hr-jd-interview-scorecard',
      'personal-finance-budget-roadmap',
      'productivity-energy-weekly-os',
    ],
    triggers: [
      'hoc nhanh',
      'khong hieu ban chat',
      'feynman',
      'ielts',
      'tieng anh',
      'ngoai ngu',
      'phong van',
      'system design',
      'cv',
      'resume',
      'tuyen dung',
      'jd',
      'tai chinh ca nhan',
      'ngan sach',
      'chi tieu',
      'ke hoach tuan',
    ],
  },
  {
    intentLabel: 'Tối ưu Frontend Web Vitals, Review PR, Mobile, Regex & CLI',
    categoryHint: 'Engineering',
    methodHint: 'Core Web Vitals Audit + Staff PR Review + POSIX/Regex Craft',
    boostTags: ['performance', 'core-web-vitals', 'code-review', 'regex', 'cron', 'mobile', 'dsa'],
    boostPromptIds: [
      'frontend-core-web-vitals-doctor',
      'git-pr-code-reviewer-senior',
      'regex-cron-shell-oneliner-smith',
      'mobile-react-native-flutter-arch',
      'nodejs-memory-leak-profiler',
      'graphql-trpc-realtime-architect',
      'algorithm-dsa-complexity-optimizer',
      'chrome-extension-cli-tool-builder',
    ],
    triggers: [
      'web cham',
      'core web vitals',
      'lcp',
      'inp',
      'cls',
      'review pr',
      'pull request',
      'regex',
      'bieu thuc chinh quy',
      'cron',
      'crontab',
      'bash',
      'shell',
      'react native',
      'flutter',
      'memory leak',
      'tran ram',
      'graphql',
      'trpc',
      'websocket',
      'thuat toan',
      'leetcode',
      'chrome extension',
      'cli tool',
    ],
  },
  {
    intentLabel: 'MCP Server, Prompt Chaining, Apps Script, Scraper & Second Brain',
    categoryHint: 'AI Agents & Automation',
    methodHint: 'MCP Tool Contract + Resilient RPA/Scraper + PARA Knowledge OS',
    boostTags: ['mcp', 'prompt-chaining', 'llm-routing', 'apps-script', 'scraper', 'second-brain', 'chatbot'],
    boostPromptIds: [
      'mcp-tool-server-architect',
      'prompt-chaining-pipeline-builder',
      'llm-cost-latency-router-optimizer',
      'google-apps-script-sheets-automator',
      'python-data-scraper-cleaner-bot',
      'notion-obsidian-second-brain-os',
      'ai-voice-chatbot-conversation-designer',
      'browser-e2e-automation-rpa-flow',
    ],
    triggers: [
      'mcp',
      'model context protocol',
      'prompt chaining',
      'giam chi phi llm',
      'apps script',
      'cao du lieu',
      'crawl',
      'scraper',
      'notion',
      'obsidian',
      'second brain',
      'chatbot',
      'voice bot',
      'playwright',
      'rpa',
      'tu dong trinh duyet',
    ],
  },
  {
    intentLabel: 'Nhận diện Thương hiệu, Figma Design System, Product Photo & WCAG',
    categoryHint: 'Graphics & 3D',
    methodHint: 'Art Direction Token System + Conversion UX + WCAG 2.1 AA',
    boostTags: ['branding', 'figma', 'svg', 'dashboard', 'onboarding', 'product-photo', 'bento', 'accessibility'],
    boostPromptIds: [
      'brand-visual-identity-director',
      'figma-component-library-architect',
      'svg-icon-illustration-code-craft',
      'data-dashboard-ux-architect',
      'mobile-app-onboarding-flow-designer',
      'ecommerce-product-photo-prompt-pack',
      'css-bento-editorial-layout-smith',
      'accessibility-wcag-aa-remediator',
    ],
    triggers: [
      'thuong hieu',
      'brand guideline',
      'bo nhan dien',
      'figma',
      'design system',
      'svg',
      'icon',
      'dashboard ux',
      'bieu do',
      'onboarding',
      'chup anh san pham',
      'product photo',
      'bento grid',
      'wcag',
      'accessibility',
      'tuong phan mau',
    ],
  },
  {
    intentLabel: 'Cold Outreach, Case Study, Docs/README & Dịch thuật Bản địa hóa',
    categoryHint: 'Writing & Content',
    methodHint: 'Signal-Based Outreach + Technical Docs + Idiomatic Transcreation',
    boostTags: ['cold-email', 'case-study', 'newsletter', 'documentation', 'podcast', 'translation', 'press-release', 'storytelling'],
    boostPromptIds: [
      'cold-outreach-dm-email-sequence',
      'case-study-proof-storyteller',
      'newsletter-editorial-curator',
      'technical-docs-readme-writer',
      'podcast-webinar-interview-host',
      'vn-en-bilingual-transcreation-editor',
      'press-release-product-announcement',
      'storytelling-speech-keynote-writer',
    ],
    triggers: [
      'cold email',
      'cold dm',
      'nhan tin chao hang',
      'case study',
      'newsletter',
      'ban tin',
      'readme',
      'tai lieu ky thuat',
      'api docs',
      'podcast',
      'webinar',
      'dich tieng anh',
      'dich thuat',
      'ban dia hoa',
      'song ngu',
      'thong cao bao chi',
      'press release',
      'bai phat bieu',
      'keynote',
    ],
  },
  {
    intentLabel: 'Thẩm định Startup, Lean Canvas, Báo giá Freelance & Mở quán SME',
    categoryHint: 'Product & Business',
    methodHint: 'Mom Test Validation + Value-Based Proposal + RICE/VoC Priority',
    boostTags: ['startup', 'validation', 'lean-canvas', 'proposal', 'freelance', 'roadmap', 'fundraising', 'sme', 'partnership', 'voc'],
    boostPromptIds: [
      'freelance-agency-proposal-closer',
      'startup-idea-brutal-validator',
      'business-model-lean-canvas-builder',
      'feature-prioritization-rice-roadmap',
      'investor-fundraising-qa-prep',
      'local-sme-fb-retail-launch-plan',
      'partnership-affiliate-deal-structurer',
      'customer-feedback-theme-miner',
    ],
    triggers: [
      'startup',
      'tham dinh y tuong',
      'mom test',
      'lean canvas',
      'bao gia',
      'proposal',
      'freelance',
      'chong phat sinh',
      'scope creep',
      'rice',
      'uu tien tinh nang',
      'goi von',
      'nha dau tu',
      'mo quan',
      'ca phe',
      'ban le',
      'hoa von',
      'affiliate',
      'doi tac',
      'phan hoi khach hang',
      'review khach',
    ],
  },
  {
    intentLabel: 'Công thức Excel, Google Sheets, Pandas EDA, A/B Test & TAM/SAM/SOM',
    categoryHint: 'Research & Data',
    methodHint: 'Dynamic Spreadsheet Engineering + Statistical Experiment + Analytical SQL',
    boostTags: ['excel', 'google-sheets', 'formulas', 'pandas', 'ab-testing', 'cohort-analysis', 'market-sizing', 'sql', 'survey'],
    boostPromptIds: [
      'google-sheets-excel-formula-wizard',
      'excel-financial-model-auditor',
      'google-apps-script-sheets-automator',
      'python-pandas-eda-script-generator',
      'ab-test-experiment-stat-designer',
      'survey-questionnaire-bias-eliminator',
      'cohort-churn-prediction-framework',
      'market-sizing-tam-sam-som-estimator',
      'sql-window-funnel-cohort-patterns',
      'benchmark-literature-comparison-matrix',
    ],
    triggers: [
      'cong thuc excel',
      'excel',
      'xlsx',
      'google sheets',
      'xlookup',
      'vlookup',
      'sumifs',
      'query',
      'don huy',
      'pandas',
      'lam sach du lieu',
      'ab test',
      'co mau',
      'khao sat',
      'cohort',
      'roi bo',
      'tam sam som',
      'quy mo thi truong',
      'window function',
      'funnel sql',
      'ma tran so sanh',
    ],
  },
  {
    intentLabel: 'Báo cáo Tuần Executive, RAID Log, Review Nhân sự & Lịch trình Du lịch',
    categoryHint: 'Office & Slides',
    methodHint: 'BLUF RAG Status + SBI Feedback + Clustered Logistics',
    boostTags: ['status-report', 'raid-log', 'performance-review', 'boundaries', 'kickoff', 'procurement', 'workshop', 'travel-planner'],
    boostPromptIds: [
      'weekly-exec-status-report-builder',
      'personal-travel-event-logistics-planner',
      'project-risk-register-raid-log',
      'performance-review-feedback-writer',
      'difficult-workplace-conversation-script',
      'project-kickoff-charter-onepager',
      'procurement-vendor-rfp-scorecard',
      'workshop-facilitation-agenda-designer',
    ],
    triggers: [
      'bao cao tuan',
      'status report',
      'raid log',
      'quan tri rui ro',
      'danh gia nhan su',
      'performance review',
      'hoi thoai kho',
      'tu choi sep',
      'kickoff',
      'raci',
      'chon nha cung cap',
      'dau thau',
      'rfp',
      'workshop',
      'brainstorm',
      'du lich',
      'lich trinh',
      'di choi',
      'da nang',
      'cong tac',
    ],
  },
  {
    intentLabel: 'Thương lượng Lương, Chuyển ngành, Ôn thi, Toán Lý & Tập luyện Sức khỏe',
    categoryHint: 'Learning & Career',
    methodHint: 'Total Comp Negotiation + Active Recall + Steelman Logic + Flexible Habit OS',
    boostTags: ['salary-negotiation', 'career-pivot', 'linkedin', 'cover-letter', 'book-summary', 'exam-prep', 'math', 'fitness', 'critical-thinking'],
    boostPromptIds: [
      'salary-offer-negotiation-coach',
      'career-pivot-90day-roadmap',
      'cover-letter-linkedin-profile-optimizer',
      'book-course-to-action-playbook',
      'exam-certification-spaced-study-plan',
      'math-physics-step-by-step-coach',
      'fitness-nutrition-habit-planner',
      'critical-thinking-argument-steelman',
    ],
    triggers: [
      'thuong luong luong',
      'deal luong',
      'offer',
      'chuyen nganh',
      'trai nganh',
      'linkedin',
      'cover letter',
      'thu ung tuyen',
      'tom tat sach',
      'ap dung sach',
      'on thi',
      'chung chi',
      'giai toan',
      'vat ly',
      'xac suat',
      'tap luyen',
      'giam mo',
      'dinh duong',
      'thuc don',
      'steelman',
      'nguy bien',
      'phan bien',
    ],
  },
  {
    intentLabel: 'Bán hàng Sàn TMĐT Shopee / TikTok, Tính phí sàn, Livestream & Tồn kho',
    categoryHint: 'Product & Business',
    methodHint: 'Contribution Margin Fee Breakdown + AOV Bundling & SEO San',
    boostTags: ['shopee', 'tiktok-shop', 'pricing', 'livestream', 'ecommerce', 'aov', 'inventory', 'customer-care'],
    boostPromptIds: [
      'shopee-tiktok-seo-product-listing',
      'marketplace-unit-margin-fee-calculator',
      'livestream-megasale-runbook-script',
      'ecommerce-1star-review-recovery',
      'flash-sale-voucher-bundle-architect',
      'inventory-safety-stock-reorder-point',
    ],
    triggers: [
      'shopee',
      'tiktok shop',
      'phi san',
      'gia ban',
      'livestream',
      '1 sao',
      'combo',
      'voucher',
      'hoan hang',
      'koc',
      'ton kho',
      'an toan',
      'tru phi san',
      'tinh gia ban',
    ],
  },
  {
    intentLabel: 'Dòng tiền SME 13 Tuần, Bán hàng B2B, Mặt bằng F&B & PLG SaaS',
    categoryHint: 'Product & Business',
    methodHint: '13-Week Direct Cashflow + MEDDPICC & PLG Upgrade Triggers',
    boostTags: ['cashflow', 'sme', 'b2b-sales', 'meddpicc', 'lease', 'menu-engineering', 'plg', 'dunning', 'incoterms'],
    boostPromptIds: [
      'sme-13week-cashflow-runway-model',
      'commercial-lease-negotiation-checklist',
      'meddpicc-enterprise-deal-mapping',
      'restaurant-menu-engineering-matrix',
      'plg-paywall-upgrade-triggers-design',
    ],
    triggers: [
      'dong tien 13 tuan',
      'cong no',
      'mat bang',
      'thue nha',
      'menu f b',
      'nhuong quyen',
      'meddpicc',
      'plg',
      'dunning',
      'incoterms',
      'thue mat bang',
      'menu nha hang',
    ],
  },
  {
    intentLabel: 'Kiến trúc Hệ thống Backend, Rust/Go, Postgres EXPLAIN, Redis, Kafka & Bảo mật',
    categoryHint: 'Engineering',
    methodHint: 'Concurrency Safety + Query Plan Tuning & Zero-Trust Auth',
    boostTags: ['rust', 'tokio', 'golang', 'postgresql', 'redis', 'kafka', 'kubernetes', 'oauth2', 'security'],
    boostPromptIds: [
      'rust-tokio-async-concurrency-architect',
      'go-worker-pool-graceful-shutdown',
      'postgres-explain-analyze-index-surgeon',
      'redis-cache-stampede-distributed-lock',
      'kafka-consumer-lag-dlq-architect',
      'oauth2-pkce-refresh-rotation-security',
    ],
    triggers: [
      'rust',
      'tokio',
      'golang',
      'worker pool',
      'fastapi',
      'explain analyze',
      'redis',
      'kafka',
      'kubernetes',
      'helm',
      'oauth2',
      'pkce',
      'webhook',
      'k6',
      'cloudflare workers',
    ],
  },
  {
    intentLabel: 'BI Power BI DAX, GA4 Tracking, dbt, Airflow/Dagster, FinOps & Phân tích Dữ liệu',
    categoryHint: 'Research & Data',
    methodHint: 'Semantic Measure Layer + Idempotent Pipelines & Causal Metrics',
    boostTags: ['power-bi', 'dax', 'ga4', 'dbt', 'airflow', 'dagster', 'bigquery', 'snowflake', 'rfm'],
    boostPromptIds: [
      'powerbi-dax-measure-optimizer',
      'ga4-gtm-event-tracking-plan',
      'dbt-staging-mart-tests-builder',
      'airflow-dagster-idempotent-dag',
      'warehouse-bigquery-snowflake-cost-cutter',
      'rfm-customer-segmentation-sql-python',
    ],
    triggers: [
      'power bi',
      'dax',
      'looker',
      'ga4',
      'rfm',
      'dbt',
      'airflow',
      'dagster',
      'bigquery',
      'snowflake',
      'duckdb',
      'prophet',
      'bayesian',
      'monte carlo',
      'power query',
    ],
  },
  {
    intentLabel: 'AI Agents, LangGraph, Hybrid RAG, Text-to-SQL, LoRA/Ollama & Bot Tự động hóa',
    categoryHint: 'AI Agents & Automation',
    methodHint: 'StateGraph + Hybrid RRF Rerank + Safe Read-Only Tooling',
    boostTags: ['langgraph', 'hybrid-search', 'rag', 'text-to-sql', 'ollama', 'telegram-bot', 'zalo-oa', 'invoice-ocr'],
    boostPromptIds: [
      'langgraph-stateful-multiagent-orchestrator',
      'coding-agent-rules-architect',
      'hybrid-rag-bm25-rerank-pipeline',
      'safe-readonly-text-to-sql-agent',
      'ollama-vllm-local-gpu-sizing',
      'telegram-zalo-interactive-support-bot',
      'ocr-invoice-reconciliation-agent',
    ],
    triggers: [
      'langgraph',
      'crewai',
      'autogen',
      'cursorrules',
      'claude md',
      'hybrid rag',
      'rerank',
      'graphrag',
      'text to sql',
      'lora',
      'dpo',
      'ollama',
      'vllm',
      'langfuse',
      'prompt caching',
      'n8n',
      'make',
      'telegram bot',
      'zalo oa',
      'ocr hoa don',
      'whisper',
    ],
  },
  {
    intentLabel: 'Thiết kế UI Dark Mode, Blender 3D, Three.js WebGL, Ảnh AI & Kiểm định UX',
    categoryHint: 'Graphics & 3D',
    methodHint: 'Luminance Elevation + PBR/Instanced WebGL & Nielsen Heuristics',
    boostTags: ['dark-mode', 'blender', 'threejs', 'midjourney', 'thumbnail', 'ux-audit', 'design-system'],
    boostPromptIds: [
      'dark-mode-elevation-luminance-system',
      'blender-pbr-studio-lighting-cycles',
      'threejs-instanced-mesh-gpu-optimization',
      'midjourney-character-turnaround-sheet',
      'youtube-thumbnail-high-ctr-composition',
      'nielsen-heuristics-ux-design-critique',
    ],
    triggers: [
      'dark mode',
      'fluid typography',
      'blender',
      'threejs',
      'instanced mesh',
      'r3f',
      'midjourney',
      'flux lora',
      'thumbnail',
      'youtube thumbnail',
      'davinci',
      'nielsen heuristics',
      'figma handoff',
    ],
  },
  {
    intentLabel: 'Nội dung Mạng xã hội, Video ngắn TikTok, Email Drip, ASO & Tài liệu Sản phẩm',
    categoryHint: 'Writing & Content',
    methodHint: 'Hook-Value-CTA Story Arc + Behavior-Driven Email Sequences',
    boostTags: ['facebook', 'tiktok', 'email-marketing', 'abandoned-cart', 'aso', 'changelog', 'copywriting'],
    boostPromptIds: [
      'facebook-community-story-post',
      'tiktok-30s-product-review-script',
      'email-5part-welcome-drip-sequence',
      'abandoned-cart-3step-recovery',
      'app-store-aso-listing-copy',
      'public-changelog-release-notes',
    ],
    triggers: [
      'bai facebook',
      'linkedin founder',
      'kich ban tiktok',
      'youtube script',
      'zalo oa broadcast',
      'email welcome',
      'bo gio hang',
      'product hunt',
      'aso',
      'ux microcopy',
      'changelog',
      'whitepaper',
      'subtitles',
      'srt',
    ],
  },
  {
    intentLabel: 'Slide QBR Điều hành, Công văn, Thư Visa, Hợp đồng Thuê nhà, Sự kiện & Bảo hiểm',
    categoryHint: 'Office & Slides',
    methodHint: 'Action Titles + Structured Decision Memos & Risk Checklists',
    boostTags: ['qbr', 'decision-memo', 'cong-van', 'visa', 'wedding-planner', 'lease-review', 'consumer-rights', 'tco', 'insurance'],
    boostPromptIds: [
      'executive-qbr-action-title-deck',
      'one-page-decision-memo-amazon-style',
      'vietnamese-formal-official-dispatch',
      'visa-cover-letter-itinerary-builder',
      'wedding-event-budget-timeline-planner',
      'lease-rental-contract-check',
      'consumer-refund-complaint-letter',
      'car-purchase-tco-comparison-sheet',
      'insurance-policy-comparison-sheet',
    ],
    triggers: [
      'qbr',
      'board offsite',
      'all hands',
      'battlecard',
      'capex',
      'decision memo',
      'sprint capacity',
      'retrospective',
      'war room',
      'go no go',
      'pip',
      'brag doc',
      'cong van',
      'thu visa',
      'dam cuoi',
      'team building',
      'chuyen nha',
      'hop dong thue',
      'khieu nai hoan tien',
      'mua o to',
      'bao hiem',
    ],
  },
  {
    intentLabel: 'Phỏng vấn Kỹ thuật/PM, IELTS/TOEIC, Nhật-Trung-Hàn, Học bổng SOP & Anki',
    categoryHint: 'Learning & Career',
    methodHint: 'Socratic Mock Interview + Exam Rubric & Spaced Repetition',
    boostTags: ['coding-interview', 'product-sense', 'ielts', 'toeic', 'japanese', 'chinese', 'korean', 'scholarship', 'anki'],
    boostPromptIds: [
      'coding-interview-dsa-thinkaloud-coach',
      'pm-product-sense-interview-coach',
      'ielts-writing-task2-band-coach',
      'toeic-score-boost-drill-planner',
      'japanese-jlpt-keigo-workplace-tutor',
      'scholarship-sop-personal-statement',
      'anki-spaced-repetition-cloze-maker',
    ],
    triggers: [
      'phong van thuat toan',
      'leetcode',
      'product sense',
      'sql interview',
      'portfolio',
      'github readme',
      'coffee chat',
      '90 ngay dau',
      'staff engineer',
      'ielts task 2',
      'toeic',
      'jlpt',
      'keigo',
      'hsk',
      'topik',
      'shadowing',
      'hoc bong',
      'sop',
      'khoa luan',
      'anki',
      'memory palace',
      'doc paper',
    ],
  },
  {
    intentLabel: 'Trả nợ Thông minh, Vay Mua nhà, Ngân sách Gia đình, Giấc ngủ & Meal Prep Cơm nhà',
    categoryHint: 'Learning & Career',
    methodHint: 'Cashflow Stress-Testing + Circadian & Habit Friction Architecture',
    boostTags: ['debt-payoff', 'mortgage', 'family-budget', 'emergency-fund', 'sleep-hygiene', 'ergonomics', 'meal-prep', 'anti-procrastination'],
    boostPromptIds: [
      'personal-debt-snowball-avalanche-plan',
      'home-buying-mortgage-readiness-audit',
      'family-zero-based-budget-coach',
      'emergency-fund-6month-builder',
      'sleep-hygiene-circadian-reset-plan',
      'desk-ergonomics-stretch-microbreak',
      'vietnamese-balanced-meal-prep-week',
      'anti-procrastination-micro-action-os',
    ],
    triggers: [
      'tra no',
      'snowball',
      'avalanche',
      'mua nha',
      'vay the chap',
      'ngan sach gia dinh',
      'quy khan cap',
      'mat ngu',
      'giac ngu',
      'ergonomics',
      'dau vai gay',
      'meal prep',
      'com nha',
      'cai dien thoai',
      'tri hoan',
      'side project',
      'kho ngu',
    ],
  },
  {
    intentLabel: 'Thiết kế Game (GDD, Core Loop, Combat Juice, Economy & Steam)',
    categoryHint: 'Game & 3D Art',
    methodHint: 'Design Pillars + Dual-Scale Loop & Frame-Data Tuning',
    boostTags: ['game-design', 'gdd', 'combat', 'level-design', 'economy', 'steam'],
    boostPromptIds: [
      'game-gdd-onepager-pillar-spec',
      'game-core-loop-meta-retention-architect',
      'game-combat-feel-juice-hitstop-spec',
      'game-level-design-greybox-pacing-flow',
      'game-economy-faucet-sink-balancer',
      'game-boss-encounter-phase-telegraph',
      'game-roguelike-synergy-buildcraft-matrix',
      'game-steam-indie-launch-capsule-wishlist',
    ],
    triggers: [
      'lam game',
      'thiet ke game',
      'gdd',
      'game design',
      'core loop',
      'combat game',
      'danh khong co luc',
      'hitstop',
      'level design',
      'man choi',
      'kinh te game',
      'boss fight',
      'roguelike',
      'steam wishlist',
      'capsule steam',
    ],
  },
  {
    intentLabel: 'Lập trình Game Engine (Unity, Unreal UE5, Godot 4, Netcode & Game AI)',
    categoryHint: 'Game & 3D Art',
    methodHint: 'Modular Engine Architecture + Authoritative Tick & Profiling',
    boostTags: ['unity', 'unreal-engine', 'godot', 'netcode', 'game-ai', 'ecs-dots'],
    boostPromptIds: [
      'unity-csharp-scriptableobject-event-arch',
      'unity-urp-mobile-drawcall-profiler-audit',
      'unity-dots-ecs-burst-job-simulation',
      'ue5-gameplay-ability-system-gas-architect',
      'ue5-lumen-nanite-world-partition-budget',
      'godot4-gdscript-fsm-signal-architecture',
      'godot4-2d-platformer-coyote-jump-physics',
      'game-netcode-client-prediction-rollback',
      'game-ai-behavior-tree-utility-combat',
    ],
    triggers: [
      'unity',
      'urp',
      'dots ecs',
      'unreal',
      'ue5',
      'lumen',
      'nanite',
      'godot',
      'gdscript',
      'netcode',
      'multiplayer lag',
      'quai ngu',
      'behavior tree',
      'save game',
      'fmod',
      'wwise',
      'coyote time',
    ],
  },
  {
    intentLabel: 'Blender 3D Pipeline (Modeling, Retopo, UV, Baking, Rigging & Python bpy)',
    categoryHint: 'Game & 3D Art',
    methodHint: 'Clean Quad Flow + MikkTSpace Cage Bake & Headless bpy Automation',
    boostTags: ['blender', 'retopology', 'uv-unwrap', 'baking', 'rigging', 'python-bpy'],
    boostPromptIds: [
      'blender-subd-hard-surface-topology-guide',
      'blender-retopology-game-ready-quad-flow',
      'blender-uv-unwrap-texel-density-udim',
      'blender-high-to-low-bake-normal-ao-cage',
      'blender-sculpting-stylized-anatomy-blockout',
      'blender-rigify-armature-weight-paint-qa',
      'blender-facial-shape-keys-arkit-52',
      'blender-python-bpy-batch-asset-exporter',
      'blender-stylized-npr-grease-pencil-25d',
    ],
    triggers: [
      'blender',
      'retopo',
      'retopology',
      'uv unwrap',
      'texel density',
      'udim',
      'bake normal',
      'sculpting',
      'rigify',
      'weight paint',
      'shape keys',
      'arkit',
      'bpy',
      'grease pencil',
      'cel shading',
      'cycles render',
      'turntable',
    ],
  },
  {
    intentLabel: 'Asset Game 2D/3D (Pixel Art, Spine/Live2D, Substance PBR, Foliage & Trim Sheet)',
    categoryHint: 'Game & 3D Art',
    methodHint: 'Uniform Texel / Pixel Grid + Non-Destructive PBR Packing',
    boostTags: ['game-asset', 'pixel-art', 'substance-painter', 'trim-sheet', 'spine2d', 'tilemap'],
    boostPromptIds: [
      'asset-hero-prop-lod-collision-spec',
      'asset-modular-kitbash-trim-sheet-atlas',
      'asset-substance-painter-smart-material',
      'asset-substance-designer-tileable-graph',
      'asset-pixel-art-sprite-sheet-animation',
      'asset-spine-live2d-cutout-rig-layering',
      'asset-2d-tilemap-autotile-isometric-kit',
      'asset-stylized-foliage-alpha-card-wind',
      'asset-cross-engine-fbx-glb-qa-checklist',
    ],
    triggers: [
      'game asset',
      'asset 3d',
      'asset 2d',
      'trim sheet',
      'substance painter',
      'substance designer',
      'pixel art',
      'aseprite',
      'sprite sheet',
      'spine 2d',
      'live2d',
      'tilemap',
      'autotile',
      '9-slice',
      'flipbook',
      'tan cay',
      'foliage',
      'export fbx',
    ],
  },
  {
    intentLabel: 'Concept Art, Minh họa & Thiết kế Đồ họa (Logo, Poster, In ấn, Tiếng Việt)',
    categoryHint: 'Graphics & 3D',
    methodHint: 'Shape/Value Hierarchy + Optical Brand Grid & Print-Ready CMYK Prepress',
    boostTags: ['graphic-design', 'concept-art', 'logo-design', 'print-design', 'branding', 'illustration'],
    boostPromptIds: [
      'graphic-logo-grid-optical-balance-system',
      'graphic-brand-identity-guidelines-book',
      'graphic-swiss-grid-poster-typography',
      'graphic-print-prepress-cmyk-foil-spec',
      'graphic-packaging-family-multi-sku-system',
      'graphic-vietnamese-wordmark-custom-lettering',
      'graphic-ecommerce-product-gallery-visuals',
      'art-game-art-bible-style-guide-master',
      'art-character-concept-sheet-silhouette',
      'art-key-art-splash-composition-focal',
      'art-critique-paintover-polish-rubric',
    ],
    triggers: [
      'thiet ke do hoa',
      'graphic design',
      'thiet ke logo',
      'brand guidelines',
      'bo nhan dien',
      'poster',
      'menu quan',
      'brochure',
      'bao bi',
      'in an cmyk',
      'bleed',
      'ep kim',
      'illustrator',
      'photoshop',
      'concept art',
      'art bible',
      'character design',
      'key art',
      'chibi',
      'zalo sticker',
      'chu tieng viet',
      'behance',
    ],
  },
  {
    intentLabel: 'Asset Game Vibe Diablo IV & Path of Exile 2 (Dark Fantasy ARPG)',
    categoryHint: 'Game & 3D Art',
    methodHint: 'Grimdark Value Hierarchy + Weathered PBR & Readable ARPG Combat VFX',
    boostTags: ['diablo-4', 'poe-2', 'dark-fantasy', 'arpg', 'grimdark', 'loot', 'boss'],
    boostPromptIds: [
      'vibe-diablo4-poe2-dark-arpg-art-bible-prompt',
      'vibe-diablo4-poe2-character-class-armor-sets',
      'vibe-diablo4-poe2-grotesque-boss-monster-design',
      'vibe-diablo4-poe2-isometric-dungeon-crypt-kit',
      'vibe-diablo4-poe2-legendary-weapons-loot-icons',
      'vibe-diablo4-poe2-gothic-arpg-hud-orbs-skilltree',
      'vibe-diablo4-poe2-corrupted-pbr-material-library',
      'vfx-arpg-fire-meteor-nova-diablo-poe2',
      'vfx-loot-drop-beam-rarity-pillar-shader',
    ],
    triggers: [
      'diablo',
      'diablo 4',
      'diablo iv',
      'poe 2',
      'poe2',
      'path of exile',
      'dark fantasy',
      'grimdark',
      'arpg',
      'necromancer',
      'ham mo',
      'catacomb',
      'loot beam',
      'cot sang roi do',
      'hieu ung diablo',
      'giap xuong',
    ],
  },
  {
    intentLabel: 'Vibe Don\'t Starve Together (DST), Hades, Hollow Knight, HD-2D & PS1 Retro',
    categoryHint: 'Game & 3D Art',
    methodHint: 'Style-Locked Silhouette + 2.5D Upright Billboards & Stepped Sketchy Motion',
    boostTags: ['dont-starve', 'dst', '2.5d', 'hades-style', 'hollow-knight', 'ps1-retro', 'hd-2d'],
    boostPromptIds: [
      'vibe-dst-dont-starve-art-style-lock-bible',
      'vibe-dst-character-puppet-parts-swap-sheet',
      'vibe-dst-25d-billboard-world-blender-godot-unity',
      'vibe-dst-quirky-monsters-fauna-props-sheet',
      'vibe-dst-handdrawn-parchment-ui-crafting-icons',
      'vibe-dst-sketchy-line-boil-animation-workflow',
      'vibe-hades-supergiant-isometric-bold-ink-art',
      'vibe-darkest-dungeon-heavy-ink-gothic-comic',
      'vibe-hollow-knight-ori-atmospheric-2d-biomes',
      'vibe-hd2d-octopath-pixel-in-3d-diorama',
      'vibe-ps1-lowpoly-retro-horror-dither-asset',
    ],
    triggers: [
      'dont starve',
      'don t starve',
      'dst',
      'hades',
      'darkest dungeon',
      'hollow knight',
      'cult of the lamb',
      'elden ring',
      'soulsborne',
      'genshin',
      'ghibli',
      'hd 2d',
      'octopath',
      'ps1',
      'retro horror',
      'lethal company',
      'cozy game',
      'vampire survivors',
      'line boil',
      'billboard 2 5d',
      'giay cat dung',
    ],
  },
  {
    intentLabel: 'Tạo Asset Game Bằng AI + Tool Free (Hunyuan3D, ComfyUI, Krita), Skill VFX & Combat Animation',
    categoryHint: 'Game & 3D Art',
    methodHint: 'Zero-Budget AI-to-Blender Retopo + Multi-Stage VFX & Mixamo/Cascadeur Motion',
    boostTags: ['free-tools', 'hunyuan3d', 'comfyui', 'material-maker', 'krita', 'skill-vfx', 'game-animation', 'mixamo', 'cascadeur'],
    boostPromptIds: [
      'free-ai-3d-concept-to-hunyuan-trellis-blender',
      'free-blender-cleanup-ai-generated-mesh',
      'free-comfyui-ipadapter-game-art-style-lock',
      'free-material-maker-procedural-pbr-textures',
      'free-krita-inkscape-game-ui-hud-9slice-kit',
      'free-solo-dev-zero-budget-asset-production-roadmap',
      'vfx-melee-sword-slash-ribbon-smear-trails',
      'vfx-arpg-lightning-chain-storm-dome',
      'vfx-boss-aoe-telegraph-danger-zone-clarity',
      'anim-blender-combat-combo-3hit-anticipation',
      'anim-mixamo-to-blender-rigify-retarget-clean',
      'anim-cascadeur-free-physics-combat-motion',
      'char-ai-concept-to-modular-3d-hero-workflow',
    ],
    triggers: [
      'tool free',
      'cong cu free',
      'mien phi',
      'hunyuan3d',
      'trellis',
      'comfyui',
      'material maker',
      'krita',
      'libresprite',
      'pixelorama',
      'laigter',
      'mixamo',
      'cascadeur',
      'skill vfx',
      'hieu ung skill',
      'chieu thuc',
      'animation game',
      'combat animation',
      'chem kiem',
      'slash trail',
      'dissolve shader',
      'aoe telegraph',
      'solo dev',
      'asset game',
      'lam nhan vat game',
    ],
  },
  {
    intentLabel: 'Trường phái 1 · Blender Cloud Headless, Script bpy & Code Shader Thuần',
    categoryHint: 'Game & 3D Art',
    methodHint:
      'Trường phái 1 (Free Cloud & Script Thuần): AI sinh script bpy chạy Blender Cloud/Colab, shader GLSL/HLSL và Python Pillow/SVG — Zero Local GPU',
    boostTags: [
      'blender-cloud',
      'free-cloud-code',
      'bpy-script',
      'headless-bpy',
      'shader-code',
      'python-pillow',
      'svg-generator',
      'dst',
      'diablo-4',
      'poe-2',
    ],
    boostPromptIds: [
      'cloud-bpy-colab-headless-blender-runner',
      'cloud-bpy-dst-handdrawn-3d-billboard-generator',
      'cloud-bpy-diablo-gothic-crypt-kitbash-script',
      'cloud-bpy-poe2-baroque-altar-pillar-generator',
      'cloud-shader-arpg-mana-life-orb-blood-liquid',
    ],
    triggers: [
      'blender cloud',
      'colab blender',
      'headless bpy',
      'script bpy',
      'truong phai 1',
      'khong gpu',
      'khong ai local',
      'free cloud code',
      'shader thuan',
      'gdshader',
      'pillow spritesheet',
      'binh mau mana',
      'line boil shader',
      'svg skill tree',
    ],
  },
  {
    intentLabel: 'Trường phái 2 · AI + Plugin Web Ngoài (Leonardo, Meshy, Tripo3D, Mixamo)',
    categoryHint: 'Game & 3D Art',
    methodHint:
      'Trường phái 2 (AI + Plugin Web Ngoài): Prompt & thông số chuẩn cho Leonardo.ai, Recraft, Meshy, Tripo3D, Midjourney, Mixamo & Hunyuan3D Cloud kèm QC Blender',
    boostTags: [
      'external-plugins',
      'leonardo-web',
      'recraft-web',
      'meshy-web',
      'tripo3d-web',
      'hunyuan3d-cloud',
      'midjourney-web',
      'ideogram-web',
      'mixamo-web',
      'photopea-web',
      'blender-mcp',
    ],
    boostPromptIds: [
      'plugin-leonardo-web-diablo4-poe2-dark-concept',
      'plugin-leonardo-web-dst-sketchbook-scml-parts',
      'plugin-meshy-tripo-web-arpg-boss-sculpt-to-rig',
      'plugin-hunyuan3d-cloud-space-prop-cleanup',
      'plugin-mixamo-web-arpg-character-anim-pipeline',
    ],
    triggers: [
      'leonardo',
      'meshy',
      'tripo',
      'tripo3d',
      'recraft',
      'ideogram',
      'photopea',
      'mixamo',
      'hunyuan3d cloud',
      'truong phai 2',
      'plugin web',
      'blender mcp',
      'polyhaven',
    ],
  },
];

export function normalizeVietnamese(input: string): string {
  return input
    .replace(/[đĐ]/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function tokenizeNormalized(input: string): string[] {
  const normalized = normalizeVietnamese(input);
  if (!normalized) return [];
  const rawTokens = normalized.split(/\s+/).filter(Boolean);
  const tokens: string[] = [];
  const seen = new Set<string>();

  for (const tok of rawTokens) {
    if (seen.has(tok)) continue;
    if (STOPWORDS.has(tok)) continue;
    if (tok.length < 2 && !SHORT_TECH_TOKENS.has(tok)) continue;
    seen.add(tok);
    tokens.push(tok);
  }
  return tokens;
}

export function damerauLevenshtein(a: string, b: string): number {
  const la = a.length;
  const lb = b.length;
  if (la === 0) return lb;
  if (lb === 0) return la;
  if (a === b) return 0;

  const dp: number[][] = Array.from({ length: la + 1 }, () =>
    new Array<number>(lb + 1).fill(0)
  );

  for (let i = 0; i <= la; i += 1) dp[i][0] = i;
  for (let j = 0; j <= lb; j += 1) dp[0][j] = j;

  for (let i = 1; i <= la; i += 1) {
    for (let j = 1; j <= lb; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (
        i > 1 &&
        j > 1 &&
        a[i - 1] === b[j - 2] &&
        a[i - 2] === b[j - 1]
      ) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
    }
  }
  return dp[la][lb];
}

export function isFuzzyTokenMatch(
  queryToken: string,
  candidateToken: string
): { matched: boolean; exact: boolean; prefix: boolean; distance: number } {
  if (!queryToken || !candidateToken) {
    return { matched: false, exact: false, prefix: false, distance: 99 };
  }
  if (queryToken === candidateToken) {
    return { matched: true, exact: true, prefix: false, distance: 0 };
  }
  if (queryToken.length >= 3 && candidateToken.startsWith(queryToken)) {
    return { matched: true, exact: false, prefix: true, distance: 0 };
  }

  if (queryToken.length >= 4 && candidateToken.length >= 4) {
    const maxDist =
      queryToken.length >= 7 && candidateToken.length >= 7 ? 2 : 1;
    if (Math.abs(queryToken.length - candidateToken.length) > maxDist) {
      return { matched: false, exact: false, prefix: false, distance: 99 };
    }
    const firstMatches = queryToken[0] === candidateToken[0];
    const firstTwoTransposed =
      queryToken.length >= 2 &&
      candidateToken.length >= 2 &&
      queryToken[0] === candidateToken[1] &&
      queryToken[1] === candidateToken[0];

    if (!firstMatches && !firstTwoTransposed) {
      return { matched: false, exact: false, prefix: false, distance: 99 };
    }

    const distance = damerauLevenshtein(queryToken, candidateToken);
    if (distance <= maxDist) {
      return { matched: true, exact: false, prefix: false, distance };
    }
  }

  return { matched: false, exact: false, prefix: false, distance: 99 };
}

function extractCandidateTokens(prompt: PromptItem): string[] {
  const combined = [
    prompt.id,
    prompt.title,
    prompt.summary,
    prompt.category,
    prompt.model,
    prompt.framework ?? '',
    ...prompt.tags,
  ].join(' ');
  const normalized = normalizeVietnamese(combined);
  if (!normalized) return [];
  return Array.from(new Set(normalized.split(/\s+/).filter(Boolean)));
}

interface CachedPromptSearchIndex {
  normTitle: string;
  normSummary: string;
  normCategory: string;
  normModel: string;
  normFramework: string;
  normTags: string[];
  normContent: string;
  candidateTokens: string[];
}

const promptSearchCache = new WeakMap<PromptItem, CachedPromptSearchIndex>();

function getPromptSearchIndex(prompt: PromptItem): CachedPromptSearchIndex {
  const cached = promptSearchCache.get(prompt);
  if (cached) {
    return cached;
  }

  const index: CachedPromptSearchIndex = {
    normTitle: normalizeVietnamese(prompt.title),
    normSummary: normalizeVietnamese(prompt.summary),
    normCategory: normalizeVietnamese(prompt.category),
    normModel: normalizeVietnamese(prompt.model),
    normFramework: normalizeVietnamese(prompt.framework ?? ''),
    normTags: prompt.tags.map((t) => normalizeTag(t)),
    normContent: normalizeVietnamese(prompt.content),
    candidateTokens: extractCandidateTokens(prompt),
  };

  promptSearchCache.set(prompt, index);
  return index;
}

function matchTriggerPhrase(
  normalizedQuery: string,
  queryTokens: string[],
  trigger: string
): { matched: boolean; fuzzyPair?: string } {
  const cleanTrigger = normalizeVietnamese(trigger);
  if (!cleanTrigger) return { matched: false };

  if (normalizedQuery.includes(cleanTrigger)) {
    return { matched: true };
  }

  const triggerTokens = cleanTrigger.split(/\s+/).filter(Boolean);
  if (triggerTokens.length === 0 || queryTokens.length === 0) {
    return { matched: false };
  }

  if (triggerTokens.length === 1) {
    const tTok = triggerTokens[0];
    for (const qTok of queryTokens) {
      const m = isFuzzyTokenMatch(qTok, tTok);
      if (m.matched) {
        return {
          matched: true,
          fuzzyPair: !m.exact && !m.prefix ? `${qTok} -> ${tTok}` : undefined,
        };
      }
    }
    return { matched: false };
  }

  let matchedCount = 0;
  let fuzzyNote: string | undefined;
  for (const tTok of triggerTokens) {
    let found = false;
    for (const qTok of queryTokens) {
      const m = isFuzzyTokenMatch(qTok, tTok);
      if (m.matched) {
        found = true;
        if (!m.exact && !m.prefix) {
          fuzzyNote = `${qTok} -> ${tTok}`;
        }
        break;
      }
    }
    if (found) matchedCount += 1;
  }

  if (matchedCount === triggerTokens.length) {
    return { matched: true, fuzzyPair: fuzzyNote };
  }
  return { matched: false };
}

export function matchNaturalLanguageIntent(
  rawQuery: string,
  prompts: readonly PromptItem[],
  limit = 5
): NaturalLanguageMatchOutput {
  const normalizedQuery = normalizeVietnamese(rawQuery);
  const tokens = tokenizeNormalized(rawQuery);

  if (!normalizedQuery) {
    const recommended = [...prompts]
      .sort((a, b) => {
        const qa = evaluatePromptQuality(a).totalScore + (a.featured ? 15 : 0);
        const qb = evaluatePromptQuality(b).totalScore + (b.featured ? 15 : 0);
        return qb - qa || b.votes - a.votes;
      })
      .slice(0, limit)
      .map((prompt) => ({
        prompt,
        score: evaluatePromptQuality(prompt).totalScore,
        matchReasons: ['Master Prompt nổi bật sẵn sàng chuẩn hóa mọi đầu vào'],
        matchedTokens: [],
      }));

    return {
      rawQuery,
      normalizedQuery: '',
      tokens: [],
      detectedIntents: [],
      inferredCategory: null,
      inferredMethod: 'Intent-Normalize-Execute (Chuẩn hóa tự động)',
      confidence: 'low',
      matches: recommended,
    };
  }

  const activeIntents: Array<{
    entry: IntentLexiconEntry;
    strength: number;
    fuzzyCorrection?: string;
  }> = [];

  for (const entry of INTENT_LEXICON) {
    let bestStrength = 0;
    let fuzzyCorrection: string | undefined;
    for (const trigger of entry.triggers) {
      const res = matchTriggerPhrase(normalizedQuery, tokens, trigger);
      if (res.matched) {
        const wordBonus = trigger.includes(' ') ? 3 : 1.5;
        bestStrength += wordBonus;
        if (res.fuzzyPair && !fuzzyCorrection) {
          fuzzyCorrection = res.fuzzyPair;
        }
      }
    }
    if (bestStrength > 0) {
      activeIntents.push({ entry, strength: bestStrength, fuzzyCorrection });
    }
  }

  activeIntents.sort((a, b) => b.strength - a.strength);

  const primaryIntent = activeIntents[0]?.entry ?? null;
  const detectedIntents = activeIntents
    .slice(0, 3)
    .map((a) => a.entry.intentLabel);

  const results: IntentMatchResult[] = [];

  for (const prompt of prompts) {
    const {
      normTitle,
      normSummary,
      normCategory,
      normModel,
      normFramework,
      normTags,
      normContent,
      candidateTokens,
    } = getPromptSearchIndex(prompt);

    let score = 0;
    const reasons = new Set<string>();
    const matchedTokens = new Set<string>();

    // 1. Direct normalized phrase boost
    if (normalizedQuery.length >= 3) {
      if (normTitle.includes(normalizedQuery)) {
        score += 65;
        reasons.add('Khớp trực tiếp tiêu đề');
      } else if (normSummary.includes(normalizedQuery)) {
        score += 36;
        reasons.add('Khớp mô tả tác vụ');
      } else if (normContent.includes(normalizedQuery)) {
        score += 18;
      }
    }

    // 2. Token-level exact / prefix / fuzzy typo match
    for (const qTok of tokens) {
      let bestTokenScore = 0;
      let tokenMatched = false;

      if (normTags.some((t) => t === qTok)) {
        bestTokenScore = Math.max(bestTokenScore, 34);
        tokenMatched = true;
        reasons.add(`Khớp thẻ #${qTok}`);
      } else if (normTags.some((t) => t.includes(qTok) && qTok.length >= 3)) {
        bestTokenScore = Math.max(bestTokenScore, 22);
        tokenMatched = true;
      }

      if (normTitle.includes(qTok)) {
        bestTokenScore = Math.max(bestTokenScore, 30);
        tokenMatched = true;
      } else if (normFramework.includes(qTok)) {
        bestTokenScore = Math.max(bestTokenScore, 24);
        tokenMatched = true;
      } else if (normCategory.includes(qTok) || normModel === qTok) {
        bestTokenScore = Math.max(bestTokenScore, 20);
        tokenMatched = true;
      } else if (normSummary.includes(qTok)) {
        bestTokenScore = Math.max(bestTokenScore, 18);
        tokenMatched = true;
      } else if (normContent.includes(qTok) && qTok.length >= 3) {
        bestTokenScore = Math.max(bestTokenScore, 10);
        tokenMatched = true;
      }

      if (!tokenMatched) {
        for (const cTok of candidateTokens) {
          const fuzzy = isFuzzyTokenMatch(qTok, cTok);
          if (fuzzy.matched) {
            tokenMatched = true;
            if (fuzzy.exact) {
              bestTokenScore = Math.max(bestTokenScore, 24);
            } else if (fuzzy.prefix) {
              bestTokenScore = Math.max(bestTokenScore, 20);
            } else {
              bestTokenScore = Math.max(bestTokenScore, 18);
              reasons.add(`Tự sửa lỗi gõ: "${qTok}" ≈ "${cTok}"`);
            }
            break;
          }
        }
      }

      if (tokenMatched) {
        matchedTokens.add(qTok);
        score += bestTokenScore;
      }
    }

    // 3. Intent Lexicon Semantic Boost
    for (const active of activeIntents.slice(0, 3)) {
      const { entry, strength, fuzzyCorrection } = active;
      const weight = Math.min(2, strength / 1.5);
      let intentHit = false;

      if (entry.boostPromptIds?.includes(prompt.id)) {
        score += 48 * weight;
        intentHit = true;
      }

      const tagHits = entry.boostTags.filter((bt) => normTags.includes(bt));
      if (tagHits.length > 0) {
        score += tagHits.length * 16 * weight;
        intentHit = true;
      }

      if (entry.categoryHint && prompt.category === entry.categoryHint) {
        score += 12 * weight;
        intentHit = true;
      }

      if (intentHit) {
        reasons.add(`Ý định: ${entry.intentLabel}`);
        if (fuzzyCorrection) {
          reasons.add(`Nhận diện typo: ${fuzzyCorrection}`);
        }
      }
    }

    if (score > 0) {
      if (
        tokens.length >= 3 &&
        activeIntents.length === 0 &&
        matchedTokens.size / tokens.length < 0.5
      ) {
        continue;
      }
      // Gentle tie-breaker from quality grade & community usage
      const qualityBonus = evaluatePromptQuality(prompt).totalScore * 0.08;
      const featuredBonus = prompt.featured ? 4 : 0;
      const finalScore = Math.round((score + qualityBonus + featuredBonus) * 10) / 10;

      results.push({
        prompt,
        score: finalScore,
        matchReasons: Array.from(reasons).slice(0, 3),
        matchedTokens: Array.from(matchedTokens),
      });
    }
  }

  results.sort((a, b) => b.score - a.score || b.prompt.votes - a.prompt.votes);

  const topMatches = results.slice(0, limit);
  const topScore = topMatches[0]?.score ?? 0;

  let confidence: 'high' | 'medium' | 'low' = 'low';
  if (topScore >= 75 || (activeIntents.length > 0 && topScore >= 55)) {
    confidence = 'high';
  } else if (topScore >= 28) {
    confidence = 'medium';
  }

  return {
    rawQuery,
    normalizedQuery,
    tokens,
    detectedIntents,
    inferredCategory: primaryIntent?.categoryHint ?? topMatches[0]?.prompt.category ?? null,
    inferredMethod:
      primaryIntent?.methodHint ??
      (topMatches[0]?.prompt.framework
        ? `${topMatches[0].prompt.framework} (Đề xuất từ kho PromptAtlas)`
        : 'Intent-Normalize-Execute (Chuẩn hóa tự động)'),
    confidence,
    matches: topMatches,
  };
}
