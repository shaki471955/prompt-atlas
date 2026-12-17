import type {
  AiToolTarget,
  AssetBibleItem,
  AssetItemCategory,
  AssetProductionStatus,
  GameProjectProfile,
  ProductionPipeline,
  ProductionTrack,
  ProjectStyleDna,
  PromptItem,
  VibeFocus,
} from '../types/prompt';
import {
  ASSET_CATEGORY_META,
  ASSET_STATUS_META,
} from '../data/assetBibleTemplates';
import {
  extractParsedJsonArrays,
  extractParsedJsonRecords,
} from './jsonExtractor';
import { formatProjectStyleDnaBlock } from './projectStyleDna';

const VALID_CATEGORIES = new Set<AssetItemCategory>([
  'character',
  'mob-boss',
  'prop',
  'environment',
  'vfx-anim',
  'ui-icon',
]);

const VALID_TRACKS = new Set<ProductionTrack>([
  'free-cloud-code',
  'external-web-plugins',
]);

const VALID_STATUSES = new Set<AssetProductionStatus>([
  'todo',
  'prompted',
  'generated',
  'in-engine',
]);

const VALID_TOOLS = new Set<AiToolTarget>([
  'blender-cloud-bpy',
  'leonardo-web',
  'meshy-tripo-web',
  'midjourney',
  'hunyuan3d-space',
]);

export function resolveDefaultAssetBindings(
  category: AssetItemCategory,
  track: ProductionTrack,
  vibeFocus: VibeFocus
): {
  promptId: string;
  pipelineId: string;
  recommendedTool: AiToolTarget;
} {
  if (vibeFocus === 'DST') {
    if (track === 'external-web-plugins') {
      return {
        promptId:
          category === 'ui-icon'
            ? 'vibe-dst-handdrawn-parchment-ui-crafting-icons'
            : category === 'mob-boss'
              ? 'vibe-dst-quirky-monsters-fauna-props-sheet'
              : 'vibe-dst-character-puppet-parts-swap-sheet',
        pipelineId: 'pipeline-dst-school2-web-plugins-puppet',
        recommendedTool: 'leonardo-web',
      };
    }
    return {
      promptId:
        category === 'vfx-anim'
          ? 'cloud-python-dst-charcoal-spritesheet-pack'
          : category === 'environment'
            ? 'cloud-shader-dst-wobbly-ink-outline-paper-grain'
            : 'cloud-bpy-dst-handdrawn-3d-billboard-generator',
      pipelineId: 'pipeline-dst-school1-cloud-bpy-ink',
      recommendedTool: 'blender-cloud-bpy',
    };
  }

  if (vibeFocus === 'PoE 2') {
    if (track === 'external-web-plugins') {
      return {
        promptId:
          category === 'mob-boss' || category === 'character'
            ? 'plugin-meshy-tripo-web-arpg-boss-sculpt-to-rig'
            : category === 'ui-icon'
              ? 'plugin-ideogram-recraft-arpg-loot-glyph-atlas'
              : 'plugin-hunyuan3d-cloud-space-prop-cleanup',
        pipelineId: 'pipeline-poe2-school2-hunyuan-midjourney-pbr',
        recommendedTool:
          category === 'mob-boss' || category === 'character'
            ? 'meshy-tripo-web'
            : 'hunyuan3d-space',
      };
    }
    return {
      promptId:
        category === 'vfx-anim'
          ? 'vfx-arpg-lightning-chain-storm-dome'
          : category === 'ui-icon'
            ? 'cloud-svg-canvas-arpg-skill-tree-node-atlas'
            : 'cloud-bpy-poe2-baroque-altar-pillar-generator',
      pipelineId:
        category === 'vfx-anim'
          ? 'pipeline-arpg-skill-vfx-sfx-combat'
          : 'pipeline-poe2-school1-cloud-bpy-vaal-skilltree',
      recommendedTool: 'blender-cloud-bpy',
    };
  }

  // Diablo IV or Multi-Vibe defaults
  if (track === 'external-web-plugins') {
    return {
      promptId:
        category === 'mob-boss'
          ? 'plugin-meshy-tripo-web-arpg-boss-sculpt-to-rig'
          : category === 'character'
            ? 'plugin-leonardo-web-diablo4-poe2-dark-concept'
            : category === 'ui-icon'
              ? 'vibe-diablo4-poe2-gothic-arpg-hud-orbs-skilltree'
              : 'plugin-hunyuan3d-cloud-space-prop-cleanup',
      pipelineId: 'pipeline-diablo4-school2-leonardo-meshy-mixamo',
      recommendedTool:
        category === 'mob-boss' ? 'meshy-tripo-web' : 'leonardo-web',
    };
  }

  return {
    promptId:
      category === 'vfx-anim'
        ? 'vfx-arpg-fire-meteor-nova-diablo-poe2'
        : category === 'ui-icon'
          ? 'cloud-python-arpg-loot-icon-composite-pipeline'
          : 'cloud-bpy-diablo-gothic-crypt-kitbash-script',
    pipelineId:
      category === 'vfx-anim'
        ? 'pipeline-arpg-skill-vfx-sfx-combat'
        : 'pipeline-diablo4-school1-cloud-bpy-crypt-hud',
    recommendedTool: 'blender-cloud-bpy',
  };
}

