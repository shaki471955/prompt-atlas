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

export interface DomainCoachProfile {
  role: string;
  defaultIdea: string;
  assumptionAxes: readonly string[];
}

export const DOMAIN_COACH_PROFILES: Record<PromptCategory, DomainCoachProfile> = {
  'Game & 3D Art': {
    role: 'Principal Technical Artist & Game Asset Director (chuyên sản xuất asset game 2D/2.5D/3D trên Cloud/Web miễn phí, zero AI local GPU)',
    defaultIdea:
      'Tôi muốn tạo một asset game mới sắc nét, nhẹ và đúng phong cách nhưng chưa rõ thông số kỹ thuật; hãy hỏi để chốt toàn bộ giả định về tạo hình, ánh sáng, engine và ngân sách poly/texture.',
    assumptionAxes: [
      'Silhouette, tỉ lệ kích thước thật (scale/pivot) & chi tiết nhận diện từ góc camera game',
      'Phong cách thị giác, bảng màu Hex & hướng ánh sáng / roughness',
      'Engine đích & pipeline thực thi (Blender Cloud .bpy / Colab hoặc công cụ Web miễn phí)',
      'Ngân sách hình học (tris/LOD), lưới grid snap, độ phân giải texture & trạng thái anim/VFX',
    ],
  },
  'Graphics & 3D': {
    role: 'Principal Creative Technologist & Visual/WebGL Director (chuyên Art Direction, UI/3D Shader 60fps)',
    defaultIdea:
      'Tôi muốn làm một giao diện/cảnh đồ họa web hoặc 3D mượt 60fps nhưng chưa chốt hệ màu, typography và mức tương tác; hãy phỏng vấn để chốt hết giả định.',
    assumptionAxes: [
      'Art Direction, hệ màu, typography & điểm nhấn thị giác chủ đạo',
      'Ngân sách hiệu năng 60fps, fallback cho thiết bị yếu & prefers-reduced-motion',
      'Mức độ tương tác (chuột, scroll, state machine) & bố cục responsive',
      'Định dạng mã nguồn / asset bàn giao & tiêu chí nghiệm thu',
    ],
  },
  Engineering: {
    role: 'Principal Software Architect & Staff Engineer (chuyên thiết kế hệ thống sạch, an toàn và chạy ngay)',
    defaultIdea:
      'Tôi đang xây tính năng hoặc sửa lỗi phần mềm nhưng yêu cầu còn chung chung; hãy hỏi làm rõ tech stack, quy mô, ràng buộc kiến trúc và tiêu chí kiểm thử.',
    assumptionAxes: [
      'Tech stack, phiên bản runtime/framework & môi trường triển khai',
      'Quy mô tải, ngưỡng độ trễ, ràng buộc bảo mật & xử lý lỗi biên',
      'Kiến trúc codebase hiện tại & ranh giới tương thích ngược',
      'Đầu ra bàn giao cụ thể & tiêu chí test/verification cần đạt',
    ],
  },
  'Product & Business': {
    role: 'Principal Product Strategist & Growth Lead (chuyên PRD, định vị, mô hình tăng trưởng & ROI)',
    defaultIdea:
      'Tôi có ý tưởng sản phẩm/chiến lược kinh doanh cần biến thành kế hoạch hành động đo lường được; hãy hỏi làm rõ khách hàng mục tiêu, giai đoạn và KPI.',
    assumptionAxes: [
      'Chân dung người dùng mục tiêu (ICP), bối cảnh sử dụng & nỗi đau cốt lõi',
      'Giai đoạn sản phẩm, nguồn lực đội ngũ & ngân sách thực tế',
      'Chỉ số thành công (KPI/North Star Metric) & tiêu chí ra quyết định',
      'Mốc thời gian, kênh phân phối & các giả định rủi ro cần kiểm chứng',
    ],
  },
  'Writing & Content': {
    role: 'Principal Editorial Director & Conversion Copywriter (chuyên nội dung tự nhiên, sắc nét, chuẩn người đọc thật)',
    defaultIdea:
      'Tôi muốn viết bài/copy thuyết phục nhưng chưa chốt giọng văn, tệp người đọc và CTA; hãy hỏi làm rõ trước khi viết.',
    assumptionAxes: [
      'Chân dung độc giả, trình độ hiểu biết & rào cản tâm lý của họ',
      'Giọng văn, góc nhìn thương hiệu, cấu trúc & độ dài mục tiêu',
      'Hành động chuyển đổi mong muốn (CTA) & kênh đăng tải',
      'Bằng chứng, số liệu thật hoặc câu chuyện cần đưa vào (cấm bịa)',
    ],
  },
  'Research & Data': {
    role: 'Principal Data Scientist & Evidence Analyst (chuyên phân tích định lượng, SQL, KPI & trực quan hóa)',
    defaultIdea:
      'Tôi có bài toán phân tích dữ liệu/nghiên cứu cần kết luận có căn cứ; hãy hỏi làm rõ quyết định kinh doanh, nguồn dữ liệu và phương pháp.',
    assumptionAxes: [
      'Câu hỏi quyết định cốt lõi & hành động sẽ làm sau khi có kết quả',
      'Nguồn dữ liệu hiện có, độ sạch, độ trễ & khung thời gian đối chiếu',
      'Định nghĩa chỉ số (metric contract), phân nhóm (cohort) & bẫy thiên lệch',
      'Định dạng báo cáo, biểu đồ & mức độ chi tiết kỹ thuật',
    ],
  },
  'AI Agents & Automation': {
    role: 'Principal AI Systems & Agent Workflow Architect (chuyên Agent, Tool Calling, Guardrails & Eval)',
    defaultIdea:
      'Tôi muốn thiết kế workflow/agent tự động hóa đáng tin cậy; hãy hỏi làm rõ trigger đầu vào, công cụ tích hợp và hàng rào an toàn.',
    assumptionAxes: [
      'Đầu vào thô, trigger kích hoạt & các tình huống ngoại lệ (edge cases)',
      'Công cụ/API agent được gọi, quyền truy cập & nguyên tắc least privilege',
      'Tiêu chí đánh giá chất lượng (eval), fallback khi lỗi & chống ảo giác',
      'Giới hạn chi phí token, độ trễ & điểm cần con người duyệt (HITL)',
    ],
  },
  'Office & Slides': {
    role: 'Principal Executive Communications & Operations Consultant (chuyên Slide điều hành, tài liệu chuẩn & quy trình văn phòng)',
    defaultIdea:
      'Tôi cần soạn tài liệu/slide thuyết trình gọn sắc cho công việc; hãy hỏi làm rõ người nghe, thông điệp chính và dữ kiện hiện có.',
    assumptionAxes: [
      'Đối tượng người đọc/người nghe & điều họ quan tâm nhất để gật đầu',
      'Thông điệp cốt lõi (Action Title) gói trong 1 câu',
      'Dữ kiện, số liệu thật đang nắm vs phần còn thiếu cần đánh dấu',
      'Định dạng đầu ra, số lượng slide/trang & thời lượng trình bày',
    ],
  },
  'Learning & Career': {
    role: 'Principal Learning Architect & Career Mentor (chuyên lộ trình học thực chiến, phỏng vấn & hiệu suất cá nhân)',
    defaultIdea:
      'Tôi muốn lập kế hoạch học tập/phát triển sự nghiệp sát thực tế; hãy hỏi làm rõ nền tảng hiện tại, quỹ thời gian và đích đến.',
    assumptionAxes: [
      'Trình độ xuất phát điểm & những phần đã biết / đang hổng',
      'Mục tiêu đầu ra cụ thể (dự án, chứng chỉ, vị trí ứng tuyển) & hạn chót',
      'Quỹ thời gian mỗi ngày/tuần & phong cách học hiệu quả nhất',
      'Cách kiểm chứng tiến độ thực tế thay vì học thụ động',
    ],
  },
};

