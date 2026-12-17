import { describe, expect, it } from 'vitest';
import { applyStyleDnaPreset } from '../projectStyleDna';
import {
  buildMissingParamsFollowupPrompt,
  buildParamFinderPrompt,
  computeParamDiff,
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

  it('generates domain-aware clarify-interview prompts across Engineering and Game & 3D Art, respecting locked params & constraints excerpt', () => {
    const engInterview = buildParamFinderPrompt({
      targetTitle: 'REST API Rate Limiter',
      targetSummary: 'Thiết kế rate limiter phân tán',
      targetCategory: 'Engineering',
      promptContent:
        '<constraints>\n1. Không dùng thư viện ngoài chưa kiểm chứng.\n</constraints>\n<output_format>\nXuất TypeScript + test.\n</output_format>',
      variables: [
        {
          key: 'runtime_stack',
          label: 'Runtime & Redis stack',
          placeholder: 'VD: Node 22 + Redis 7',
          defaultValue: 'Node 22 + Redis',
        },
        {
          key: 'rps_target',
          label: 'Mục tiêu RPS & Burst',
          placeholder: 'VD: 5000 RPS',
          defaultValue: '2000 RPS',
        },
      ],
      userIdea: 'cần chặn spam OTP theo IP và userId',
      mode: 'clarify-interview',
      currentValues: {
        runtime_stack: 'Node 22 + Upstash Redis',
        rps_target: '',
      },
      lockedKeys: ['runtime_stack'],
    });

    expect(engInterview).toContain('Principal Software Architect');
    expect(engInterview).not.toContain('Principal Technical Artist');
    expect(engInterview).toContain('<target_prompt_constraints>');
    expect(engInterview).toContain('Không dùng thư viện ngoài chưa kiểm chứng');
    expect(engInterview).toContain('<locked_params_do_not_change>');
    expect(engInterview).toContain('Node 22 + Upstash Redis');
    expect(engInterview).toContain('open_count="1" total_count="2"');
    expect(engInterview).toContain('TUYỆT ĐỐI KHÔNG xuất block JSON ngay');
    expect(engInterview).toContain('"runtime_stack": "Node 22 + Upstash Redis"');

    const gameInterview = buildParamFinderPrompt({
      targetTitle: 'Dungeon Boss Generator',
      targetSummary: 'Tạo boss hành động ARPG',
      targetCategory: 'Game & 3D Art',
      variables: sampleGameVars,
      userIdea: 'boss quỷ băng',
      mode: 'clarify-interview',
    });
    expect(gameInterview).toContain('Principal Technical Artist');
    expect(gameInterview).toContain('Silhouette, tỉ lệ kích thước thật');
  });

  it('builds self-contained all-in-one interactive prompt substituting locked vars and keeping open tokens intact', () => {
    const allInOne = buildParamFinderPrompt({
      targetTitle: 'Boss Mesh Spec',
      targetSummary: 'Dựng boss hầm ngục',
      targetCategory: 'Game & 3D Art',
      promptContent:
        '<role>Tech Artist</role>\n<context>Module: {{diablo_module_type}} | Grid: {{grid_snap_spec}}</context>',
      variables: sampleGameVars,
      userIdea: 'boss rìu băng cho game gothic',
      mode: 'all-in-one',
      currentValues: {
        diablo_module_type: 'Boss Quỷ Băng Rìu Đá',
        grid_snap_spec: 'Grid 4.0m x 4.0m, GLB pivot đáy',
      },
      lockedKeys: ['grid_snap_spec'],
    });

    expect(allInOne).toContain('<pre_flight_clarification_protocol>');
    expect(allInOne).toContain('<main_prompt_template>');
    expect(allInOne).toContain('Grid: Grid 4.0m x 4.0m, GLB pivot đáy');
    expect(allInOne).toContain('Module: {{diablo_module_type}}');
    expect(allInOne).not.toContain('{{grid_snap_spec}}');
  });

  it('computes param diffs accurately and protects locked keys', () => {
    const diff = computeParamDiff(
      sampleGameVars,
      {
        diablo_module_type: 'Cổng vòm Gothic nhọn (4x4m)',
        grid_snap_spec: 'Grid 4.0m x 4.0m, GLB pivot đáy',
      },
      {
        diablo_module_type: 'Cổng Băng Vỡ Khắc Rune',
        grid_snap_spec: 'Grid 2.0m Unity',
      },
      ['grid_snap_spec']
    );

    expect(diff.skippedLockedKeys).toEqual(['grid_snap_spec']);
    expect(diff.changes).toHaveLength(1);
    expect(diff.changes[0]).toEqual({
      key: 'diablo_module_type',
      label: 'Module kiến trúc hầm ngục cần dựng',
      before: 'Cổng vòm Gothic nhọn (4x4m)',
      after: 'Cổng Băng Vỡ Khắc Rune',
    });
    expect(Object.keys(diff.applicable)).toEqual(['diablo_module_type']);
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

  it('builds a clean single-JSON followup prompt for missing variables', () => {
    const empty = buildMissingParamsFollowupPrompt({
      targetTitle: 'Boss Mesh Spec',
      missingVariables: [],
    });
    expect(empty).toBe('');

    const followup = buildMissingParamsFollowupPrompt({
      targetTitle: 'Boss Mesh Spec',
      missingVariables: [sampleGameVars[1]],
      existingValues: {
        diablo_module_type: 'Boss Quỷ Băng Rìu Đá',
      },
    });
    expect(followup).toContain('vẫn còn thiếu 1 biến bắt buộc');
    expect(followup).toContain('`diablo_module_type`');
    expect(followup).toContain('`grid_snap_spec`');
    expect(followup).toContain('Kích thước grid & tiêu chuẩn export');
    expect(followup).toContain('"grid_snap_spec":');
    expect(followup).toContain('CHỈ xuất ĐÚNG MỘT block ```json');
  });
});