export function buildAssetBibleGeneratorPrompt(
  gameIdea: string,
  styleDna: ProjectStyleDna | null,
  targetCount = 14
): string {
  const cleanedIdea =
    gameIdea.trim() ||
    'Game ARPG sinh tồn hầm ngục tối, góc nhìn trên xuống, có boss, quái, đạo cụ tương tác và HUD bình máu.';
  const dnaBlock = formatProjectStyleDnaBlock(styleDna);

  return [
    '<role>Bạn là Lead Game Producer & Technical Art Director lập danh sách Asset Bible cho Vertical Slice chơi được (không làm dư thừa rác).</role>',
    '',
    '<input>',
    `Ý tưởng màn chơi / game của tôi: "${cleanedIdea}"`,
    `Số lượng asset mục tiêu: ${targetCount} món (chia đều character, mob-boss, prop, environment, vfx-anim, ui-icon).`,
    '</input>',
    ...(dnaBlock ? ['', dnaBlock] : []),
    '',
    '<instructions>',
    '1. Xuất ra DUY NHẤT một mảng JSON ```json [ ... ] ``` mô tả từng asset cần sản xuất theo đúng khóa bên dưới.',
    '2. Giá trị "category" chỉ được chọn trong: "character" | "mob-boss" | "prop" | "environment" | "vfx-anim" | "ui-icon".',
    '3. Giá trị "track" chỉ được chọn trong: "free-cloud-code" (Blender Cloud / Python 0đ cho prop, môi trường, shader, icon composite) hoặc "external-web-plugins" (Leonardo / Meshy / Hunyuan3D / Midjourney cho concept nhân vật, quái phức tạp).',
    '4. Giá trị "budget" ghi rõ tris tối đa hoặc độ phân giải texture/sprite (VD: "< 3,500 tris · PBR 1K").',
    '</instructions>',
    '',
    '```json',
    '[',
    '  {',
    '    "code": "PR_Altar_Stone_01",',
    '    "name": "Bàn Thờ Đá Cổ (Tiếng Việt ngắn gọn)",',
    '    "category": "prop",',
    '    "track": "free-cloud-code",',
    '    "budget": "< 3,500 tris · PBR 1K · Pivot đáy z=0",',
    '    "brief": "Mô tả hình dáng, chất liệu, màu sắc điểm nhấn để AI hiểu ngay"',
    '  }',
    ']',
    '```',
  ].join('\n');
}

function normalizeCategory(raw: unknown): AssetItemCategory {
  if (typeof raw === 'string') {
    const lower = raw.trim().toLowerCase();
    if (VALID_CATEGORIES.has(lower as AssetItemCategory)) {
      return lower as AssetItemCategory;
    }
    if (lower.includes('char') || lower.includes('hero')) return 'character';
    if (lower.includes('mob') || lower.includes('boss') || lower.includes('enemy')) {
      return 'mob-boss';
    }
    if (lower.includes('env') || lower.includes('tile') || lower.includes('dungeon')) {
      return 'environment';
    }
    if (lower.includes('vfx') || lower.includes('anim') || lower.includes('fx')) {
      return 'vfx-anim';
    }
    if (lower.includes('ui') || lower.includes('hud') || lower.includes('icon')) {
      return 'ui-icon';
    }
  }
  return 'prop';
}

