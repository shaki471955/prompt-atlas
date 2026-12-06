import type {
  CommandPaletteItem,
  PromptItem,
  SkillCatalogItem,
} from '../types/prompt';

export interface CommandPaletteSearchLimits {
  maxPrompts?: number;
  maxSkills?: number;
}

function scorePrompt(prompt: PromptItem, query: string): number {
  const id = prompt.id.toLowerCase();
  const title = prompt.title.toLowerCase();
  const summary = prompt.summary.toLowerCase();
  const category = prompt.category.toLowerCase();
  const model = prompt.model.toLowerCase();
  const framework = prompt.framework?.toLowerCase();
  const author = prompt.author.toLowerCase();
  const tags = prompt.tags.map((t) => t.toLowerCase());
  const content = prompt.content.toLowerCase();

  let score = 0;
  if (title === query) score += 120;
  else if (title.startsWith(query)) score += 90;
  else if (title.includes(query)) score += 65;

  if (id === query) score += 100;
  else if (id.includes(query)) score += 50;

  if (tags.some((t) => t === query)) score += 70;
  else if (tags.some((t) => t.includes(query))) score += 45;

  if (framework?.includes(query)) score += 40;
  if (model === query) score += 45;
  else if (model.includes(query)) score += 35;
  if (category.includes(query)) score += 35;
  if (summary.includes(query)) score += 30;
  if (author.includes(query)) score += 20;
  if (content.includes(query)) score += 15;

  if (score === 0) return 0;
  return score + (prompt.featured ? 8 : 0) + Math.min(10, prompt.votes / 100);
}

function scoreSkill(skill: SkillCatalogItem, query: string): number {
  const slug = skill.slug.toLowerCase();
  const nameVi = skill.nameVi.toLowerCase();
  const handle = skill.originHandle.toLowerCase();
  const summary = skill.summary.toLowerCase();
  const domain = skill.domain.toLowerCase();
  const highlights = skill.highlights.join(' ').toLowerCase();

  let score = 0;
  if (slug === query || nameVi === query) score += 120;
  else if (slug.startsWith(query) || nameVi.startsWith(query)) score += 90;
  else if (slug.includes(query) || nameVi.includes(query)) score += 65;

  if (handle.includes(query)) score += 40;
  if (domain.includes(query)) score += 35;
  if (summary.includes(query)) score += 30;
  if (highlights.includes(query)) score += 20;

  return score;
}

export function searchCommandPalette(
  query: string,
  prompts: readonly PromptItem[],
  skills: readonly SkillCatalogItem[],
  limits: CommandPaletteSearchLimits = {}
): CommandPaletteItem[] {
  const maxPrompts = limits.maxPrompts ?? 8;
  const maxSkills = limits.maxSkills ?? 6;
  const q = query.trim().toLowerCase();

  if (!q) {
    const defaultPromptLimit = limits.maxPrompts ?? 6;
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

    const topSkills: CommandPaletteItem[] = skills
      .slice(0, defaultSkillLimit)
      .map((skill, idx) => ({
        kind: 'skill',
        id: `skill:${skill.slug}`,
        skill,
        score: 80 - idx,
      }));

    return [...topPrompts, ...topSkills];
  }

  const matchedPrompts: CommandPaletteItem[] = [];
  for (const prompt of prompts) {
    const score = scorePrompt(prompt, q);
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

  const matchedSkills: CommandPaletteItem[] = [];
  for (const skill of skills) {
    const score = scoreSkill(skill, q);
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