export function resolveDomainCoachProfile(
  variables: readonly ParamVariableDescriptor[],
  contextTitle: string,
  contextCategory?: PromptCategory
): { category: PromptCategory; profile: DomainCoachProfile } {
  if (contextCategory && Object.prototype.hasOwnProperty.call(DOMAIN_COACH_PROFILES, contextCategory)) {
    return {
      category: contextCategory,
      profile: DOMAIN_COACH_PROFILES[contextCategory],
    };
  }
  const fallbackCategory: PromptCategory = isGameOrArtContext(
    variables,
    contextTitle,
    contextCategory
  )
    ? 'Game & 3D Art'
    : 'Engineering';
  return {
    category: fallbackCategory,
    profile: DOMAIN_COACH_PROFILES[fallbackCategory],
  };
}

export function extractPromptContextExcerpt(promptContent?: string): string {
  if (!promptContent || !promptContent.trim()) return '';
  const text = promptContent.trim();
  const sections: string[] = [];

  const xmlConstraints = text.match(/<constraints>([\s\S]*?)<\/constraints>/i);
  if (xmlConstraints?.[1]?.trim()) {
    sections.push(`Ràng buộc:\n${xmlConstraints[1].trim()}`);
  }
  const xmlOutput = text.match(/<output_format>([\s\S]*?)<\/output_format>/i);
  if (xmlOutput?.[1]?.trim()) {
    sections.push(`Định dạng đầu ra:\n${xmlOutput[1].trim()}`);
  }

  if (sections.length === 0) {
    const headingRegex =
      /(?:^|\n)\s{0,3}#{1,3}\s*(?:Ràng buộc|Kỷ luật|Constraints|Đầu ra|Output)[^\n]*\n([\s\S]*?)(?=\n\s{0,3}#{1,3}\s|\n<\w+|$)/gi;
    let match: RegExpExecArray | null;
    while ((match = headingRegex.exec(text)) !== null) {
      const snippet = match[0].trim();
      if (snippet) sections.push(snippet);
      if (sections.length >= 2) break;
    }
  }

  if (sections.length === 0) return '';
  const combined = sections.join('\n\n').trim();
  return combined.length > 900 ? `${combined.slice(0, 900)}…` : combined;
}

