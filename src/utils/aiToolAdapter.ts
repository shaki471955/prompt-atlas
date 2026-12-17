import type {
  AiToolTarget,
  AspectRatioPreset,
  PromptItem,
} from '../types/prompt';

export interface AiToolProfile {
  id: AiToolTarget;
  name: string;
  shortLabel: string;
  badge: string;
  description: string;
}

export interface AspectRatioSpec {
  id: AspectRatioPreset;
  label: string;
  fluxResolution: string;
  midjourneyFlag: string;
}

export interface AiToolAdaptedResult {
  tool: AiToolProfile;
  aspectRatio: AspectRatioSpec;
  vibeDetected: string;
  positivePrompt: string;
  negativePrompt: string;
  technicalPreset: string;
  fullCopyText: string;
}

export const AI_TOOL_PROFILES: Record<AiToolTarget, AiToolProfile> = {
  'comfyui-flux': {
    id: 'comfyui-flux',
    name: 'ComfyUI / Flux.1 Dev',
    shortLabel: 'ComfyUI / Flux',
    badge: 'Miễn phí Local / Colab · Kiểm soát IP-Adapter',
    description:
      'Tách riêng Positive Prompt, Negative Prompt, độ phân giải khuyến nghị, Steps/CFG và gợi ý ControlNet/IP-Adapter.',
  },
  midjourney: {
    id: 'midjourney',
    name: 'Midjourney v6.1',
    shortLabel: 'Midjourney',
    badge: '/imagine Ready · --ar & --sref',
    description:
      'Xuất dòng lệnh /imagine prompt chuẩn cú pháp Midjourney v6.1 kèm --ar, --stylize, --no và hướng dẫn khóa style --sref.',
  },
  'hunyuan3d-trellis': {
    id: 'hunyuan3d-trellis',
    name: 'Hunyuan3D / TRELLIS',
    shortLabel: 'Hunyuan3D / TRELLIS',
    badge: 'Image-to-3D 0đ · Chuẩn Unlit Seed',
    description:
      'Sinh 2D Concept Seed ánh sáng trung tính không bóng gắt (Unlit Neutral) tối ưu dựng mesh 3D + Preset sạch hóa hậu kỳ Blender.',
  },
};

export const ASPECT_RATIO_PRESETS: AspectRatioSpec[] = [
  {
    id: '1:1',
    label: '1:1 Vuông (Asset / Icon / Character)',
    fluxResolution: '1024 x 1024 px',
    midjourneyFlag: '--ar 1:1',
  },
  {
    id: '16:9',
    label: '16:9 Ngang (Key Art / Diorama / Scene)',
    fluxResolution: '1344 x 768 px',
    midjourneyFlag: '--ar 16:9',
  },
  {
    id: '4:5',
    label: '4:5 Dọc (Social / Portrait / Hero Card)',
    fluxResolution: '896 x 1152 px',
    midjourneyFlag: '--ar 4:5',
  },
  {
    id: '3:2',
    label: '3:2 Turnaround (Sheet / Props / Print)',
    fluxResolution: '1216 x 832 px',
    midjourneyFlag: '--ar 3:2',
  },
];

interface VibePreset {
  id: string;
  label: string;
  styleTokens: string;
  lightingTokens: string;
  negativeTokens: string;
  stylizeWeight: number;
}