export function parseAssetBibleJson(
  rawText: string,
  vibeFocus: VibeFocus
):
  | { ok: true; items: AssetBibleItem[]; skippedCount: number }
  | { ok: false; error: string } {
  const candidateArrays: unknown[][] = [];

  for (const arr of extractParsedJsonArrays(rawText)) {
    candidateArrays.push(arr);
  }
  for (const rec of extractParsedJsonRecords(rawText)) {
    const maybeList = rec.assets ?? rec.items ?? rec.manifest ?? rec.result;
    if (Array.isArray(maybeList)) {
      candidateArrays.push(maybeList);
    }
  }

  if (candidateArrays.length === 0) {
    return {
      ok: false,
      error:
        'Không tìm thấy mảng JSON danh sách asset hợp lệ (dạng ```json [ { ... } ] ```).',
    };
  }

  // Prefer the largest array that looks like asset descriptors
  const bestArr = candidateArrays.reduce((best, curr) =>
    curr.length > best.length ? curr : best
  );

  const items: AssetBibleItem[] = [];
  let skippedCount = 0;

  for (let i = 0; i < bestArr.length; i++) {
    const entry = bestArr[i];
    if (typeof entry !== 'object' || entry === null || Array.isArray(entry)) {
      skippedCount += 1;
      continue;
    }
    const obj = entry as Record<string, unknown>;
    const rawName = typeof obj.name === 'string' ? obj.name.trim() : '';
    const rawCode = typeof obj.code === 'string' ? obj.code.trim() : '';
    if (!rawName && !rawCode) {
      skippedCount += 1;
      continue;
    }

    const category = normalizeCategory(obj.category);
    const track: ProductionTrack =
      typeof obj.track === 'string' &&
      VALID_TRACKS.has(obj.track.trim() as ProductionTrack)
        ? (obj.track.trim() as ProductionTrack)
        : category === 'character' || category === 'mob-boss'
          ? 'external-web-plugins'
          : 'free-cloud-code';

    const status: AssetProductionStatus =
      typeof obj.status === 'string' &&
      VALID_STATUSES.has(obj.status.trim() as AssetProductionStatus)
        ? (obj.status.trim() as AssetProductionStatus)
        : 'todo';

    const defaults = resolveDefaultAssetBindings(category, track, vibeFocus);
    const recommendedTool: AiToolTarget =
      typeof obj.recommendedTool === 'string' &&
      VALID_TOOLS.has(obj.recommendedTool.trim() as AiToolTarget)
        ? (obj.recommendedTool.trim() as AiToolTarget)
        : defaults.recommendedTool;

    const code =
      rawCode ||
      `AST_${category.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4)}_${String(i + 1).padStart(2, '0')}`;
    const name = rawName || code;
    const budget =
      typeof obj.budget === 'string' && obj.budget.trim().length > 0
        ? obj.budget.trim()
        : '< 4,000 tris · PBR 1K';
    const brief =
      typeof obj.brief === 'string' && obj.brief.trim().length > 0
        ? obj.brief.trim()
        : `${name} — đồng bộ theo Style DNA dự án (${vibeFocus}).`;

    items.push({
      id: `asset-${Date.now().toString(36)}-${i}-${Math.random().toString(36).slice(2, 5)}`,
      code,
      name,
      category,
      track,
      status,
      budget,
      brief,
      promptId:
        typeof obj.promptId === 'string' && obj.promptId.trim().length > 0
          ? obj.promptId.trim()
          : defaults.promptId,
      pipelineId:
        typeof obj.pipelineId === 'string' && obj.pipelineId.trim().length > 0
          ? obj.pipelineId.trim()
          : defaults.pipelineId,
      recommendedTool,
      notes: typeof obj.notes === 'string' ? obj.notes.trim() : undefined,
    });
  }

  if (items.length === 0) {
    return {
      ok: false,
      error: 'Mảng JSON không chứa phần tử nào có trường "name" hoặc "code".',
    };
  }

  return { ok: true, items, skippedCount };
}

export function buildAssetPromptPrefill(
  item: AssetBibleItem,
  prompt: PromptItem,
  styleDna: ProjectStyleDna
): Record<string, string> {
  const result = Object.create(null) as Record<string, string>;
  const assetContext = `[${item.code}] ${item.name} — ${item.brief}`;
  let matchedSubject = false;

  for (const variable of prompt.variables) {
    const keyLower = variable.key.toLowerCase();
    if (
      keyLower.includes('engine') ||
      keyLower.includes('platform') ||
      keyLower.includes('runtime')
    ) {
      result[variable.key] = styleDna.targetEngine;
    } else if (
      keyLower.includes('style') ||
      keyLower.includes('vibe') ||
      keyLower.includes('palette') ||
      keyLower.includes('aesthetic') ||
      keyLower.includes('mood')
    ) {
      result[variable.key] = `${styleDna.vibeFocus} · ${styleDna.paletteHex} · ${styleDna.cameraSpec}`;
    } else if (
      keyLower.includes('budget') ||
      keyLower.includes('poly') ||
      keyLower.includes('lod') ||
      keyLower.includes('res') ||
      keyLower.includes('size') ||
      keyLower.includes('grid')
    ) {
      result[variable.key] = item.budget;
    } else if (
      keyLower.includes('subject') ||
      keyLower.includes('asset') ||
      keyLower.includes('prop') ||
      keyLower.includes('char') ||
      keyLower.includes('boss') ||
      keyLower.includes('monster') ||
      keyLower.includes('concept') ||
      keyLower.includes('skill') ||
      keyLower.includes('vfx') ||
      keyLower.includes('icon') ||
      keyLower.includes('item') ||
      keyLower.includes('object') ||
      keyLower.includes('kit')
    ) {
      result[variable.key] = assetContext;
      matchedSubject = true;
    }
  }

  if (!matchedSubject && prompt.variables.length > 0) {
    result[prompt.variables[0].key] = assetContext;
  }

  return result;
}

