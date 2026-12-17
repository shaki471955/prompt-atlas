import type {
  ProjectStyleDna,
  ProjectStyleDnaPresetId,
  VibeFocus,
} from '../types/prompt';
import { extractParsedJsonRecords } from './jsonExtractor';

export const PROJECT_STYLE_DNA_PRESETS: Record<
  Exclude<ProjectStyleDnaPresetId, 'custom'>,
  ProjectStyleDna
> = {
  'dst-25d-ink': {
    enabled: true,
    presetId: 'dst-25d-ink',
    projectName: "Don't Starve Survival Kit (DST 2.5D)",
    vibeFocus: 'DST',
    targetEngine: 'Godot 4 Sprite3D / Unity 2D Billboard (Z-Sort)',
    cameraSpec:
      'Góc camera nghiêng 38°–42° (2.5D Upright Billboard), nhân vật dựng đứng với blob shadow tròn phía dưới',
    paletteHex: '#18181A (Mực than) · #D9C7A3 (Giấy Sepia) · #3B4232 (Rừng rêu u ám) · #D4762C (Lửa trại ấm)',
    materialAndLineRules:
      'Nét bút mực khô run tay (dry dip-pen) dày mảnh bất đối xứng, gạch bóng cross-hatch ở vùng tối, hạt giấy cổ 16%, line boil nhảy 6fps',
    polyAndScaleBudget:
      'Pivot bắt buộc ở đáy gốc (z=0); Sprite/Cutout 1024px (Trim thừa); Prefab prop 2.5D tối đa 1,500 tris nếu là mesh',
    seedOrSrefLock:
      'Khóa Seed & Style Reference từ Sheet Chuẩn #01 (nền phẳng #F5EFE0 hoặc trong suốt, không đổ bóng 3D mềm)',
    negativeGuardrails:
      'CẤM shading 3D nhựa bóng, đường thẳng CAD cứng nhắc, chữ rác watermark, AI local GPU inference',
  },
  'diablo4-grimdark': {
    enabled: true,
    presetId: 'diablo4-grimdark',
    projectName: 'Diablo IV Grimdark Sanctuary Project',
    vibeFocus: 'Diablo IV',
    targetEngine: 'Godot 4 Forward+ / Unity URP / UE5 (GLB 2.0)',
    cameraSpec:
      'Isometric ARPG 48°–55°, giữ Value sáng: Nền hầm ngục 15–35%, Nhân vật/Quái 45–70%, VFX/Loot 90–100%',
    paletteHex: '#1C1A1D (Đá bazan tro) · #3F3B3A (Thép xỉn) · #8E281C (Huyết khô) · #E27A2B (Than hồng)',
    materialAndLineRules:
      'Vật liệu PBR thật: thép rèn sứt mẻ (Metallic 0.85 / Roughness 0.35–0.55), đá ẩm rêu khe có vũng nước Roughness 0.08, sương mù tro lạnh đối lập ánh đuốc ấm',
    polyAndScaleBudget:
      '1 unit = 1 mét; Nhân vật/Boss 12k–20k tris, Prop < 4k tris, Modular Kit khớp lưới 4.0m × 4.0m; Texture Pack ORM 1K–2K',
    seedOrSrefLock:
      'Khóa --sref từ ảnh Thánh Đường Đổ Nát chuẩn mood hoặc Leonardo Seed cố định cho mọi giáp và quái',
    negativeGuardrails:
      'CẤM màu neon rực, mắt anime to tròn, bề mặt nhựa bóng mịn quá mức (Roughness < 0.2 trên đá/da), vũ khí dính ngực khi A-pose',
  },
  'poe2-vaal-baroque': {
    enabled: true,
    presetId: 'poe2-vaal-baroque',
    projectName: 'Path of Exile 2 Vaal / Oriath ARPG',
    vibeFocus: 'PoE 2',
    targetEngine: 'Godot 4 Forward+ / Unity URP (Isometric ARPG)',
    cameraSpec:
      'Isometric 45°–50° độ sâu gắt, mọi chi tiết chạm khắc/viền giáp >= 3–4cm để bắt specular highlight rõ khi combat đông quái',
    paletteHex: '#171516 (Obsidian) · #A98245 (Đồng vàng Vaal xỉn) · #2D5149 (Gỉ đồng Verdigris) · #C93232 (Ngọc huyết)',
    materialAndLineRules:
      'Chạm khắc Baroque/Vaal dày dặn, tương phản gắt giữa Obsidian nhám (Roughness 0.72) và gân đồng oxy hóa (Metallic 0.88), socket ngọc phát sáng có kiểm soát',
    polyAndScaleBudget:
      'Hero prop 4,500–6,500 tris + LOD1 giảm 50%; Boss 15k–22k tris; Icon Skill Bar & Passive Node đọc rõ từ cỡ 48x48 px',
    seedOrSrefLock:
      'Khóa ảnh mẫu Đền Vaal / Oriath bằng --sref --sw 250 hoặc Recraft Style Consistency trước khi sinh hàng loạt',
    negativeGuardrails:
      'CẤM chi tiết phẳng vô hồn không bắt sáng, bết màu vàng chói giả, sci-fi hiện đại, hình khối mất đối xứng ở khớp rig',
  },
};

