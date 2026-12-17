import type {
  ParamFinderMode,
  ParamVariableDescriptor,
  ProjectStyleDna,
  PromptCategory,
} from '../types/prompt';
import { extractParsedJsonRecords, isSafeJsonKey } from './jsonExtractor';
import { formatProjectStyleDnaBlock } from './projectStyleDna';

export interface QuickParamPreset {
  id: string;
  label: string;
  badge: string;
  values: Record<string, string>;
}

export interface ParamParseResult {
  ok: boolean;
  values: Record<string, string>;
  matchedKeys: string[];
  missingKeys: string[];
  ignoredKeys: string[];
  error?: string;
}

const GAME_CONTEXT_RE =
  /(game|3d|blender|bpy|diablo|poe|dst|dont.?starve|shader|vfx|sprite|mesh|rig|anim|dungeon|boss|prop|loot|hud|orb|arpg|leonardo|meshy|tripo|hunyuan|mixamo|photopea|midjourney)/i;

function isGameOrArtContext(
  variables: readonly ParamVariableDescriptor[],
  contextTitle: string,
  contextCategory?: PromptCategory
): boolean {
  if (
    contextCategory === 'Game & 3D Art' ||
    contextCategory === 'Graphics & 3D'
  ) {
    return true;
  }
  const combined = [
    contextTitle,
    ...variables.map((v) => `${v.key} ${v.label}`),
  ].join(' ');
  return GAME_CONTEXT_RE.test(combined);
}

interface PresetBlueprint {
  id: string;
  label: string;
  badge: string;
  engineValue: string;
  cameraAndRatio: string;
  gridAndPoly: string;
  paletteAndInk: string;
  vfxAndAnim: string;
  defaultSubject: string;
  soloSuffix: string;
}

const GAME_BLUEPRINTS: readonly PresetBlueprint[] = [
  {
    id: 'preset-dst-ink',
    label: 'DST 2.5D Ink',
    badge: 'DST',
    engineValue: 'Godot 4 Sprite3D / Unity 2D Billboard (Y-Billboard Z-Sort)',
    cameraAndRatio: 'Camera nghiêng 40°, khung 1024x1024 PNG nền trong suốt, pivot đáy z=0',
    gridAndPoly: 'Prop 2.5D nhẹ <= 1,500 tris / Sprite Atlas 256x256 px mỗi frame',
    paletteAndInk:
      'Nét mực than #18181A dày mảnh bất đối xứng, giấy parchment #D9C7A3, line boil 6fps',
    vfxAndAnim: 'Idle rung nét 6fps, Walk, Attack, Harvest & Panic tách khớp puppet rõ ràng',
    defaultSubject:
      'Cây cổ thụ xoắn vặn & nhân vật sinh tồn cầm đèn lồng lửa ấm kiểu Don\'t Starve',
    soloSuffix: 'Tối ưu phong cách Don\'t Starve Together 2.5D nét mực vẽ tay',
  },
  {
    id: 'preset-diablo4-grimdark',
    label: 'Diablo IV Grimdark',
    badge: 'Diablo IV',
    engineValue: 'Godot 4 Forward+ / Unity URP / UE5 (GLB 2.0)',
    cameraAndRatio: 'Isometric 48°–55°, ánh sáng ash-grey lạnh đối lập đuốc cam #E27A2B',
    gridAndPoly: 'Grid chuẩn 4.0m × 4.0m; Boss/Hero 12k–18k tris; Texture PBR ORM 2K',
    paletteAndInk:
      'Đá bazan #1C1A1D, thép rèn xỉn #3F3B3A, máu khô #8E281C, A-pose nền xám #787D85',
    vfxAndAnim:
      'Anticipation rõ 0.2s, Impact punchy 3 frames, Recover có dư chấn ember & scorched decal',
    defaultSubject:
      'Hiệp sĩ Necromancer / Quái Thủ Lĩnh bọc giáp xương sườn hở kiểu Diablo IV',
    soloSuffix: 'Chuẩn grimdark Cathedral / Sanctuary Diablo IV, đọc rõ silhouette từ xa',
  },
  {
    id: 'preset-poe2-vaal',
    label: 'PoE 2 Vaal Baroque',
    badge: 'PoE 2',
    engineValue: 'Godot 4 Forward+ / Unity URP (Isometric Combat ARPG)',
    cameraAndRatio: 'Góc isometric 45°–50°, cạnh phào >= 3cm bắt highlight specular dưới combat đông quái',
    gridAndPoly: 'Hero Prop 4.5k–6.5k tris (+LOD1 50%), Icon 72px/ô hoặc SVG Passive Node 3 cấp',
    paletteAndInk:
      'Obsidian nhám #171516, đồng vàng Vaal xỉn #A98245, gỉ xanh #2D5149, ngọc huyết #C93232',
    vfxAndAnim:
      'Idle trầm uy nghi, Slam Vaal khắc rune phát sáng, Chain/Nova đọc rành mạch trên nền tối',
    defaultSubject:
      'Bệ thờ Vaal bậc thang khảm đồng oxy hóa & nhân vật Vaal Bloodmage kiểu Path of Exile 2',
    soloSuffix: 'Đậm chất Baroque Vaal / Oriath của Path of Exile 2 với tương phản Roughness gắt',
  },
  {
    id: 'preset-indie-light',
    label: 'Indie Nhẹ 60fps',
    badge: '60fps Lite',
    engineValue: 'Godot 4 Mobile/Compatibility hoặc Unity URP (Cloud CPU friendly)',
    cameraAndRatio: 'Tỉ lệ 1:1 / 16:9 nền trung tính #808080, 1 texture atlas gộp cho nhiều asset',
    gridAndPoly: 'Siêu nhẹ: Prop < 1,800 tris, Nhân vật < 8,000 tris, ORM Texture 1024x1024',
    paletteAndInk:
      'Tách khối rõ ràng, tối đa 1–2 material slots/mesh, không dùng shader raymarch nặng',
    vfxAndAnim: 'VFX giới hạn <= 40 particles mỗi skill, ưu tiên mesh trail & flipbook 4x4',
    defaultSubject: 'Asset game indie chạy mượt 60fps trên mọi máy yếu & WebGL',
    soloSuffix: 'Ưu tiên dung lượng gọn, ít draw call, chạy mượt 60fps và zero AI local',
  },
];

