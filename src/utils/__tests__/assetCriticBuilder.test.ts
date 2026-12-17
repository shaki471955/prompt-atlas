import { describe, expect, it } from 'vitest';
import { SEED_PROMPTS } from '../../data/seedPrompts';
import type { CriticDefectCategory } from '../../types/prompt';
import { applyStyleDnaPreset } from '../projectStyleDna';
import {
  CRITIC_DEFECT_PROFILES,
  buildAssetCriticPrompt,
} from '../assetCriticBuilder';

describe('assetCriticBuilder (P2 Defect Diagnosis & Repair Loop)', () => {
  it('defines all 4 cloud/web/engine defect profiles with zero local AI GPU requirements', () => {
    const categories: CriticDefectCategory[] = [
      'image-2d',
      'mesh-3d',
      'blender-bpy',
      'engine-lookdev',
    ];
    expect(Object.keys(CRITIC_DEFECT_PROFILES)).toEqual(categories);

    for (const cat of categories) {
      const profile = CRITIC_DEFECT_PROFILES[cat];
      expect(profile.symptoms.length).toBeGreaterThanOrEqual(4);
      expect(profile.description).not.toContain('ComfyUI');
      expect(profile.description).not.toContain('Ollama');
    }
  });

  it('builds a tailored repair prompt embedding symptoms, traceback logs, and active Project Style DNA', () => {
    const prompt = SEED_PROMPTS.find(
      (p) => p.id === 'cloud-bpy-diablo-gothic-crypt-kitbash-script'
    );
    expect(prompt).toBeDefined();
    if (!prompt) return;

    const dna = applyStyleDnaPreset('diablo4-grimdark', true);
    const result = buildAssetCriticPrompt({
      prompt,
      values: { diablo_module_type: 'Cổng vòm Cathedral sứt mẻ' },
      category: 'blender-bpy',
      selectedSymptoms: [CRITIC_DEFECT_PROFILES['blender-bpy'].symptoms[0]],
      userNote: 'Chạy Colab Blender 4.2 bị dừng ngay bước tạo material',
      errorLog: 'KeyError: "bpy_prop_collection[key]: key \'Specular\' not found"',
      styleDna: dna,
    });

    expect(result.criticPrompt).toContain('<defect_category id="blender-bpy">');
    expect(result.criticPrompt).toContain('Cổng vòm Cathedral sứt mẻ');
    expect(result.criticPrompt).toContain('<error_or_console_log>');
    expect(result.criticPrompt).toContain("key 'Specular' not found");
    expect(result.criticPrompt).toContain('<project_style_dna');
    expect(result.criticPrompt).toContain('KHÔNG yêu cầu cài AI local');
    expect(result.estimatedTokens).toBeGreaterThan(80);
  });
});
