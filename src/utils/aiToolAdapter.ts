import type {
  AiToolTarget,
  AspectRatioPreset,
  ProductionTrack,
  ProjectStyleDna,
  PromptItem,
} from '../types/prompt';

export interface AiToolProfile {
  id: AiToolTarget;
  name: string;
  shortLabel: string;
  track: ProductionTrack;
  trackLabel: string;
  badge: string;
  description: string;
}

export interface AspectRatioSpec {
  id: AspectRatioPreset;
  label: string;
  canvasResolution: string;
  midjourneyFlag: string;
  ratioTuple: [number, number];
}

export interface AiToolAdaptedResult {
  tool: AiToolProfile;
  aspectRatio: AspectRatioSpec;
  vibeDetected: string;
  positivePrompt: string;
  negativePrompt: string;
  technicalPreset: string;
  fullCopyText: string;
  blenderScript?: string;
  scriptFilename?: string;
}

export const AI_TOOL_PROFILES: Record<AiToolTarget, AiToolProfile> = {
  'blender-cloud-bpy': {
    id: 'blender-cloud-bpy',
    name: 'Blender Cloud / Colab (bpy .py)',
    shortLabel: 'Blender Cloud (.py)',
    track: 'free-cloud-code',
    trackLabel: 'Trường phái 1 · Free/Cloud Code',
    badge: 'Trường phái 1 · Zero Local GPU · Xuất .py Headless',
    description:
      'Sinh script Blender 4.2+ Python (bpy) chạy headless trên Google Colab / Blender Cloud để dựng mesh, Freestyle ink outline, bake & xuất GLB/PNG không cần GPU tại máy.',
  },
  'leonardo-web': {
    id: 'leonardo-web',
    name: 'Leonardo.ai Web',
    shortLabel: 'Leonardo.ai',
    track: 'external-web-plugins',
    trackLabel: 'Trường phái 2 · Plugin Web Ngoài',
    badge: 'Trường phái 2 · Concept Sạch Nền & Orthographic Sheet',
    description:
      'Tối ưu prompt Phoenix / Concept Art & Negative Prompt chuẩn chỉnh trên Leonardo.ai Web để tạo concept A-pose tách nền sạch trước khi dựng 3D.',
  },
  'meshy-tripo-web': {
    id: 'meshy-tripo-web',
    name: 'Meshy.ai / Tripo3D Web',
    shortLabel: 'Meshy / Tripo 3D',
    track: 'external-web-plugins',
    trackLabel: 'Trường phái 2 · Plugin Web Ngoài',
    badge: 'Trường phái 2 · Image-to-3D + Quad Remesh & Auto-Rig',
    description:
      'Chuẩn hóa ảnh Unlit seed, tham số Quad Remesh (5k–15k tris), Auto-Rig & hậu kỳ tránh dính vũ khí/bệt màu nhựa trên Meshy.ai & Tripo3D Web.',
  },
  midjourney: {
    id: 'midjourney',
    name: 'Midjourney Web',
    shortLabel: 'Midjourney',
    track: 'external-web-plugins',
    trackLabel: 'Trường phái 2 · Plugin Web Ngoài',
    badge: 'Trường phái 2 · /imagine Ready · --ar & --sref',
    description:
      'Xuất dòng lệnh /imagine prompt chuẩn Midjourney Web v6.1 kèm --ar, --stylize, --no và chiến lược khóa style đồng bộ với --sref.',
  },
  'hunyuan3d-space': {
    id: 'hunyuan3d-space',
    name: 'Hunyuan3D Cloud Space',
    shortLabel: 'Hunyuan3D Space',
    track: 'external-web-plugins',
    trackLabel: 'Trường phái 2 · Plugin Web Ngoài',
    badge: 'Trường phái 2 · Zero-Cost HF Cloud 3D + Blender QC',
    description:
      'Pipeline 0đ trên HuggingFace Hunyuan3D Cloud Space + bước chuẩn hóa ảnh nền phẳng #808080 và script Blender Cloud dọn lưới về dưới 5k tris.',
  },
};