const VIBE_PRESETS: VibePreset[] = [
  {
    id: 'diablo-poe2',
    label: 'Dark Fantasy Grimdark (Diablo IV / PoE 2)',
    styleTokens:
      'dark fantasy grimdark isometric ARPG game concept art, weathered blackened steel armor with worn leather straps, tarnished bronze runes, gritty realistic PBR materials',
    lightingTokens:
      'overcast ash-grey atmospheric depth, subtle cold slate rim-light isolating foreground silhouette, muted earthy ground values with restrained glowing rune focal point',
    negativeTokens:
      'cartoonish anime eyes, neon rainbow glow, overly bright saturated plastic, clean sci-fi polish, text watermark, blurry limbs, extra fingers',
    stylizeWeight: 220,
  },
  {
    id: 'dont-starve',
    label: "2.5D Hand-Drawn Gothic Ink (Don't Starve)",
    styleTokens:
      '2.5D Tim Burton gothic whimsical survival game art, shaky hand-drawn charcoal dry-ink linework, cross-hatched shading, muted parchment sepia and soot-charcoal color wash',
    lightingTokens:
      'warm campfire amber rim contrast against moody ink shadow, paper grain texture overlay, eccentric elongated silhouette',
    negativeTokens:
      'smooth 3D glossy PBR render, straight sterile vector shapes, photorealistic photography, neon cyberpunk, text UI, watermark',
    stylizeWeight: 180,
  },
  {
    id: 'hades-bold-ink',
    label: 'Stylized Mythic Bold Ink (Hades / Supergiant)',
    styleTokens:
      'stylized mythic isometric action game illustration, sharp angular silhouette, bold pure-black graphic ink shadows, jewel-toned chiaroscuro highlights, painterly crisp brushwork',
    lightingTokens:
      'high-contrast dramatic warm rim-light and jewel cyan bounce light, crisp readable silhouette against darker floor plane',
    negativeTokens:
      'muddy desaturated realism, soft blurred edges, noisy photo grain, cluttered background, watermark, anatomy defects',
    stylizeWeight: 250,
  },
  {
    id: 'stylized-anime',
    label: 'Stylized Anime / Ghibli Cel-Shaded',
    styleTokens:
      'stylized anime cel-shaded game character concept art, clean crisp lineweight, expressive silhouette, vibrant hand-painted color harmony, clean layered outfit shapes',
    lightingTokens:
      'clean 2-step cel shadow banding, soft warm sunlight bounce, luminous sky atmosphere',
    negativeTokens:
      'muddy dark grimdark grit, photorealistic pores, messy sketchy noise, extra limbs, distorted face symmetry, watermark',
    stylizeWeight: 200,
  },
  {
    id: 'cyberpunk-scifi',
    label: 'Cyberpunk / Hard-Surface Industrial Sci-Fi',
    styleTokens:
      'hard-surface industrial sci-fi concept design, brushed anodized alloy, weathered yellow ABS polymer panels, exposed hydraulic conduits and micro-scratched painted steel',
    lightingTokens:
      'controlled cyan-amber tactical rim lighting, wet asphalt specular reflections, clean mechanical bevel readability',
    negativeTokens:
      'medieval rust fantasy, melted asymmetrical greebles, unreadable chaotic wires, blurry soft focus, watermark, distorted text',
    stylizeWeight: 190,
  },
  {
    id: 'graphic-brand-print',
    label: 'Graphic Design / Editorial Packaging & Grid',
    styleTokens:
      'Swiss minimalist studio graphic art direction, crisp typographic hierarchy discipline, tactile uncoated paper stock texture, balanced negative space and disciplined 60/30/10 palette',
    lightingTokens:
      'clean overhead softbox studio product photography lighting, natural micro-shadow, razor-sharp geometric edges',
    negativeTokens:
      'garbled pseudo-text gibberish, cheap clipart gradients, messy background clutter, distorted packaging creases, low-res JPEG artifacts',
    stylizeWeight: 120,
  },
  {
    id: 'blender-3d-asset',
    label: 'Game-Ready 3D Asset & Sculpt / PBR Sheet',
    styleTokens:
      'game-ready 3D hero asset turnaround presentation, clean sculpted form language, crisp edge wear and stylized PBR surface separation, watertight modular geometry silhouette',
    lightingTokens:
      'neutral 3-point studio lookdev lighting on mid-grey backdrop, subtle rim separation highlighting silhouette contours',
    negativeTokens:
      'extreme harsh pitch-black cast shadows, lens flare obscuring details, floating disconnected parts, messy sketch scribbles, watermark',
    stylizeWeight: 100,
  },
  {
    id: 'studio-editorial',
    label: 'Studio Concept & Editorial Visual',
    styleTokens:
      'high-craft studio art direction, crisp focal hierarchy, authentic tactile surface materials, deliberate composition with strong silhouette clarity',
    lightingTokens:
      'balanced key and subtle cool-warm rim lighting, natural atmospheric separation',
    negativeTokens:
      'generic glossy AI plastic skin, oversaturated neon purple-blue glow, cluttered noise, deformed anatomy, blurry text artifacts',
    stylizeWeight: 160,
  },
];

