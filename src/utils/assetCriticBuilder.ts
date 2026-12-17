import type {
  CriticDefectCategory,
  ProjectStyleDna,
  PromptItem,
} from '../types/prompt';
import { formatProjectStyleDnaBlock } from './projectStyleDna';
import { compilePrompt, estimateTokens } from './promptParser';

export interface CriticDefectProfile {
  id: CriticDefectCategory;
  shortLabel: string;
  title: string;
  badge: string;
  description: string;
  symptoms: readonly string[];
  needsLogInput: boolean;
  logPlaceholder?: string;
}

export const CRITIC_DEFECT_PROFILES: Record<
  CriticDefectCategory,
  CriticDefectProfile
> = {
  'image-2d': {
    id: 'image-2d',
    shortLabel: 'Ảnh 2D (Web AI)',
    title: 'Chẩn đoán & Sửa Ảnh Concept / Sprite 2D (Leonardo, Midjourney, Recraft, Photopea)',
    badge: 'Delta Prompt & Inpaint Guide',
    description:
      'Sửa các lỗi sai style, dính vũ khí trước ngực, mất chân tay, lệch bảng màu hoặc răng cưa viền alpha mà không phải cào bỏ làm lại từ đầu.',
    symptoms: [
      'Sai vibe / màu quá sặc sỡ hoặc quá tối không đọc rõ silhouette',
      'Vũ khí dính vào ngực/áo (không thể nặn 3D hoặc cắt khớp)',
      'Thừa ngón tay / sai giải phẫu / cắt mất chân giày ngoài khung',
      'Nền lộn xộn có bóng đổ sàn làm hỏng Meshy / Tripo / Hunyuan3D',
      'Viền ảnh có halo trắng răng cưa hoặc lệch nét nét vẽ tay DST',
    ],
    needsLogInput: false,
  },
  'mesh-3d': {
    id: 'mesh-3d',
    shortLabel: 'Mesh 3D (Web AI)',
    title: 'Sửa Lỗi Mesh 3D Từ Meshy / Tripo3D / Hunyuan3D Cloud Space',
    badge: '3D Cleanup · Zero Local AI',
    description:
      'Sinh chuỗi xử lý + script Blender Headless (bpy) dọn lưới quá nặng, bề mặt bóng như nhựa, mặt lưng nát, dính khối hoặc lệch trục Pivot.',
    symptoms: [
      'Số tam giác quá nặng (> 50k–200k tris), cần giảm xuống game budget + LOD',
      'Bề mặt bóng như nhựa (Roughness sai) hoặc màu vật liệu bị bết xám',
      'Lộ lỗ rách (non-manifold), đảo mặt normals hoặc còn mảnh vụn rời',
      'Pivot trôi giữa không trung (không ở đáy z=0) hoặc sai hướng trục',
      'Gãy/xẹp khớp vai hông khi đưa lên Mixamo Auto-Rig',
    ],
    needsLogInput: false,
  },
  'blender-bpy': {
    id: 'blender-bpy',
    shortLabel: 'Script Blender (.py)',
    title: 'Debug & Vá Script Python bpy Cho Blender 4.2+ / Google Colab',
    badge: 'Headless Traceback Fix',
    description:
      'Tự động bắt lỗi Blender 4.x API breaking changes (Principled BSDF Subsurface/Emission, Mesh use_auto_smooth, X11 display crash trên Colab).',
    symptoms: [
      'AttributeError / KeyError API Blender 4.2 (Principled BSDF hoặc auto_smooth)',
      'Lỗi `Unable to open a display` hoặc crash OpenGL trên Colab headless',
      'File `.glb` xuất ra trống trơn (chưa apply transform / quên deselect)',
      'Texture / UV sau khi Smart Project bị méo hoặc bake đen sì (ray distance)',
      'Viền Freestyle / Solidify DST bị gãy hoặc lộn mặt ra ngoài',
    ],
    needsLogInput: true,
    logPlaceholder:
      'Dán dòng báo lỗi Traceback hoặc console log từ Google Colab / Blender Terminal vào đây...',
  },
  'engine-lookdev': {
    id: 'engine-lookdev',
    shortLabel: 'Engine (Godot/Unity)',
    title: 'Sửa Lỗi LookDev, Ánh Sáng, Scale & Hiệu Năng Trong Godot 4 / Unity URP',
    badge: 'LookDev & Shader Debug',
    description:
      'Xử lý các ca đưa asset từ Blender/Web vào engine bị tối om, lộn Normal Map OpenGL vs DirectX, Z-fighting 2.5D hoặc tụt FPS.',
    symptoms: [
      'Vào Engine vật liệu tối thui hoặc bóng loáng bất thường (sRGB vs Linear Roughness)',
      'Normal Map bị lõm ngược chiều sáng (nhầm chuẩn DirectX vs OpenGL)',
      'Import vào bị tí hon (0.01x) hoặc nằm ngửa 90 độ sai trục',
      'Sprite 2.5D DST bị nhấp nháy thứ tự Z-sorting hoặc bóng đổ sai',
      'Bật VFX / Shader lên là tụt FPS hoặc overdraw quá nặng',
    ],
    needsLogInput: true,
    logPlaceholder:
      'Dán thông số Scene / Shader error / Engine warning (VD: Godot 4 Forward+ cảnh tối khi đặt DirectionalLight3D)...',
  },
};