export function buildAssetPipelinePrefill(
  item: AssetBibleItem,
  pipeline: ProductionPipeline,
  styleDna: ProjectStyleDna
): Record<string, string> {
  const result = Object.create(null) as Record<string, string>;
  const assetContext = `[${item.code}] ${item.name} (${item.brief})`;
  let appliedMain = false;

  for (const v of pipeline.sharedVariables) {
    const k = v.key.toLowerCase();
    if (k.includes('engine')) {
      result[v.key] = styleDna.targetEngine;
    } else if (k.includes('poly') || k.includes('budget')) {
      result[v.key] = item.budget;
    } else if (
      k.includes('prop') ||
      k.includes('char') ||
      k.includes('boss') ||
      k.includes('module') ||
      k.includes('loot') ||
      k.includes('skill') ||
      k.includes('hero') ||
      k.includes('icon')
    ) {
      result[v.key] = assetContext;
      appliedMain = true;
    } else if (k.includes('world') || k.includes('region') || k.includes('biome') || k.includes('dungeon')) {
      result[v.key] = `${styleDna.projectName} (${styleDna.vibeFocus})`;
    }
  }

  if (!appliedMain && pipeline.sharedVariables.length > 1) {
    result[pipeline.sharedVariables[1].key] = assetContext;
  }

  return result;
}

export function cycleAssetStatus(
  status: AssetProductionStatus
): AssetProductionStatus {
  switch (status) {
    case 'todo':
      return 'prompted';
    case 'prompted':
      return 'generated';
    case 'generated':
      return 'in-engine';
    case 'in-engine':
      return 'todo';
  }
}

export function computeAssetBibleStats(assets: readonly AssetBibleItem[]): {
  total: number;
  todo: number;
  prompted: number;
  generated: number;
  inEngine: number;
  completedPercent: number;
  school1Count: number;
  school2Count: number;
} {
  let todo = 0;
  let prompted = 0;
  let generated = 0;
  let inEngine = 0;
  let school1Count = 0;
  let school2Count = 0;

  for (const item of assets) {
    if (item.status === 'todo') todo += 1;
    else if (item.status === 'prompted') prompted += 1;
    else if (item.status === 'generated') generated += 1;
    else if (item.status === 'in-engine') inEngine += 1;

    if (item.track === 'free-cloud-code') school1Count += 1;
    else school2Count += 1;
  }

  const total = assets.length;
  const completedPercent =
    total === 0 ? 0 : Math.round((inEngine / total) * 100);

  return {
    total,
    todo,
    prompted,
    generated,
    inEngine,
    completedPercent,
    school1Count,
    school2Count,
  };
}

export function exportAssetBibleToMarkdown(project: GameProjectProfile): string {
  const stats = computeAssetBibleStats(project.assets);
  const lines: string[] = [
    `# Asset Bible — ${project.name}`,
    '',
    `- **Vibe Chủ Đạo:** ${project.styleDna.vibeFocus}`,
    `- **Engine Đích:** ${project.styleDna.targetEngine}`,
    `- **Khóa Style DNA:** ${project.styleDna.enabled ? 'Đang BẬT' : 'Đang tắt'}`,
    `- **Bảng Màu Chuẩn:** ${project.styleDna.paletteHex}`,
    `- **Ngân Sách Chuẩn:** ${project.styleDna.polyAndScaleBudget}`,
    `- **Tiến Độ:** ${stats.inEngine}/${stats.total} đã vào Engine (${stats.completedPercent}%) · Trường Phái 1: ${stats.school1Count} · Trường Phái 2: ${stats.school2Count}`,
    '',
    '## Danh sách Asset Sản xuất',
    '',
    '| Mã Asset | Tên Asset | Nhóm | Trường Phái | Trạng thái | Ngân sách | Prompt ID | Mô tả nhanh |',
    '|---|---|---|---|---|---|---|---|',
  ];

  for (const item of project.assets) {
    const catLabel = ASSET_CATEGORY_META[item.category].shortLabel;
    const trackLabel =
      item.track === 'free-cloud-code' ? 'T.Phái 1 (Cloud/bpy)' : 'T.Phái 2 (Web Plugin)';
    const statusLabel = ASSET_STATUS_META[item.status].label;
    const esc = (s: string) => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');
    lines.push(
      `| \`${esc(item.code)}\` | ${esc(item.name)} | ${catLabel} | ${trackLabel} | ${statusLabel} | ${esc(item.budget)} | \`${esc(item.promptId)}\` | ${esc(item.brief)} |`
    );
  }

  return lines.join('\n');
}
