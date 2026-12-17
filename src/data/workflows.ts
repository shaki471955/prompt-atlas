import type { ProductionPipeline } from '../types/prompt';

export const PRODUCTION_PIPELINES: ProductionPipeline[] = [
  {
    id: 'pipeline-diablo-poe2-hero-3d-free',
    title: 'Diablo IV / PoE 2 Hero 3D & Combat Pipeline (0đ)',
    badge: 'ARPG 3D Hero · Free Stack',
    vibeStyle: 'Dark Fantasy Grimdark Isometric',
    summary:
      'Đi thẳng từ Art Bible u ám → Bộ giáp Hero 3 Tier → Concept sang Mesh 3D bằng Hunyuan3D/TRELLIS miễn phí → Retopo/UV sạch trong Blender → Combo hoạt ảnh 3 nhát sẵn sàng đưa vào Godot/Unity.',
    targetEngineOrChannel: 'Godot 4 Forward+ / Unity URP / UE5 (Isometric 48°–55°)',
    zeroCostToolchain: ['ComfyUI Flux', 'Hunyuan3D / TRELLIS', 'Blender 4.2+', 'Godot 4'],
    estimatedTime: '12–16 giờ cho 1 Hero + Bộ vũ khí hoàn chỉnh',
    sharedVariables: [
      {
        key: 'world_theme',
        label: 'Bối cảnh & Vùng đất Dark Fantasy',
        placeholder: 'VD: Thánh đường bị nguyền rủa & đầm lầy tro tàn mưa phùn',
        defaultValue:
          'Thánh đường bị nguyền rủa & vùng đầm lầy tro cốt kiểu Diablo IV / Path of Exile 2',
      },
      {
        key: 'hero_archetype',
        label: 'Lớp nhân vật & Trang bị đặc trưng',
        placeholder: 'VD: Blood Necromancer cầm lưỡi hái xương + giáp thép cổ ngữ',
        defaultValue:
          'Blood Knight / Grim Templar mặc áo choàng da sờn kết hợp giáp thép rỉ khắc cổ ngữ và đại kiếm',
      },
      {
        key: 'vram_budget',
        label: 'Phần cứng / GPU Cloud miễn phí',
        placeholder: 'VD: RTX 3060 8GB hoặc HuggingFace Space miễn phí',
        defaultValue: 'GPU 8GB VRAM (hoặc Hunyuan3D / TRELLIS HuggingFace Space miễn phí)',
      },
      {
        key: 'target_engine',
        label: 'Game Engine đích',
        placeholder: 'VD: Godot 4 Forward+ hoặc Unity URP',
        defaultValue: 'Godot 4 Forward+ (GLTF/GLB 2.0)',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'vibe-diablo4-poe2-dark-arpg-art-bible-prompt',
        stageLabel: 'Khóa Art Bible & Bảng Độ Sáng Grimdark',
        deliverable: 'Thang giá trị ánh sáng 15–35% nền / 45–70% nhân vật / 90–100% VFX + Bảng PBR vật liệu.',
        freeToolNote: 'Claude / Gemini + Krita Moodboard',
        variableBindings: {
          arpg_region_concept: '{{world_theme}}',
          visual_priority_focus:
            'Nền đất tối 15–35%, nhân vật "{{hero_archetype}}" nổi ở mức 45–70% với rim-light lạnh, VFX & Loot đạt 90–100% trên {{target_engine}}',
        },
      },
      {
        stepNumber: 2,
        promptId: 'vibe-diablo4-poe2-character-class-armor-sets',
        stageLabel: 'Thiết Kế Silhouette & Bộ Giáp Hero 3 Tiers',
        deliverable: 'Bản thiết kế Silhouette đọc rõ từ camera 50° và 3 cấp giáp Modular tiết kiệm bone.',
        freeToolNote: 'ComfyUI + Krita Paintover (0đ)',
        variableBindings: {
          hero_class_concept: '{{hero_archetype}} bước ra từ bối cảnh {{world_theme}}',
          tier_progression:
            '3 Tiers nâng cấp: Starter Da & Vải sờn → Tier 2 Giáp Sắt xỉn → Tier 3 Mythic cổ ngữ phát sáng',
        },
      },
      {
        stepNumber: 3,
        promptId: 'free-ai-3d-concept-to-hunyuan-trellis-blender',
        stageLabel: 'Sinh Mesh 3D Khởi Đầu Từ Ảnh Unlit',
        deliverable: 'Ảnh seed 2D không bóng gắt + quy trình chạy Hunyuan3D-2 / TRELLIS xuất GLB giữ chi tiết giáp.',
        freeToolNote: 'Hunyuan3D-2 / TRELLIS Space (0đ)',
        variableBindings: {
          asset_brief: '{{hero_archetype}} theo phong cách {{world_theme}}',
          gpu_vram_budget: '{{vram_budget}}',
          target_engine_budget: '{{target_engine}} — Hero + Vũ khí <= 22,000 tris, texture 2048px',
        },
      },
      {
        stepNumber: 4,
        promptId: 'free-blender-cleanup-ai-generated-mesh',
        stageLabel: 'Dọn Mesh 140k Tris & Bake PBR Sạch Trong Blender',
        deliverable: 'Mesh clean manifold <= 22k tris, UV unwrap không chồng, bake Normal + AO + Roughness chuẩn game.',
        freeToolNote: 'Blender 4.2 Quad Remesher / Voxel + Cycles Bake',
        variableBindings: {
          mesh_defect_symptom:
            'Mesh thô của "{{hero_archetype}}" xuất từ AI còn nặng 120k–150k tris, UV nát và dính khối mặt sau',
          target_polycount: '16,000–22,000 tris sạch cho {{target_engine}} + PBR 2048px',
        },
      },
      {
        stepNumber: 5,
        promptId: 'anim-blender-combat-combo-3hit-anticipation',
        stageLabel: 'Biên Đạo Hoạt Ảnh Combo 3 Nhát & Socket Vũ Khí',
        deliverable: 'Timeline keyframe chuẩn Anticipation/Impact/Recovery 60fps sẵn sàng xuất sang AnimationTree.',
        freeToolNote: 'Blender 4.2 Rigify / Cascadeur Free + NLA Export',
        variableBindings: {
          weapon_combat_archetype:
            'Combo 3 nhát cận chiến & 1 đòn nặng cho "{{hero_archetype}}"',
          frame_rate_budget:
            '60fps cho {{target_engine}}: Wind-up nhanh rõ góc 50°, Hit Impact + Follow-through đầm lực',
        },
      },
    ],
  },
  {
    id: 'pipeline-dst-25d-world-character',
    title: "Don't Starve Together 2.5D Ink World & Character (0đ)",
    badge: '2.5D Tim Burton Ink',
    vibeStyle: 'Hand-Drawn Charcoal Ink & Parchment',
    summary:
      'Khóa chặt nét bút mực xước DST ngay từ đầu → Tách bộ phận Puppet thay đầu/mũ/áo miễn phí → Sinh quái thú & cây 4 trạng thái → Chạy hiệu ứng rung nét Line Boil → Dựng cảnh 2.5D Billboard đổ bóng trên nền 3D.',
    targetEngineOrChannel: 'Godot 4 Sprite3D / Unity URP Billboard 2.5D',
    zeroCostToolchain: ['Krita Dry Ink Brush', 'Inkscape', 'Godot Skeleton2D / DragonBones', 'Blender / Godot'],
    estimatedTime: '6–10 giờ cho 1 Nhân vật + Biome mẫu',
    sharedVariables: [
      {
        key: 'world_setting',
        label: 'Chủ đề thế giới sinh tồn ma mị',
        placeholder: 'VD: Rừng sương mù Victoria với khu trại lửa ấm và bóng đêm rình rập',
        defaultValue:
          'Khu rừng sinh tồn u ám phong cách Victoria ma mị có khu trại lửa ấm và tàn tích đồng hồ cổ',
      },
      {
        key: 'survivor_concept',
        label: 'Nhân vật sống sót & Quái đặc trưng',
        placeholder: 'VD: Nhà giả kim mắt thâm cầm đèn lồng thủy tinh và chó sói bóng tối',
        defaultValue:
          'Nhà thám hiểm gầy guộc mắt quầng thâm, áo khoác rách viền cổ, cầm xẻng đồng & đèn lồng lửa ấm',
      },
      {
        key: 'ink_medium',
        label: 'Kỷ luật nét vẽ & Texture giấy',
        placeholder: 'VD: Krita Dry Ink nib rung tay + Paper overlay sepia',
        defaultValue:
          'Krita Freehand Dry Ink nib không đều tay + Paper Grain Overlay tông Sepia-Than chì',
      },
      {
        key: 'target_engine',
        label: 'Engine 2.5D đích',
        placeholder: 'VD: Godot 4 Sprite3D Y-Billboard',
        defaultValue: 'Godot 4 Sprite3D (Y-Billboard + Z-Sort + Alpha Cutout 2.5D)',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        promptId: 'vibe-dst-dont-starve-art-style-lock-bible',
        stageLabel: 'Khóa Luật Nét Mực, Giấy Sepia & Bảng Màu U Ám',
        deliverable: 'Quy ước độ dày nét 3 cấp, hướng gạch bóng cross-hatch và bộ brush/color gamut DST.',
        freeToolNote: 'Krita Freehand Brush + Palette Swatches',
        variableBindings: {
          dst_world_theme: '{{world_setting}}',
          ink_texture_constraints: '{{ink_medium}}',
        },
      },
      {
        stepNumber: 2,
        promptId: 'vibe-dst-character-puppet-parts-swap-sheet',
        stageLabel: 'Tách Lớp Puppet Thay Mũ / Áo / Vũ Khí',
        deliverable: 'Sprite sheet cắt lớp Front/Side/Back với khớp pivot chính xác để đội mũ/cầm đồ không lòi tay.',
        freeToolNote: 'Krita Layers → PNG Atlas',
        variableBindings: {
          dst_survivor_concept: '{{survivor_concept}} trong {{world_setting}}',
          puppet_angle_views:
            '3 Hướng (Front/Down, Side + Flip ngang, Back) tách rời Head, Body, Arms, Items theo {{ink_medium}}',
        },
      },
      {
        stepNumber: 3,
        promptId: 'vibe-dst-quirky-monsters-fauna-props-sheet',
        stageLabel: 'Bộ Quái Vật Dị Hợm & Prop Sinh Tồn 4 Trạng Thái',
        deliverable: 'Danh sách cây, bụi quả, quái đêm với các trạng thái Nguyên vẹn / Rung / Héo / Tàn.',
        freeToolNote: 'Krita Sprite Pack (0đ)',
        variableBindings: {
          survival_ecosystem_set:
            'Hệ sinh thái sinh tồn của {{world_setting}} tương phản với {{survivor_concept}}',
          state_variations: '4 States mỗi prop/quái: Nguyên vẹn / Tương tác / Suy tàn / Cạn kiệt',
        },
      },
      {
        stepNumber: 4,
        promptId: 'vibe-dst-sketchy-line-boil-animation-workflow',
        stageLabel: 'Tạo Nhịp Rung Nét Line Boil 3-Frame Không Rập Khuôn',
        deliverable: 'Quy trình rig xương + shader hoặc 3 frame line boil chạy ở 12–15fps trông như hoạt hình vẽ tay.',
        freeToolNote: 'Godot Skeleton2D / Shader Boil + Krita',
        variableBindings: {
          animation_cycle_needed:
            'Idle rùng mình, Walk, Run, Harvest & Panic của {{survivor_concept}}',
          line_boil_approach: 'Hybrid Rig 2D + 3-frame Line Boil ngẫu nhiên theo {{ink_medium}}',
        },
      },
      {
        stepNumber: 5,
        promptId: 'vibe-dst-25d-billboard-world-blender-godot-unity',
        stageLabel: 'Dựng Sân Khấu 2.5D Billboard & Đổ Bóng Lửa Trại',
        deliverable: 'Cấu hình Camera 40°, Z-Sorting không nhấp nháy và vòng sáng lửa ấm ban đêm.',
        freeToolNote: '{{target_engine}}',
        variableBindings: {
          world_25d_engine: '{{target_engine}}',
          camera_tilt_and_shadow:
            'Camera 40° nhìn xuống {{world_setting}}, sprite nghiêng nhẹ và blob shadow đồng bộ ánh trại lửa',
        },
      },
    ],
  },
  {
    id: 'pipeline-arpg-skill-vfx-sfx-combat',
    title: 'ARPG Skill VFX + Slash Trail + Combat SFX Layering',
    badge: 'VFX & Game Feel',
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
