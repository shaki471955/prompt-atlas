import type { ProductionPipeline } from '../types/prompt';

export const PRODUCTION_PIPELINES: ProductionPipeline[] = [
  {
    id: 'pipeline-dst-school1-cloud-bpy-ink',
    title: "[T.Phái 1 · DST] Blender Cloud + Python Ink Shader → Sinh Props & Sprite 2.5D",
    badge: "T.Phái 1 · DST Cloud Code",
    productionTrack: 'free-cloud-code',
    vibeFocus: 'DST',
    vibeStyle: "Don't Starve 2.5D Asymmetric Charcoal Ink",
    summary:
      "Chạy hoàn toàn trên Google Colab / Blender Cloud và Python thuần (zero GPU máy cá nhân): khóa luật nét mực xước DST → dựng script bpy sinh cây/prop cong vặn → nén sprite sheet 8 hướng → gắn shader rung nét 6fps vào Godot/Unity.",
    targetEngineOrChannel: 'Godot 4 Sprite3D / Unity URP Billboard 2.5D',
    zeroCostToolchain: [
      'Google Colab Headless Blender',
      'Python bpy (Freestyle Ink)',
      'Python Pillow Atlas Batcher',
      'Shader Line-Boil (.gdshader)',
    ],
    estimatedTime: '3–5 giờ cho 1 Bộ Biome Props & Sprite hoàn chỉnh',
    sharedVariables: [
      {
        key: 'dst_world',
        label: 'Bối cảnh thế giới sinh tồn DST',
        placeholder: 'VD: Rừng sương mù Victoria có khu trại lửa ấm & tàn tích đồng hồ cổ',
        defaultValue:
          'Rừng sương mù Victoria u ám kiểu Don\'t Starve với đốm lửa trại ấm và tàn tích đồng hồ',
      },
      {
        key: 'dst_prop_or_char',
        label: 'Prop / Cây / Nhân vật cần sinh code',
        placeholder: 'VD: Cây cổ thụ xoắn vặn & nhân vật sinh tồn cầm đuốc',
        defaultValue:
          'Cây cổ thụ bất đối xứng xoắn vặn kèm nhân vật sinh tồn cầm đèn lồng lửa ấm',
      },
      {
        key: 'cloud_runner',
        label: 'Môi trường chạy Cloud / Python miễn phí',
        placeholder: 'VD: Google Colab Free Linux + Blender 4.2 portable',
        defaultValue:
          'Google Colab Free (Ubuntu Linux headless Blender 4.2 LTS + Python Pillow CPU)',
      },
      {
        key: 'target_engine',
        label: 'Game Engine 2.5D đích',
        placeholder: 'VD: Godot 4 Sprite3D hoặc Unity URP 2.5D',
        defaultValue: 'Godot 4 Sprite3D (Y-Billboard + Z-Sort + Alpha Cutout 2.5D)',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'vibe-dst-dont-starve-art-style-lock-bible',
        stageLabel: 'Khóa Luật Nét Mực, Giấy Sepia & Bảng Màu U Ám',
        deliverable: 'Quy chuẩn nét than chì #18181A, giấy dó #D9C7A3 & tỷ lệ cong méo silhouette.',
        freeToolNote: 'Claude / Gemini Art Direction Spec',
        variableBindings: {
          dst_world_theme: '{{dst_world}}',
          ink_texture_constraints:
            'Nét mực than #18181A dày mảnh bất đối xứng + giấy parchment #D9C7A3',
        },
      },
      {
        stepNumber: 2,
        promptId: 'cloud-bpy-colab-headless-blender-runner',
        stageLabel: 'Dựng Runner Blender Cloud Headless Trên Colab',
        deliverable: 'Colab notebook / Shell wrapper + CLI blender --background chạy mượt không cần GPU tại máy.',
        freeToolNote: '{{cloud_runner}}',
        variableBindings: {
          cloud_platform: '{{cloud_runner}}',
          render_job_target:
            'Auto render Ortho PNG 1024px cho "{{dst_prop_or_char}}" + xuất dự phòng .glb',
        },
      },
      {
        stepNumber: 3,
        promptId: 'cloud-bpy-dst-handdrawn-3d-billboard-generator',
        stageLabel: 'AI Viết Script bpy Sinh Prop/Cây Cong Nét Mực DST',
        deliverable: 'Script generate_dst_prop.py tạo khối méo tay + viền Freestyle/Solidify + pivot z=0.',
        freeToolNote: 'Blender Python (bpy) + Freestyle Ink',
        variableBindings: {
          dst_prop_subject: '{{dst_prop_or_char}} trong {{dst_world}}',
          output_format_spec:
            'PNG 1024x1024 nền trong suốt + .glb pivot đáy chuẩn {{target_engine}}',
        },
      },
      {
        stepNumber: 4,
        promptId: 'cloud-python-dst-charcoal-spritesheet-pack',
        stageLabel: 'Xử Lý Hậu Kỳ & Đóng Gói Sprite Sheet Atlas JSON',
        deliverable: 'Sprite sheet đã khử halo trắng + file atlas.json đọc thẳng vào engine.',
        freeToolNote: 'Python Pillow + NumPy CPU Batcher',
        variableBindings: {
          sprite_source_subject: 'Chuỗi frame render của {{dst_prop_or_char}}',
          frame_grid_layout:
            '256x256 px mỗi frame, tự trim viền thừa, xuất sprite_atlas.png + atlas.json cho {{target_engine}}',
        },
      },
      {
        stepNumber: 5,
        promptId: 'cloud-shader-dst-wobbly-ink-outline-paper-grain',
        stageLabel: 'Gắn Shader Rung Nét 6fps & Hạt Giấy Cổ Lên Engine',
        deliverable: 'Full code .gdshader / HLSL stepped-time line boil kèm shadow cutout 2.5D.',
        freeToolNote: '{{target_engine}} Procedural Shader',
        variableBindings: {
          target_engine_25d: '{{target_engine}}',
          wobble_intensity_spec:
            'Stepped 6.0 fps UV jitter 1.5px + overlay parchment grain 16%',
        },
      },
    ],
  },
  {
    id: 'pipeline-dst-school2-web-plugins-puppet',
    title: "[T.Phái 2 · DST] Leonardo/Recraft Web + Photopea → Bộ Rời Nhân Vật & Quái 2.5D",
    badge: "T.Phái 2 · DST Plugin Web",
    productionTrack: 'external-web-plugins',
    vibeFocus: 'DST',
    vibeStyle: "Cutout Paper Puppet · External Web Workflow",
    summary:
      "Tận dụng Leonardo.ai Web / Recraft V3 xuất sheet nhân vật tách rời → cắt & vá khớp tay chân trên trình duyệt bằng Photopea Web → nhân bản quái 4 trạng thái → gắn chuyển động line boil lên sân khấu 2.5D.",
    targetEngineOrChannel: 'Godot Skeleton2D / Spriter / Unity 2D Animation',
    zeroCostToolchain: [
      'Leonardo.ai / Recraft V3 Web',
      'Photopea Web (Browser Cutout)',
      'Godot Skeleton2D / DragonBones',
      '2.5D Billboard Scene',
    ],
    estimatedTime: '4–6 giờ cho 1 Nhân vật thay đồ + Bộ quái DST',
    sharedVariables: [
      {
        key: 'dst_world',
        label: 'Chủ đề thế giới sinh tồn DST',
        placeholder: 'VD: Đầm lầy đồng hồ cổ có sương lạnh và quái săn đêm',
        defaultValue:
          'Thế giới sinh tồn ma mị kiểu Don\'t Starve với đầm lầy sương lạnh và lửa trại bập bùng',
      },
      {
        key: 'dst_character',
        label: 'Nhân vật chính & Quái đặc trưng',
        placeholder: 'VD: Nữ giả kim thuật sĩ tóc xù cầm lọ độc + bọ rùa khổng lồ',
        defaultValue:
          'Nữ giả kim thuật sĩ tóc xù áo choàng rách cầm đèn lồng và đàn quái bóng đêm',
      },
      {
        key: 'puppet_parts',
        label: 'Danh sách mảnh ghép xương cần tách',
        placeholder: 'VD: Head (3 biểu cảm), Torso, Arms, Legs, Vũ khí',
        defaultValue:
          'Head + 3 mặt biểu cảm, Torso, Tay trái/phải tách rời, Chân, Đạo cụ cầm tay',
      },
      {
        key: 'target_engine',
        label: 'Engine 2.5D đích',
        placeholder: 'VD: Godot 4 Sprite3D / Skeleton2D',
        defaultValue: 'Godot 4 Sprite3D + Skeleton2D (2.5D Y-Billboard)',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'plugin-leonardo-web-dst-sketchbook-scml-parts',
        stageLabel: 'Xuất Sheet Bộ Rời Nhân Vật Trên Leonardo / Recraft Web',
        deliverable: 'Sheet cutout tách tay/chân/đầu rõ khoảng trống trên nền phẳng không dính khớp.',
        freeToolNote: 'Leonardo.ai Web / Recraft V3 Illustration',
        variableBindings: {
          dst_entity_concept: '{{dst_character}} thuộc {{dst_world}}',
          parts_breakdown_list: '{{puppet_parts}}',
        },
      },
      {
        stepNumber: 2,
        promptId: 'plugin-photopea-web-dst-sprite-cut-cleanup',
        stageLabel: 'Cắt Layer _e_, Khử Halo & Vá Khớp Xoay Trên Photopea',
        deliverable: 'Bộ ZIP PNG trong suốt sạch viền mực, bo tròn đầu khớp xoay không bị hở.',
        freeToolNote: 'Photopea.com (0đ trên trình duyệt)',
        variableBindings: {
          dst_sprite_cleanup_target: 'Sheet nhân vật {{dst_character}} xuất từ Web AI',
          export_layer_rules:
            'Quy ước _e_ layer prefix ({{puppet_parts}}), đồng bộ tone sepia',
        },
      },
      {
        stepNumber: 3,
        promptId: 'vibe-dst-quirky-monsters-fauna-props-sheet',
        stageLabel: 'Mở Rộng Bộ Quái & Prop Sinh Tồn 4 Trạng Thái Đồng Bộ',
        deliverable: 'Spec sinh quái & thực vật DST với 4 trạng thái tương tác giữ nguyên style lock.',
        freeToolNote: 'Recraft Style Lock + Krita/Photopea',
        variableBindings: {
          survival_ecosystem_set:
            'Hệ sinh thái quái & tài nguyên quanh {{dst_character}} tại {{dst_world}}',
          state_variations: '4 States mỗi đối tượng: Nguyên vẹn / Tương tác / Héo / Cạn kiệt',
        },
      },
      {
        stepNumber: 4,
        promptId: 'vibe-dst-sketchy-line-boil-animation-workflow',
        stageLabel: 'Ghép Xương Cutout & Làm Hoạt Ảnh Line Boil 12fps',
        deliverable: 'Bộ chuyển động Idle/Walk/Harvest/Panic có 3-frame rung nét vẽ tay.',
        freeToolNote: 'Godot Skeleton2D / Spriter Free',
        variableBindings: {
          animation_cycle_needed:
            'Idle, Walk, Harvest, Attack & Panic của {{dst_character}}',
          line_boil_approach:
            'Hybrid Skeleton2D + 3-frame line boil shader chuẩn {{target_engine}}',
        },
      },
      {
        stepNumber: 5,
        promptId: 'vibe-dst-25d-billboard-world-blender-godot-unity',
        stageLabel: 'Dựng Sân Khấu 2.5D Billboard & Ánh Sáng Lửa Trại',
        deliverable: 'Cảnh 2.5D hoàn chỉnh với camera 40°, Z-sort mượt & blob shadow đồng bộ.',
        freeToolNote: '{{target_engine}} Scene Setup',
        variableBindings: {
          world_25d_engine: '{{target_engine}}',
          camera_tilt_and_shadow:
            'Camera 40° trên {{dst_world}} kết hợp bóng đổ trại lửa ấm cho {{dst_character}}',
        },
      },
    ],
  },
  {
    id: 'pipeline-diablo4-school1-cloud-bpy-crypt-hud',
    title: "[T.Phái 1 · Diablo IV] Blender Cloud bpy + Shader Thuần → Modular Hầm Ngục & HUD Bình Máu",
    badge: "T.Phái 1 · Diablo IV Cloud",
    productionTrack: 'free-cloud-code',
    vibeFocus: 'Diablo IV',
    vibeStyle: "Diablo IV Gothic Stone & Crimson HUD",
    summary:
      "Dùng AI viết code thay vì vẽ tay hay thuê GPU: khóa thang sáng Gothic Diablo IV → chạy script bpy sinh cổng vòm & cột vỡ chuẩn grid 4m → auto LOD/Bake trên cloud → ép viền hiếm loot icon Python → viết shader bình máu sóng sánh 60fps.",
    targetEngineOrChannel: 'Godot 4 Forward+ / Unity URP / Unreal 5 (48°–55°)',
    zeroCostToolchain: [
      'Blender Cloud Headless bpy',
      'Auto-LOD & Cycles Bake Script',
      'Python Pillow Loot Batcher',
      'Procedural Orb .gdshader/HLSL',
    ],
    estimatedTime: '6–8 giờ cho trọn bộ Dungeon Kit + HUD + Loot UI',
    sharedVariables: [
      {
        key: 'crypt_region',
        label: 'Vùng đất & Thánh đường Diablo IV',
        placeholder: 'VD: Tu viện Fractured Peaks tuyết lạnh & hầm mộ ngập nước tro tàn',
        defaultValue:
          'Hầm ngục thánh đường Cathedral of Light đổ nát giữa bão tuyết và tro tàn kiểu Diablo IV',
      },
      {
        key: 'module_spec',
        label: 'Bộ module hầm ngục chuẩn grid',
        placeholder: 'VD: Cổng vòm Gothic sứt mẻ, cột vỡ & bậc thềm chuẩn 4x4m',
        defaultValue:
          'Cổng vòm Gothic nhọn, cột đá bazan vỡ cạnh và bậc đá ngập nước theo grid 4.0m',
      },
      {
        key: 'loot_spec',
        label: 'Bộ trang bị & độ hiếm HUD',
        placeholder: 'VD: Common / Magic / Rare / Unique / Mythic lưới 72px',
        defaultValue:
          'Common / Magic / Rare / Unique / Mythic trên lưới ô 1x2 & 2x3 (72x72 px/ô)',
      },
      {
        key: 'target_engine',
        label: 'Game Engine đích',
        placeholder: 'VD: Godot 4 Forward+ hoặc Unity URP',
        defaultValue: 'Godot 4 Forward+ (GLTF/GLB 2.0 + CanvasItem Shader)',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'vibe-diablo4-poe2-dark-arpg-art-bible-prompt',
        stageLabel: 'Khóa Thang Độ Sáng & Art Bible Gothic Diablo IV',
        deliverable: 'Quy ước độ sáng 15–35% nền hầm ngục vs 90–100% điểm lửa & vết máu.',
        freeToolNote: 'Claude / Gemini Lookdev Spec',
        variableBindings: {
          arpg_region_concept: '{{crypt_region}}',
          visual_priority_focus:
            'Sàn hầm ngục tối lạnh 15–35%, nhân vật 45–70% dưới ánh đuốc lạnh, VFX/Loot 90–100% cho {{target_engine}}',
        },
      },
      {
        stepNumber: 2,
        promptId: 'cloud-bpy-diablo-gothic-crypt-kitbash-script',
        stageLabel: 'Sinh Code bpy Dựng Modular Cổng & Cột Vỡ Chuẩn Grid 4m',
        deliverable: 'Script build_diablo_crypt_module.py xuất GLB snap khít + collision.',
        freeToolNote: 'Blender Cloud Headless bpy',
        variableBindings: {
          diablo_module_type: '{{module_spec}} trong {{crypt_region}}',
          grid_snap_spec: 'Grid 4.0m x 4.0m (height 4.5m), pivot góc chuẩn + UCX_ collision cho {{target_engine}}',
        },
      },
      {
        stepNumber: 3,
        promptId: 'cloud-bpy-auto-lod-pbr-bake-cloud-pipeline',
        stageLabel: 'Chạy Script Cloud Sinh LOD0–LOD2 & Bake Normal/AO Atlas',
        deliverable: 'Bộ GLB 3 cấp LOD kèm Normal/AO/Roughness pack nhẹ Draw Call.',
        freeToolNote: 'Blender Cloud Auto-LOD + Bake Script',
        variableBindings: {
          highpoly_mesh_source: 'Module High-Poly {{module_spec}}',
          lod_triangle_budgets:
            'LOD0 <= 8,000 tris, LOD1 <= 3,500 tris, LOD2 <= 1,200 tris; Texture Atlas 2048px',
        },
      },
      {
        stepNumber: 4,
        promptId: 'cloud-python-arpg-loot-icon-composite-pipeline',
        stageLabel: 'Ép Viền Hiếm & Khung Túi Đồ Hàng Loạt Bằng Python Pillow',
        deliverable: 'Hàng loạt icon vũ khí/giáp có glow rarity + manifest JSON.',
        freeToolNote: 'Python Pillow + NumPy CPU Batcher',
        variableBindings: {
          loot_rarity_tiers: '{{loot_spec}}',
          inventory_tile_size: '72x72 px/ô căn giữa an toàn + manifest JSON cho {{target_engine}}',
        },
      },
      {
        stepNumber: 5,
        promptId: 'cloud-shader-arpg-mana-life-orb-blood-liquid',
        stageLabel: 'Lập Trình Shader Bình Máu Sóng Sánh 3D Kèm Vành Kính',
        deliverable: 'Shader .gdshader / HLSL bình Máu/Nộ nứt phản quang chạy mượt 60fps.',
        freeToolNote: '{{target_engine}} Procedural Fragment Shader',
        variableBindings: {
          orb_shader_engine: '{{target_engine}}',
          liquid_fx_features:
            'Sóng mặt thoáng kép + xoáy máu fBm + cảnh báo tụt HP khẩn cấp + viền Fresnel thủy tinh',
        },
      },
    ],
  },
  {
    id: 'pipeline-diablo4-school2-leonardo-meshy-mixamo',
    title: "[T.Phái 2 · Diablo IV] Leonardo Web → Meshy/Tripo 3D → Mixamo Rig Quái Boss",
    badge: "T.Phái 2 · Diablo IV Web",
    productionTrack: 'external-web-plugins',
    vibeFocus: 'Diablo IV',
    vibeStyle: "External Web Concept-to-Rig Boss Pipeline",
    summary:
      "Kết hợp các nền tảng web hàng đầu không cần GPU tại máy: Leonardo.ai Web tạo concept quái A-pose sạch nền → Meshy/Tripo3D Web đúc lưới Quad 12k–15k tris → Mixamo Web auto-rig & gộp bộ anim → Blender MCP QC → ghép skill lửa Thiên Thạch.",
    targetEngineOrChannel: 'Godot 4 / Unity URP / UE5 Combat Scene',
    zeroCostToolchain: [
      'Leonardo.ai Web',
      'Meshy.ai / Tripo3D Web',
      'Mixamo Web Auto-Rig',
      'Blender MCP / CLI QC',
    ],
    estimatedTime: '3–5 giờ cho 1 Quái Boss có Full Combat Animation',
    sharedVariables: [
      {
        key: 'boss_concept',
        label: 'Quái Boss hoặc Class Anh hùng Diablo IV',
        placeholder: 'VD: Thủ lĩnh Undead Butcher giáp xương sườn hở cầm rìu lớn',
        defaultValue:
          'Ác quỷ Undead Butcher khổng lồ mang giáp xương nứt lửa và đại phủ rỉ máu kiểu Diablo IV',
      },
      {
        key: 'poly_target',
        label: 'Chuẩn Remesh & QC vào Engine',
        placeholder: 'VD: Meshy Quad Remesh 14k tris, texture 2K, pivot đáy 0,0,0',
        defaultValue:
          'Quad Remesh 12,000–15,000 tris, PBR 2K (giảm bóng nhựa), 1 unit = 1m cho Godot/Unity',
      },
      {
        key: 'combat_clips',
        label: 'Bộ Animation chiến đấu Mixamo',
        placeholder: 'VD: Idle, Run_InPlace, Heavy_Cleave, Roar, Death',
        defaultValue:
          'Idle, Run_InPlace, Attack_Combo_1, Heavy_Cleave, Stagger_Hit, Death gộp 1 file GLB NLA',
      },
      {
        key: 'target_engine',
        label: 'Game Engine triển khai',
        placeholder: 'VD: Godot 4 Forward+ hoặc Unity URP VFX Graph',
        defaultValue: 'Godot 4 Forward+ (AnimationTree + GPUParticles3D)',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'plugin-leonardo-web-diablo4-poe2-dark-concept',
        stageLabel: 'Tạo Concept Quái Boss A-Pose Sạch Nền Trên Leonardo Web',
        deliverable: 'Ảnh turnaround toàn thân nền phẳng #787D85 không vũ khí dính ngực.',
        freeToolNote: 'Leonardo.ai Web (Phoenix + Background Remover)',
        variableBindings: {
          arpg_concept_subject: '{{boss_concept}}',
          leonardo_preset_mode:
            'Leonardo Phoenix Concept Art, full-body front A-pose nền xám trung tính',
        },
      },
      {
        stepNumber: 2,
        promptId: 'plugin-meshy-tripo-web-arpg-boss-sculpt-to-rig',
        stageLabel: 'Đúc Mesh 3D & Quad Remesh Trên Meshy.ai / Tripo3D Web',
        deliverable: 'File GLB Quad clean {{poly_target}} đã soi kỹ lưng & gầm khớp.',
        freeToolNote: 'Meshy.ai Web / Tripo3D Web Cloud',
        variableBindings: {
          boss_reference_concept: '{{boss_concept}}',
          target_poly_platform: '{{poly_target}} tương thích {{target_engine}}',
        },
      },
      {
        stepNumber: 3,
        promptId: 'plugin-mixamo-web-arpg-character-anim-pipeline',
        stageLabel: 'Auto-Rig Mixamo Web & Gộp 6 Animation Clips Vào 1 GLB',
        deliverable: 'File GLB duy nhất chứa NLA Tracks chuẩn In-Place không xoắn vai.',
        freeToolNote: 'Mixamo Web + Blender NLA Merger',
        variableBindings: {
          character_archetype_3d: '{{boss_concept}} từ Meshy/Tripo',
          animation_clip_list: '{{combat_clips}}',
        },
      },
      {
        stepNumber: 4,
        promptId: 'plugin-blender-mcp-bridge-external-ai-qc',
        stageLabel: 'Kiểm Định Scale, Normals & Roughness Qua Blender MCP QC',
        deliverable: 'Báo cáo Pass/Fail JSON + file GLB đã ép roughness floor >= 0.25.',
        freeToolNote: 'Blender MCP / Headless QC Gate',
        variableBindings: {
          external_3d_asset_source: '{{boss_concept}} GLB sau bước Mixamo',
          engine_qa_target: '{{target_engine}} ({{poly_target}})',
        },
      },
      {
        stepNumber: 5,
        promptId: 'vfx-arpg-fire-meteor-nova-diablo-poe2',
        stageLabel: 'Ghép Skill VFX Thiên Thạch & Vòng Nổ Địa Ngục Cho Boss',
        deliverable: 'Timeline 4 pha Erosion Fire Shader + Scorched Ground Decal.',
        freeToolNote: '{{target_engine}} VFX + Erosion Shader',
        variableBindings: {
          fire_skill_concept:
            'Đòn giáng lửa địa ngục Fire Slam & Meteor Nova đi kèm {{boss_concept}}',
          vfx_target_engine: '{{target_engine}}',
        },
      },
    ],
  },
  {
    id: 'pipeline-poe2-school1-cloud-bpy-vaal-skilltree',
    title: "[T.Phái 1 · PoE 2] Blender Cloud bpy + Pure SVG/HUD → Bệ Thờ Vaal & Cây Kỹ Năng",
    badge: "T.Phái 1 · PoE 2 Cloud",
    productionTrack: 'free-cloud-code',
    vibeFocus: 'PoE 2',
    vibeStyle: "Path of Exile 2 Baroque Vaal & Deep Passive Tree",
    summary:
      "Xây dựng trọn gói đạo cụ & giao diện biểu tượng của Path of Exile 2 bằng code thuần và Blender Cloud: thiết kế giáp 3 cấp → script bpy sinh bệ thờ Vaal khảm đồng xỉn → SVG generator vẽ cây kỹ năng 3 cấp node → Python batcher ép viền loot → shader bình Mana/HP.",
    targetEngineOrChannel: 'Godot 4 / Unity URP Dark ARPG',
    zeroCostToolchain: [
      'Blender Cloud bpy Script',
      'Pure SVG Skill Tree Generator',
      'Python Pillow Loot Batcher',
      'GLSL/HLSL Liquid Globe Shader',
    ],
    estimatedTime: '6–9 giờ cho Hero Spec + Vaal Shrine + Full Skill/Loot UI',
    sharedVariables: [
      {
        key: 'hero_build',
        label: 'Class nhân vật & Chủ đề build PoE 2',
        placeholder: 'VD: Vaal Bloodmage hoặc Monk sét cầm trường thương',
        defaultValue:
          'Vaal Bloodmage mặc áo choàng da thẫm nạm phù điêu đồng xỉn & pháp trượng huyết ngọc',
      },
      {
        key: 'vaal_prop',
        label: 'Công trình / Hero prop chạm khắc Vaal',
        placeholder: 'VD: Bệ thờ đá obsidian Vaal có trụ rune xoay & lõi năng lượng đỏ',
        defaultValue:
          'Bệ thờ bậc thang Vaal obsidian viền đồng oxy hóa với trụ rune khắc nổi',
      },
      {
        key: 'skill_tree_theme',
        label: 'Cấu trúc Cây Kỹ Năng & Độ hiếm Loot',
        placeholder: 'VD: Small/Notable/Keystone Passive Nodes + Socket ngọc đỏ/lam/lục',
        defaultValue:
          'Passive Tree 3 cấp (Small Circle, Notable Hex/Gold, Keystone Ornate) + Sockets ngọc PoE 2',
      },
      {
        key: 'target_engine',
        label: 'Engine đích',
        placeholder: 'VD: Godot 4 Forward+ hoặc Unity URP',
        defaultValue: 'Godot 4 Forward+ / Unity URP Isometric ARPG',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'vibe-diablo4-poe2-character-class-armor-sets',
        stageLabel: 'Khóa Silhouette Class Nhân Vật & Phù Điêu Trang Bị 3 Cấp',
        deliverable: 'Art spec giáp Starter → Oriath Bronze → Vaal Endgame dễ đọc từ camera 50°.',
        freeToolNote: 'Claude / Gemini Character Silhouette Spec',
        variableBindings: {
          hero_class_concept: '{{hero_build}} phong cách Path of Exile 2',
          tier_progression:
            '3 Tiers nâng cấp: Act 1 Da sờn → Midgame Đồng xỉn → Endgame Vaal Ancient Glow',
        },
      },
      {
        stepNumber: 2,
        promptId: 'cloud-bpy-poe2-baroque-altar-pillar-generator',
        stageLabel: 'Chạy Script bpy Sinh Bệ Thờ Vaal Chạm Khắc & LOD0/LOD1',
        deliverable: 'Script build_poe2_vaal_altar.py xuất GLB có bronze specular sắc sảo.',
        freeToolNote: 'Blender Cloud Headless bpy',
        variableBindings: {
          poe2_prop_concept: '{{vaal_prop}} đồng bộ cùng {{hero_build}}',
          rune_detail_level: '4,500–6,500 tris + bản LOD1 giảm 50% + emissive rune mask',
        },
      },
      {
        stepNumber: 3,
        promptId: 'cloud-svg-canvas-arpg-skill-tree-node-atlas',
        stageLabel: 'Sinh Cây Kỹ Năng Vector SVG & Socket Ngọc Bằng Code Thuần',
        deliverable: 'Bộ khung SVG + PNG Retina cho 4 trạng thái (Locked/Available/Allocated/Hover).',
        freeToolNote: 'Python / Node.js Pure SVG Generator',
        variableBindings: {
          skill_tree_archetype: '{{skill_tree_theme}}',
          socket_icon_states:
            '4 trạng thái (Locked / Available / Allocated / Hover) xuất SVG gốc + PNG 128/256px',
        },
      },
      {
        stepNumber: 4,
        promptId: 'cloud-python-arpg-loot-icon-composite-pipeline',
        stageLabel: 'Đóng Gói Lưới Trang Bị & Ngọc Hỗ Trợ Bằng Python Batcher',
        deliverable: 'Bộ loot icons chuẩn ô lưới 1x1 / 1x2 / 2x3 + loot_icons_manifest.json.',
        freeToolNote: 'Python Pillow + NumPy CPU Batcher',
        variableBindings: {
          loot_rarity_tiers: 'Normal / Magic / Rare / Unique Vaal / Corrupted Mythic',
          inventory_tile_size:
            '72x72 px/ô căn chỉnh cho lưới PoE 2 + manifest JSON cho {{target_engine}}',
        },
      },
      {
        stepNumber: 5,
        promptId: 'cloud-shader-arpg-mana-life-orb-blood-liquid',
        stageLabel: 'Lập Trình Shader Bình Máu / Mana Kép Phong Cách PoE 2',
        deliverable: 'Code .gdshader / HLSL bình Máu/Mana có dòng xoáy fBm & phản quang kính.',
        freeToolNote: '{{target_engine}} Procedural HUD Shader',
        variableBindings: {
          orb_shader_engine: '{{target_engine}}',
          liquid_fx_features:
            'Bình Máu & Mana đôi có Energy Shield overlay, bọt khí và phản xạ kính dày',
        },
      },
    ],
  },
  {
    id: 'pipeline-poe2-school2-hunyuan-midjourney-pbr',
    title: "[T.Phái 2 · PoE 2] Midjourney/Ideogram Web + Hunyuan3D Cloud + PolyHaven PBR Remix",
    badge: "T.Phái 2 · PoE 2 Web",
    productionTrack: 'external-web-plugins',
    vibeFocus: 'PoE 2',
    vibeStyle: "Midjourney Mood + HF Hunyuan3D Cloud + CC0 PBR",
    summary:
      "Quy trình hoàn thiện biome, prop & skill icon cho Path of Exile 2 chỉ bằng dịch vụ cloud miễn phí/web: Midjourney Web khóa mood `--sref` & sàn `--tile` → Hunyuan3D Cloud Space dựng prop 3D → Ideogram/Recraft vẽ bộ rune & icon kỹ năng → mix PBR PolyHaven CC0 → Blender MCP QC.",
    targetEngineOrChannel: 'Godot 4 Forward+ / Unreal 5 / Unity URP',
    zeroCostToolchain: [
      'Midjourney Web (--sref & --tile)',
      'Hunyuan3D HuggingFace Cloud Space',
      'Ideogram 3.0 / Recraft V3 Web',
      'PolyHaven CC0 + Blender MCP QC',
    ],
    estimatedTime: '4–7 giờ cho trọn bộ Environment Biome + Props + Skill Icons',
    sharedVariables: [
      {
        key: 'biome_theme',
        label: 'Biome / Khu vực Path of Exile 2',
        placeholder: 'VD: Rừng mưa Vaal cổ đại ngập rễ đá obsidian và tàn tích đền thờ',
        defaultValue:
          'Rừng rậm Vaal cổ đại ngập nước kết hợp phế tích đá đen và ánh đuốc ẩm ướt kiểu PoE 2',
      },
      {
        key: 'prop_concept',
        label: 'Prop 3D cần dựng qua Hunyuan3D Cloud',
        placeholder: 'VD: Tượng đá thiên thần cụt cánh & rương kho báu xích sắt Vaal',
        defaultValue:
          'Cột totem đá khắc mặt quỷ Vaal và rương kho báu khóa đồng oxy hóa',
      },
      {
        key: 'rune_icons',
        label: 'Bộ Skill Icons & Cổ ngữ Rune cần vẽ',
        placeholder: 'VD: 6 icon skill hệ Huyết / Sét / Độc chuẩn lưới 1:1',
        defaultValue:
          'Bộ 6 icon chiêu thức PoE 2 (Huyết Trảm, Thiên Thạch, Xích Sét, Bẫy Gai, Lời Nguyền, Hào Quang)',
      },
      {
        key: 'target_engine',
        label: 'Game Engine đích',
        placeholder: 'VD: Godot 4 Forward+ hoặc Unity URP',
        defaultValue: 'Godot 4 Forward+ (GLB PBR OpenGL)',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'plugin-midjourney-web-arpg-isometric-biome-cards',
        stageLabel: 'Khóa Moodboard & Sàn Lặp --tile Trên Midjourney Web',
        deliverable: 'Key Art Loading 16:9 + Sàn đá ướt seamless --tile làm chuẩn --sref.',
        freeToolNote: 'Midjourney Web (--sref / --tile)',
        variableBindings: {
          biome_key_subject: '{{biome_theme}}',
          mj_aspect_stylize: 'Key Mood --ar 16:9 --stylize 240 + Ground Floor --tile --ar 1:1',
        },
      },
      {
        stepNumber: 2,
        promptId: 'plugin-hunyuan3d-cloud-space-prop-cleanup',
        stageLabel: 'Tạo Prop 3D 0đ Trên Hunyuan3D Cloud Space & Hạ Lưới < 4k',
        deliverable: 'Mesh 3D tối ưu < 4,000 tris đã cắt mảnh vụn & đặt pivot tại đáy.',
        freeToolNote: 'HuggingFace Hunyuan3D-2 Cloud + Blender Clean Script',
        variableBindings: {
          prop_3d_subject: '{{prop_concept}} trong {{biome_theme}}',
          cleanup_target_spec:
            'Decimate < 4,000 tris, origin (0,0,0) ở đáy, export GLB cho {{target_engine}}',
        },
      },
      {
        stepNumber: 3,
        promptId: 'plugin-ideogram-recraft-arpg-loot-glyph-atlas',
        stageLabel: 'Sinh Bộ Skill Icon & Cổ Ngữ Rune Bằng Ideogram / Recraft',
        deliverable: '6–12 icon 1:1 sắc nét ngay ở kích thước 48px giữ cùng một Style Set.',
        freeToolNote: 'Ideogram 3.0 & Recraft V3 Icon Set',
        variableBindings: {
          icon_or_rune_set: '{{rune_icons}}',
          canvas_aspect_ratio: '1:1 nền đen #050507, safe-margin 82%, xuất SVG/PNG tách nền',
        },
      },
      {
        stepNumber: 4,
        promptId: 'plugin-polyhaven-ambientcg-cloud-pbr-remix',
        stageLabel: 'Trộn Vật Liệu Đá Ướt & Đồng Xỉn Từ Thư Viện CC0 PolyHaven',
        deliverable: 'Texture ORM (AO/Roughness/Metallic) nén VRAM + Normal Map chuẩn OpenGL.',
        freeToolNote: 'PolyHaven + AmbientCG + ORM Packer',
        variableBindings: {
          pbr_material_target: 'Sàn đá & phế tích trong {{biome_theme}} + bề mặt {{prop_concept}}',
          weathering_story:
            'Đá ẩm vũng nước (Roughness 0.08) tương phản đá khô & đồng gỉ verdigris (ORM 2K)',
        },
      },
      {
        stepNumber: 5,
        promptId: 'plugin-blender-mcp-bridge-external-ai-qc',
        stageLabel: 'Quét QC Toàn Bộ Asset Web Qua Blender MCP Trước Khi Import',
        deliverable: 'Báo cáo JSON Pass/Fail + gói GLB chuẩn 1m đồng bộ cho {{target_engine}}.',
        freeToolNote: 'Blender MCP / Python QC Gate',
        variableBindings: {
          external_3d_asset_source: '{{prop_concept}} từ Hunyuan3D Cloud + vật liệu PolyHaven',
          engine_qa_target: '{{target_engine}}: 1 unit = 1m, bottom-pivot, <= 2 material slots',
        },
      },
    ],
  },
  {
    id: 'pipeline-arpg-skill-vfx-sfx-combat',
    title: 'ARPG Skill VFX + Slash Trail + Combat SFX Layering',
    badge: 'VFX & Game Feel',
    productionTrack: 'free-cloud-code',
    vibeFocus: 'Multi-Vibe',
    vibeStyle: 'High-Contrast Combat & Elemental Shaders',
    summary:
      'Đồng bộ toàn diện một bộ chiêu thức ARPG: Từ Particle AoE trên sàn → Lưới vệt chém vũ khí 3D → Tấm Flipbook Texture đóng gói kênh RGBA → Nhịp rung camera Hitstop → Đóng lớp âm thanh Audacity + Vital.',
    targetEngineOrChannel: 'Godot 4 GPUParticles3D / Unity VFX Graph + Audio',
    zeroCostToolchain: ['Blender Mesh Trails', 'Blender Noise Baker', 'Godot .gdshader', 'Vital Synth + Audacity'],
    estimatedTime: '4–6 giờ cho 1 Bộ kỹ năng hoàn chỉnh',
    sharedVariables: [
      {
        key: 'skill_theme',
        label: 'Chủ đề kỹ năng & Nguyên tố chính',
        placeholder: 'VD: Thiên thạch lửa địa ngục rọi xuống vỡ thành tàn tro và sóng xung kích',
        defaultValue:
          'Thiên thạch lửa địa ngục kèm sóng xung kích nứt mặt đất & tro tàn bay lơ lửng',
      },
      {
        key: 'weapon_class',
        label: 'Vũ khí / Nhân vật thi triển',
        placeholder: 'VD: Đại kiếm Hắc Diện Thạch / Pháp sư Hỏa Ngục',
        defaultValue: 'Chiến binh Đại Kiếm Hắc Ám + Bùng nổ ấn chú mặt đất',
      },
      {
        key: 'vfx_engine',
        label: 'Engine & Shader đích',
        placeholder: 'VD: Godot 4 .gdshader + GPUParticles3D',
        defaultValue: 'Godot 4 GPUParticles3D + Custom .gdshader Additive/Dissolve',
      },
      {
        key: 'audio_spec',
        label: 'Chuẩn xuất âm thanh Combat',
        placeholder: 'VD: 4 biến thể mỗi SFX, OGG 48kHz chuẩn -14 LUFS',
        defaultValue: '4 biến thể pitch/timbre mỗi pha chiêu thức, WAV/OGG 48kHz chuẩn hóa -14 LUFS',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'vfx-arpg-fire-meteor-nova-diablo-poe2',
        stageLabel: 'Kiến Trúc Skill VFX Đa Lớp (Telegraph → Impact → Residual)',
        deliverable: 'Sơ đồ timing 3 pha (Báo động ranh giới / Va chạm HDR / Tro khói tan), tối ưu overdraw GPU.',
        freeToolNote: '{{vfx_engine}}',
        variableBindings: {
          fire_skill_concept: '{{skill_theme}} thi triển bởi {{weapon_class}}',
          vfx_target_engine: '{{vfx_engine}}',
        },
      },
      {
        stepNumber: 2,
        promptId: 'vfx-melee-sword-slash-ribbon-smear-trails',
        stageLabel: 'Dựng Arc Mesh & Shader Vệt Chém Sắc Lẹm',
        deliverable: 'Mesh vòng cung UV sạch + công thức shader UV Erosion cuộn rách không bị đục khối.',
        freeToolNote: 'Blender Custom Arc + Shader Erosion',
        variableBindings: {
          weapon_slash_style: 'Vệt chém cho {{weapon_class}} mang chất {{skill_theme}}',
          slash_tech_stack: 'Custom Arc Mesh từ Blender + Erosion Shader trên {{vfx_engine}}',
        },
      },
      {
        stepNumber: 3,
        promptId: 'asset-vfx-flipbook-texture-sheet-pack',
        stageLabel: 'Đóng Gói VFX Flipbook 6x6 & Channel Packing RGBA',
        deliverable: 'Bộ Texture Pack 2048px gom 3 kênh Grayscale vào R/G/B tiết kiệm 3 lần VRAM.',
        freeToolNote: 'Blender Procedural Baker / Krita',
        variableBindings: {
          vfx_pack_theme: 'Khói lửa, tia sét, vòng sóng vỡ và noise mask cho {{skill_theme}}',
          vfx_budget_rules: 'Atlas 2048px Channel-Packed chạy 60fps trên {{vfx_engine}}',
        },
      },
      {
        stepNumber: 4,
        promptId: 'anim-blender-camera-shake-skill-cinematic-cut',
        stageLabel: 'Đồng Bộ Hitstop, Micro Screen-Shake & FOV Punch',
        deliverable: 'Tham số Trauma Shake có hướng + Hitstop 40–60ms trả camera mượt không gây chóng mặt.',
        freeToolNote: 'Godot Camera3D Rig / Blender Preview',
        variableBindings: {
          cinematic_moment: 'Khoảnh khắc tung chiêu {{skill_theme}} bằng {{weapon_class}}',
          camera_transition_rule:
            'Hitstop 45ms + Directional Trauma Decay + trả mượt về góc Isometric trong 0.35s',
        },
      },
      {
        stepNumber: 5,
        promptId: 'free-audacity-vital-game-combat-sfx-layering',
        stageLabel: 'Tổng Hợp Âm Thanh Sub-Bass + Transient + Tail (0đ)',
        deliverable: 'Công thức synth Vital + chuỗi EQ/Limiter trong Audacity tạo 4 biến thể không bị mỏi tai.',
        freeToolNote: 'Vital Free Synth + Audacity (0đ)',
        variableBindings: {
          sfx_action_target:
            'Whoosh khởi động + Va chạm trầm + Tiếng nổ vỡ tàn lửa của {{skill_theme}} ({{weapon_class}})',
          target_audio_spec: '{{audio_spec}}',
        },
      },
    ],
  },
  {
    id: 'pipeline-modular-dungeon-props-atlas',
    title: 'Modular Dungeon + 20 Props Atlas & LookDev (Blender 0đ)',
    badge: 'Environment & Props',
    productionTrack: 'free-cloud-code',
    vibeFocus: 'Diablo IV',
    vibeStyle: 'Modular Kitbash · Single Trim Sheet',
    summary:
      'Xây dựng trọn bộ kit hầm ngục & công trình có thể lắp ghép vô tận trên grid thống nhất: Geometry Nodes làm nứt vỡ/rêu phủ ngẫu nhiên → Nướng chung 1 tấm Trim Sheet 2048px tiết kiệm draw-call → Kiểm tra xuất GLB/FBX không lỗi xoay/scale → Lên ánh sáng chuẩn trong Engine.',
    targetEngineOrChannel: 'Godot 4 / Unity URP / UE5 Modular Level',
    zeroCostToolchain: ['Blender 4.2 GeoNodes', 'Material Maker (0đ)', 'Cycles Trim Bake', 'Godot / Unity'],
    estimatedTime: '8–12 giờ cho trọn 1 Biome Kit',
    sharedVariables: [
      {
        key: 'dungeon_theme',
        label: 'Chủ đề kiến trúc hầm ngục / môi trường',
        placeholder: 'VD: Hầm mộ đá Gothic ngập nước rêu ẩm và rào sắt rỉ',
        defaultValue:
          'Hầm mộ đá Gothic & Cổng vòm đổ nát lót gạch ẩm có xích sắt và tượng đá nứt',
      },
      {
        key: 'grid_unit',
        label: 'Hệ lưới Snap & Độ phân giải Trim',
        placeholder: 'VD: Lưới 4m x 4m, tường cao 4m, Trim Sheet 2048px',
        defaultValue: 'Grid 4m x 4m (Wall 4x4m, Pillar 1x1x4m), 1 Trim Sheet 2048px + 2 Tileables',
      },
      {
        key: 'target_engine',
        label: 'Engine đích & Format xuất',
        placeholder: 'VD: Godot 4 GLB hoặc Unity FBX',
        defaultValue: 'Godot 4 Forward+ (.glb) & Unity URP (.fbx)',
      },
      {
        key: 'biome_lighting',
        label: '3 Preset ánh sáng LookDev kiểm chứng',
        placeholder: 'VD: Đuốc ấm tối, Sương mù xám lạnh, Đêm trăng xanh',
        defaultValue: 'Đuốc ấm hầm ngục, Sương mù ẩm lạnh và Đêm trăng xanh ma mị',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'vibe-diablo4-poe2-isometric-dungeon-crypt-kit',
        stageLabel: 'Quy Hoạch Danh Mục Mảnh Ghép & Luật Che Tầm Nhìn',
        deliverable: 'Danh sách Wall/Corner/Pillar/Arch/Floor kèm quy tắc dither cut-away không che mất nhân vật.',
        freeToolNote: 'Blender Collection Grid Layout',
        variableBindings: {
          dungeon_architecture_type: '{{dungeon_theme}}',
          isometric_camera_spec: 'Camera 48° FOV 38°, hệ lưới {{grid_unit}}, tự cut-away tường tiền cảnh',
        },
      },
      {
        stepNumber: 2,
        promptId: 'free-blender-geonodes-procedural-dungeon-kit',
        stageLabel: 'Dựng Blender Geometry Nodes Tạo Biến Thể Đá Vỡ & Rêu',
        deliverable: 'Cây node kéo Seed tạo ngay 10 biến thể gạch vỡ cạnh Voronoi và rêu phủ mặt trên.',
        freeToolNote: 'Blender 4.2 Geometry Nodes',
        variableBindings: {
          dungeon_theme_grid: '{{dungeon_theme}} bám lưới {{grid_unit}}',
          damage_and_wear: 'Slider độ sứt cạnh Voronoi, rêu phủ hướng Z+ và Seed ngẫu nhiên không trùng lặp',
        },
      },
      {
        stepNumber: 3,
        promptId: 'asset-modular-kitbash-trim-sheet-atlas',
        stageLabel: 'Thiết Kế 1 Tấm Trim Sheet 2048px Cho Toàn Bộ Mảnh Ghép',
        deliverable: 'Bố cục dải Trim ngang/dọc chia tỷ lệ phào chỉ, bậc thềm, gạch viền giảm mạnh Draw Call.',
        freeToolNote: 'Blender Sculpt + Material Maker / Cycles Bake',
        variableBindings: {
          env_architecture: 'Tường, cột, vòm cửa, cầu thang và 15 props đi kèm cho {{dungeon_theme}}',
          grid_units: '{{grid_unit}}',
        },
      },
      {
        stepNumber: 4,
        promptId: 'asset-cross-engine-fbx-glb-qa-checklist',
        stageLabel: 'Kiểm Tra Trục Tọa Độ, Collision Convex & Kênh Texture',
        deliverable: 'Batch export đúng scale 1.0, không lỗi lộn trục -90°, kiểm chuẩn Linear vs. sRGB.',
        freeToolNote: 'Blender Export Presets + Checklist QA',
        variableBindings: {
          export_pipeline_pair: 'Chuyển giao Modular Kit & Props từ Blender 4.2 sang {{target_engine}}',
          common_import_bugs:
            'Xoay X -90°, sai scale 100x, gãy smoothing groups và map Roughness/ARM bị nhận nhầm sRGB',
        },
      },
      {
        stepNumber: 5,
        promptId: 'free-godot-unity-asset-import-lookdev-scene',
        stageLabel: 'Lắp Cảnh LookDev Kiểm Thử Đọc Hình Trên 3 Preset Ánh Sáng',
        deliverable: 'Sân khấu LookDev test tương phản mặt sàn vs. prop dưới ánh sáng đuốc/sương mù/trăng.',
        freeToolNote: '{{target_engine}} LookDev Scene',
        variableBindings: {
          engine_choice: '{{target_engine}}',
          game_biome_presets: '{{biome_lighting}} áp dụng cho {{dungeon_theme}}',
        },
      },
    ],
  },
  {
    id: 'pipeline-stylized-hades-anime-3d-sprite',
    title: 'Stylized Hades / Anime 3D + Baker Sprite Sheet 8 Hướng',
    badge: 'Stylized NPR & Sprite Baker',
    productionTrack: 'free-cloud-code',
    vibeFocus: 'Multi-Vibe',
    vibeStyle: 'Bold Ink Cel-Shaded · Dual-Pipeline 3D/2D',
    summary:
      'Kết hợp nét mực đậm & bóng đổ sắc cạnh kiểu Hades/Genshin trên mô hình 3D sạch → Đi lại lưới Retopo nhẹ mượt khi gập khớp → Xếp UV cùng Texel Density → Render nướng thẳng từ Blender thành Sprite Sheet 8 hướng cho game 2.5D.',
    targetEngineOrChannel: 'Godot / Unity / GameMaker (Cả 3D NPR & Pre-rendered 2D)',
    zeroCostToolchain: ['Blender NPR Shader', 'Face SDF Node', 'Texel Density Checker', 'Blender Orthographic Baker'],
    estimatedTime: '8–14 giờ cho 1 Nhân vật hoàn chỉnh',
    sharedVariables: [
      {
        key: 'hero_subject',
        label: 'Nhân vật Stylized & Vũ khí đặc trưng',
        placeholder: 'VD: Nữ chiến binh sử thi cầm thương lửa, áo choàng viền vàng',
        defaultValue:
          'Nữ pháp sư / chiến binh thần thoại cầm thương ánh sáng, áo choàng bay phân mảng đậm nét',
      },
      {
        key: 'shader_direction',
        label: 'Hướng dựng bóng & Đường viền Stylized',
        placeholder: 'VD: Bóng cứng 2 nấc kèm Shadow Brush + Rim tách nền sắc nét',
        defaultValue:
          'Bóng cel-shaded 2 nấc có họa tiết cọ vẽ ở viền chuyển (Shadow Brush) + Inverted Hull Outline sạch',
      },
      {
        key: 'poly_target',
        label: 'Ngân sách đa giác mục tiêu LOD0',
        placeholder: 'VD: 18,000–24,000 triangles sẵn sàng chạy mượt cả mobile & PC',
        defaultValue: '18,000–24,000 triangles với topology 3 vòng quanh khuỷu tay, vai và đầu gối',
      },
      {
        key: 'sprite_output',
        label: 'Thông số xuất Sprite Sheet (nếu dùng 2D Isometric)',
        placeholder: 'VD: Isometric 2:1, ô 256x256px nền trong suốt, 8 hướng',
        defaultValue:
          'Camera Orthographic Isometric 60°, ô 256x256px nền trong suốt PNG, pack thành sprite sheet 8 hướng',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'vibe-hades-supergiant-isometric-bold-ink-art',
        stageLabel: 'Khóa Mảng Mực Đậm, Bóng Cứng & Rim Light Kiểu Hades',
        deliverable: 'Quy ước mảng đen sâu đặc trưng, chuyển màu gradient ấm-lạnh trên da & giáp.',
        freeToolNote: 'Blender NPR / Krita Paint Spec',
        variableBindings: {
          mythic_subject: '{{hero_subject}}',
          pipeline_format: '{{shader_direction}}',
        },
      },
      {
        stepNumber: 2,
        promptId: 'vibe-genshin-ghibli-stylized-anime-3d-shader',
        stageLabel: 'Thiết Lập Face SDF & Smooth Normal Outline Trong Blender',
        deliverable: 'Cấu hình Normal Proxy giúp bóng mũi/má khuôn mặt 3D không bị lem bẩn ở mọi góc xoay.',
        freeToolNote: 'Blender Shader Nodes + Data Transfer Modifier',
        variableBindings: {
          anime_asset_focus: '{{hero_subject}} đi theo hướng {{shader_direction}}',
          outline_shadow_method: 'Face SDF Shadow Map + Normal Proxy + Inverted Hull Thickness Map',
        },
      },
      {
        stepNumber: 3,
        promptId: 'blender-retopology-game-ready-quad-flow',
        stageLabel: 'Retopology Quad Sạch Bảo Toàn Khớp Vai / Đầu Gối',
        deliverable: 'Lưới All-Quad tối ưu đúng edge loop gập khớp theo chuẩn {{poly_target}}.',
        freeToolNote: 'Blender PolyBuild + Shrinkwrap',
        variableBindings: {
          retopo_asset: 'Nhân vật "{{hero_subject}}" phong cách {{shader_direction}}',
          poly_budget: '{{poly_target}}',
        },
      },
      {
        stepNumber: 4,
        promptId: 'blender-uv-unwrap-texel-density-udim',
        stageLabel: 'Trải UV Đồng Nhất Texel Density & Chống Rò Mipmap',
        deliverable: 'UV layout xếp thẳng hàng cho họa tiết vải/giáp, ưu tiên diện tích lớn cho mặt và ngực.',
        freeToolNote: 'Blender UV Editor + Padding 16px',
        variableBindings: {
          uv_asset_type: 'Bộ trang phục & vũ khí của {{hero_subject}} ({{poly_target}})',
          uv_engine_rules: 'Texel Density đồng nhất, Padding >= 16px @ 2048px, dời đảo UV đối xứng +1 U-tile',
        },
      },
      {
        stepNumber: 5,
        promptId: 'free-blender-3d-to-2d-isometric-sprite-baker',
        stageLabel: 'Bake Tự Động Thành Sprite Sheet 8 Hướng Từ Mô Hình 3D',
        deliverable: 'Script Python `bpy` xoay giàn camera 8 hướng tự render và ghép Sprite Sheet chuẩn pixel.',
        freeToolNote: 'Blender Python `bpy` + ImageMagick / LibreSprite',
        variableBindings: {
          sprite_subject_actions: '{{hero_subject}}: Idle (6f), Run (8f), 3-Hit Combo (8f), Dash (5f) × 8 hướng',
          camera_and_cell_spec: '{{sprite_output}}',
        },
      },
    ],
  },
  {
    id: 'pipeline-brand-identity-print-social',
    title: 'Brand Identity, Wordmark Việt Hóa, In Ấn CMYK & Social Kit',
    badge: 'Graphic Design Studio',
    productionTrack: 'external-web-plugins',
    vibeFocus: 'Multi-Vibe',
    vibeStyle: 'Swiss Grid · Vietnamese Typography · Prepress Safe',
    summary:
      'Quy trình chuẩn Agency đồ họa: Từ lưới Logo cân bằng quang học → Đi nét Wordmark tiếng Việt có dấu không lệch trọng tâm → Đóng bộ Brand Guidelines đa điểm chạm → Xuất file In Ấn CMYK đúng chuẩn nhà in → Nhân bản bộ Template Social Media chạy quanh năm.',
    targetEngineOrChannel: 'Figma / Inkscape / Scribus / Krita & Print Offset',
    zeroCostToolchain: ['Inkscape Vector', 'Figma Free Tier', 'Scribus CMYK PDF', 'Canva / Figma Master'],
    estimatedTime: '6–10 giờ cho 1 Bộ nhận diện Brand hoàn chỉnh',
    sharedVariables: [
      {
        key: 'brand_brief',
        label: 'Lĩnh vực, tính cách thương hiệu & định vị',
        placeholder: 'VD: Thương hiệu Cà phê rang xay đặc sản Việt Nam theo phong cách tối giản đương đại',
        defaultValue:
          'Studio & Thương hiệu Cà phê đặc sản Tây Nguyên kết hợp không gian sáng tạo tối giản cao cấp',
      },
      {
        key: 'brand_name_vi',
        label: 'Tên thương hiệu Tiếng Việt (Chú ý dấu thanh)',
        placeholder: 'VD: MỘC QUÁN / TRẦM RANG / ĐẤT ĐỎ',
        defaultValue: 'TRẦM RANG — Tinh Hoa Cà Phê Việt',
      },
      {
        key: 'print_item',
        label: 'Ấn phẩm in ấn trọng điểm',
        placeholder: 'VD: Hộp giấy cà phê 250g ép kim + Túi giấy kraft',
        defaultValue: 'Hộp giấy đựng hạt 250g có ép kim đồng (Foil Stamping) & túi giấy kraft tay cầm',
      },
      {
        key: 'social_channels',
        label: 'Kênh truyền thông & định dạng chính',
        placeholder: 'VD: Facebook/Instagram 4:5, Carousel kiến thức, TikTok Cover 9:16',
        defaultValue: 'Figma Master Kit cho Facebook/Instagram 4:5 (1080x1350), Carousel 5 trang và 9:16 Reels Cover',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'graphic-logo-grid-optical-balance-system',
        stageLabel: 'Thiết Kế Hệ Lưới Logo & Cân Bằng Quang Học Đa Kích Thước',
        deliverable: 'Quy ước lưới dựng hình, Vùng an toàn (Clear Space), Optical Compensation ở 16px favicon.',
        freeToolNote: 'Inkscape / Figma Vector Grid',
        variableBindings: {
          brand_logo_brief: '{{brand_brief}} — Thương hiệu "{{brand_name_vi}}"',
          logo_usage_sizes: 'Từ Favicon 16px, tem nắp cốc đến biển hiệu ngoài trời',
        },
      },
      {
        stepNumber: 2,
        promptId: 'graphic-vietnamese-wordmark-custom-lettering',
        stageLabel: 'Đi Nét Wordmark & Xử Lý Dấu Tiếng Việt Độc Bản',
        deliverable: 'Quy tắc đặt dấu mũ/móc/dấu nặng (ă, â, ô, ơ, ư, nặng) giữ chữ sắc mà không bị chật.',
        freeToolNote: 'Inkscape Bezier Paths / FontLab',
        variableBindings: {
          vn_brand_words: '{{brand_name_vi}}',
          lettering_aesthetic: 'Thể hiện trọn cá tính của {{brand_brief}}, cân bằng khoảng thở dấu thanh',
        },
      },
      {
        stepNumber: 3,
        promptId: 'graphic-brand-identity-guidelines-book',
        stageLabel: 'Đóng Cuốn Brand Identity Guidelines 60/30/10',
        deliverable: 'Bảng màu HEX/RGB/CMYK/Pantone, cặp font Việt hóa, hệ đồ họa phụ trợ & Do/Don\'t.',
        freeToolNote: 'Figma Slides / Scribus',
        variableBindings: {
          brand_identity_scope: 'Thương hiệu {{brand_name_vi}} — {{brand_brief}}',
          brand_touchpoints: 'Web/App Digital, {{print_item}} và {{social_channels}}',
        },
      },
      {
        stepNumber: 4,
        promptId: 'graphic-print-prepress-cmyk-foil-spec',
        stageLabel: 'Kiểm Toán File Prepress CMYK, Bleed 3mm & Lớp Ép Kim',
        deliverable: 'Checklist Tràn lề 3mm, Total Ink Limit <= 300%, chuyển đen K-100%, tách lớp Spot UV/Foil.',
        freeToolNote: 'Scribus CMYK PDF/X-1a Export (0đ)',
        variableBindings: {
          print_deliverable: '{{print_item}} cho {{brand_name_vi}}',
          press_specs: 'In Offset CMYK 300 DPI, Bleed 3mm, TIL <= 300%, bế khuôn + ép kim Spot channel',
        },
      },
      {
        stepNumber: 5,
        promptId: 'graphic-social-media-visual-kit-templates',
        stageLabel: 'Xuất Bộ Master Template Social 5 Dạng Bài Dùng Quanh Năm',
        deliverable: 'Hệ template Spotlight / Carousel / Testimonial / Before-After / Event khớp Safe Zone.',
        freeToolNote: '{{social_channels}}',
        variableBindings: {
          social_kit_brands: 'Bộ nhận diện {{brand_name_vi}} ({{brand_brief}})',
          social_platforms_tools: '{{social_channels}}',
        },
      },
    ],
  },
  {
    id: 'pipeline-solo-indie-vertical-slice',
    title: 'Solo Indie Vertical Slice → Demo Steam Next Fest',
    badge: 'Game Dev Full Loop',
    productionTrack: 'free-cloud-code',
    vibeFocus: 'Multi-Vibe',
    vibeStyle: 'Playable Demo · Combat Juice · Steam Ready',
    summary:
      'Lộ trình khép kín cho solo/nhóm nhỏ 1–3 người đóng một bản chơi thử sắc bén: Khóa GDD 1 trang → Thiết kế Core Loop gây nghiện → Tuning độ nảy Combat Hitstop → Dựng kiến trúc GDScript FSM sạch sẽ trong Godot 4 → Tối ưu trang Steam Capsule & Wishlist.',
    targetEngineOrChannel: 'Godot 4.3+ / Steamworks Coming Soon Page',
    zeroCostToolchain: ['Godot 4 (MIT 0đ)', 'Blender / Krita', 'Git LFS / GitHub', 'Audacity'],
    estimatedTime: '4–8 tuần cho bản Vertical Slice Demo',
    sharedVariables: [
      {
        key: 'game_pitch',
        label: 'Ý tưởng Game & USP khác biệt cốt lõi',
        placeholder: 'VD: Action Roguelike 2.5D nơi mọi chiêu thức đều khắc chế & nảy địa hình',
        defaultValue:
          'Action Roguelike Dark Fantasy góc nhìn trên cao nơi người chơi ghép cổ ngữ trực tiếp lên đòn đánh kiếm để biến đổi hiệu ứng chiêu thức',
      },
      {
        key: 'team_setup',
        label: 'Quy mô nhóm & Mục tiêu phạm vi Demo',
        placeholder: 'VD: 1 Dev + 1 Artist làm 15h/tuần trong 8 tuần tới bản Playtest 15 phút',
        defaultValue: 'Nhóm 1–2 người tự build, nhắm bản Playable Demo dài 20 phút với 1 Biome và 1 Boss hoàn chỉnh',
      },
      {
        key: 'combat_style',
        label: 'Phong cách Combat & Game Feel',
        placeholder: 'VD: Cận chiến đầm tay kèm Dash I-frame và Parry phản đòn',
        defaultValue: 'Combat tốc độ trung-nhanh, cận chiến 3-hit combo kết hợp Dash I-frame và Parry nảy tia lửa',
      },
      {
        key: 'launch_window',
        label: 'Lịch ra mắt & Mục tiêu Steam Next Fest',
        placeholder: 'VD: Mở trang Coming Soon trước 4 tháng, tham gia Steam Next Fest kỳ tới',
        defaultValue: 'Mở trang Coming Soon trong 30 ngày, chạy Demo Steam Next Fest trong 4 tháng tới',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'game-gdd-onepager-pillar-spec',
        stageLabel: 'Khóa GDD 1 Trang, 3 Design Pillars & Danh Sách Anti-Scope',
        deliverable: 'Khung phạm vi chống phình feature (Scope Creep) để team nhỏ thực sự ship kịp bản Demo.',
        freeToolNote: 'Markdown / Notion GDD',
        variableBindings: {
          game_concept: '{{game_pitch}}',
          team_constraints: '{{team_setup}}',
        },
      },
      {
        stepNumber: 2,
        promptId: 'game-core-loop-meta-retention-architect',
        stageLabel: 'Thiết Kế Core Loop 30 Giây → Run Loop → Meta Progression',
        deliverable: 'Vòng lặp phần thưởng rủi ro giúp người chơi Next Fest muốn bấm "Chơi Thêm 1 Run Nữa".',
        freeToolNote: 'Game Design Diagram',
        variableBindings: {
          genre_mechanics: 'Vòng lặp chiến đấu + nâng cấp cho {{game_pitch}}',
          target_session: 'Run 15–20 phút giàu buildcraft khả thi với {{team_setup}}',
        },
      },
      {
        stepNumber: 3,
        promptId: 'game-combat-feel-juice-hitstop-spec',
        stageLabel: 'Tuning Input Buffer, Coyote Time & Hitstop Combat Juice',
        deliverable: 'Bảng con số ms chuẩn cho Input Buffer, Hitstop 45ms, Knockback Curve và Sound Trigger.',
        freeToolNote: 'Godot Engine Physics + Tweens',
        variableBindings: {
          combat_archetype: '{{combat_style}} trong {{game_pitch}}',
          frame_budget: '60fps locked — Input Buffer 120ms, Hitstop 45ms, Recovery Cancel',
        },
      },
      {
        stepNumber: 4,
        promptId: 'godot4-gdscript-fsm-signal-architecture',
        stageLabel: 'Viết Kiến Trúc Node-State-Signal Trong Godot 4 Không Spaghetti',
        deliverable: 'Code mẫu Player State Machine, Hitbox/Hurtbox Components & EventBus decoupling hoàn chỉnh.',
        freeToolNote: 'Godot 4.3+ Typed GDScript',
        variableBindings: {
          godot_entity_scope: 'Player & Boss State Machine + Hitbox/Hurtbox cho {{combat_style}}',
          godot_version: 'Godot 4.3+ Typed GDScript',
        },
      },
      {
        stepNumber: 5,
        promptId: 'game-steam-indie-launch-capsule-wishlist',
        stageLabel: 'Tối Ưu Steam Store Capsule, Short Description & GIF Hooks',
        deliverable: 'Checklist ảnh Capsule 460x215 / 616x353, 5 GIF đầu trang và chiến dịch Next Fest.',
        freeToolNote: 'Steamworks Store + Krita Capsule Layout',
        variableBindings: {
          steam_game_pitch: '{{game_pitch}}',
          launch_timeline: '{{launch_window}}',
        },
      },
    ],
  },
  {
    id: 'pipeline-ai-agent-rag-production',
    title: 'Production Hybrid RAG + Multi-Agent + Eval & CI/CD Hardening',
    badge: 'Full-Stack AI System',
    productionTrack: 'free-cloud-code',
    vibeFocus: 'Multi-Vibe',
    vibeStyle: 'Enterprise Reliability · Strict JSON · Zero-Hallucination',
    summary:
      'Dây chuyền kỹ thuật phần mềm AI hoàn chỉnh: Từ thiết kế Hybrid RAG tìm đúng ngữ cảnh → Điều phối Multi-Agent giới hạn ngân sách & công cụ → Khóa hợp đồng API & Streaming → Đựng LLM-as-a-Judge chấm tự động trong CI → Đóng gói Docker non-root & Zero-Downtime.',
    targetEngineOrChannel: 'TypeScript / Python FastAPI + PostgreSQL/Qdrant + Docker',
    zeroCostToolchain: ['Docker Compose', 'PostgreSQL pgvector', 'GitHub Actions', 'Vitest / Pytest Evals'],
    estimatedTime: '1–2 tuần triển khai MVP chuẩn Production',
    sharedVariables: [
      {
        key: 'knowledge_domain',
        label: 'Kho tri thức & Dữ liệu nguồn của hệ thống',
        placeholder: 'VD: 80.000 tài liệu SOP, hợp đồng PDF và log kỹ thuật nội bộ nhiều bảng biểu',
        defaultValue:
          'Kho 50.000 tài liệu kỹ thuật, SOP nội bộ, bảng thông số PDF và lịch sử ticket khách hàng tiếng Việt',
      },
      {
        key: 'agent_mission',
        label: 'Nhiệm vụ cốt lõi của hệ thống Agent',
        placeholder: 'VD: Tra cứu chính xác quy trình nội bộ, soạn phản hồi có trích dẫn nguồn và đẩy webhook',
        defaultValue:
          'Tra cứu tri thức có phân quyền, tổng hợp báo cáo có trích dẫn rõ trang nguồn và thực thi công cụ an toàn',
      },
      {
        key: 'security_auth',
        label: 'Mô hình phân quyền & Bảo mật',
        placeholder: 'VD: RBAC theo phòng ban + JWT Bearer + Rate Limit + Idempotency',
        defaultValue: 'RBAC đa vai trò + OAuth2/JWT + Idempotency Key + Lọc PII trước khi gọi LLM',
      },
      {
        key: 'deploy_infra',
        label: 'Hạ tầng triển khai mục tiêu',
        placeholder: 'VD: VPS Linux Docker Compose + Caddy HTTPS + GitHub Actions',
        defaultValue: 'VPS Linux chạy Docker Compose đa tầng + PostgreSQL pgvector + GitHub Actions CI/CD',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'hybrid-rag-bm25-rerank-pipeline',
        stageLabel: 'Thiết Kế Hybrid Search (BM25 + Vector + Rerank + Citation)',
        deliverable: 'Chiến lược Chunking giữ nguyên bảng biểu, hợp nhất RRF và bắt buộc trích dẫn từng ý.',
        freeToolNote: 'PostgreSQL pgvector / Qdrant + BM25',
        variableBindings: {
          corpus_nature: '{{knowledge_domain}}',
          latency_infra: 'Độ trễ truy xuất p95 < 1.8 giây chạy trên {{deploy_infra}}',
        },
      },
      {
        stepNumber: 2,
        promptId: 'multi-agent-orchestrator-spec',
        stageLabel: 'Phân Vai Router – Worker – Verifier & Ngắt Mạch Token',
        deliverable: 'Hợp đồng JSON giữa các Agent, quyền Tool tối thiểu (Least Privilege) và Circuit Breaker.',
        freeToolNote: 'TypeScript / Python Structured Outputs',
        variableBindings: {
          workflow_goal: '{{agent_mission}} trên nguồn {{knowledge_domain}}',
          failure_risk: 'Ảo giác sai nguồn tài liệu, rò quyền dữ liệu và vòng lặp tool đốt token vô hạn',
        },
      },
      {
        stepNumber: 3,
        promptId: 'api-contract-architect',
        stageLabel: 'Khóa OpenAPI Contract, SSE Streaming & Idempotency',
        deliverable: 'Đặc tả API JSON Schema, chuẩn lỗi RFC 9457, giới hạn tốc độ và bảo vệ tương thích ngược.',
        freeToolNote: 'OpenAPI 3.1 + Zod / Pydantic',
        variableBindings: {
          domain_feature: 'Backend API phục vụ: {{agent_mission}}',
          auth_model: '{{security_auth}}',
        },
      },
      {
        stepNumber: 4,
        promptId: 'llm-as-a-judge-eval',
        stageLabel: 'Dựng Bộ Chấm Eval Tự Động & Adversarial Test Suite',
        deliverable: 'Anchor Rubric 1–5 điểm chống thiên vị độ dài + 5 test bẫy phát hiện bịa thông số.',
        freeToolNote: 'CI/CD Automated Eval Runner',
        variableBindings: {
          ai_task: 'Kiểm định độ trung thực của Agent thực hiện "{{agent_mission}}"',
          failure_modes: 'Suy diễn ngoài nguồn {{knowledge_domain}}, làm vỡ JSON và rò lộ {{security_auth}}',
        },
      },
      {
        stepNumber: 5,
        promptId: 'docker-cicd-hardening',
        stageLabel: 'Hardening Multi-Stage Dockerfile & Deploy Zero-Downtime',
        deliverable: 'Dockerfile non-root, docker-compose tách mạng, Trivy scan + Auto-rollback nếu sập healthcheck.',
        freeToolNote: 'Docker + GitHub Actions + Trivy',
        variableBindings: {
          app_stack: 'Hệ thống Multi-Agent RAG thực thi {{agent_mission}} ({{security_auth}})',
          deploy_target: '{{deploy_infra}}',
        },
      },
    ],
  },
];
