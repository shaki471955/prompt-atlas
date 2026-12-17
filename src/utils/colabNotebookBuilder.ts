import type {
  AspectRatioPreset,
  AssetBibleItem,
  GameProjectProfile,
  ProjectStyleDna,
  PromptItem,
} from '../types/prompt';

export interface ColabNotebookCell {
  cell_type: 'markdown' | 'code';
  metadata: Record<string, unknown>;
  source: string[];
  execution_count?: number | null;
  outputs?: unknown[];
}

export interface ColabNotebookDocument {
  nbformat: 4;
  nbformat_minor: 5;
  metadata: {
    colab: {
      provenance: unknown[];
      name: string;
    };
    kernelspec: {
      name: string;
      display_name: string;
    };
    language_info: {
      name: string;
    };
  };
  cells: ColabNotebookCell[];
}

export function toNotebookSourceLines(text: string): string[] {
  const normalized = text.replace(/\r\n/g, '\n');
  const lines = normalized.split('\n');
  return lines.map((line, idx) =>
    idx < lines.length - 1 ? `${line}\n` : line
  );
}

function makeMarkdownCell(text: string): ColabNotebookCell {
  return {
    cell_type: 'markdown',
    metadata: {},
    source: toNotebookSourceLines(text),
  };
}

function makeCodeCell(text: string): ColabNotebookCell {
  return {
    cell_type: 'code',
    execution_count: null,
    metadata: {},
    outputs: [],
    source: toNotebookSourceLines(text),
  };
}

function toSafeSlug(raw: string): string {
  const slug = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
  return slug || 'promptatlas_asset';
}

const BLENDER_COLAB_SETUP_CELL = `# Bước 1: Cài đặt Blender 4.2.3 LTS Headless (Miễn phí trên Google Colab — không cần GPU local)
import os
import subprocess
import sys

BLENDER_VER = "4.2.3"
BLENDER_URL = f"https://download.blender.org/release/Blender4.2/blender-{BLENDER_VER}-linux-x64.tar.xz"
BLENDER_DIR = "/content/blender"
BLENDER_BIN = os.path.join(BLENDER_DIR, "blender")

if not os.path.exists(BLENDER_BIN):
    print(f"Downloading Blender {BLENDER_VER} LTS...")
    subprocess.run(["wget", "-q", "-O", "/tmp/blender.tar.xz", BLENDER_URL], check=True)
    os.makedirs(BLENDER_DIR, exist_ok=True)
    subprocess.run(
        ["tar", "-xf", "/tmp/blender.tar.xz", "-C", BLENDER_DIR, "--strip-components=1"],
        check=True,
    )
    print("Blender ready ->", BLENDER_BIN)
else:
    print("Blender cached ->", BLENDER_BIN)

try:
    import PIL  # noqa: F401
except ImportError:
    subprocess.run([sys.executable, "-m", "pip", "install", "-q", "pillow"], check=True)

subprocess.run([BLENDER_BIN, "--version"], check=True)`;