function inferValueForGameVariable(
  variable: ParamVariableDescriptor,
  bp: PresetBlueprint
): string {
  const hint = `${variable.key} ${variable.label}`.toLowerCase();

  if (/(engine|godot|unity|ue5|unreal|platform|runner|cloud)/.test(hint)) {
    return bp.engineValue;
  }
  if (/(grid|poly|lod|budget|tri|size|tier|scale|clean|retopo|uv|tile)/.test(hint)) {
    return bp.gridAndPoly;
  }
  if (/(camera|ratio|angle|layout|format|mode|aspect|tilt|view)/.test(hint)) {
    return bp.cameraAndRatio;
  }
  if (/(ink|palette|color|hex|material|pbr|rarity|grain|wobble|shader|texture)/.test(hint)) {
    return bp.paletteAndInk;
  }
  if (/(anim|clip|fx|vfx|skill|liquid|orb|boil|state|slash|sfx)/.test(hint)) {
    return bp.vfxAndAnim;
  }
  if (/(subject|concept|boss|prop|hero|char|entity|module|archetype|biome|world|region|item|set|asset)/.test(hint)) {
    const cleanDefault = variable.defaultValue.trim();
    return cleanDefault
      ? `${bp.defaultSubject} (${bp.soloSuffix})`
      : bp.defaultSubject;
  }

  return `${variable.defaultValue.trim() || bp.defaultSubject} — ${bp.soloSuffix}`;
}

export function getQuickPresetsForVariables(
  variables: readonly ParamVariableDescriptor[],
  contextTitle: string,
  contextCategory?: PromptCategory
): QuickParamPreset[] {
  if (variables.length === 0) return [];

  if (isGameOrArtContext(variables, contextTitle, contextCategory)) {
    return GAME_BLUEPRINTS.map((bp) => {
      const values = Object.create(null) as Record<string, string>;
      for (const variable of variables) {
        values[variable.key] = inferValueForGameVariable(variable, bp);
      }
      return {
        id: bp.id,
        label: bp.label,
        badge: bp.badge,
        values,
      };
    });
  }

  const standardValues = Object.create(null) as Record<string, string>;
  const leanValues = Object.create(null) as Record<string, string>;
  for (const variable of variables) {
    standardValues[variable.key] =
      variable.defaultValue.trim() || variable.placeholder.replace(/^VD:\s*/i, '');
    leanValues[variable.key] = `${variable.defaultValue.trim() || variable.label} (Ưu tiên phiên bản gọn, triển khai nhanh cho 1 người)`.trim();
  }

  return [
    {
      id: 'preset-general-standard',
      label: 'Mẫu Chuẩn Đầy Đủ',
      badge: 'Chuẩn',
      values: standardValues,
    },
    {
      id: 'preset-general-solo',
      label: 'Bản Tinh Gọn / Solo',
      badge: 'Nhanh',
      values: leanValues,
    },
  ];
}

