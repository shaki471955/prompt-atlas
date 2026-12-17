import { describe, expect, it } from 'vitest';
import { applyStyleDnaPreset } from '../projectStyleDna';
import { lintCompiledPromptInputs } from '../promptInputLinter';

describe('promptInputLinter (Compiled Input Readiness & Style DNA Conflict Guard)', () => {
  const sampleVars = [
    {
      key: 'asset_subject',
      label: 'Tên & mô tả asset cần dựng',
      placeholder: 'VD: Tượng Gargoyle đá bazan rêu ẩm',
      defaultValue: 'Tượng Gargoyle cổng thành cổ',
    },
    {
      key: 'target_engine',
      label: 'Engine đích & ngân sách poly',
      placeholder: 'VD: Godot 4 Forward+, dưới 4000 tris',
      defaultValue: 'Godot 4 Forward+, GLB pivot đáy',
    },
  ];

  it('scores fully customized, conflict-free inputs as ready (100/100)', () => {
    const dna = {
      ...applyStyleDnaPreset('diablo4-grimdark', true),
      targetEngine: 'Godot 4 Forward+',
    };
    const report = lintCompiledPromptInputs({
      variables: sampleVars,
      values: {
        asset_subject: 'Lò rèn huyết ngục nứt vỡ có xích sắt rỉ sét',
        target_engine: 'Godot 4 Forward+ <= 3,500 tris, ORM 2K',
      },
      styleDna: dna,
    });

    expect(report.status).toBe('ready');
    expect(report.readyScore).toBe(100);
    expect(report.issues).toEqual([]);
    expect(report.customizedCount).toBe(2);
  });

  it('flags empty params as error / conflict', () => {
    const report = lintCompiledPromptInputs({
      variables: sampleVars,
      values: {
        asset_subject: 'Bàn thờ đá cổ nứt đôi phủ tro',
        target_engine: '   ',
      },
      styleDna: null,
    });

    expect(report.status).toBe('conflict');
    expect(report.emptyKeys).toEqual(['target_engine']);
    expect(report.issues.some((i) => i.code === 'empty-param' && i.severity === 'error')).toBe(true);
  });

  it('flags untouched sample defaults as warning / needs-review', () => {
    const report = lintCompiledPromptInputs({
      variables: sampleVars,
      values: {
        asset_subject: 'Tượng Gargoyle cổng thành cổ',
        target_engine: 'Godot 4 Forward+, GLB pivot đáy',
      },
      styleDna: null,
    });

    expect(report.status).toBe('needs-review');
    expect(report.unchangedDefaultKeys).toEqual(['asset_subject', 'target_engine']);
    expect(report.issues.some((i) => i.code === 'unchanged-default')).toBe(true);
  });

  it('warns when primary subject input is too thin (< 12 chars)', () => {
    const report = lintCompiledPromptInputs({
      variables: sampleVars,
      values: {
        asset_subject: 'rìu sắt',
        target_engine: 'Godot 4 Forward+ GLB <= 2500 tris',
      },
      styleDna: null,
    });

    expect(report.status).toBe('needs-review');
    expect(report.issues.some((i) => i.code === 'thin-input' && i.fieldKey === 'asset_subject')).toBe(true);
  });

  it('detects Style DNA conflicts when enabled and ignores them when disabled', () => {
    const dstDna = {
      ...applyStyleDnaPreset('dst-25d-ink', true),
      targetEngine: 'Godot 4 Sprite3D',
    };
    const dstConflict = lintCompiledPromptInputs({
      variables: sampleVars,
      values: {
        asset_subject: 'Cây cổ thụ photorealistic Unreal Engine 5 Nanite',
        target_engine: 'Unity URP 8K PBR Local ComfyUI',
      },
      styleDna: dstDna,
    });

    expect(dstConflict.status).toBe('conflict');
    const codes = dstConflict.issues.map((i) => i.code);
    expect(codes.filter((c) => c === 'style-dna-conflict').length).toBeGreaterThanOrEqual(3);
    expect(dstConflict.issues.some((i) => i.message.includes('Zero Local GPU'))).toBe(true);

    const diabloDna = {
      ...applyStyleDnaPreset('diablo4-grimdark', true),
      targetEngine: 'Godot 4 Forward+',
      negativeGuardrails: `${applyStyleDnaPreset('diablo4-grimdark', true).negativeGuardrails}, Zero Local GPU`,
    };
    const diabloConflict = lintCompiledPromptInputs({
      variables: sampleVars,
      values: {
        asset_subject: 'Boss hiệp sĩ anime chibi kawaii',
        target_engine: 'Godot 4 Forward+ <= 12k tris, local stable diffusion',
      },
      styleDna: diabloDna,
    });
    expect(diabloConflict.status).toBe('conflict');
    expect(diabloConflict.issues.some((i) => i.message.includes('Diablo IV'))).toBe(true);
    expect(diabloConflict.issues.some((i) => i.message.includes('Zero Local GPU'))).toBe(true);

    const disabledDna = { ...dstDna, enabled: false };
    const noConflict = lintCompiledPromptInputs({
      variables: sampleVars,
      values: {
        asset_subject: 'Cây cổ thụ photorealistic Unreal Engine 5 Nanite',
        target_engine: 'Unity URP 8K PBR Local ComfyUI',
      },
      styleDna: disabledDna,
    });
    expect(noConflict.issues.some((i) => i.code === 'style-dna-conflict')).toBe(false);
  });
});