function buildQaTurntableScript(slug: string): string {
  return `import argparse
import json
import math
import os
import sys
import bmesh
import bpy


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--glb", required=True)
    parser.add_argument("--out-dir", required=True)
    return parser.parse_args(argv)


def main():
    args = parse_args()
    os.makedirs(args.out_dir, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=args.glb)

    mesh_objs = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    total_verts = 0
    total_tris = 0
    non_manifold_edges = 0

    for obj in mesh_objs:
        total_verts += len(obj.data.vertices)
        bm = bmesh.new()
        bm.from_mesh(obj.data)
        bmesh.ops.triangulate(bm, faces=bm.faces[:])
        total_tris += len(bm.faces)
        non_manifold_edges += sum(1 for e in bm.edges if not e.is_manifold)
        bm.free()

    # Center camera rig around imported mesh bounds
    world_data = bpy.data.worlds.new("QAWorld")
    bpy.context.scene.world = world_data
    if world_data.use_nodes:
        bg = world_data.node_tree.nodes.get("Background")
        if bg:
            bg.inputs[0].default_value = (0.08, 0.09, 0.12, 1.0)

    key = bpy.data.lights.new("QA_Key", type="SUN")
    key.energy = 3.0
    key_obj = bpy.data.objects.new("QA_Key", key)
    bpy.context.scene.collection.objects.link(key_obj)
    key_obj.rotation_euler = (math.radians(48.0), 0.0, math.radians(35.0))

    fill = bpy.data.lights.new("QA_Fill", type="POINT")
    fill.energy = 120.0
    fill_obj = bpy.data.objects.new("QA_Fill", fill)
    bpy.context.scene.collection.objects.link(fill_obj)
    fill_obj.location = (-3.0, -2.5, 3.0)

    cam_data = bpy.data.cameras.new("QACam")
    cam_data.lens = 45.0
    cam = bpy.data.objects.new("QACam", cam_data)
    bpy.context.scene.collection.objects.link(cam)
    bpy.context.scene.camera = cam

    bpy.context.scene.render.engine = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items] else "CYCLES"
    bpy.context.scene.render.resolution_x = 512
    bpy.context.scene.render.resolution_y = 512

    angles = [0, 90, 180, 270]
    rendered_paths = []
    radius = 4.2
    for idx, deg in enumerate(angles):
        rad = math.radians(deg)
        cam.location = (radius * math.sin(rad), -radius * math.cos(rad), 2.4)
        direction = (-cam.location[0], -cam.location[1], 0.9 - cam.location[2])
        cam.rotation_euler = (math.radians(64.0), 0.0, rad)
        out_img = os.path.join(args.out_dir, f"angle_{deg}.png")
        bpy.context.scene.render.filepath = out_img
        bpy.ops.render.render(write_still=True)
        rendered_paths.append(out_img)

    qa = {
        "slug": "${slug}",
        "mesh_objects": len(mesh_objs),
        "vertices": total_verts,
        "triangles": total_tris,
        "non_manifold_edges": non_manifold_edges,
        "rendered_views": rendered_paths,
    }
    report_path = os.path.join(args.out_dir, "qa_report.json")
    with open(report_path, "w", encoding="utf-8") as f:
        json.dump(qa, f, indent=2, ensure_ascii=False)
    print("[PromptAtlas QA]", json.dumps(qa, ensure_ascii=False))


if __name__ == "__main__":
    main()
`;
}

export function buildColabNotebookFilename(slug: string): string {
  return `${toSafeSlug(slug)}_colab_blender42.ipynb`;
}

export function serializeColabNotebook(doc: ColabNotebookDocument): string {
  return JSON.stringify(doc, null, 2);
}