export function buildParamFinderPrompt(options: {
  targetTitle: string;
  targetSummary: string;
  variables: readonly ParamVariableDescriptor[];
  userIdea: string;
  mode: ParamFinderMode;
  styleDna?: ProjectStyleDna | null;
}): string {
  const { targetTitle, targetSummary, variables, userIdea, mode, styleDna } =
    options;

  const cleanIdea =
    userIdea.trim() ||
    'Tôi chưa rành kỹ thuật 3D/shader, hãy gợi ý bộ thông số tối ưu và an toàn nhất cho người mới để làm asset game đẹp, nhẹ và khớp engine miễn phí.';

  const schemaLines = variables
    .map(
      (v, idx) =>
        `${idx + 1}. \`${v.key}\` — **${v.label}**\n   - Gợi ý phạm vi: ${v.placeholder}\n   - Giá trị tham chiếu: ${v.defaultValue}`
    )
    .join('\n');

  const jsonSkeletonLines = variables
    .map(
      (v, idx) =>
        `  "${v.key}": "giá trị tối ưu cho ${v.label}"${idx < variables.length - 1 ? ',' : ''}`
    )
    .join('\n');

  const dnaBlock = formatProjectStyleDnaBlock(styleDna);

  const lines: string[] = [
    '<role>Bạn là Principal Technical Artist & Prompt Parameter Coach chuyên dịch ý tưởng bình dân của người mới thành bộ thông số (Params) chính xác cho sản xuất asset game & phần mềm — KHÔNG dùng AI local GPU.</role>',
    '',
    '<target_prompt>',
    `- Mẫu đích: ${targetTitle}`,
    `- Mô tả mẫu: ${targetSummary}`,
    '</target_prompt>',
  ];

  if (dnaBlock) {
    lines.push('', dnaBlock);
  }

  lines.push(
    '',
    '<user_plain_idea>',
    cleanIdea,
    '</user_plain_idea>',
    '',
    `<variables_schema count="${variables.length}">`,
    schemaLines,
    '</variables_schema>',
    '',
    '<instructions>'
  );

  if (mode === 'quick-json') {
    lines.push(
      '1. Dựa vào `<user_plain_idea>` (kể cả khi diễn đạt sơ sài/không rành thuật ngữ) và `<project_style_dna>` (nếu có), hãy tự chọn bộ thông số thực chiến tốt nhất cho TẤT CẢ các biến trong `<variables_schema>`.',
      '2. Giải thích ngắn gọn bằng tiếng Việt dễ hiểu (1 dòng/biến) lý do chọn thông số đó (tránh thuật ngữ hàn lâm khó hiểu).',
      '3. Cuối câu trả lời, BẮT BUỘC xuất ĐÚNG MỘT block ```json duy nhất chứa toàn bộ key dưới dạng chuỗi (string) thuần túy để người dùng copy ngược lại app tự động điền.'
    );
  } else {
    lines.push(
      '1. Người dùng hiện chưa rõ cách chọn thông số. ĐỪNG xuất JSON ngay.',
      '2. Hãy hỏi người dùng ĐÚNG 3 CÂU HỎI TRẮC NGHIỆM (A / B / C) thật ngắn bằng tiếng Việt đời thường để chốt nhanh: (a) Phong cách & màu sắc, (b) Công cụ/Engine đích, (c) Mức độ chi tiết/hiệu năng.',
      '3. Chỉ rõ: ngay khi người dùng trả lời 3 chữ cái (ví dụ: 1A, 2B, 3A), bạn sẽ tổng hợp và xuất ĐÚNG MỘT block ```json chứa toàn bộ key trong `<variables_schema>` theo khuôn mẫu bên dưới.'
    );
  }

  lines.push(
    '4. TUYỆT ĐỐI KHÔNG tự ý đổi tên key JSON hoặc lồng thêm object con; mọi giá trị phải là string.',
    '</instructions>',
    '',
    '<output_json_contract>',
    '```json',
    '{',
    jsonSkeletonLines,
    '}',
    '```',
    '</output_json_contract>'
  );

  return lines.join('\n');
}

