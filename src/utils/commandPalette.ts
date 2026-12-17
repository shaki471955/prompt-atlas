import type {
  CommandPaletteItem,
  ProductionPipeline,
  PromptItem,
  SkillCatalogItem,
} from '../types/prompt';
import { isFuzzyTokenMatch, normalizeVietnamese } from './intentMatcher';

export interface CommandPaletteSearchLimits {
  maxPrompts?: number;
  maxPipelines?: number;
  maxSkills?: number;
}

function tokensMatchAll(
  qTokens: readonly string[],
  normalizedHaystack: string,
  candidateTokens: readonly string[]
): { allMatched: boolean; fuzzyMatches: number; exactMatches: number } {
  if (qTokens.length === 0) {
    return { allMatched: false, fuzzyMatches: 0, exactMatches: 0 };
  }

  let fuzzyMatches = 0;
  let exactMatches = 0;

  for (const qt of qTokens) {
    if (normalizedHaystack.includes(qt)) {
      exactMatches += 1;
      continue;
    }

    if (qt.length < 4) {
      return { allMatched: false, fuzzyMatches: 0, exactMatches: 0 };
    }

    let foundFuzzy = false;
    for (const ct of candidateTokens) {
      const m = isFuzzyTokenMatch(qt, ct);
      if (m.matched) {
        foundFuzzy = true;
        fuzzyMatches += 1;
        break;
      }
    }

    if (!foundFuzzy) {
      return { allMatched: false, fuzzyMatches: 0, exactMatches: 0 };
    }
  }

  return { allMatched: true, fuzzyMatches, exactMatches };
}

function scorePrompt(
  prompt: PromptItem,
  query: string,
  normQuery: string,
  qTokens: readonly string[]
): number {
  const id = prompt.id.toLowerCase();
  const title = prompt.title.toLowerCase();
  const summary = prompt.summary.toLowerCase();
  const category = prompt.category.toLowerCase();
  const model = prompt.model.toLowerCase();
  const framework = prompt.framework?.toLowerCase();
  const author = prompt.author.toLowerCase();
  const tags = prompt.tags.map((t) => t.toLowerCase());
  const content = prompt.content.toLowerCase();

  const normTitle = normalizeVietnamese(prompt.title);
  const normSummary = normalizeVietnamese(prompt.summary);
  const normCategory = normalizeVietnamese(prompt.category);
  const normFramework = prompt.framework
    ? normalizeVietnamese(prompt.framework)
    : '';

  let score = 0;
  if (title === query || (normQuery && normTitle === normQuery)) score += 120;
  else if (
    title.startsWith(query) ||
    (normQuery && normTitle.startsWith(normQuery))
  ) {
    score += 90;
  } else if (
    title.includes(query) ||
    (normQuery && normTitle.includes(normQuery))
  ) {
    score += 65;
  }

  if (id === query) score += 100;
  else if (id.includes(query)) score += 50;

  if (tags.some((t) => t === query)) score += 70;
  else if (tags.some((t) => t.includes(query))) score += 45;

  if (
    framework?.includes(query) ||
    (normQuery && normFramework.includes(normQuery))
  ) {
    score += 40;
  }
  if (model === query) score += 45;
  else if (model.includes(query)) score += 35;

  if (
    category.includes(query) ||
    (normQuery && normCategory.includes(normQuery))
  ) {
    score += 35;
  }
  if (
    summary.includes(query) ||
    (normQuery && normSummary.includes(normQuery))
  ) {
    score += 30;
  }
  if (author.includes(query)) score += 20;
  if (content.includes(query)) score += 15;

  if (score === 0 && qTokens.length > 0) {
    const metadataHaystack = [
      normalizeVietnamese(prompt.id),
      normTitle,
      normSummary,
      normCategory,
      normalizeVietnamese(prompt.model),
      normFramework,
      tags.join(' '),
    ].join(' ');
    const candidateTokens = Array.from(
      new Set(metadataHaystack.split(/\s+/).filter(Boolean))
    );
    const tokenRes = tokensMatchAll(qTokens, metadataHaystack, candidateTokens);
    if (tokenRes.allMatched) {
      score += tokenRes.exactMatches * 24 + tokenRes.fuzzyMatches * 16;
    }
  }

  if (score === 0) return 0;
  return score + (prompt.featured ? 8 : 0) + Math.min(10, prompt.votes / 100);
}