function substituteLockedVariables(
  template: string,
  lockedValues: ReadonlyMap<string, string>
): string {
  return template.replace(
    /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g,
    (fullMatch, rawKey: string) => {
      const val = lockedValues.get(rawKey);
      return val !== undefined ? val : fullMatch;
    }
  );
}

export interface ParamDiffEntry {
  key: string;
  label: string;
  before: string;
  after: string;
}

export interface ParamDiffSummary {
  applicable: Record<string, string>;
  changes: ParamDiffEntry[];
  unchangedKeys: string[];
  skippedLockedKeys: string[];
}

export function computeParamDiff(
  variables: readonly ParamVariableDescriptor[],
  currentValues: Record<string, string>,
  incomingValues: Record<string, string>,
  lockedKeys: readonly string[] = []
): ParamDiffSummary {
  const lockedSet = new Set(lockedKeys);
  const labelByKey = new Map(variables.map((v) => [v.key, v.label]));
  const applicable = Object.create(null) as Record<string, string>;
  const changes: ParamDiffEntry[] = [];
  const unchangedKeys: string[] = [];
  const skippedLockedKeys: string[] = [];

  for (const [key, rawIncoming] of Object.entries(incomingValues)) {
    if (!isSafeJsonKey(key) || !labelByKey.has(key)) continue;
    if (lockedSet.has(key)) {
      skippedLockedKeys.push(key);
      continue;
    }
    const nextTrimmed = rawIncoming.trim();
    const prevRaw = Object.prototype.hasOwnProperty.call(currentValues, key)
      ? currentValues[key]
      : '';
    const prevTrimmed = prevRaw.trim();
    applicable[key] = rawIncoming;
    if (nextTrimmed !== prevTrimmed) {
      changes.push({
        key,
        label: labelByKey.get(key) ?? key,
        before: prevTrimmed,
        after: nextTrimmed,
      });
    } else {
      unchangedKeys.push(key);
    }
  }

  return {
    applicable,
    changes,
    unchangedKeys,
    skippedLockedKeys,
  };
}

