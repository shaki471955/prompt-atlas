import { describe, expect, it } from 'vitest';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import { PRODUCTION_PIPELINES } from '../../data/workflows';
import {
  STARTER_ASSET_BIBLE_TEMPLATES,
  buildDefaultGameProjectsWorkspace,
  createProjectProfileFromPreset,
} from '../../data/assetBibleTemplates';
import {
  buildAssetBibleGeneratorPrompt,
  buildAssetPipelinePrefill,
  buildAssetPromptPrefill,
  computeAssetBibleStats,
  cycleAssetStatus,
  exportAssetBibleToMarkdown,
  parseAssetBibleJson,
} from '../assetBible';
import { PROJECT_STYLE_DNA_PRESETS } from '../projectStyleDna';

describe('Asset Bible starter packs & utilities (v4.3)', () => {
  it('links 100% of starter Asset Bible items to real SEED_PROMPTS and PRODUCTION_PIPELINES', () => {
    const promptIds = new Set(SEED_PROMPTS.map((p) => p.id));
    const pipelineIds = new Set(PRODUCTION_PIPELINES.map((p) => p.id));

    expect(STARTER_ASSET_BIBLE_TEMPLATES['dst-25d-ink']).toHaveLength(18);
    expect(STARTER_ASSET_BIBLE_TEMPLATES['diablo4-grimdark']).toHaveLength(20);
    expect(STARTER_ASSET_BIBLE_TEMPLATES['poe2-vaal-baroque']).toHaveLength(20);

    for (const [presetKey, items] of Object.entries(
      STARTER_ASSET_BIBLE_TEMPLATES
    )) {
      const seenCodes = new Set<string>();
      for (const item of items) {
        expect(
          promptIds.has(item.promptId),
          `Missing promptId "${item.promptId}" in preset ${presetKey} (${item.code})`
        ).toBe(true);
        if (item.pipelineId) {
          expect(
            pipelineIds.has(item.pipelineId),
            `Missing pipelineId "${item.pipelineId}" in preset ${presetKey} (${item.code})`
          ).toBe(true);
        }
        expect(seenCodes.has(item.code)).toBe(false);
        seenCodes.add(item.code);
      }
    }
  });

  it('builds AI generator prompt with Style DNA block and parses fenced or wrapped JSON safely', () => {
    const dna = PROJECT_STYLE_DNA_PRESETS['poe2-vaal-baroque'];
    const genPrompt = buildAssetBibleGeneratorPrompt('Hầm ngục Vaal máu', dna, 12);
    expect(genPrompt).toContain('<project_style_dna');
    expect(genPrompt).toContain('12 món');
    expect(genPrompt).toContain('"category"');

    const aiResponse = `Dưới đây là danh sách của bạn:
\`\`\`json
[
  {
    "code": "PR_Blood_Fountain",
    "name": "Đài Phun Máu Cổ",
    "category": "prop",
    "track": "free-cloud-code",
    "budget": "< 4,500 tris",
    "brief": "Đá obsidian đen viền đồng xỉn.",
    "__proto__": { "polluted": true }
  },
  {
    "code": "BOSS_Vaal_Warden",
    "name": "Cai Ngục Vaal",
    "category": "boss",
    "track": "external-web-plugins",
    "budget": "18,000 tris"
  },
  {
    "broken": true
  },
]
\`\`\``;

    const parsed = parseAssetBibleJson(aiResponse, 'PoE 2');
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.items).toHaveLength(2);
      expect(parsed.skippedCount).toBe(1);
      expect(parsed.items[0].category).toBe('prop');
      expect(parsed.items[0].promptId).toBe(
        'cloud-bpy-poe2-baroque-altar-pillar-generator'
      );
      expect(parsed.items[1].category).toBe('mob-boss');
      expect(parsed.items[1].recommendedTool).toBe('meshy-tripo-web');
      expect(Object.prototype.hasOwnProperty.call(parsed.items[0], '__proto__')).toBe(
        false
      );
    }

    const wrappedParsed = parseAssetBibleJson(
      JSON.stringify({
        assets: [
          { code: 'UI_Gem_Icon', name: 'Ngọc Kỹ Năng', category: 'ui-icon' },
        ],
      }),
      'Diablo IV'
    );
    expect(wrappedParsed.ok).toBe(true);
    if (wrappedParsed.ok) {
      expect(wrappedParsed.items[0].category).toBe('ui-icon');
    }

    const bad = parseAssetBibleJson('Không có JSON nào ở đây', 'DST');
    expect(bad.ok).toBe(false);
  });

  it('prefills prompt & pipeline variables, cycles statuses, computes stats & exports Markdown', () => {
    const proj = createProjectProfileFromPreset('dst-25d-ink', 'My DST Run');
    expect(proj.assets).toHaveLength(18);
    expect(cycleAssetStatus('todo')).toBe('prompted');
    expect(cycleAssetStatus('prompted')).toBe('generated');
    expect(cycleAssetStatus('generated')).toBe('in-engine');
    expect(cycleAssetStatus('in-engine')).toBe('todo');

    const item = proj.assets[0];
    const prompt = SEED_PROMPTS.find((p) => p.id === item.promptId)!;
    const prefill = buildAssetPromptPrefill(item, prompt, proj.styleDna);
    expect(Object.values(prefill).join(' ')).toContain(item.code);

    const pipeline = PRODUCTION_PIPELINES.find(
      (p) => p.id === item.pipelineId
    )!;
    const pipePrefill = buildAssetPipelinePrefill(
      item,
      pipeline,
      proj.styleDna
    );
    expect(pipePrefill.target_engine).toBe(proj.styleDna.targetEngine);

    const stats = computeAssetBibleStats(proj.assets);
    expect(stats.total).toBe(18);
    expect(stats.school1Count + stats.school2Count).toBe(18);

    const md = exportAssetBibleToMarkdown(proj);
    expect(md).toContain('# Asset Bible — My DST Run');
    expect(md).toContain(item.code);

    // Migrating enabled v4.2 PoE 2 DNA into default workspace selects PoE 2 project
    const migrated = buildDefaultGameProjectsWorkspace(
      PROJECT_STYLE_DNA_PRESETS['poe2-vaal-baroque']
    );
    expect(migrated.activeProjectId).toBe('proj-poe2-vaal-baroque');
  });
});
