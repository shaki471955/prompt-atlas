import { describe, expect, it } from 'vitest';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import type { AspectRatioPreset } from '../../types/prompt';
import {
  AI_TOOL_PROFILES,
  ASPECT_RATIO_PRESETS,
  adaptPromptForAiTool,
  detectVisualVibe,
} from '../aiToolAdapter';

function getPromptOrThrow(id: string) {
  const found = SEED_PROMPTS.find((p) => p.id === id);
  if (!found) {
    throw new Error(`Expected prompt "${id}" in SEED_PROMPTS`);
  }
  return found;
}

describe('aiToolAdapter', () => {
  it('detects distinct visual vibes for Diablo IV/PoE2, DST Ink, Graphic Design, and 3D Blender', () => {
    const diablo = getPromptOrThrow('vibe-diablo4-poe2-character-class-armor-sets');
    const dst = getPromptOrThrow('vibe-dst-dont-starve-art-style-lock-bible');
    const graphic = getPromptOrThrow('graphic-brand-identity-guidelines-book');
    const blender = getPromptOrThrow('free-blender-cleanup-ai-generated-mesh');

    expect(detectVisualVibe(diablo, {}).id).toBe('diablo-poe2');
    expect(detectVisualVibe(dst, {}).id).toBe('dont-starve');
    expect(detectVisualVibe(graphic, {}).id).toBe('graphic-brand-print');
    expect(detectVisualVibe(blender, {}).id).toBe('blender-3d-asset');
  });

  it('produces ComfyUI/Flux, Midjourney v6.1, and Hunyuan3D/TRELLIS outputs across all aspect ratios', () => {
    const diablo = getPromptOrThrow('vibe-diablo4-poe2-character-class-armor-sets');
    const values = {
      hero_class_concept: 'Plague Alchemist mặc áo choàng da rách + mặt nạ đồng xỉn',
      tier_progression: 'Tier 2',
    };

    const ratios: AspectRatioPreset[] = ['1:1', '16:9', '4:5', '3:2'];
    expect(ASPECT_RATIO_PRESETS.map((r) => r.id)).toEqual(ratios);
    expect(Object.keys(AI_TOOL_PROFILES)).toEqual([
      'comfyui-flux',
      'midjourney',
      'hunyuan3d-trellis',
    ]);

    const comfy = adaptPromptForAiTool(diablo, values, 'comfyui-flux', '16:9');
    expect(comfy.positivePrompt).toContain('Plague Alchemist');
    expect(comfy.positivePrompt).toContain('dark fantasy grimdark');
    expect(comfy.negativePrompt.length).toBeGreaterThan(20);
    expect(comfy.technicalPreset).toContain('1344 x 768 px');
    expect(comfy.fullCopyText).toContain('[POSITIVE PROMPT]');
    expect(comfy.fullCopyText).toContain('[NEGATIVE PROMPT');

    const mj = adaptPromptForAiTool(diablo, values, 'midjourney', '4:5');
    expect(mj.positivePrompt.startsWith('/imagine prompt:')).toBe(true);
    expect(mj.positivePrompt).toContain('--ar 4:5');
    expect(mj.positivePrompt).toContain('--v 6.1');
    expect(mj.positivePrompt).toContain('--no ');

    const mesh3d = adaptPromptForAiTool(diablo, values, 'hunyuan3d-trellis', '1:1');
    expect(mesh3d.positivePrompt).toContain('#808080');
    expect(mesh3d.positivePrompt).toContain('neutral diffuse');
    expect(mesh3d.technicalPreset).toContain('Hunyuan3D-2 / TRELLIS');
    expect(mesh3d.technicalPreset).toContain('Merge by Distance');
  });
});