export function detectVisualVibe(
  prompt: PromptItem,
  values: Record<string, string>
): VibePreset {
  const joined = [
    prompt.id,
    prompt.title,
    prompt.summary,
    prompt.tags.join(' '),
    ...Object.values(values),
  ]
    .join(' ')
    .toLowerCase();

  if (/(diablo|poe2|poe 2|grimdark|necromancer|catacomb|crypt)/.test(joined)) {
    return VIBE_PRESETS[0];
  }
  if (/(dst|dont-starve|don't starve|parchment|line boil|victoria)/.test(joined)) {
    return VIBE_PRESETS[1];
  }
  if (/(hades|supergiant|bold-ink|darkest-dungeon)/.test(joined)) {
    return VIBE_PRESETS[2];
  }
  if (/(anime|genshin|ghibli|cel-shaded|chibi)/.test(joined)) {
    return VIBE_PRESETS[3];
  }
  if (/(cyberpunk|sci-fi|scifi|hardsurface|hard-surface|mech)/.test(joined)) {
    return VIBE_PRESETS[4];
  }
  if (/(graphic|logo|brand|wordmark|cmyk|packaging|poster|social-media|editorial)/.test(joined)) {
    return VIBE_PRESETS[5];
  }
  if (
    prompt.category === 'Game & 3D Art' ||
    /(blender|3d|hunyuan|trellis|retopo|sculpt|armor|dungeon|weapon|prop)/.test(joined)
  ) {
    return VIBE_PRESETS[6];
  }
  return VIBE_PRESETS[7];
}

function summarizeSubjectContext(
  prompt: PromptItem,
  values: Record<string, string>
): string {
  const pieces = prompt.variables
    .map((v) => {
      const candidate = values[v.key];
      const val = typeof candidate === 'string' && candidate.trim() ? candidate.trim() : v.defaultValue.trim();
      return val;
    })
    .filter(Boolean);

  if (pieces.length === 0) {
    return prompt.title;
  }
  return pieces.join(' | ');
}

export function adaptPromptForAiTool(
  prompt: PromptItem,
  values: Record<string, string>,
  tool: AiToolTarget,
  aspectRatioId: AspectRatioPreset = '1:1'
): AiToolAdaptedResult {
  const toolProfile = AI_TOOL_PROFILES[tool];
  const aspectRatio =
    ASPECT_RATIO_PRESETS.find((r) => r.id === aspectRatioId) ?? ASPECT_RATIO_PRESETS[0];
  const vibe = detectVisualVibe(prompt, values);
  const subjectBrief = summarizeSubjectContext(prompt, values);

  if (tool === 'comfyui-flux') {
    const positivePrompt = [
      `Concept subject focus (translate crisp details cleanly): ${subjectBrief}`,
      vibe.styleTokens,
      vibe.lightingTokens,
      'ultra-clean readable silhouette, disciplined color hierarchy, no embedded watermark or gibberish text',
    ].join(', ');

    const negativePrompt = vibe.negativeTokens;
    const technicalPreset = [
      `Model: Flux.1 Dev (fp8/NF4 cho 8GB VRAM) hoặc SDXL + IP-Adapter Style Lock`,
      `Resolution: ${aspectRatio.fluxResolution} (${aspectRatio.id})`,
      `Sampler & Steps: Euler / DPM++ 2M · 24–28 steps · Flux Guidance 3.2 (SDXL CFG 5.5–6.5)`,
      `Consistency Tip: Nối IP-Adapter (Weight 0.65) từ ảnh Key Bible đầu tiên + Canny/Depth ControlNet nhẹ 0.45 khi tạo hàng loạt prop/biến thể`,
    ].join('\n');

    const fullCopyText = [
      `=== COMFYUI / FLUX.1 PROMPT PACK (${vibe.label}) ===`,
      '',
      '[POSITIVE PROMPT]',
      positivePrompt,
      '',
      '[NEGATIVE PROMPT (dùng cho SDXL / Guidance)]',
      negativePrompt,
      '',
      '[NODE & SAMPLER PRESET]',
      technicalPreset,
    ].join('\n');

    return {
      tool: toolProfile,
      aspectRatio,
      vibeDetected: vibe.label,
      positivePrompt,
      negativePrompt,
      technicalPreset,
      fullCopyText,
    };
  }

  if (tool === 'midjourney') {
    const cleanSubject = subjectBrief.replace(/--/g, '—').replace(/\s+/g, ' ').trim();
    const corePrompt = `${cleanSubject}, ${vibe.styleTokens}, ${vibe.lightingTokens}`;
    const negativeClean = vibe.negativeTokens
      .split(',')
      .map((s) => s.trim())
      .slice(0, 6)
      .join(', ');

    const positivePrompt = `/imagine prompt: ${corePrompt} ${aspectRatio.midjourneyFlag} --v 6.1 --stylize ${vibe.stylizeWeight} --no ${negativeClean}`;
    const negativePrompt = `--no ${negativeClean}`;
    const technicalPreset = [
      `Version & Aspect: Midjourney v6.1 · ${aspectRatio.midjourneyFlag} · --stylize ${vibe.stylizeWeight}`,
      `Style & Character Lock: Sau khi chọn được 1 ảnh gốc ưng ý, thêm --sref <URL_ANH_BIBLE> --sw 250 để giữ 100% cùng nét vẽ/bảng màu giữa mọi asset`,
      `Orthographic / Turnaround Tip: Thêm cụm "orthographic front and side turnaround sheet, neutral flat background" trước ${aspectRatio.midjourneyFlag} khi vẽ giáp hoặc vũ khí`,
    ].join('\n');

    const fullCopyText = [
      `=== MIDJOURNEY v6.1 COMMAND (${vibe.label}) ===`,
      '',
      positivePrompt,
      '',
      '[CONSISTENCY WORKFLOW]',
      technicalPreset,
    ].join('\n');

    return {
      tool: toolProfile,
      aspectRatio,
      vibeDetected: vibe.label,
      positivePrompt,
      negativePrompt,
      technicalPreset,
      fullCopyText,
    };
  }

  // hunyuan3d-trellis
  const positivePrompt = [
    `Isolated single 3D hero asset concept seed of (${subjectBrief})`,
    `${vibe.styleTokens}`,
    'front-facing three-quarter or orthographic T-pose/A-pose hero framing, centered full object inside frame margins',
    'even neutral diffuse studio lighting, unlit soft albedo clarity, solid flat mid-grey #808080 seamless background',
    'watertight solid silhouette with clear part separation for armor plates, straps, and trim',
  ].join(', ');

  const negativePrompt = `${vibe.negativeTokens}, cast ground shadow, dramatic pitch-black vignette, busy background props, cropped edges, depth-of-field bokeh blur, floating detached parts`;

  const technicalPreset = [
    `Step 1 (2D Seed ${aspectRatio.fluxResolution}): Tạo ảnh vật thể đơn lẻ nền xám phẳng #808080, KHÔNG bóng đổ gắt để AI không nặn bóng đen thành cục lồi trên mesh`,
    `Step 2 (Hunyuan3D-2 / TRELLIS.2 Space 0đ): Remove Background ON · Guidance 5.5 · Inference Steps 30–50 · Texture Resolution 1024–2048px · Xuất .GLB`,
    `Step 3 (Blender Post-Cleanup): Import GLB → Merge by Distance (0.0005m) → Recalculate Normals → Voxel Remesh / Quad Retopo → Smart UV Pack Margin 0.02 → Bake Albedo/Normal/Roughness về mesh Low-Poly`,
  ].join('\n');

  const fullCopyText = [
    `=== HUNYUAN3D-2 / TRELLIS IMAGE-TO-3D PIPELINE (${vibe.label}) ===`,
    '',
    '[1. UNLIT 2D CONCEPT SEED PROMPT (Dán vào Flux/ComfyUI/MJ trước)]',
    positivePrompt,
    '',
    '[2. NEGATIVE CONSTRAINTS (Tránh hỏng hình khối 3D)]',
    negativePrompt,
    '',
    '[3. HUNYUAN3D / TRELLIS + BLENDER CLEANUP PRESET]',
    technicalPreset,
  ].join('\n');

  return {
    tool: toolProfile,
    aspectRatio,
    vibeDetected: vibe.label,
    positivePrompt,
    negativePrompt,
    technicalPreset,
    fullCopyText,
  };
}