export const DEFAULT_PROJECT_STYLE_DNA: ProjectStyleDna = {
  ...PROJECT_STYLE_DNA_PRESETS['diablo4-grimdark'],
  enabled: false,
};

export function applyStyleDnaPreset(
  presetId: Exclude<ProjectStyleDnaPresetId, 'custom'>,
  enabled = true
): ProjectStyleDna {
  return {
    ...PROJECT_STYLE_DNA_PRESETS[presetId],
    enabled,
  };
}

export function formatProjectStyleDnaBlock(
  dna: ProjectStyleDna | null | undefined
): string {
  if (!dna || !dna.enabled) {
    return '';
  }

  return [
    `<project_style_dna project="${dna.projectName.replace(/"/g, "'")}" vibe="${dna.vibeFocus}" engine="${dna.targetEngine.replace(/"/g, "'")}">`,
    `- Camera & Giá trị sáng: ${dna.cameraSpec}`,
    `- Bảng màu Hex chuẩn dự án: ${dna.paletteHex}`,
    `- Luật chất liệu & nét vẽ: ${dna.materialAndLineRules}`,
    `- Ngân sách Poly / Grid / Tỉ lệ: ${dna.polyAndScaleBudget}`,
    `- Khóa Seed / Style Reference: ${dna.seedOrSrefLock}`,
    `- CẤM phá chuẩn dự án: ${dna.negativeGuardrails}`,
    `</project_style_dna>`,
  ].join('\n');
}