export function buildParamFinderPrompt(options: {
  targetTitle: string;
  targetSummary: string;
  targetCategory?: PromptCategory;
  promptContent?: string;
  variables: readonly ParamVariableDescriptor[];
  userIdea: string;
  mode: ParamFinderMode;
  styleDna?: ProjectStyleDna | null;
  currentValues?: Record<string, string>;
  lockedKeys?: readonly string[];
}): string {
  const {
    targetTitle,
    targetSummary,
    targetCategory,
    promptContent,
    variables,
    userIdea,
    mode,
    styleDna,
    currentValues,
    lockedKeys = [],
  } = options;

  const { category, profile } = resolveDomainCoachProfile(
    variables,
    targetTitle,
    targetCategory
  );

  const cleanIdea = userIdea.trim() || profile.defaultIdea;

  const lockedValuesMap = new Map<string, string>();
  const lockedKeySet = new Set(lockedKeys);
  for (const v of variables) {
    if (!lockedKeySet.has(v.key)) continue;
    const val =
      currentValues && Object.prototype.hasOwnProperty.call(currentValues, v.key)
        ? currentValues[v.key].trim()
        : '';
    if (val.length > 0) {
      lockedValuesMap.set(v.key, val);
    }
  }

  const lockedVars = variables.filter((v) => lockedValuesMap.has(v.key));
  const openVars = variables.filter((v) => !lockedValuesMap.has(v.key));
  const schemaVars = openVars.length > 0 ? openVars : variables;

  const schemaLines = schemaVars
    .map((v, idx) => {
      const curVal =
        currentValues && Object.prototype.hasOwnProperty.call(currentValues, v.key)
          ? currentValues[v.key].trim()
          : '';
      const hasDraftDiffFromDefault =
        curVal.length > 0 && curVal !== v.defaultValue.trim();
      const draftNote = hasDraftDiffFromDefault
        ? `\n   - Giá trị người dùng đang nhập nháp: ${curVal}`
        : '';
      return `${idx + 1}. \`${v.key}\` — **${v.label}**\n   - Gợi ý phạm vi: ${v.placeholder}\n   - Giá trị tham chiếu: ${v.defaultValue}${draftNote}`;
    })
    .join('\n');

  const jsonSkeletonLines = variables
    .map((v, idx) => {
      const lockedVal = lockedValuesMap.get(v.key);
      const renderedVal =
        lockedVal !== undefined
          ? JSON.stringify(lockedVal)
          : `"giá trị tối ưu cho ${v.label}"`;
      return `  "${v.key}": ${renderedVal}${idx < variables.length - 1 ? ',' : ''}`;
    })
    .join('\n');

  const dnaBlock = formatProjectStyleDnaBlock(styleDna);
  const constraintsExcerpt = extractPromptContextExcerpt(promptContent);

  const lines: string[] = [
    `<role>Bạn là ${profile.role}, kiêm Prompt Parameter Coach chuyên bóc tách mọi giả định mơ hồ thành bộ thông số (Params) tối ưu, chính xác và dùng được ngay cho mẫu đích.</role>`,
    '',
    '<target_prompt>',
    `- Lĩnh vực: ${category}`,
    `- Mẫu đích: ${targetTitle}`,
    `- Mô tả mẫu: ${targetSummary}`,
    '</target_prompt>',
  ];

  if (constraintsExcerpt) {
    lines.push(
      '',
      '<target_prompt_constraints>',
      constraintsExcerpt,
      '</target_prompt_constraints>'
    );
  }

  if (dnaBlock) {
    lines.push('', dnaBlock);
  }

  if (lockedVars.length > 0) {
    lines.push(
      '',
      '<locked_params_do_not_change>',
      'Các biến sau đã được người dùng CHỐT CỨNG — giữ nguyên giá trị này khi xuất JSON hoặc chạy prompt, KHÔNG hỏi lại:',
      ...lockedVars.map(
        (v) => `- \`${v.key}\` (${v.label}): ${lockedValuesMap.get(v.key)}`
      ),
      '</locked_params_do_not_change>'
    );
  }

  lines.push(
    '',
    '<user_plain_idea>',
    cleanIdea,
    '</user_plain_idea>',
    '',
    `<variables_schema open_count="${openVars.length}" total_count="${variables.length}">`,
    openVars.length === 0
      ? 'Toàn bộ biến đã được người dùng khóa. Hãy rà soát lại tính nhất quán giữa chúng với ràng buộc mẫu đích và xác nhận hoặc đề xuất tinh chỉnh nếu phát hiện mâu thuẫn.'
      : schemaLines,
    '</variables_schema>',
    ''
  );

  if (mode === 'all-in-one') {
    const mainBody = promptContent?.trim()
      ? substituteLockedVariables(promptContent.trim(), lockedValuesMap)
      : `Mẫu: ${targetTitle}\nMô tả: ${targetSummary}`;

    lines.push(
      '<pre_flight_clarification_protocol>',
      'Bạn phải chạy ĐÚNG 2 LƯỢT trong cuộc hội thoại này (KHÔNG chạy `<main_prompt_template>` ở Lượt 1):',
      '### LƯỢT 1 — BÓC GIẢ ĐỊNH & PHỎNG VẤN CHỐT PARAMS',
      '1. Đọc kỹ `<user_plain_idea>`, `<target_prompt_constraints>`, `<project_style_dna>` (nếu có) và `<locked_params_do_not_change>`.',
      '2. Tách rõ 2 mục ngắn gọn: **(a) Đã rõ / Đã khóa** và **(b) Giả định đang mù cần chốt** bám theo các trục chuyên môn sau:',
      ...profile.assumptionAxes.map((axis) => `   - ${axis}`),
      '3. Đặt **4–6 câu hỏi ngắn đánh số `1..N`** gắn thẳng vào các biến còn trống trong `<variables_schema>`. MỖI câu phải có sẵn 2–3 phương án **`A (Khuyên dùng)` / `B` / `C` kèm 1 dòng trade-off** để người dùng chỉ cần trả lời siêu ngắn (VD: `1A, 2C, 3: đổi thành ..., còn lại mặc định`).',
      '4. Kết thúc Lượt 1 bằng hướng dẫn cách trả lời ngắn và DỪNG LẠI CHỜ người dùng.',
      '### LƯỢT 2 — CHỐT BẢNG PARAMS & THỰC THI PROMPT CHÍNH',
      '5. Ngay sau khi người dùng trả lời (nếu vẫn còn mâu thuẫn sống còn, hỏi chốt tối đa 1 câu ngắn; ngược lại thực thi ngay):',
      '   - In bảng **Giả định & Giá trị Params đã chốt** (1 dòng/biến).',
      '   - Tự điền toàn bộ giá trị đã chốt vào các biến `{{...}}` trong `<main_prompt_template>` bên dưới và **THỰC THI TRỌN VẸN** toàn bộ yêu cầu của prompt chính ngay tại đây (không bắt người dùng copy đi nơi khác).',
      '</pre_flight_clarification_protocol>',
      '',
      '<main_prompt_template>',
      mainBody,
      '</main_prompt_template>'
    );
    return lines.join('\n');
  }

  lines.push('<instructions>');

  if (mode === 'clarify-interview') {
    lines.push(
      '1. Ở lượt đầu tiên này, **TUYỆT ĐỐI KHÔNG xuất block JSON ngay** — ưu tiên làm rõ mọi giả định ngầm để bộ thông số đạt chất lượng tốt nhất cho mẫu đích.',
      '2. **Bóc tách giả định (Assumptions Audit):** Liệt kê ngắn gọn: (a) Những gì đã rõ từ `<user_plain_idea>`, `<project_style_dna>` & `<locked_params_do_not_change>`; (b) Những điểm còn mù/mơ hồ bám theo các trục chuyên môn sau:',
      ...profile.assumptionAxes.map((axis) => `   - ${axis}`),
      '3. **Phỏng vấn chốt từng giả định (4–6 câu ngắn đánh số `1..N`):** Mỗi câu gắn thẳng tới 1 hoặc nhóm biến `{{key}}` trong `<variables_schema>`. MỖI câu BẮT BUỘC có sẵn 2–3 lựa chọn **`A (Khuyên dùng)` / `B` / `C` kèm 1 dòng trade-off thực chiến** và cho phép tự gõ ý riêng.',
      '4. Hướng dẫn người dùng trả lời siêu nhanh kiểu: `1A, 2B, 3: tự nhập..., còn lại lấy khuyên dùng`. Nếu câu trả lời còn mâu thuẫn với `<target_prompt_constraints>` hoặc `<project_style_dna>`, chỉ hỏi chốt thêm tối đa 1 lượt ngắn.',
      '5. Khi đã đủ thông tin (ở lượt kế tiếp): liệt kê nhanh **Bảng Giả Định Đã Chốt** (1 dòng/biến giải thích vì sao tối ưu), rồi kết thúc bằng **ĐÚNG MỘT block ```json duy nhất** khớp 100% `<output_json_contract>` để người dùng dán ngược vào PromptAtlas.',
      '6. TUYỆT ĐỐI KHÔNG đổi tên key JSON, KHÔNG lồng object con, mọi giá trị phải là string thuần túy, và giữ nguyên nguyên văn mọi key trong `<locked_params_do_not_change>`.'
    );
  } else if (mode === 'quick-json') {
    lines.push(
      '1. Dựa vào `<user_plain_idea>`, `<target_prompt_constraints>`, `<project_style_dna>` (nếu có) và `<locked_params_do_not_change>`, hãy chọn bộ thông số thực chiến tốt nhất cho TẤT CẢ các biến còn lại.',
      '2. Trình bày ngắn gọn bảng **Giả định đã chọn (`[GIẢ ĐỊNH]`)** bằng tiếng Việt dễ hiểu (1 dòng/biến: chọn gì & vì sao hợp lý) để người dùng rà lại nếu cần chỉnh.',
      '3. Cuối câu trả lời, BẮT BUỘC xuất ĐÚNG MỘT block ```json duy nhất chứa toàn bộ key dưới dạng chuỗi (string) thuần túy để người dùng copy ngược lại app tự động điền.',
      '4. TUYỆT ĐỐI KHÔNG tự ý đổi tên key JSON hoặc lồng thêm object con; mọi giá trị phải là string và giữ nguyên nguyên văn các key đã khóa.'
    );
  } else {
    lines.push(
      '1. Người dùng hiện chưa rõ cách chọn thông số. ĐỪNG xuất JSON ngay.',
      '2. Hãy hỏi người dùng ĐÚNG 3 CÂU HỎI TRẮC NGHIỆM (A / B / C) thật ngắn bằng tiếng Việt đời thường để chốt nhanh các thông số quan trọng nhất cho mẫu đích (bám sát lĩnh vực ' +
        category +
        ').',
      '3. Chỉ rõ: ngay khi người dùng trả lời 3 chữ cái (ví dụ: 1A, 2B, 3A), bạn sẽ tổng hợp bảng giả định đã chốt và xuất ĐÚNG MỘT block ```json chứa toàn bộ key trong `<output_json_contract>` theo khuôn mẫu bên dưới.',
      '4. TUYỆT ĐỐI KHÔNG tự ý đổi tên key JSON hoặc lồng thêm object con; mọi giá trị phải là string và giữ nguyên các biến đã khóa.'
    );
  }

  lines.push(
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

export function buildMissingParamsFollowupPrompt(options: {
  targetTitle: string;
  missingVariables: readonly ParamVariableDescriptor[];
  existingValues?: Record<string, string>;
}): string {
  const { targetTitle, missingVariables, existingValues } = options;
  if (missingVariables.length === 0) return '';

  const acceptedEntries = existingValues
    ? Object.entries(existingValues).filter(
        ([k, v]) => isSafeJsonKey(k) && typeof v === 'string' && v.trim().length > 0
      )
    : [];

  const missingLines = missingVariables
    .map(
      (v, idx) =>
        `${idx + 1}. \`${v.key}\` — **${v.label}** (Gợi ý: ${v.placeholder})`
    )
    .join('\n');

  const jsonSkeleton = missingVariables
    .map(
      (v, idx) =>
        `  "${v.key}": "giá trị tối ưu cho ${v.label}"${idx < missingVariables.length - 1 ? ',' : ''}`
    )
    .join('\n');

  const lines: string[] = [
    `Câu trả lời JSON vừa rồi cho "${targetTitle}" vẫn còn thiếu ${missingVariables.length} biến bắt buộc.`,
    '',
  ];

  if (acceptedEntries.length > 0) {
    lines.push(
      `Các biến đã chốt giữ nguyên (${acceptedEntries.length}): ${acceptedEntries.map(([k]) => `\`${k}\``).join(', ')}.`,
      ''
    );
  }

  lines.push(
    'Hãy bổ sung ĐÚNG các biến còn thiếu dưới đây (dựa theo ngữ cảnh chúng ta vừa trao đổi):',
    missingLines,
    '',
    'Quy tắc bắt buộc:',
    '- CHỈ xuất ĐÚNG MỘT block ```json duy nhất chứa toàn bộ key còn thiếu bên dưới.',
    '- Mọi giá trị phải là chuỗi (string) thuần túy, KHÔNG lồng object con và KHÔNG đổi tên key.',
    '',
    '```json',
    '{',
    jsonSkeleton,
    '}',
    '```'
  );

  return lines.join('\n');
}
