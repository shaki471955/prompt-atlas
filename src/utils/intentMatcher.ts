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
    intentLabel: 'Chuan hoa Yeu cau Tho & Master Prompt',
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
    intentLabel: 'Sua Chua & Nang Cap Prompt Yeu',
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
    intentLabel: 'Go Loi Bug & Toi Uu Hieu Nang Code',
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
    intentLabel: 'Tiep Quan & Ban Do Hoa Codebase Cu',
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
    intentLabel: 'Kiem Thu Tu Dong, Unit & E2E Playwright',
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
    intentLabel: 'Database, SQL & Migration Khong Downtime',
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
    intentLabel: 'Thiet Ke UI/UX Studio & WebGL 3D',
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
    intentLabel: 'Khu Mui AI & Bien Tap Van Ban Tu Nhien',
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
    intentLabel: 'Viet Copy, Landing Page, SEO & Blog Ky Thuat',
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
    intentLabel: 'Chuyen Ghi Chu Roi / Voice Note Thanh Tai Lieu Chuan',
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
    intentLabel: 'Lam Slide Thuyet Trinh & Pitch Deck Goi Von',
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
    intentLabel: 'Truyen Thong Khung Hoang & Ung Pho Su Co',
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
    intentLabel: 'Trich Xuat PDF & Tong Hop Da Tai Lieu',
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
    intentLabel: 'Ra Soat Hop Dong, NDA, SLA & Phap Ly Tham Khao',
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
    intentLabel: 'Ra Quyet Dinh Phuc Tap, PRD & Chien Luoc San Pham',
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
    intentLabel: 'Marketing, Tang Truong, CRO & Sales / CSKH',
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
    intentLabel: 'Kich Ban Video, Storyboard & Sang Tao Da Phuong Tien',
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
    intentLabel: 'Hoc Nhanh, Ngoai Ngu, Phong Van, HR & Tai Chinh Ca Nhan',
    categoryHint: 'Learning & Career',
    methodHint: 'Diagnostic Mastery / STAR + XYZ / Structured Hiring / Zero-Based Budget',
    boostTags: ['learning', 'interview', 'career', 'ielts', 'hr', 'personal-finance', 'excel'],
    boostPromptIds: [
      'adaptive-diagnostic-skill-tutor',
      'feynman-first-principles',
      'edu-ielts-language-coach',
      'career-star-system-interview-mentor',
      'socratic-system-design-coach',
      'xyz-impact-cv-rewriter',
      'hr-jd-interview-scorecard',
      'personal-finance-budget-roadmap',
      'excel-financial-model-auditor',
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
      'excel',
      'xlsx',
      'ke hoach tuan',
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
    const normTitle = normalizeVietnamese(prompt.title);
    const normSummary = normalizeVietnamese(prompt.summary);
    const normCategory = normalizeVietnamese(prompt.category);
    const normModel = normalizeVietnamese(prompt.model);
    const normFramework = normalizeVietnamese(prompt.framework ?? '');
    const normTags = prompt.tags.map((t) => normalizeTag(t));
    const normContent = normalizeVietnamese(prompt.content);
    const candidateTokens = extractCandidateTokens(prompt);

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
