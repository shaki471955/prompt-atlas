import { describe, expect, it } from 'vitest';
import { applyStyleDnaPreset } from '../projectStyleDna';
import {
  buildParamFinderPrompt,
  getQuickPresetsForVariables,
  parseAiParamsResponse,
} from '../paramFinder';

describe('paramFinder (P0 Param Discovery & Resilient JSON Auto-Fill)', () => {
  const sampleGameVars = [
    {
      key: 'diablo_module_type',
      label: 'Module kiến trúc hầm ngục cần dựng',
      placeholder: 'VD: Cổng vòm Gothic sứt mẻ + cột đá vỡ',
      defaultValue: 'Cổng vòm Gothic nhọn (4x4m)',
    },
    {
      key: 'grid_snap_spec',
      label: 'Kích thước grid & tiêu chuẩn export',
      placeholder: 'VD: Grid 4.0m, GLB cho Godot 4',
      defaultValue: 'Grid 4.0m x 4.0m, GLB pivot đáy',
    },
  ];

  it('builds 4 tailored game quick-presets for Game & 3D Art and 2 concise presets for general prompts', () => {
    const gamePresets = getQuickPresetsForVariables(
      sampleGameVars,
      'Dungeon Kitbash Blender',
      'Game & 3D Art'
    );
    expect(gamePresets).toHaveLength(4);
    expect(gamePresets.map((p) => p.label)).toEqual([
      'DST 2.5D Ink',
      'Diablo IV Grimdark',
      'PoE 2 Vaal Baroque',
      'Indie Nhẹ 60fps',
    ]);
    for (const preset of gamePresets) {
      expect(preset.values.diablo_module_type.length).toBeGreaterThan(10);
      expect(preset.values.grid_snap_spec.length).toBeGreaterThan(10);
    }

    const generalPresets = getQuickPresetsForVariables(
      [
        {
          key: 'service_domain',
          label: 'Tên dịch vụ API',
          placeholder: 'VD: Thanh toán nội địa',
          defaultValue: 'Hệ thống thanh toán',
        },
      ],
      'API Contract Architect',
      'Engineering'
    );
    expect(generalPresets).toHaveLength(2);
    expect(generalPresets[0].values.service_domain).toBe('Hệ thống thanh toán');
  });

  it('generates both quick-json and interview-3q helper prompts embedding active Style DNA', () => {
    const dna = applyStyleDnaPreset('diablo4-grimdark', true);
    const quick = buildParamFinderPrompt({
      targetTitle: 'Modular Crypt Kitbash',
      targetSummary: 'Tạo cổng đá Diablo IV',
      variables: sampleGameVars,
      userIdea: 'lam cong ham nguc co tuyet lanh godot',
      mode: 'quick-json',
      styleDna: dna,
    });
    expect(quick).toContain('lam cong ham nguc co tuyet lanh godot');
    expect(quick).toContain('<project_style_dna');
    expect(quick).toContain('"diablo_module_type"');
    expect(quick).toContain('"grid_snap_spec"');
    expect(quick).toContain('BẮT BUỘC xuất ĐÚNG MỘT block ```json');

    const interview = buildParamFinderPrompt({
      targetTitle: 'Modular Crypt Kitbash',
      targetSummary: 'Tạo cổng đá Diablo IV',
      variables: sampleGameVars,
      userIdea: '',
      mode: 'interview-3q',
      styleDna: null,
    });
    expect(interview).toContain('ĐÚNG 3 CÂU HỎI TRẮC NGHIỆM');
    expect(interview).not.toContain('<project_style_dna');
  });

  it('parses fenced markdown JSON, wrapped params object, trailing commas, and rejects prototype keys safely', () => {
    const fencedWithProse = [
      'Dưới đây là giải thích chi tiết từng biến cho bạn:',
      '1. Module nên là cổng vòm sứt mẻ...',
      '```json',
      '{',
      '  "params": {',
      '    "diablo_module_type": "Cổng vòm Cathedral sứt mẻ phủ tro",',
      '    "grid_snap_spec": "Grid 4.0m x 4.0m Godot 4 GLB",',
      '    "__proto__": "evil",',
      '    "extra_note": "ignored"',
      '  },',
      '}',
      '```',
      'Chúc bạn làm game vui!',
    ].join('\n');

    const res = parseAiParamsResponse(fencedWithProse, [
      'diablo_module_type',
      'grid_snap_spec',
    ]);
    expect(res.ok).toBe(true);
    expect(res.matchedKeys).toEqual(['diablo_module_type', 'grid_snap_spec']);
    expect(res.missingKeys).toEqual([]);
    expect(res.ignoredKeys).toEqual(['extra_note']);
    expect(res.values.diablo_module_type).toBe(
      'Cổng vòm Cathedral sứt mẻ phủ tro'
    );
    expect(Object.prototype.hasOwnProperty.call(res.values, '__proto__')).toBe(
      false
    );

    const broken = parseAiParamsResponse('Khong co JSON o day', [
      'diablo_module_type',
    ]);
    expect(broken.ok).toBe(false);
    expect(broken.error).toBeDefined();
  });
});