function scoreSkill(
  skill: SkillCatalogItem,
  query: string,
  normQuery: string,
  qTokens: readonly string[]
): number {
  const slug = skill.slug.toLowerCase();
  const nameVi = skill.nameVi.toLowerCase();
  const handle = skill.originHandle.toLowerCase();
  const summary = skill.summary.toLowerCase();
  const domain = skill.domain.toLowerCase();
  const highlights = skill.highlights.join(' ').toLowerCase();

  const normNameVi = normalizeVietnamese(skill.nameVi);
  const normSummary = normalizeVietnamese(skill.summary);
  const normDomain = normalizeVietnamese(skill.domain);

  let score = 0;
  if (slug === query || nameVi === query || (normQuery && normNameVi === normQuery)) {
    score += 120;
  } else if (
    slug.startsWith(query) ||
    nameVi.startsWith(query) ||
    (normQuery && normNameVi.startsWith(normQuery))
  ) {
    score += 90;
  } else if (
    slug.includes(query) ||
    nameVi.includes(query) ||
    (normQuery && normNameVi.includes(normQuery))
  ) {
    score += 65;
  }

  if (handle.includes(query)) score += 40;
  if (domain.includes(query) || (normQuery && normDomain.includes(normQuery))) {
    score += 35;
  }
  if (summary.includes(query) || (normQuery && normSummary.includes(normQuery))) {
    score += 30;
  }
  if (highlights.includes(query)) score += 20;

  if (score === 0 && qTokens.length > 0) {
    const metadataHaystack = [
      normalizeVietnamese(skill.slug),
      normNameVi,
      normalizeVietnamese(skill.originHandle),
      normDomain,
      normSummary,
      normalizeVietnamese(skill.highlights.join(' ')),
    ].join(' ');
    const candidateTokens = Array.from(
      new Set(metadataHaystack.split(/\s+/).filter(Boolean))
    );
    const tokenRes = tokensMatchAll(qTokens, metadataHaystack, candidateTokens);
    if (tokenRes.allMatched) {
      score += tokenRes.exactMatches * 22 + tokenRes.fuzzyMatches * 15;
    }
  }

  return score;
}

export function scorePipeline(
  pipeline: ProductionPipeline,
  q: string,
  nq: string,
  qTokens: readonly string[]
): number {
  const normId = normalizeVietnamese(pipeline.id);
  const normTitle = normalizeVietnamese(pipeline.title);
  const normBadge = normalizeVietnamese(pipeline.badge);
  const normVibe = normalizeVietnamese(`${pipeline.vibeFocus} ${pipeline.vibeStyle}`);
  const normTrack = normalizeVietnamese(
    pipeline.productionTrack === 'free-cloud-code'
      ? 'truong phai 1 free cloud code blender bpy script python shader'
      : 'truong phai 2 plugin web ngoai leonardo meshy tripo midjourney hunyuan3d mixamo photopea recraft ideogram'
  );
  const normTools = normalizeVietnamese(pipeline.zeroCostToolchain.join(' '));
  const normSummary = normalizeVietnamese(
    `${pipeline.summary} ${pipeline.targetEngineOrChannel}`
  );

  let score = 0;

  if (pipeline.id.toLowerCase() === q) {
    score += 420;
  } else if (normTitle === nq) {
    score += 360;
  } else if (normId.includes(nq) || pipeline.id.toLowerCase().includes(q)) {
    score += 220;
  }

  if (normTitle.includes(nq)) score += 210;
  if (normVibe.includes(nq)) score += 170;
  if (normBadge.includes(nq)) score += 140;
  if (normTools.includes(nq)) score += 135;
  if (normTrack.includes(nq)) score += 110;
  if (normSummary.includes(nq)) score += 95;

  if (qTokens.length > 0) {
    const titleHaystack = `${normTitle} ${normVibe}`;
    const titleTokens = Array.from(
      new Set(titleHaystack.split(/\s+/).filter(Boolean))
    );
    const titleRes = tokensMatchAll(qTokens, titleHaystack, titleTokens);
    if (titleRes.allMatched) {
      score += 120 + titleRes.exactMatches * 36 + titleRes.fuzzyMatches * 22;
    }

    const metaHaystack = `${normId} ${normBadge} ${normTools} ${normTrack} ${normSummary}`;
    const metaTokens = Array.from(
      new Set(metaHaystack.split(/\s+/).filter(Boolean))
    );
    const metaRes = tokensMatchAll(qTokens, metaHaystack, metaTokens);
    if (metaRes.allMatched) {
      score += 60 + metaRes.exactMatches * 22 + metaRes.fuzzyMatches * 14;
    }

    const combinedHaystack = `${titleHaystack} ${metaHaystack}`;
    const combinedTokens = Array.from(new Set([...titleTokens, ...metaTokens]));
    const combinedRes = tokensMatchAll(qTokens, combinedHaystack, combinedTokens);
    if (combinedRes.allMatched && score === 0) {
      score += 55 + combinedRes.exactMatches * 18 + combinedRes.fuzzyMatches * 12;
    }
  }

  return score;
}