export const ASPECT_RATIO_PRESETS: AspectRatioSpec[] = [
  {
    id: '1:1',
    label: '1:1 Vuông (Asset / Icon / Character)',
    canvasResolution: '1024 x 1024 px',
    midjourneyFlag: '--ar 1:1',
    ratioTuple: [1024, 1024],
  },
  {
    id: '16:9',
    label: '16:9 Ngang (Key Art / Diorama / Scene)',
    canvasResolution: '1344 x 768 px',
    midjourneyFlag: '--ar 16:9',
    ratioTuple: [1344, 768],
  },
  {
    id: '4:5',
    label: '4:5 Dọc (Social / Portrait / Hero Card)',
    canvasResolution: '896 x 1152 px',
    midjourneyFlag: '--ar 4:5',
    ratioTuple: [896, 1152],
  },
  {
    id: '3:2',
    label: '3:2 Turnaround (Sheet / Props / Print)',
    canvasResolution: '1216 x 832 px',
    midjourneyFlag: '--ar 3:2',
    ratioTuple: [1216, 832],
  },
];

interface VibePreset {
  id: 'diablo4' | 'poe2' | 'dont-starve' | 'hades-bold-ink' | 'stylized-anime' | 'cyberpunk-scifi' | 'graphic-brand-print' | 'blender-3d-asset' | 'studio-editorial';
  label: string;
  styleTokens: string;
  lightingTokens: string;
  negativeTokens: string;
  stylizeWeight: number;
  baseColorHex: string;
  accentColorHex: string;
  roughnessDefault: number;
  metallicDefault: number;
  useFreestyleInk: boolean;
}

const VIBE_PRESETS: VibePreset[] = [
  {
    id: 'diablo4',
    label: 'Dark Fantasy Gothic (Diablo IV)',
    styleTokens:
      'Diablo IV dark gothic cathedral ARPG aesthetic, weathered blackened bone-steel armor, dried blood iron patina, worn leather straps, cracked basalt stone silhouette',
    lightingTokens:
      'bleak cold cathedral ash overcast light contrasting against warm dying amber hearth rim-light, grounded grimdark atmosphere',
    negativeTokens:
      'bright anime eyes, neon cyan/pink glow, glossy plastic shaders, sci-fi chrome, cheerful saturation, watermark, cropped limbs, extra fingers',
    stylizeWeight: 225,
    baseColorHex: '#2A2524',
    accentColorHex: '#B93822',
    roughnessDefault: 0.72,
    metallicDefault: 0.35,
    useFreestyleInk: false,
  },
  {
    id: 'poe2',
    label: 'Baroque Vaal Dark Fantasy (PoE 2)',
    styleTokens:
      'Path of Exile 2 dark baroque Vaal & Oriath grim fantasy art, oxidized verdigris bronze filigree, chipped obsidian carving, crimson skill gem inlays, gritty visceral detail',
    lightingTokens:
      'claustrophobic torchlit chiaroscuro rim-light biting wet stone surfaces, high micro-roughness specular breakups tuned for isometric combat clarity',
    negativeTokens:
      'clean sterile cartoon surfaces, flat plastic metal, glowing neon cyberpunk, modern concrete, anime chibi face, watermark, extra digits',
    stylizeWeight: 240,
    baseColorHex: '#23201E',
    accentColorHex: '#C2934B',
    roughnessDefault: 0.56,
    metallicDefault: 0.72,
    useFreestyleInk: false,
  },
  {
    id: 'dont-starve',
    label: "2.5D Hand-Drawn Charcoal Ink (Don't Starve Together)",
    styleTokens:
      '2.5D Don\'t Starve Together Klei gothic whimsical survival game art, shaky dip-pen charcoal crosshatching #18181A, eccentric asymmetric silhouette, warm sepia parchment grain #D9C7A3',
    lightingTokens:
      'flat cel-parchment value bands with warm campfire amber rim accent and rough ink hatch shadow, 2.5D upright billboard presentation',
    negativeTokens:
      'smooth 3D glossy PBR render, straight vector CAD geometry, photorealistic lighting, neon sci-fi glow, text UI frames, watermark',
    stylizeWeight: 185,
    baseColorHex: '#D9C7A3',
    accentColorHex: '#D4762C',
    roughnessDefault: 0.92,
    metallicDefault: 0.0,
    useFreestyleInk: true,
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
    baseColorHex: '#1D1829',
    accentColorHex: '#2ED3C6',
    roughnessDefault: 0.78,
    metallicDefault: 0.2,
    useFreestyleInk: true,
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
    baseColorHex: '#4F77AA',
    accentColorHex: '#F3B65B',
    roughnessDefault: 0.85,
    metallicDefault: 0.05,
    useFreestyleInk: true,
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
    baseColorHex: '#2B313C',
    accentColorHex: '#38BDF8',
    roughnessDefault: 0.35,
    metallicDefault: 0.85,
    useFreestyleInk: false,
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
    baseColorHex: '#EAE5DA',
    accentColorHex: '#D97706',
    roughnessDefault: 0.8,
    metallicDefault: 0.0,
    useFreestyleInk: false,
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
    baseColorHex: '#505662',
    accentColorHex: '#F59E0B',
    roughnessDefault: 0.55,
    metallicDefault: 0.4,
    useFreestyleInk: false,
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
    baseColorHex: '#3A4150',
    accentColorHex: '#F59E0B',
    roughnessDefault: 0.65,
    metallicDefault: 0.2,
    useFreestyleInk: false,
  },
];