export function buildSingleAssetColabNotebook(input: {
  prompt: PromptItem;
  values: Record<string, string>;
  aspectRatio: AspectRatioPreset;
  styleDna?: ProjectStyleDna | null;
  blenderScript: string;
  slug?: string;
}): ColabNotebookDocument {
  const slug = toSafeSlug(input.slug ?? input.prompt.id);
  const dnaSection = input.styleDna?.enabled
    ? `\n- **Project Style DNA:** \`${input.styleDna.projectName}\` (\`${input.styleDna.vibeFocus}\` · ${input.styleDna.targetEngine})\n- **Bảng màu Hex:** ${input.styleDna.paletteHex}`
    : '';

  const introMd = `# PromptAtlas v4.3 · Blender Cloud 0đ Generator (\`${slug}\`)

- **Prompt:** ${input.prompt.title} (\`${input.prompt.id}\`)
- **Tỷ lệ Render:** ${input.aspectRatio}${dnaSection}

## Cách chạy nhanh (Không cần cài Blender hay GPU Local)
1. Mở file \`.ipynb\` này trên **Google Colab** (tài khoản Google miễn phí).
2. Bấm menu **Runtime → Run all** (hoặc \`Ctrl+F9\`).
3. Notebook tự cài **Blender 4.2.3 LTS Headless**, chạy script tạo \`.glb\`, tự chụp **4 góc kiểm lỗi (\`turntable_qa.png\`)**, đếm tam giác & cạnh lỗi rồi nén toàn bộ thành file \`.zip\` tải về máy.
4. Nếu thấy lỗi mesh/bề mặt trên \`turntable_qa.png\`, mở lại PromptAtlas → Tab **Sửa lỗi & Tinh chỉnh (Critic)** → dán lỗi để sửa trong 1 vòng.`;

  const runAndZipCell = `# Bước 4: Chạy Blender Cloud tạo .GLB + Render 4 góc QA + Nén ZIP tải về máy
import glob
import json
import os
import subprocess
import zipfile
from PIL import Image
from IPython.display import display

OUT_DIR = "/content/out/${slug}"
QA_DIR = "/content/qa/${slug}"
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(QA_DIR, exist_ok=True)

OUT_PREFIX = os.path.join(OUT_DIR, "${slug}")
GLB_FILE = f"{OUT_PREFIX}.glb"

print("[1/3] Running procedural Blender generator...")
subprocess.run(
    ["/content/blender/blender", "--background", "--python", "/content/generate_${slug}.py", "--", "--out", OUT_PREFIX, "--render"],
    check=True,
)

if os.path.exists(GLB_FILE):
    print("[2/3] Running 4-angle QA turntable & topology check...")
    subprocess.run(
        ["/content/blender/blender", "--background", "--python", "/content/run_qa_turntable.py", "--", "--glb", GLB_FILE, "--out-dir", QA_DIR],
        check=True,
    )

# Stitch 2x2 turntable sheet if 4 views rendered
angle_imgs = sorted(glob.glob(os.path.join(QA_DIR, "angle_*.png")))
turntable_path = os.path.join(QA_DIR, "turntable_qa.png")
if len(angle_imgs) >= 4:
    imgs = [Image.open(p) for p in angle_imgs[:4]]
    w, h = imgs[0].size
    sheet = Image.new("RGBA", (w * 2, h * 2))
    sheet.paste(imgs[0], (0, 0))
    sheet.paste(imgs[1], (w, 0))
    sheet.paste(imgs[2], (0, h))
    sheet.paste(imgs[3], (w, h))
    sheet.save(turntable_path)
    print("Saved 4-angle QA sheet ->", turntable_path)
    display(sheet)

qa_json = os.path.join(QA_DIR, "qa_report.json")
if os.path.exists(qa_json):
    with open(qa_json, "r", encoding="utf-8") as f:
        print("QA Report:", json.dumps(json.load(f), indent=2, ensure_ascii=False))

zip_path = "/content/${slug}_promptatlas_bundle.zip"
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
    for folder in (OUT_DIR, QA_DIR):
        for root, _, files in os.walk(folder):
            for fname in files:
                fpath = os.path.join(root, fname)
                zf.write(fpath, arcname=os.path.relpath(fpath, "/content"))

print("[3/3] Bundle ready ->", zip_path)
try:
    from google.colab import files
    files.download(zip_path)
except ImportError:
    print("Not running inside Google Colab UI; archive saved at", zip_path)`;

  return {
    nbformat: 4,
    nbformat_minor: 5,
    metadata: {
      colab: {
        provenance: [],
        name: `PromptAtlas_${slug}_Blender42.ipynb`,
      },
      kernelspec: {
        name: 'python3',
        display_name: 'Python 3',
      },
      language_info: {
        name: 'python',
      },
    },
    cells: [
      makeMarkdownCell(introMd),
      makeCodeCell(BLENDER_COLAB_SETUP_CELL),
      makeCodeCell(
        `%%writefile /content/generate_${slug}.py\n${input.blenderScript.trim()}\n`
      ),
      makeCodeCell(
        `%%writefile /content/run_qa_turntable.py\n${buildQaTurntableScript(slug)}`
      ),
      makeCodeCell(runAndZipCell),
    ],
  };
}