export function searchCommandPalette(
  query: string,
  prompts: readonly PromptItem[],
  skills: readonly SkillCatalogItem[],
  limits: CommandPaletteSearchLimits = {},
  pipelines: readonly ProductionPipeline[] = []
): CommandPaletteItem[] {
  const maxPrompts = limits.maxPrompts ?? 8;
  const maxPipelines = limits.maxPipelines ?? 4;
  const maxSkills = limits.maxSkills ?? 6;
  const q = query.trim().toLowerCase();
  const nq = normalizeVietnamese(query);
  const qTokens = nq ? nq.split(/\s+/).filter(Boolean) : [];

  if (!q) {
    const defaultPromptLimit = limits.maxPrompts ?? 6;
    const defaultPipelineLimit = Math.min(maxPipelines, 3);
    const defaultSkillLimit = limits.maxSkills ?? 6;

    const topPrompts: CommandPaletteItem[] = [...prompts]
      .sort((a, b) => {
        const scoreA = a.votes * 2 + a.copies * 0.4 + (a.featured ? 180 : 0);
        const scoreB = b.votes * 2 + b.copies * 0.4 + (b.featured ? 180 : 0);
        return scoreB - scoreA;
      })
      .slice(0, defaultPromptLimit)
      .map((prompt, idx) => ({
        kind: 'prompt',
        id: `prompt:${prompt.id}`,
        prompt,
        score: 100 - idx,
      }));

    const topPipelines: CommandPaletteItem[] = pipelines
      .slice(0, defaultPipelineLimit)
      .map((pipeline, idx) => ({
        kind: 'pipeline',
        id: `pipeline:${pipeline.id}`,
        pipeline,
        score: 90 - idx,
      }));

    const topSkills: CommandPaletteItem[] = skills
      .slice(0, defaultSkillLimit)
      .map((skill, idx) => ({
        kind: 'skill',
        id: `skill:${skill.slug}`,
        skill,
        score: 80 - idx,
      }));

    return [...topPrompts, ...topPipelines, ...topSkills];
  }

  const matchedPrompts: CommandPaletteItem[] = [];
  for (const prompt of prompts) {
    const score = scorePrompt(prompt, q, nq, qTokens);
    if (score > 0) {
      matchedPrompts.push({
        kind: 'prompt',
        id: `prompt:${prompt.id}`,
        prompt,
        score,
      });
    }
  }
  matchedPrompts.sort((a, b) => b.score - a.score);

  const matchedPipelines: CommandPaletteItem[] = [];
  for (const pipeline of pipelines) {
    const score = scorePipeline(pipeline, q, nq, qTokens);
    if (score > 0) {
      matchedPipelines.push({
        kind: 'pipeline',
        id: `pipeline:${pipeline.id}`,
        pipeline,
        score,
      });
    }
  }
  matchedPipelines.sort((a, b) => b.score - a.score);

  const matchedSkills: CommandPaletteItem[] = [];
  for (const skill of skills) {
    const score = scoreSkill(skill, q, nq, qTokens);
    if (score > 0) {
      matchedSkills.push({
        kind: 'skill',
        id: `skill:${skill.slug}`,
        skill,
        score,
      });
    }
  }
  matchedSkills.sort((a, b) => b.score - a.score);

  return [
    ...matchedPrompts.slice(0, maxPrompts),
    ...matchedPipelines.slice(0, maxPipelines),
    ...matchedSkills.slice(0, maxSkills),
  ];
}

export function getNextActiveIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return -1;
  const safeCurrent =
    currentIndex < 0 || currentIndex >= total ? 0 : currentIndex;
  return (((safeCurrent + delta) % total) + total) % total;
}