function matchBigThreeVibe(text: string): VibePreset | null {
  const lower = text.toLowerCase();
  const isDst = /(dst|dont-starve|don't starve|klei|line boil|parchment|charcoal ink)/.test(
    lower
  );
  if (isDst) {
    return VIBE_PRESETS[2];
  }

  const hasPoe2 = /(poe2|poe 2|path of exile|vaal|wraeclast|oriath|skill tree)/.test(
    lower
  );
  const hasDiablo = /(diablo|sanctuary|cathedral crypt|gothic crypt|necromancer|butcher|brimstone)/.test(
    lower
  );

  if (hasPoe2 && !hasDiablo) {
    return VIBE_PRESETS[1];
  }
  if (hasDiablo && !hasPoe2) {
    return VIBE_PRESETS[0];
  }
  if (hasPoe2 && hasDiablo) {
    return lower.indexOf('poe') >= 0 &&
      lower.indexOf('poe') < Math.max(lower.indexOf('diablo'), 0)
      ? VIBE_PRESETS[1]
      : VIBE_PRESETS[0];
  }
  return null;
}

export function detectVisualVibe(
  prompt: PromptItem,
  values: Record<string, string>,
  styleDna?: ProjectStyleDna | null
): VibePreset {
  if (styleDna?.enabled && styleDna.vibeFocus !== 'Multi-Vibe') {
    if (styleDna.vibeFocus === 'DST') return VIBE_PRESETS[2];
    if (styleDna.vibeFocus === 'PoE 2') return VIBE_PRESETS[1];
    if (styleDna.vibeFocus === 'Diablo IV') return VIBE_PRESETS[0];
  }

  const userValuesText = Object.values(values).join(' ');
  const userOverrideVibe = matchBigThreeVibe(userValuesText);
  if (userOverrideVibe) {
    return userOverrideVibe;
  }

  const joined = [
    prompt.id,
    prompt.title,
    prompt.summary,
    prompt.tags.join(' '),
    userValuesText,
  ]
    .join(' ')
    .toLowerCase();

  const metaVibe = matchBigThreeVibe(joined);
  if (metaVibe) {
    return metaVibe;
  }

  if (/(hades|supergiant|bold-ink|darkest-dungeon)/.test(joined)) {
    return VIBE_PRESETS[3];
  }
  if (/(anime|genshin|ghibli|cel-shaded|chibi)/.test(joined)) {
    return VIBE_PRESETS[4];
  }
  if (/(cyberpunk|sci-fi|scifi|hardsurface|hard-surface|mech)/.test(joined)) {
    return VIBE_PRESETS[5];
  }
  if (
    /(graphic|logo|brand|wordmark|cmyk|packaging|poster|social-media|editorial)/.test(
      joined
    )
  ) {
    return VIBE_PRESETS[6];
  }
  if (
    prompt.category === 'Game & 3D Art' ||
    /(blender|3d|hunyuan|tripo|meshy|retopo|sculpt|armor|dungeon|weapon|prop|bpy)/.test(
      joined
    )
  ) {
    return VIBE_PRESETS[7];
  }
  return VIBE_PRESETS[8];
}