function extractPrimaryAndAccentHex(dna: ProjectStyleDna): [string, string] {
  const matches = dna.paletteHex.match(/#[0-9a-fA-F]{6}/g) ?? [];
  const firstHex = matches[0];
  const secondHex = matches[1];
  if (firstHex && secondHex) {
    return [firstHex, secondHex];
  }
  if (dna.vibeFocus === 'DST') return ['#18181A', '#D4762C'];
  if (dna.vibeFocus === 'PoE 2') return ['#171516', '#A98245'];
  return ['#1C1A1D', '#E27A2B'];
}

export function buildBatchAssetBibleColabNotebook(
  project: GameProjectProfile,
  selectedAssets?: readonly AssetBibleItem[]
): ColabNotebookDocument {
  const projectSlug = toSafeSlug(project.name);
  const candidates =
    selectedAssets && selectedAssets.length > 0
      ? selectedAssets
      : project.assets.filter(
          (item) =>
            item.track === 'free-cloud-code' ||
            item.category === 'prop' ||
            item.category === 'environment'
        );
  const effectiveList = candidates.length > 0 ? candidates : project.assets;
  const [baseHex, accentHex] = extractPrimaryAndAccentHex(project.styleDna);

  const manifestPayload = {
    projectName: project.name,
    vibeFocus: project.styleDna.vibeFocus,
    targetEngine: project.styleDna.targetEngine,
    baseColorHex: baseHex,
    accentColorHex: accentHex,
    assets: effectiveList.map((item) => ({
      code: toSafeSlug(item.code),
      displayCode: item.code,
      name: item.name,
      category: item.category,
      budget: item.budget,
      brief: item.brief,
    })),
  };

  const batchScript = `import csv
import json
import math
import os
import bpy

with open("/content/manifest.json", "r", encoding="utf-8") as f:
    MANIFEST = json.load(f)

OUT_ROOT = "/content/batch_out/${projectSlug}"
os.makedirs(OUT_ROOT, exist_ok=True)


def hex_to_rgba(hex_str: str):
    cleaned = hex_str.lstrip("#")
    if len(cleaned) != 6:
        return (0.2, 0.2, 0.22, 1.0)
    r = int(cleaned[0:2], 16) / 255.0
    g = int(cleaned[2:4], 16) / 255.0
    b = int(cleaned[4:6], 16) / 255.0
    return (pow(r, 2.2), pow(g, 2.2), pow(b, 2.2), 1.0)


def create_pbr_mat(name: str, rgba, metallic: float, roughness: float):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = rgba
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = roughness
    return mat


def generate_asset(entry: dict, vibe: str, base_rgba, accent_rgba):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0

    is_dst = vibe == "DST"
    base_mat = create_pbr_mat("StyleDNA_Base", base_rgba, 0.05 if is_dst else 0.15, 0.85 if is_dst else 0.65)
    accent_mat = create_pbr_mat("StyleDNA_Accent", accent_rgba, 0.1 if is_dst else 0.82, 0.8 if is_dst else 0.35)

    cat = entry.get("category", "prop")
    objs = []
    if cat == "environment":
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 0.15))
        tile = bpy.context.active_object
        tile.scale = (4.0, 4.0, 0.3)
        bpy.ops.object.transform_apply(scale=True)
        tile.data.materials.append(base_mat)
        objs.append(tile)
    else:
        bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=0.55, depth=0.35, location=(0.0, 0.0, 0.175))
        plinth = bpy.context.active_object
        plinth.data.materials.append(base_mat)
        objs.append(plinth)

        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, 0.0, 0.95))
        body = bpy.context.active_object
        body.scale = (0.55, 0.55, 1.2)
        bpy.ops.object.transform_apply(scale=True)
        bev = body.modifiers.new("Chamfer", type="BEVEL")
        bev.width = 0.03
        bev.segments = 2
        body.data.materials.append(accent_mat)
        objs.append(body)

    if is_dst:
        scene.render.use_freestyle = True
        scene.render.line_thickness = 2.2

    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(66.0), island_margin=0.02)
    bpy.ops.object.mode_set(mode="OBJECT")

    cam_data = bpy.data.cameras.new("BatchCam")
    cam = bpy.data.objects.new("BatchCam", cam_data)
    scene.collection.objects.link(cam)
    cam.location = (3.6, -3.6, 2.7)
    cam.rotation_euler = (math.radians(62.0), 0.0, math.radians(45.0))
    scene.camera = cam

    light_data = bpy.data.lights.new("BatchSun", type="SUN")
    light_data.energy = 2.5
    light = bpy.data.objects.new("BatchSun", light_data)
    scene.collection.objects.link(light)
    light.rotation_euler = (math.radians(45.0), 0.0, math.radians(30.0))

    code = entry["code"]
    glb_path = os.path.join(OUT_ROOT, f"{code}.glb")
    png_path = os.path.join(OUT_ROOT, f"{code}_preview.png")
    bpy.ops.export_scene.gltf(filepath=glb_path, export_format="GLB", export_apply=True)

    scene.render.resolution_x = 512
    scene.render.resolution_y = 512
    scene.render.filepath = png_path
    bpy.ops.render.render(write_still=True)

    verts = sum(len(o.data.vertices) for o in objs)
    polys = sum(len(o.data.polygons) for o in objs)
    return {
        "code": entry.get("displayCode", code),
        "category": cat,
        "vertices": verts,
        "polygons": polys,
        "glb": os.path.basename(glb_path),
        "preview": os.path.basename(png_path),
    }


def main():
    base_rgba = hex_to_rgba(MANIFEST["baseColorHex"])
    accent_rgba = hex_to_rgba(MANIFEST["accentColorHex"])
    vibe = MANIFEST.get("vibeFocus", "Diablo IV")
    rows = []
    for entry in MANIFEST.get("assets", []):
        row = generate_asset(entry, vibe, base_rgba, accent_rgba)
        rows.append(row)
        print("[Batch OK]", row)

    csv_path = os.path.join(OUT_ROOT, "batch_qa_report.csv")
    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["code", "category", "vertices", "polygons", "glb", "preview"])
        writer.writeheader()
        writer.writerows(rows)
    print("Wrote batch QA CSV ->", csv_path)


if __name__ == "__main__":
    main()
`;

  const runBatchCell = `# Bước 4: Chạy Batch Export ${effectiveList.length} Assets & tải trọn bộ ZIP về máy
import os
import subprocess
import zipfile

subprocess.run(
    ["/content/blender/blender", "--background", "--python", "/content/batch_generate.py"],
    check=True,
)

zip_path = "/content/${projectSlug}_asset_pack.zip"
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
    out_dir = "/content/batch_out/${projectSlug}"
    for root, _, files in os.walk(out_dir):
        for fname in files:
            fpath = os.path.join(root, fname)
            zf.write(fpath, arcname=fname)

print("Batch Pack ready ->", zip_path)
try:
    from google.colab import files
    files.download(zip_path)
except ImportError:
    print("Not running inside Google Colab UI; archive saved at", zip_path)`;

  return {
    nbformat: 4,
    nbformat_minor: 5,
    metadata: {
      colab: {
        provenance: [],
        name: `PromptAtlas_Batch_${projectSlug}_Blender42.ipynb`,
      },
      kernelspec: {
        name: 'python3',
        display_name: 'Python 3',
      },
      language_info: {
        name: 'python',
      },
    },
    cells: [
      makeMarkdownCell(
        `# PromptAtlas v4.3 · Batch Asset Bible Generator — ${project.name}\n\n- **Vibe:** ${project.styleDna.vibeFocus} · **Engine:** ${project.styleDna.targetEngine}\n- **Số Asset Batch:** ${effectiveList.length} món\n- **Bảng màu Style DNA:** \`${baseHex}\` (Chính) / \`${accentHex}\` (Điểm nhấn)\n\nChạy **Runtime → Run all** trên Google Colab Free để xuất toàn bộ \`.glb\`, ảnh preview và bảng \`batch_qa_report.csv\` đóng gói \`.zip\`.`
      ),
      makeCodeCell(BLENDER_COLAB_SETUP_CELL),
      makeCodeCell(
        `%%writefile /content/manifest.json\n${JSON.stringify(manifestPayload, null, 2)}\n`
      ),
      makeCodeCell(`%%writefile /content/batch_generate.py\n${batchScript}`),
      makeCodeCell(runBatchCell),
    ],
  };
}
