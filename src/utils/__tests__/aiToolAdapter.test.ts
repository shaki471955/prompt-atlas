import { describe, expect, it } from 'vitest';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import type { AiToolTarget, AspectRatioPreset } from '../../types/prompt';
import {
  AI_TOOL_PROFILES,
  ASPECT_RATIO_PRESETS,
  adaptPromptForAiTool,
  detectVisualVibe,
} from '../aiToolAdapter';
import { applyStyleDnaPreset } from '../projectStyleDna';

function getPromptOrThrow(id: string) {
  const found = SEED_PROMPTS.find((p) => p.id === id);
  if (!found) {
    throw new Error(`Expected prompt "${id}" in SEED_PROMPTS`);
  }
  return found;
}

describe('aiToolAdapter (Dual-Track Cloud & External Web Plugins)', () => {
  it('separates Diablo IV, Path of Exile 2, DST Ink, Graphic Design, and 3D Blender visual vibes', () => {
    const diablo = getPromptOrThrow('cloud-bpy-diablo-gothic-crypt-kitbash-script');
    const poe2 = getPromptOrThrow('cloud-bpy-poe2-baroque-altar-pillar-generator');
    const dst = getPromptOrThrow('vibe-dst-dont-starve-art-style-lock-bible');
    const graphic = getPromptOrThrow('graphic-brand-identity-guidelines-book');
    const blender = getPromptOrThrow('free-blender-cleanup-ai-generated-mesh');

    expect(detectVisualVibe(diablo, {}).id).toBe('diablo4');
    expect(detectVisualVibe(poe2, {}).id).toBe('poe2');
    expect(detectVisualVibe(dst, {}).id).toBe('dont-starve');
    expect(detectVisualVibe(graphic, {}).id).toBe('graphic-brand-print');
    expect(detectVisualVibe(blender, {}).id).toBe('blender-3d-asset');
  });

  it('produces School 1 Blender Cloud (.py) script and School 2 external web plugin outputs across all aspect ratios', () => {
    const diablo = getPromptOrThrow('plugin-leonardo-web-diablo4-poe2-dark-concept');
    const values = {
      arpg_concept_subject: 'Plague Alchemist mặc áo choàng da rách + mặt nạ đồng xỉn Diablo IV',
      leonardo_preset_mode: 'Front A-Pose studio grey backdrop',
    };

    const ratios: AspectRatioPreset[] = ['1:1', '16:9', '4:5', '3:2'];
    expect(ASPECT_RATIO_PRESETS.map((r) => r.id)).toEqual(ratios);

    const expectedTools: AiToolTarget[] = [
      'blender-cloud-bpy',
      'leonardo-web',
      'meshy-tripo-web',
      'midjourney',
      'hunyuan3d-space',
    ];
    expect(Object.keys(AI_TOOL_PROFILES)).toEqual(expectedTools);
    expect(AI_TOOL_PROFILES['blender-cloud-bpy'].track).toBe('free-cloud-code');
    expect(AI_TOOL_PROFILES['leonardo-web'].track).toBe('external-web-plugins');

    const bpyResult = adaptPromptForAiTool(
      diablo,
      values,
      'blender-cloud-bpy',
      '16:9'
    );
    expect(bpyResult.positivePrompt).toContain('blender --background --python');
    expect(bpyResult.blenderScript).toContain('import bpy');
    expect(bpyResult.blenderScript).toContain('export_scene.gltf');
    expect(bpyResult.scriptFilename).toMatch(/_blender_cloud\.py$/);
    expect(bpyResult.technicalPreset).toContain('1344 x 768 px');
    expect(bpyResult.fullCopyText).not.toContain('ComfyUI');

    const leoResult = adaptPromptForAiTool(diablo, values, 'leonardo-web', '1:1');
    expect(leoResult.positivePrompt).toContain('Plague Alchemist');
    expect(leoResult.negativePrompt).toContain('cut-off');
    expect(leoResult.technicalPreset).toContain('Leonardo Phoenix');

    const meshyResult = adaptPromptForAiTool(
      diablo,
      values,
      'meshy-tripo-web',
      '3:2'
    );
    expect(meshyResult.positivePrompt).toContain('#808080');
    expect(meshyResult.technicalPreset).toContain('Quad Topology');

    const mj = adaptPromptForAiTool(diablo, values, 'midjourney', '4:5');
    expect(mj.positivePrompt.startsWith('/imagine prompt:')).toBe(true);
    expect(mj.positivePrompt).toContain('--ar 4:5');
    expect(mj.positivePrompt).toContain('--v 6.1');
    expect(mj.positivePrompt).toContain('--no ');

    const hunyuan = adaptPromptForAiTool(
      diablo,
      values,
      'hunyuan3d-space',
      '1:1'
    );
    expect(hunyuan.positivePrompt).toContain('#808080');
    expect(hunyuan.positivePrompt).toContain('neutral diffuse');
    expect(hunyuan.technicalPreset).toContain('Hunyuan3D-2 Cloud Space');
    expect(hunyuan.technicalPreset).toContain('Decimate');

    const dstDna = applyStyleDnaPreset('dst-25d-ink', true);
    const dnaLocked = adaptPromptForAiTool(
      diablo,
      values,
      'blender-cloud-bpy',
      '1:1',
      dstDna
    );
    expect(dnaLocked.vibeDetected).toContain("Don't Starve");
    expect(dnaLocked.blenderScript).toContain('Project Style DNA');
    expect(dnaLocked.technicalPreset).toContain('#18181A');
  });
});