function summarizeSubjectContext(
  prompt: PromptItem,
  values: Record<string, string>
): string {
  const pieces = prompt.variables
    .map((v) => {
      const candidate = values[v.key];
      const val =
        typeof candidate === 'string' && candidate.trim()
          ? candidate.trim()
          : v.defaultValue.trim();
      return val;
    })
    .filter(Boolean);

  if (pieces.length === 0) {
    return prompt.title;
  }
  return pieces.join(' | ');
}

function sanitizeFilenameSlug(id: string): string {
  return (
    id
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'promptatlas_asset'
  );
}

function hexToRgbFloatLiteral(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return `(${r.toFixed(3)}, ${g.toFixed(3)}, ${b.toFixed(3)}, 1.0)`;
}

function buildBlenderCloudPythonScript(
  prompt: PromptItem,
  vibe: VibePreset,
  aspectRatio: AspectRatioSpec,
  subjectBrief: string,
  slug: string,
  styleDna?: ProjectStyleDna | null
): string {
  const baseRgba = hexToRgbFloatLiteral(vibe.baseColorHex);
  const accentRgba = hexToRgbFloatLiteral(vibe.accentColorHex);
  const [resW, resH] = aspectRatio.ratioTuple;
  const safeBrief = subjectBrief.replace(/\\/g, '/').replace(/"/g, "'").slice(0, 140);
  const isDst = vibe.id === 'dont-starve';
  const isPoe2 = vibe.id === 'poe2';
  const dnaHeaderLine = styleDna?.enabled
    ? `\nProject Style DNA : ${styleDna.projectName} | Engine: ${styleDna.targetEngine} | Palette: ${styleDna.paletteHex}`
    : '';

  return `#!/usr/bin/env python3
"""
PromptAtlas v4.2 — Trường phái 1: Headless Blender Cloud / Colab Generator
Prompt ID  : ${prompt.id}
Vibe Style : ${vibe.label}
Asset Spec : ${safeBrief}${dnaHeaderLine}
Run CLI    : blender --background --python ${slug}_blender_cloud.py -- --out ./out/${slug}
Zero local AI GPU required — pure parametric bpy + procedural material + PNG/GLB export.
"""

import argparse
import math
import os
import sys
import bpy


def parse_cli_args():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1 :]
    else:
        argv = []
    parser = argparse.ArgumentParser(description="PromptAtlas Headless Blender Asset Builder")
    parser.add_argument("--out", default="./out/${slug}", help="Output path prefix without extension")
    parser.add_argument("--render", action="store_true", help="Render preview PNG in addition to GLB export")
    return parser.parse_args(argv)


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0
    return scene


def create_material(name: str, rgba, metallic: float, roughness: float, emission_strength: float = 0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bsdf = nodes.get("Principled BSDF")
    if bsdf is not None:
        bsdf.inputs["Base Color"].default_value = rgba
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = roughness
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = rgba
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def add_procedural_hero_asset(scene, base_mat, accent_mat):
    created = []
${
  isDst
    ? `    # DST 2.5D Stylized Asymmetric Plinth + Bowed Obelisk Silhouette
    bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=0.45, depth=2.1, location=(0.0, 0.0, 1.05))
    body = bpy.context.active_object
    body.name = "${slug}_dst_body"
    body.rotation_euler = (math.radians(5.0), math.radians(-8.5), math.radians(12.0))
    body.data.materials.append(base_mat)
    taper = body.modifiers.new(name="AsymmetricBevel", type="BEVEL")
    taper.width = 0.04
    taper.segments = 2
    created.append(body)

    bpy.ops.mesh.primitive_cone_add(vertices=7, radius1=0.62, depth=0.65, location=(0.08, 0.0, 1.95))
    crown = bpy.context.active_object
    crown.name = "${slug}_dst_crown"
    crown.rotation_euler = (math.radians(-7.0), math.radians(11.0), 0.0)
    crown.data.materials.append(accent_mat)
    created.append(crown)`
    : isPoe2
      ? `    # PoE 2 Baroque Stepped Vaal Pedestal + Oxidized Trim Collar
    for idx, (scale_xy, z_pos, height) in enumerate([(0.9, 0.16, 0.32), (0.68, 0.44, 0.24), (0.48, 1.05, 1.0)]):
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, z_pos))
        tier = bpy.context.active_object
        tier.name = f"${slug}_vaal_tier_{idx}"
        tier.scale = (scale_xy, scale_xy, height)
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        bev = tier.modifiers.new(name="VaalChamfer", type="BEVEL")
        bev.width = 0.025
        bev.segments = 2
        tier.data.materials.append(base_mat if idx != 1 else accent_mat)
        created.append(tier)

    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.22, location=(0.0, 0.0, 1.82))
    core = bpy.context.active_object
    core.name = "${slug}_vaal_rune_core"
    core.data.materials.append(accent_mat)
    created.append(core)`
      : `    # Diablo IV / Studio Gothic Chipped Monolith + Heavy Base
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 0.2))
    plinth = bpy.context.active_object
    plinth.name = "${slug}_plinth"
    plinth.scale = (1.1, 1.1, 0.4)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bev_plinth = plinth.modifiers.new(name="StoneWear", type="BEVEL")
    bev_plinth.width = 0.03
    bev_plinth.segments = 2
    plinth.data.materials.append(base_mat)
    created.append(plinth)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 1.25))
    column = bpy.context.active_object
    column.name = "${slug}_gothic_body"
    column.scale = (0.62, 0.62, 1.7)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bev_col = column.modifiers.new(name="EdgeBevel", type="BEVEL")
    bev_col.width = 0.025
    bev_col.segments = 2
    column.data.materials.append(base_mat)
    created.append(column)

    bpy.ops.mesh.primitive_torus_add(major_radius=0.38, minor_radius=0.055, location=(0.0, 0.0, 1.65))
    seal = bpy.context.active_object
    seal.name = "${slug}_accent_seal"
    seal.data.materials.append(accent_mat)
    created.append(seal)`
}

    if ${vibe.useFreestyleInk ? 'True' : 'False'}:
        scene.render.use_freestyle = True
        scene.render.line_thickness = 2.2

    # Ensure ground-zero pivot & Smart UV projection across all generated parts
    bpy.ops.object.select_all(action="DESELECT")
    for obj in created:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = created[0]
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(66.0), island_margin=0.02)
    bpy.ops.object.mode_set(mode="OBJECT")
    return created


def setup_camera_and_lighting(scene):
    cam_data = bpy.data.cameras.new(name="StudioCam")
    cam_data.type = "ORTHO" if ${isDst ? 'True' : 'False'} else "PERSP"
    cam_data.ortho_scale = 3.6
    cam_data.lens = 50.0
    cam = bpy.data.objects.new("StudioCam", cam_data)
    scene.collection.objects.link(cam)
    cam.location = (3.4, -3.4, 2.8)
    cam.rotation_euler = (math.radians(62.0), 0.0, math.radians(45.0))
    scene.camera = cam

    key_data = bpy.data.lights.new(name="KeyLight", type="AREA")
    key_data.energy = 180.0
    key_light = bpy.data.objects.new("KeyLight", key_data)
    scene.collection.objects.link(key_light)
    key_light.location = (2.8, -2.5, 4.2)

    rim_data = bpy.data.lights.new(name="RimLight", type="POINT")
    rim_data.energy = 120.0
    rim_light = bpy.data.objects.new("RimLight", rim_data)
    scene.collection.objects.link(rim_light)
    rim_light.location = (-2.6, 2.8, 3.0)


def main():
    args = parse_cli_args()
    out_dir = os.path.dirname(os.path.abspath(args.out))
    os.makedirs(out_dir, exist_ok=True)

    scene = reset_scene()
    base_mat = create_material("PromptAtlas_Base", ${baseRgba}, ${vibe.metallicDefault}, ${vibe.roughnessDefault}, 0.0)
    accent_mat = create_material("PromptAtlas_Accent", ${accentRgba}, ${isDst ? 0.0 : 0.78}, ${isDst ? 0.88 : 0.34}, ${isDst ? 0.0 : 1.4})

    add_procedural_hero_asset(scene, base_mat, accent_mat)
    setup_camera_and_lighting(scene)

    glb_path = f"{args.out}.glb"
    bpy.ops.export_scene.gltf(filepath=glb_path, export_format="GLB", use_selection=False, export_apply=True)
    print(f"[PromptAtlas] Exported GLB -> {glb_path}")

    if args.render:
        scene.render.resolution_x = ${resW}
        scene.render.resolution_y = ${resH}
        scene.render.film_transparent = True
        scene.render.filepath = f"{args.out}.png"
        bpy.ops.render.render(write_still=True)
        print(f"[PromptAtlas] Rendered PNG -> {scene.render.filepath}")


if __name__ == "__main__":
    main()
`;
}