function coerceParamStringValue(raw: unknown): string | null {
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return String(raw);
  }
  if (typeof raw === 'boolean') {
    return String(raw);
  }
  if (Array.isArray(raw)) {
    const parts = raw
      .map((item) => (typeof item === 'string' || typeof item === 'number' ? String(item).trim() : ''))
      .filter(Boolean);
    return parts.length > 0 ? parts.join(', ') : null;
  }
  return null;
}

const WRAPPER_KEYS = ['params', 'variables', 'parameters', 'values', 'result', 'output', 'data'];

function unwrapCandidateRecord(
  record: Record<string, unknown>,
  expectedSetLower: ReadonlySet<string>
): Record<string, unknown> {
  const directHits = Object.keys(record).filter((k) =>
    expectedSetLower.has(k.toLowerCase())
  ).length;
  if (directHits > 0) return record;

  for (const wrapperKey of WRAPPER_KEYS) {
    const inner = record[wrapperKey];
    if (typeof inner === 'object' && inner !== null && !Array.isArray(inner)) {
      const cleanInner = Object.create(null) as Record<string, unknown>;
      for (const [k, v] of Object.entries(inner as Record<string, unknown>)) {
        if (isSafeJsonKey(k)) {
          cleanInner[k] = v;
        }
      }
      return cleanInner;
    }
  }
  return record;
}

export function parseAiParamsResponse(
  rawText: string,
  expectedKeys: readonly string[]
): ParamParseResult {
  const records = extractParsedJsonRecords(rawText);
  if (records.length === 0) {
    return {
      ok: false,
      values: {},
      matchedKeys: [],
      missingKeys: [...expectedKeys],
      ignoredKeys: [],
      error:
        'Không tìm thấy JSON hợp lệ. Hãy copy toàn bộ block ```json { ... } ``` từ câu trả lời của AI.',
    };
  }

  const expectedSetLower = new Set(expectedKeys.map((k) => k.toLowerCase()));
  let chosenRecord = records[0];
  let bestScore = -1;

  for (const rec of records) {
    const unwrapped = unwrapCandidateRecord(rec, expectedSetLower);
    const hits = Object.keys(unwrapped).filter((k) =>
      expectedSetLower.has(k.toLowerCase())
    ).length;
    if (hits > bestScore) {
      bestScore = hits;
      chosenRecord = unwrapped;
    }
  }

  const lowerToOriginalKey = new Map<string, string>();
  for (const key of expectedKeys) {
    if (isSafeJsonKey(key)) {
      lowerToOriginalKey.set(key.toLowerCase(), key);
    }
  }

  const rawByLower = new Map<string, unknown>();
  const ignoredKeys: string[] = [];

  for (const [rawKey, rawVal] of Object.entries(chosenRecord)) {
    if (!isSafeJsonKey(rawKey)) continue;
    const canonical = lowerToOriginalKey.get(rawKey.toLowerCase());
    if (canonical) {
      if (!rawByLower.has(canonical)) {
        rawByLower.set(canonical, rawVal);
      }
    } else {
      ignoredKeys.push(rawKey);
    }
  }

  const values = Object.create(null) as Record<string, string>;
  const matchedKeys: string[] = [];
  const missingKeys: string[] = [];

  for (const expected of expectedKeys) {
    if (!isSafeJsonKey(expected)) continue;
    const rawVal = rawByLower.get(expected);
    const strVal = coerceParamStringValue(rawVal);
    if (strVal !== null) {
      values[expected] = strVal;
      matchedKeys.push(expected);
    } else {
      missingKeys.push(expected);
    }
  }

  if (matchedKeys.length === 0) {
    return {
      ok: false,
      values: {},
      matchedKeys: [],
      missingKeys: [...expectedKeys],
      ignoredKeys,
      error: `JSON có đọc được nhưng không khớp biến nào trong số (${expectedKeys.join(', ')}).`,
    };
  }

  return {
    ok: true,
    values,
    matchedKeys,
    missingKeys,
    ignoredKeys,
  };
}