export function buildAssetCriticPrompt(input: {
  prompt: PromptItem;
  values: Record<string, string>;
  category: CriticDefectCategory;
  selectedSymptoms: readonly string[];
  userNote: string;
  errorLog?: string;
  styleDna?: ProjectStyleDna | null;
}): {
  title: string;
  criticPrompt: string;
  estimatedTokens: number;
} {
  const { prompt, values, category, selectedSymptoms, userNote, errorLog, styleDna } =
    input;
  const profile = CRITIC_DEFECT_PROFILES[category];
  const dnaBlock = formatProjectStyleDnaBlock(styleDna);

  const resolvedVars = Object.create(null) as Record<string, string>;
  for (const v of prompt.variables) {
    const candidate = values[v.key];
    resolvedVars[v.key] =
      typeof candidate === 'string' && candidate.trim().length > 0
        ? candidate.trim()
        : v.defaultValue;
  }

  const contextSummary = prompt.variables
    .map((v) => `- ${v.label} (\`${v.key}\`): ${resolvedVars[v.key]}`)
    .join('\n');

  const compiledExcerpt = compilePrompt(prompt.content, resolvedVars).slice(
    0,
    550
  );

  const symptomsList =
    selectedSymptoms.length > 0
      ? selectedSymptoms.map((s) => `- [x] ${s}`).join('\n')
      : '- [ ] (Người dùng chưa tick triệu chứng cụ thể — hãy chẩn đoán tổng thể theo ghi chú bên dưới)';

  const cleanNote =
    userNote.trim() ||
    'Kết quả sinh ra chưa đạt chất lượng mong muốn để đưa thẳng vào game. Hãy phân tích nguyên nhân gốc rễ và đưa phương án sửa chuẩn xác ngay.';

  const lines: string[] = [
    '<role>Bạn là Principal Technical Artist & AI Asset QA Debugger. Nhiệm vụ của bạn là chẩn đoán chính xác lỗi của asset hiện tại và xuất ra BẢN VÁ THỰC THI NGAY (KHÔNG yêu cầu AI local hay phần mềm trả phí).</role>',
    '',
    `<defect_category id="${profile.id}">${profile.title}</defect_category>`,
    '',
    '<original_task_context>',
    `- Prompt gốc (${prompt.id}): ${prompt.title}`,
    contextSummary ? `- Biến số đang dùng:\n${contextSummary}` : '- Prompt không có biến rời.',
    `- Trích đoạn bối cảnh đã biên dịch:\n${compiledExcerpt}...`,
    '</original_task_context>',
  ];

  if (dnaBlock) {
    lines.push('', dnaBlock);
  }

  lines.push(
    '',
    '<observed_symptoms>',
    symptomsList,
    `- Mô tả thêm từ người dùng: ${cleanNote}`
  );

  if (errorLog && errorLog.trim().length > 0) {
    lines.push(
      '',
      '<error_or_console_log>',
      errorLog.trim(),
      '</error_or_console_log>'
    );
  }

  lines.push('</observed_symptoms>', '', '<repair_deliverables>');

  if (category === 'image-2d') {
    lines.push(
      '1. **Chẩn đoán 1 dòng (Root Cause):** Giải thích rõ vì sao công cụ Web AI (Leonardo/Midjourney/Recraft) bị lệch.',
      '2. **Delta Fixed Prompt + Negative Prompt mới:** Viết lại prompt tiếng Anh đã vá triệt để lỗi, sẵn sàng dán chạy lại hoặc dùng Inpaint/Vary Region.',
      '3. **Mẹo cứu ảnh nhanh trên Photopea Web (0đ):** 3 bước cắt/vá trực tiếp nếu không muốn tốn credit gen lại ảnh mới.'
    );
  } else if (category === 'mesh-3d') {
    lines.push(
      '1. **Đánh giá lỗi Hình học & PBR:** Chỉ rõ phần lỗi từ Meshy / Tripo / Hunyuan3D Cloud Space.',
      '2. **Script Python Blender Cloud (`repair_mesh_asset.py`) ĐẦY ĐỦ:** Tự động dọn mảnh vụn, Recalculate Normals, Decimate về ngân sách tris, đặt Origin đáy `z=0`, giới hạn `Roughness >= 0.28` chống nhựa bóng, và export `.glb` sạch.',
      '3. **Cách chỉnh lại ảnh/tham số web (nếu cần gen lại):** Nút nào cần bật/tắt để lần sau không dính lưới nữa.'
    );
  } else if (category === 'blender-bpy') {
    lines.push(
      '1. **Nguyên nhân Traceback & Lỗi API Blender 4.2+:** Chỉ rõ dòng code sai hoặc conflict Headless OpenGL trên Cloud.',
      '2. **Toàn bộ đoạn Code / Script `.py` ĐÃ VÁ HOÀN CHỈNH (không cắt xén `...`):** Chạy được ngay qua `blender --background --python ...` trên Google Colab CPU/Free.',
      '3. **Lệnh CLI kiểm tra nhanh:** 1 lệnh ngắn xác nhận `.glb`/`.png` xuất ra không rỗng.'
    );
  } else {
    lines.push(
      '1. **Bắt bệnh LookDev / Shader / Import:** Đối chiếu rõ OpenGL vs DirectX Normal, sRGB vs Linear, Meter Scale `1.0`, hoặc chi phí Shader Overdraw.',
      '2. **Thông số chỉnh từng nút trong Engine + Code vá (.gdshader / GDScript / HLSL C# nếu liên quan):** Copy dán dùng ngay.',
      '3. **Checklist Nghiệm Thu 30 giây:** Test dưới ánh sáng tối hầm ngục / trại lửa DST xem asset đã đọc rõ chưa.'
    );
  }

  lines.push(
    '</repair_deliverables>',
    '',
    '<constraints>',
    '- KHÔNG yêu cầu cài AI local (ComfyUI, Ollama) hay GPU đắt tiền.',
    '- Mọi lời khuyên kỹ thuật phải giải thích đơn giản bằng tiếng Việt kèm giá trị số cụ thể để người không chuyên vẫn làm theo được ngay.',
    '- Tuân thủ tuyệt đối `<project_style_dna>` nếu có ở trên.',
    '</constraints>'
  );

  const criticPrompt = lines.join('\n');
  return {
    title: profile.title,
    criticPrompt,
    estimatedTokens: estimateTokens(criticPrompt),
  };
}