export function adaptPromptForAiTool(
  prompt: PromptItem,
  values: Record<string, string>,
  tool: AiToolTarget,
  aspectRatioId: AspectRatioPreset = '1:1',
  styleDna?: ProjectStyleDna | null
): AiToolAdaptedResult {
  const toolProfile = AI_TOOL_PROFILES[tool];
  const aspectRatio =
    ASPECT_RATIO_PRESETS.find((r) => r.id === aspectRatioId) ??
    ASPECT_RATIO_PRESETS[0];
  const vibe = detectVisualVibe(prompt, values, styleDna);
  const subjectBrief = summarizeSubjectContext(prompt, values);
  const slug = sanitizeFilenameSlug(prompt.id);
  const dnaSuffix = styleDna?.enabled
    ? `\nProject Style DNA Lock (${styleDna.projectName}): Engine ${styleDna.targetEngine} · Palette ${styleDna.paletteHex} · Seed/Ref ${styleDna.seedOrSrefLock}`
    : '';

  if (tool === 'blender-cloud-bpy') {
    const cliCommand = `blender --background --python ${slug}_blender_cloud.py -- --out ./out/${slug} --render`;
    const blenderScript = buildBlenderCloudPythonScript(
      prompt,
      vibe,
      aspectRatio,
      subjectBrief,
      slug,
      styleDna
    );
    const scriptFilename = `${slug}_blender_cloud.py`;
    const positivePrompt = [
      `# Trường phái 1 — Free Cloud / Colab Headless Blender CLI (${vibe.label})`,
      cliCommand,
      `# Subject Spec: ${subjectBrief}`,
    ].join('\n');

    const negativePrompt =
      'Zero local AI GPU inference; sử dụng blender --background trên Google Colab / Cloud CPU; không bỏ bước bpy.ops.object.transform_apply trước khi xuất GLB.';

    const technicalPreset = [
      `Môi trường chạy: Google Colab / Linux Cloud CPU với Blender 4.2 LTS (--background)`,
      `Độ phân giải Render PNG: ${aspectRatio.canvasResolution} (${aspectRatio.id}) · Nền trong suốt film_transparent = True`,
      `Đầu ra Engine Ready: ${slug}.glb (Smart UV margin 0.02, Metric 1.0m, Apply Modifiers ON)${dnaSuffix}`,
    ].join('\n');

    const fullCopyText = [
      `=== BLENDER CLOUD HEADLESS SCRIPT (${vibe.label}) ===`,
      `# Lưu thành file: ${scriptFilename}`,
      `# Chạy trên Colab / Linux Cloud: ${cliCommand}`,
      ...(styleDna?.enabled
        ? [`# Style DNA Lock: ${styleDna.projectName} · ${styleDna.paletteHex}`]
        : []),
      '',
      blenderScript,
    ].join('\n');

    return {
      tool: toolProfile,
      aspectRatio,
      vibeDetected: vibe.label,
      positivePrompt,
      negativePrompt,
      technicalPreset,
      fullCopyText,
      blenderScript,
      scriptFilename,
    };
  }

  if (tool === 'leonardo-web') {
    const positivePrompt = [
      `Full-frame game production concept sheet of (${subjectBrief})`,
      vibe.styleTokens,
      vibe.lightingTokens,
      'clean uncropped silhouette inside frame margins, neutral studio grey #787D85 backdrop, isolated figure suitable for clean layer cutout or 3D conversion, zero text artifacts',
    ].join(', ');

    const negativePrompt = `${vibe.negativeTokens}, blurry background clutter, cut-off boots or head, weapon fused into torso, lens flare fog`;

    const technicalPreset = [
      `Web Tool (Trường phái 2): app.leonardo.ai · Model: Leonardo Phoenix / Concept Art Preset`,
      `Canvas & Guidance: ${aspectRatio.canvasResolution} (${aspectRatio.id}) · Guidance Scale 7.5 · PhotoReal OFF (giữ nét họa sĩ/vật liệu thật)`,
      `Tách nền & Khóa Seed: Bật Seed Lock sau khi chọn bản ưng ý nhất rồi chạy Background Remover tích hợp trước khi xuất sang Meshy/Tripo hoặc Photopea${dnaSuffix}`,
    ].join('\n');

    const fullCopyText = [
      `=== LEONARDO.AI WEB CONCEPT PACK (${vibe.label}) ===`,
      '',
      '[POSITIVE PROMPT (Dán vào Leonardo Prompt)]',
      positivePrompt,
      '',
      '[NEGATIVE PROMPT (Bật mục Negative Prompt)]',
      negativePrompt,
      '',
      '[THIẾT LẬP WEB STUDIO]',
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

  if (tool === 'meshy-tripo-web') {
    const positivePrompt = [
      `Watertight game-ready 3D hero asset turnaround A-pose of (${subjectBrief})`,
      vibe.styleTokens,
      'full body visible head to feet with generous arms-away-from-torso pose, even diffuse neutral albedo lighting, solid flat #808080 background, distinct plate seams',
    ].join(', ');

    const negativePrompt = `${vibe.negativeTokens}, weapons crossing chest, fused cape geometry, heavy pitch-black shadows baked into albedo, plinth base attached to shoes`;

    const technicalPreset = [
      `Platform (Trường phái 2): Meshy.ai Web (Image-to-3D / Quad Remesh) hoặc Tripo3D.ai Web (Smart Low Poly)`,
      `Poly & Texture Target: Quad Topology · Polygon Count 10,000–15,000 tris · PBR 2K (giảm Roughness specular giả nhựa nếu AI render quá bóng)`,
      `Rigging Tip: Tách vũ khí thành prop riêng, xuất A-pose cân đối để chạy Meshy Auto-Rig hoặc upload Mixamo Web miễn phí rồi chạy QC scale trong Blender${dnaSuffix}`,
    ].join('\n');

    const fullCopyText = [
      `=== MESHY.AI & TRIPO3D WEB 3D PACK (${vibe.label}) ===`,
      '',
      '[1. IMAGE/TEXT SEED PROMPT (Tạo ảnh A-pose sạch trước khi Image-to-3D)]',
      positivePrompt,
      '',
      '[2. NEGATIVE CONSTRAINTS (Tránh dính lưới khớp)]',
      negativePrompt,
      '',
      '[3. THIẾT LẬP REMESH & HẬU KỲ]',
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
    const cleanSubject = subjectBrief
      .replace(/--/g, '—')
      .replace(/\s+/g, ' ')
      .trim();
    const corePrompt = `${cleanSubject}, ${vibe.styleTokens}, ${vibe.lightingTokens}`;
    const negativeClean = vibe.negativeTokens
      .split(',')
      .map((s) => s.trim())
      .slice(0, 6)
      .join(', ');

    const positivePrompt = `/imagine prompt: ${corePrompt} ${aspectRatio.midjourneyFlag} --v 6.1 --stylize ${vibe.stylizeWeight} --no ${negativeClean}`;
    const negativePrompt = `--no ${negativeClean}`;
    const technicalPreset = [
      `Midjourney Web (${aspectRatio.id}): ${aspectRatio.midjourneyFlag} · --v 6.1 · --stylize ${vibe.stylizeWeight}`,
      `Khóa Style nhất quán (--sref): Lấy URL ảnh chuẩn mood đầu tiên gắn --sref <URL_ANH_BIBLE> --sw 250 để mọi quái/giáp cùng tông màu`,
      `Seamless Tile / Turnaround: Thêm --tile nếu làm sàn đá hầm ngục, hoặc "orthographic front and side sheet" nếu làm concept giáp/vũ khí${dnaSuffix}`,
    ].join('\n');

    const fullCopyText = [
      `=== MIDJOURNEY WEB COMMAND (${vibe.label}) ===`,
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

  // hunyuan3d-space
  const positivePrompt = [
    `Isolated single 3D prop/character unlit seed of (${subjectBrief})`,
    `${vibe.styleTokens}`,
    'front three-quarter or orthographic A-pose, centered full object inside frame margins, flat mid-grey #808080 seamless background',
    'even neutral diffuse studio lighting, clean silhouette separation without cast floor shadows',
  ].join(', ');

  const negativePrompt = `${vibe.negativeTokens}, cast ground shadow, dramatic pitch-black vignette, busy background props, cropped edges, depth-of-field bokeh blur, floating detached parts`;

  const technicalPreset = [
    `Step 1 (2D Concept Seed ${aspectRatio.canvasResolution}): Tạo ảnh trên Leonardo/Midjourney nền xám phẳng #808080, KHÔNG bóng đổ gắt`,
    `Step 2 (HuggingFace Hunyuan3D-2 Cloud Space — 0đ ZeroGPU): Remove Background ON · Guidance 5.5 · Inference Steps 35 · Xuất .GLB`,
    `Step 3 (Blender Cloud Cleanup .py): Import GLB → Delete Loose Parts → Origin to Bottom (z=0) → Decimate < 5k tris → Smart UV Pack Margin 0.02 → Bake Normal/AO${dnaSuffix}`,
  ].join('\n');

  const fullCopyText = [
    `=== HUNYUAN3D CLOUD SPACE + BLENDER QC (${vibe.label}) ===`,
    '',
    '[1. UNLIT 2D CONCEPT SEED PROMPT]',
    positivePrompt,
    '',
    '[2. NEGATIVE CONSTRAINTS (Tránh hỏng hình khối 3D)]',
    negativePrompt,
    '',
    '[3. CLOUD SPACE & BLENDER CLEANUP PRESET]',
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