export function buildStyleDnaExtractorPrompt(referenceNotes: string): string {
  const cleaned =
    referenceNotes.trim() ||
    'Game ARPG góc nhìn isometric giống Diablo IV hoặc Path of Exile 2, dùng Godot 4, ánh sáng tối sương mù.';

  return [
    '<role>Bạn là Principal Art Director & Technical Artist chuyên phân tích hình mẫu game để rút trích "Project Style DNA" giữ đồng bộ 100 asset.</role>',
    '',
    '<input>',
    `Mô tả (hoặc ảnh đính kèm) của người dùng: "${cleaned}"`,
    '</input>',
    '',
    '<instructions>',
    '1. Dựa vào mô tả (và ảnh đính kèm nếu người dùng gửi), trích xuất chính xác ngôn ngữ hình ảnh và thông số kỹ thuật sang đúng định dạng JSON bên dưới.',
    '2. Viết giá trị bằng tiếng Việt rõ ràng kèm mã Hex, góc độ, độ nhám Roughness/Metallic cụ thể để cả người mới cũng hiểu.',
    '3. Bắt buộc trả về MỘT block ```json duy nhất chứa đúng các key sau (vibeFocus phải là 1 trong 4 giá trị: "DST", "Diablo IV", "PoE 2", hoặc "Multi-Vibe").',
    '</instructions>',
    '',
    '```json',
    '{',
    '  "projectName": "Tên dự án ngắn gọn",',
    '  "vibeFocus": "DST | Diablo IV | PoE 2 | Multi-Vibe",',
    '  "targetEngine": "Godot 4 Forward+ / Unity URP / UE5",',
    '  "cameraSpec": "Góc camera, tỷ lệ chiếu và phân tầng value sáng",',
    '  "paletteHex": "4-5 mã Hex chủ đạo + vai trò từng màu",',
    '  "materialAndLineRules": "Quy luật chất liệu PBR / nét mực / độ dày line",',
    '  "polyAndScaleBudget": "Ngân sách tris, lưới grid (m), quy chuẩn pivot",',
    '  "seedOrSrefLock": "Quy tắc khóa seed / --sref / bảng tham chiếu chung",',
    '  "negativeGuardrails": "Những lỗi phong cách CẤM tuyệt đối trong dự án"',
    '}',
    '```',
  ].join('\n');
}

const VALID_VIBES = new Set<VibeFocus>(['DST', 'Diablo IV', 'PoE 2', 'Multi-Vibe']);

const STYLE_DNA_TEXT_KEYS = [
  'projectName',
  'targetEngine',
  'cameraSpec',
  'paletteHex',
  'materialAndLineRules',
  'polyAndScaleBudget',
  'seedOrSrefLock',
  'negativeGuardrails',
] as const;

export function parseStyleDnaJson(
  rawText: string,
  current: ProjectStyleDna
): {
  ok: boolean;
  dna: ProjectStyleDna;
  updatedFields: string[];
  error?: string;
} {
  const records = extractParsedJsonRecords(rawText);
  if (records.length === 0) {
    return {
      ok: false,
      dna: current,
      updatedFields: [],
      error: 'Không tìm thấy block JSON hợp lệ trong văn bản bạn vừa dán.',
    };
  }

  // Pick the record with the most matching Style DNA keys
  let bestRecord = records[0];
  let bestHits = 0;

  for (const rec of records) {
    const wrapped = rec.styleDna ?? rec.dna ?? rec.projectStyleDna ?? rec.result;
    const candidate =
      typeof wrapped === 'object' && wrapped !== null && !Array.isArray(wrapped)
        ? (wrapped as Record<string, unknown>)
        : rec;
    let hits = 0;
    for (const k of [...STYLE_DNA_TEXT_KEYS, 'vibeFocus']) {
      if (typeof candidate[k] === 'string' && candidate[k].trim().length > 0) {
        hits += 1;
      }
    }
    if (hits >= bestHits) {
      bestHits = hits;
      bestRecord = candidate;
    }
  }

  if (bestHits === 0) {
    return {
      ok: false,
      dna: current,
      updatedFields: [],
      error:
        'JSON không chứa các trường Style DNA (paletteHex, cameraSpec, materialAndLineRules...).',
    };
  }

  const next: ProjectStyleDna = {
    ...current,
    enabled: true,
    presetId: 'custom',
  };
  const updatedFields: string[] = [];

  for (const key of STYLE_DNA_TEXT_KEYS) {
    const rawVal = bestRecord[key];
    if (typeof rawVal === 'string' && rawVal.trim().length > 0) {
      next[key] = rawVal.trim();
      updatedFields.push(key);
    }
  }

  const rawVibe = bestRecord.vibeFocus;
  if (typeof rawVibe === 'string' && VALID_VIBES.has(rawVibe.trim() as VibeFocus)) {
    next.vibeFocus = rawVibe.trim() as VibeFocus;
    updatedFields.push('vibeFocus');
  }

  return {
    ok: true,
    dna: next,
    updatedFields,
  };
}
