import type {
  AssetBibleItem,
  AssetItemCategory,
  AssetProductionStatus,
  GameProjectProfile,
  GameProjectsWorkspace,
  ProjectStyleDna,
  ProjectStyleDnaPresetId,
} from '../types/prompt';
import {
  DEFAULT_PROJECT_STYLE_DNA,
  PROJECT_STYLE_DNA_PRESETS,
} from '../utils/projectStyleDna';

export const ASSET_CATEGORY_META: Record<
  AssetItemCategory,
  { label: string; shortLabel: string; badgeClass: string }
> = {
  character: {
    label: 'Nhân vật / Class',
    shortLabel: 'Hero',
    badgeClass: 'border-amber-400/40 bg-amber-400/12 text-amber-200',
  },
  'mob-boss': {
    label: 'Quái & Boss',
    shortLabel: 'Mob/Boss',
    badgeClass: 'border-rose-400/40 bg-rose-500/12 text-rose-200',
  },
  prop: {
    label: 'Đạo cụ & Rương/Vũ khí',
    shortLabel: 'Prop',
    badgeClass: 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200',
  },
  environment: {
    label: 'Môi trường & Modular Tile',
    shortLabel: 'Env',
    badgeClass: 'border-cyan-400/40 bg-cyan-400/12 text-cyan-200',
  },
  'vfx-anim': {
    label: 'VFX & Animation',
    shortLabel: 'VFX/Anim',
    badgeClass: 'border-fuchsia-400/40 bg-fuchsia-500/12 text-fuchsia-200',
  },
  'ui-icon': {
    label: 'HUD, UI & Icon Loot',
    shortLabel: 'UI/Icon',
    badgeClass: 'border-indigo-400/40 bg-indigo-500/12 text-indigo-200',
  },
};

export const ASSET_STATUS_META: Record<
  AssetProductionStatus,
  { label: string; badgeClass: string }
> = {
  todo: {
    label: 'Chưa làm',
    badgeClass: 'border-white/15 bg-white/[0.05] text-slate-300',
  },
  prompted: {
    label: 'Đã tạo Prompt',
    badgeClass: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200',
  },
  generated: {
    label: 'Đã sinh Asset',
    badgeClass: 'border-amber-400/45 bg-amber-500/15 text-amber-200',
  },
  'in-engine': {
    label: 'Đã vào Engine',
    badgeClass: 'border-emerald-400/55 bg-emerald-500/20 text-emerald-200',
  },
};

type StarterPresetKey = Exclude<ProjectStyleDnaPresetId, 'custom'>;

export const STARTER_ASSET_BIBLE_TEMPLATES: Record<
  StarterPresetKey,
  readonly AssetBibleItem[]
> = {
  'dst-25d-ink': [
    {
      id: 'dst-asset-01',
      code: 'CH_Survivor_Lantern',
      name: 'Nhân vật Chính · Người Cầm Đèn Dầu (2.5D Puppet)',
      category: 'character',
      track: 'external-web-plugins',
      status: 'todo',
      budget: 'Sprite parts 1024px · 4 hướng + tách 8 mảnh tay/chân/đầu',
      brief:
        'Tỷ lệ đầu to mắt trắng tròn đặc trưng DST, áo choàng rách sẫm màu, viền bút mực rung không đều, bóng tròn mặt đất.',
      promptId: 'vibe-dst-character-puppet-parts-swap-sheet',
      pipelineId: 'pipeline-dst-school2-web-plugins-puppet',
      recommendedTool: 'leonardo-web',
    },
    {
      id: 'dst-asset-02',
      code: 'CH_Woodcutter_NPC',
      name: 'NPC Tiều Phu & Thợ Rèn Trại Rừng',
      category: 'character',
      track: 'external-web-plugins',
      status: 'todo',
      budget: 'SCML/Rig2D parts 1024px · nền #F5EFE0 sạch',
      brief:
        'Áo flannel kẻ rách, râu xồm gạch chéo cross-hatch, dùng chung khớp xương vai/cổ với nhân vật chính.',
      promptId: 'plugin-leonardo-web-dst-sketchbook-scml-parts',
      pipelineId: 'pipeline-dst-school2-web-plugins-puppet',
      recommendedTool: 'leonardo-web',
    },
    {
      id: 'dst-asset-03',
      code: 'MOB_Shadow_Hound',
      name: 'Quái Săn Đêm · Sói Bóng Than',
      category: 'mob-boss',
      track: 'external-web-plugins',
      status: 'todo',
      budget: 'Sprite sheet 4 hướng 1024px · nét run 6fps',
      brief:
        'Lưng gù gai nhọn, mắt sáng trắng đục, chi tiết lông xù vẽ bằng nét mực dip-pen đậm ở viền ngoài.',
      promptId: 'vibe-dst-quirky-monsters-fauna-props-sheet',
      pipelineId: 'pipeline-dst-school2-web-plugins-puppet',
      recommendedTool: 'leonardo-web',
    },
    {
      id: 'dst-asset-04',
      code: 'MOB_Swamp_Spider',
      name: 'Quái Đầm Lầy · Nhện Mắt Cúc Áo',
      category: 'mob-boss',
      track: 'external-web-plugins',
      status: 'todo',
      budget: 'Cutout Alpha sạch · max 8 bone 2D',
      brief:
        'Thân tròn lông đen gạch chéo mật độ cao, 6 chân que gầy nhẳng tạo silhouette dễ đọc trên nền đất tối.',
      promptId: 'plugin-photopea-web-dst-sprite-cut-cleanup',
      pipelineId: 'pipeline-dst-school2-web-plugins-puppet',
      recommendedTool: 'leonardo-web',
    },
    {
      id: 'dst-asset-05',
      code: 'BOSS_Ancient_Treant',
      name: 'Boss Rừng Cổ Thụ · Mộc Tinh Lửa Than',
      category: 'mob-boss',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Billboard 2.5D + Low-poly < 2,200 tris (Freestyle ink)',
      brief:
        'Thân cây vặn xoắn bất đối xứng, hốc mắt rỗng rực lửa cam #D4762C, tay cành khô dài quét đất.',
      promptId: 'cloud-bpy-dst-handdrawn-3d-billboard-generator',
      pipelineId: 'pipeline-dst-school1-cloud-bpy-ink',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'dst-asset-06',
      code: 'PR_Campfire_Hearth',
      name: 'Đống Lửa Trại Đá Cuội (Trung tâm Sinh tồn)',
      category: 'prop',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '< 1,400 tris · GLB + Billboard PNG 1024px',
      brief:
        'Vòng đá méo thủ công xếp chênh nhau, củi cháy sém, pivot đáy z=0, bắt sáng cam ấm đối lập đêm lạnh.',
      promptId: 'cloud-bpy-dst-handdrawn-3d-billboard-generator',
      pipelineId: 'pipeline-dst-school1-cloud-bpy-ink',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'dst-asset-07',
      code: 'PR_Alchemy_Stand',
      name: 'Bàn Giả Kim Gỗ Cũ & Ống Khói Nghiêng',
      category: 'prop',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '< 1,500 tris · Freestyle outline 2.2px',
      brief:
        'Ống đồng nghiêng ngả phong cách hoạt hình Tim Burton/Klei, đinh tán lớn, gỗ vân sọc thô.',
      promptId: 'cloud-bpy-dst-handdrawn-3d-billboard-generator',
      pipelineId: 'pipeline-dst-school1-cloud-bpy-ink',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'dst-asset-08',
      code: 'PR_Birch_Pine_Cluster',
      name: 'Cụm Cây Thông & Bạch Dương (3 Biến Thể)',
      category: 'prop',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Billboard 512x1024 PNG hoặc Mesh < 900 tris',
      brief:
        'Tán lá phân tầng nhọn bất đối xứng, vỏ cây gạch vằn mực đen dọc thân, sẵn 3 góc nghiêng tránh trùng lặp.',
      promptId: 'vibe-dst-25d-billboard-world-blender-godot-unity',
      pipelineId: 'pipeline-dst-school1-cloud-bpy-ink',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'dst-asset-09',
      code: 'PR_Loot_Chest_Wood',
      name: 'Rương Đồ Gỗ Nẹp Sắt & Khóa Mỏ Quạ',
      category: 'prop',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '< 1,000 tris · Mở/Đóng 2 state',
      brief:
        'Nắp hơi vênh, khóa sắt thô lớn dễ nhìn ở zoom xa, mặt gỗ #D9C7A3 pha mực tối.',
      promptId: 'cloud-bpy-dst-handdrawn-3d-billboard-generator',
      pipelineId: 'pipeline-dst-school1-cloud-bpy-ink',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'dst-asset-10',
      code: 'ENV_Turf_Ground_Tiles',
      name: 'Bộ Đất Sinh Quần Xã (Rừng Rêu, Đầm Lầy, Tro Đá)',
      category: 'environment',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Tile 512x512 seamless + hạt giấy cổ 16%',
      brief:
        'Đất nền phẳng bớt nhiễu để nhân vật/quái nổi bật 100%, viền chuyển tiếp vẽ nét đứt kiểu giấy rách.',
      promptId: 'cloud-shader-dst-wobbly-ink-outline-paper-grain',
      pipelineId: 'pipeline-dst-school1-cloud-bpy-ink',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'dst-asset-11',
      code: 'ENV_Runic_Obelisk_Gate',
      name: 'Cổng Bia Đá Cổ & Hàng Rào Cọc Gỗ',
      category: 'environment',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '< 1,500 tris mỗi module · Pivot z=0',
      brief:
        'Cột đá nghiêng 7 độ khắc ký tự cổ phát sáng nhẹ, tường cọc gỗ buộc dây thừng sờn.',
      promptId: 'vibe-dst-25d-billboard-world-blender-godot-unity',
      pipelineId: 'pipeline-dst-school1-cloud-bpy-ink',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'dst-asset-12',
      code: 'AN_LineBoil_Locomotion',
      name: 'Chuỗi Anim Đi/Chạy/Chặt/Né (6fps Line-Boil)',
      category: 'vfx-anim',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '4-6 frames / cycle · jitter nét vẽ nhẹ giữa các frame',
      brief:
        'Quy chuẩn giữ nhịp 12fps hoặc 6fps cố ý để nét bút mực rung sống động chuẩn hoạt họa giấy.',
      promptId: 'vibe-dst-sketchy-line-boil-animation-workflow',
      pipelineId: 'pipeline-dst-school2-web-plugins-puppet',
      recommendedTool: 'leonardo-web',
    },
    {
      id: 'dst-asset-13',
      code: 'VFX_Charcoal_Smoke_Hit',
      name: 'Hiệu Ứng Khói Than, Chặt Gỗ & Tàn Lửa',
      category: 'vfx-anim',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Sprite sheet 4x4 (2048px) Alpha trong suốt',
      brief:
        'Khói cuộn tròn viền nét bút chì than, không dùng blur mịn 3D, tắt hẳn nền trắng/đen.',
      promptId: 'cloud-python-dst-charcoal-spritesheet-pack',
      pipelineId: 'pipeline-dst-school1-cloud-bpy-ink',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'dst-asset-14',
      code: 'VFX_Swing_Smear_Ink',
      name: 'Vệt Chém Rìu / Giáo Kiểu Mực Văng (2D)',
      category: 'vfx-anim',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Flipbook 6 frames · Nền trong suốt PNG',
      brief:
        'Vệt vung màu trắng ngà #D9C7A3 kèm vệt mực đen bắn ra theo đường cong chém.',
      promptId: 'vfx-2d-handdrawn-impact-smoke-spritesheet',
      pipelineId: 'pipeline-arpg-skill-vfx-sfx-combat',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'dst-asset-15',
      code: 'UI_Survival_Hud_Dials',
      name: 'HUD Sinh Tồn: Máu, Đói, Tinh Thần & Đồng Hồ Ngày',
      category: 'ui-icon',
      track: 'external-web-plugins',
      status: 'todo',
      budget: 'SVG / PNG 9-slice · Giấy Sepia + viền mực #18181A',
      brief:
        '3 đồng hồ hình tim/dạ dày/não treo cạnh phải, mặt đồng hồ chia 3 pha Ngày/Hoàng Hôn/Đêm.',
      promptId: 'vibe-dst-handdrawn-parchment-ui-crafting-icons',
      pipelineId: 'pipeline-dst-school2-web-plugins-puppet',
      recommendedTool: 'leonardo-web',
    },
    {
      id: 'dst-asset-16',
      code: 'UI_Crafting_Items_Atlas',
      name: 'Atlas 24 Icon Vật Phẩm Chế Tạo (Gỗ, Đá, Rìu, Đuốc)',
      category: 'ui-icon',
      track: 'external-web-plugins',
      status: 'todo',
      budget: 'Icon 128x128 px · Đọc rõ ở 48px',
      brief:
        'Đồng nhất góc nghiêng 3/4 từ trên xuống, viền mực dày ngoài cùng 4px, đánh bóng gạch chéo ít nét.',
      promptId: 'vibe-dst-handdrawn-parchment-ui-crafting-icons',
      pipelineId: 'pipeline-dst-school2-web-plugins-puppet',
      recommendedTool: 'leonardo-web',
    },
    {
      id: 'dst-asset-17',
      code: 'SH_Wobbly_Ink_Screen',
      name: 'Shader Viền Mực Rung + Hạt Giấy Cổ Toàn Màn Hình',
      category: 'vfx-anim',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Post-process nhẹ < 0.8ms / frame (Godot/Unity)',
      brief:
        'Viền tối nhẹ ở rìa màn hình theo lượng Tinh thần, hạt giấy sepia overlay không làm bệt UI.',
      promptId: 'cloud-shader-dst-wobbly-ink-outline-paper-grain',
      pipelineId: 'pipeline-dst-school1-cloud-bpy-ink',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'dst-asset-18',
      code: 'QA_Godot_Sprite3D_Setup',
      name: 'Scene Kiểm Định LookDev Sprite3D & Z-Sort Godot/Unity',
      category: 'environment',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '40° Camera + Directional light ấm + Y-Sort kiểm lỗi cắt đất',
      brief:
        'Đặt sẵn nhân vật cạnh lửa trại, cây và nền cỏ để test bóng đổ, viền Alpha không bị halo trắng.',
      promptId: 'free-godot-unity-asset-import-lookdev-scene',
      pipelineId: 'pipeline-dst-school1-cloud-bpy-ink',
      recommendedTool: 'blender-cloud-bpy',
    },
  ],

  'diablo4-grimdark': [
    {
      id: 'd4-asset-01',
      code: 'CH_Hero_Barbarian_Set',
      name: 'Nhân Vật Chính · Bộ Giáp Sắt Sứt Mẻ & Áo Choàng Lông',
      category: 'character',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '15,000–18,000 tris · ORM PBR 2K · A-pose chuẩn',
      brief:
        'Thép rèn tối màu trầy xước (Metallic 0.85, Roughness 0.42), dây da bò cũ nứt, silhouette vai rộng đọc rõ từ góc Isometric 50°.',
      promptId: 'vibe-diablo4-poe2-character-class-armor-sets',
      pipelineId: 'pipeline-diablo4-school2-leonardo-meshy-mixamo',
      recommendedTool: 'leonardo-web',
    },
    {
      id: 'd4-asset-02',
      code: 'CH_Hero_Necromancer_Cloth',
      name: 'Class Thứ 2 · Pháp Sư Xương Tro & Đai Hộp Sọ',
      category: 'character',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '14,000–18,000 tris · Rig Mixamo/UE5 chuẩn',
      brief:
        'Áo choàng vải sờn #1C1A1D xen mảnh xương ố vàng, tách riêng xương đính hông khỏi chân váy để tránh dính mesh.',
      promptId: 'plugin-leonardo-web-diablo4-poe2-dark-concept',
      pipelineId: 'pipeline-diablo4-school2-leonardo-meshy-mixamo',
      recommendedTool: 'leonardo-web',
    },
    {
      id: 'd4-asset-03',
      code: 'MOB_Crypt_Skeleton_Guard',
      name: 'Quái Thường · Lính Xương Khiên Gỉ Hầm Mộ',
      category: 'mob-boss',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '4,500–6,500 tris · Texture 1K (spawn bầy 25+ con)',
      brief:
        'Khiên gỗ bọc thép mẻ lớn dễ phân biệt từ xa, hốc mắt mờ tối hoặc đốm lửa yếu khi áp sát.',
      promptId: 'vibe-diablo4-poe2-grotesque-boss-monster-design',
      pipelineId: 'pipeline-diablo4-school2-leonardo-meshy-mixamo',
      recommendedTool: 'meshy-tripo-web',
    },
    {
      id: 'd4-asset-04',
      code: 'MOB_Plague_Cultist_Caster',
      name: 'Quái Đánh Xa · Tín Đồ Áo Mũ Trùm Đốt Nến Huyết',
      category: 'mob-boss',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '5,500–7,500 tris · Gậy nến phát sáng #E27A2B',
      brief:
        'Áo chùng rách xám tro, đầu gậy treo lồng sắt phát sáng cam giúp người chơi nhận diện kẻ ném phép trong đám đông.',
      promptId: 'plugin-meshy-tripo-web-arpg-boss-sculpt-to-rig',
      pipelineId: 'pipeline-diablo4-school2-leonardo-meshy-mixamo',
      recommendedTool: 'meshy-tripo-web',
    },
    {
      id: 'd4-asset-05',
      code: 'BOSS_Butcher_Abomination',
      name: 'Trùm Khu Vực · Đồ Tể Xích Sắt & Búa Thịt Khổng Lồ',
      category: 'mob-boss',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '18,000–22,000 tris · Rig + Root Motion Dash',
      brief:
        'Cơ thể bất đối xứng quấn xích sắt rỉ máu khô #8E281C, tạp dề da sứt rách, búa 2 tay đọc rõ hướng vung.',
      promptId: 'plugin-meshy-tripo-web-arpg-boss-sculpt-to-rig',
      pipelineId: 'pipeline-diablo4-school2-leonardo-meshy-mixamo',
      recommendedTool: 'meshy-tripo-web',
    },
    {
      id: 'd4-asset-06',
      code: 'WP_Greatsword_Hellforged',
      name: 'Vũ Khí Hero · Đại Kiếm Lò Rèn Địa Ngục',
      category: 'prop',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '< 3,200 tris · Pivot ngay cán nắm tay',
      brief:
        'Lưỡi thép xám búa đập sứt cạnh, khâu kiếm hình sừng quỷ, rãnh khắc than hồng nóng đỏ.',
      promptId: 'free-blender-weapon-asset-pipeline-socket-pbr',
      pipelineId: 'pipeline-modular-dungeon-props-atlas',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-07',
      code: 'ENV_Crypt_Floor_Wall_4m',
      name: 'Bộ Sàn & Tường Đá Hầm Mộ Gothic (Grid 4.0m × 4.0m)',
      category: 'environment',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '< 2,500 tris / module · Bazan tối + rêu ẩm Roughness 0.08',
      brief:
        'Khớp lưới 4.0m tuyệt đối không kẽ hở sáng, gờ chân tường vát sâu chống lặp ô khi lát phòng dài.',
      promptId: 'cloud-bpy-diablo-gothic-crypt-kitbash-script',
      pipelineId: 'pipeline-diablo4-school1-cloud-bpy-crypt-hud',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-08',
      code: 'ENV_Cathedral_Pillar_Arch',
      name: 'Cột Vòm Nhà Thờ Đổ Nát & Cửa Sắt Nhọn',
      category: 'environment',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'LOD0 < 3,800 tris + LOD1 50% (Blender Colab)',
      brief:
        'Đá xám vỡ mép bevel rõ ràng, vòng sắt treo đuốc tích hợp sẵn socket ánh sáng.',
      promptId: 'vibe-diablo4-poe2-isometric-dungeon-crypt-kit',
      pipelineId: 'pipeline-diablo4-school1-cloud-bpy-crypt-hud',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-09',
      code: 'PR_Iron_Brazier_Torch',
      name: 'Chậu Lửa Sắt & Đuốc Tường Sân Đá',
      category: 'prop',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '< 2,200 tris · Kèm vị trí đặt ngọn lửa #E27A2B',
      brief:
        'Sắt đúc đen sần sùi, chân kiềng 3 chạc nặng nề, than cháy rực sáng làm mỏ neo ánh sáng ấm giữa sương lạnh.',
      promptId: 'cloud-bpy-diablo-gothic-crypt-kitbash-script',
      pipelineId: 'pipeline-diablo4-school1-cloud-bpy-crypt-hud',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-10',
      code: 'PR_Blood_Altar_Sarcophagus',
      name: 'Bàn Thờ Huyết Tế & Quan Tài Đá Khắc Nổi',
      category: 'prop',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '< 4,000 tris · Nắp tách rời trượt mở được',
      brief:
        'Mặt đá bazan khắc phù điêu Gothic, khe rãnh đọng huyết khô #8E281C tương phản Roughness ướt/khô.',
      promptId: 'vibe-diablo4-poe2-dark-magic-altar-waypoint-props',
      pipelineId: 'pipeline-diablo4-school1-cloud-bpy-crypt-hud',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-11',
      code: 'PR_Loot_Chest_Crate_Barrels',
      name: 'Bộ Rương Báu Sắt, Thùng Gỗ & Hòm Vỡ Physics',
      category: 'prop',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '< 1,800 tris / prop · Auto-LOD0/1 ORM Bake',
      brief:
        'Vật thể tương tác đập vỡ/mở rương, nẹp sắt tối màu, có bản nguyên vẹn và mảnh gỗ vỡ.',
      promptId: 'cloud-bpy-auto-lod-pbr-bake-cloud-pipeline',
      pipelineId: 'pipeline-diablo4-school1-cloud-bpy-crypt-hud',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-12',
      code: 'ENV_Blood_Ash_Decals_PBR',
      name: 'Bộ Vết Máu Khô, Vũng Nước Mưa & Tro Tàn Decal',
      category: 'environment',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Trim/Decal ORM 1K · Sát mặt đất, zero Z-fighting',
      brief:
        'Vết máu nứt, vũng nước phản chiếu ánh đuốc Roughness 0.08 và tro than rải góc tường.',
      promptId: 'vibe-diablo4-poe2-biome-ground-decals-weather',
      pipelineId: 'pipeline-modular-dungeon-props-atlas',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-13',
      code: 'MAT_Sanctuary_Stone_Steel_PBR',
      name: 'Thư Viện Vật Liệu PBR Chuẩn Grimdark (Đá/Thép/Da)',
      category: 'environment',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '3 Material Packs 2K · Albedo/Normal/ORM chuẩn tuyến tính',
      brief:
        'Kiểm soát giá trị Albedo tối hợp chuẩn 15-35% để không phản cháy khi bật Bloom engine.',
      promptId: 'vibe-diablo4-poe2-corrupted-pbr-material-library',
      pipelineId: 'pipeline-modular-dungeon-props-atlas',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-14',
      code: 'AN_Boss_Combat_Mixamo_Clips',
      name: 'Bộ Clip Anim Chiến Đấu ARPG (Idle, Combo 3 Hit, Slam, Stagger)',
      category: 'vfx-anim',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '60fps bake + Root Motion + Hit Frame marker rõ',
      brief:
        'Cắt bỏ drift chân bằng Mixamo/Blender retarget, tăng độ nảy lúc vung vũ khí nặng (anticipation + follow-through).',
      promptId: 'plugin-mixamo-web-arpg-character-anim-pipeline',
      pipelineId: 'pipeline-diablo4-school2-leonardo-meshy-mixamo',
      recommendedTool: 'meshy-tripo-web',
    },
    {
      id: 'd4-asset-15',
      code: 'VFX_Hellfire_Meteor_Nova',
      name: 'Kỹ Năng Chủ Lực · Thiên Thạch Lửa Ngục & Vòng Sóng Nổ',
      category: 'vfx-anim',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'GPU Particle + Flipbook 4x4 · Đọc rõ hình tròn AoE',
      brief:
        'Nhân lõi sáng 95% #E27A2B bọc khói đen than ngoài rìa, vòng cảnh báo mặt đất sắc nét.',
      promptId: 'vfx-arpg-fire-meteor-nova-diablo-poe2',
      pipelineId: 'pipeline-arpg-skill-vfx-sfx-combat',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-16',
      code: 'VFX_Blood_Curse_Aura_Ring',
      name: 'Kỹ Năng Hắc Ám · Vòng Nguyền Huyết & Gai Xương Trồi',
      category: 'vfx-anim',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Shader Dissolve + Bone spike mesh < 600 tris',
      brief:
        'Sương đỏ thẫm #8E281C xoáy sát đất kèm ký tự Gothic phát sáng ngắn trước khi gai xương đâm lên.',
      promptId: 'vfx-arpg-necromancer-blood-bone-curse-aura',
      pipelineId: 'pipeline-arpg-skill-vfx-sfx-combat',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-17',
      code: 'VFX_Boss_Telegraph_Safety',
      name: 'Vòng Cảnh Báo Đòn Hiểm Boss (Rõ Tuyệt Đối Trên Sàn Tối)',
      category: 'vfx-anim',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Shader Projected Decal · Tăng sáng tiến trình cast',
      brief:
        'Hiển thị chính xác bán kính hitbox và thời điểm va chạm để player kịp né dù màn hình đang đầy quái.',
      promptId: 'vfx-boss-aoe-telegraph-danger-zone-clarity',
      pipelineId: 'pipeline-arpg-skill-vfx-sfx-combat',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-18',
      code: 'UI_Blood_Mana_Glass_Orbs',
      name: 'Bình Máu & Tài Nguyên Thủy Tinh Sóng Chất Lỏng (HUD)',
      category: 'ui-icon',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'GLSL/Godot/Unity Shader + Khung Sắt Gothic SVG',
      brief:
        'Bình tròn 2 bên thanh kỹ năng có sóng chất lỏng lắc theo % máu, specular viền thủy tinh thật.',
      promptId: 'cloud-shader-arpg-mana-life-orb-blood-liquid',
      pipelineId: 'pipeline-diablo4-school1-cloud-bpy-crypt-hud',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-19',
      code: 'UI_Legendary_Loot_Icons',
      name: 'Atlas 30 Icon Trang Bị & Đá Quý (Python Composite 0đ)',
      category: 'ui-icon',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Ô 128x128 & 128x256 px · Khung viền Rarity Vàng/Cam/Đỏ',
      brief:
        'Tự động ghép icon vũ khí/giáp nền trong suốt lên khung Inventory cổ điển bằng script Python Pillow.',
      promptId: 'cloud-python-arpg-loot-icon-composite-pipeline',
      pipelineId: 'pipeline-diablo4-school1-cloud-bpy-crypt-hud',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'd4-asset-20',
      code: 'QA_Sanctuary_LookDev_Rig',
      name: 'Scene LookDev & Lighting Test Hầm Ngục Diablo IV',
      category: 'environment',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Fog tro lạnh + Warm Torch Fill + Tonemap ACES Filmic',
      brief:
        'Bài test chuẩn để kiểm tra hero, mob, prop và bình máu HUD trong đúng điều kiện ánh sáng tối màn chơi thật.',
      promptId: 'free-godot-unity-asset-import-lookdev-scene',
      pipelineId: 'pipeline-modular-dungeon-props-atlas',
      recommendedTool: 'blender-cloud-bpy',
    },
  ],

  'poe2-vaal-baroque': [
    {
      id: 'poe2-asset-01',
      code: 'CH_Hero_Vaal_Templar',
      name: 'Nhân Vật Chính · Hiệp Sĩ Đền Vaal (Đồng Oxy Hóa & Obsidian)',
      category: 'character',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '16,000–20,000 tris · Khắc viền giáp >= 3cm bắt specular',
      brief:
        'Giáp đồng cổ #A98245 khắc hình học bậc thang Vaal xen vệt gỉ xanh #2D5149, áo choàng vải nặng đen #171516.',
      promptId: 'vibe-diablo4-poe2-character-class-armor-sets',
      pipelineId: 'pipeline-poe2-school1-cloud-bpy-vaal-skilltree',
      recommendedTool: 'leonardo-web',
    },
    {
      id: 'poe2-asset-02',
      code: 'CH_Ranger_Crossbow_Set',
      name: 'Class Đánh Xa · Thợ Săn Nỏ Cơ Khí & Ngọc Huyết',
      category: 'character',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '14,000–17,500 tris · Tách rời nỏ cầm 2 tay + bao tên',
      brief:
        'Áo giáp da thuộc sẫm, đai đồng có bánh răng cơ khí tinh xảo kiểu Oriath/Vaal, gắn gem ngọc đỏ #C93232.',
      promptId: 'plugin-leonardo-web-diablo4-poe2-dark-concept',
      pipelineId: 'pipeline-diablo4-school2-leonardo-meshy-mixamo',
      recommendedTool: 'leonardo-web',
    },
    {
      id: 'poe2-asset-03',
      code: 'MOB_Vaal_Bronze_Construct',
      name: 'Quái Cơ Khí · Khôi Lỗi Đồng Chạy Lõi Huyết Ngọc',
      category: 'mob-boss',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '6,500–8,500 tris · Hunyuan3D Cloud -> Blender Retopo',
      brief:
        'Thân hình khối chạm trổ bậc thang, tay rìu đá obsidian, ngực hở lộ lõi ngọc phát sáng đỏ.',
      promptId: 'plugin-hunyuan3d-cloud-space-prop-cleanup',
      pipelineId: 'pipeline-poe2-school2-hunyuan-midjourney-pbr',
      recommendedTool: 'hunyuan3d-space',
    },
    {
      id: 'poe2-asset-04',
      code: 'MOB_Abyssal_Blood_Zealot',
      name: 'Quái Hắc Ám · Tu Sĩ Huyết Tế Đeo Mặt Nạ Vàng',
      category: 'mob-boss',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '5,500–7,500 tris · Tách rõ vũ khí lưỡi liềm',
      brief:
        'Mặt nạ kim loại vàng xỉn nổi bật giữa nền đen, áo choàng có nếp gấp cứng nét Baroque.',
      promptId: 'vibe-diablo4-poe2-grotesque-boss-monster-design',
      pipelineId: 'pipeline-diablo4-school2-leonardo-meshy-mixamo',
      recommendedTool: 'meshy-tripo-web',
    },
    {
      id: 'poe2-asset-05',
      code: 'BOSS_Vaal_Sun_Architect',
      name: 'Trùm Cuối · Kiến Trúc Sư Nhật Thực Vaal (4 Tay)',
      category: 'mob-boss',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '20,000–22,000 tris · Weakpoint ngọc ngực tách material',
      brief:
        'Vương miện đĩa mặt trời đồng cổ sau lưng, 4 tay cầm trượng và dao nghi lễ, chuyển pha sáng rực khi phá giáp.',
      promptId: 'plugin-meshy-tripo-web-arpg-boss-sculpt-to-rig',
      pipelineId: 'pipeline-diablo4-school2-leonardo-meshy-mixamo',
      recommendedTool: 'meshy-tripo-web',
    },
    {
      id: 'poe2-asset-06',
      code: 'PR_Vaal_Stepped_Altar',
      name: 'Bệ Thờ Bậc Thang Vaal & Lõi Ngọc Tế',
      category: 'prop',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Hero prop 4,500–6,500 tris + LOD1 50% (Blender bpy)',
      brief:
        'Đế đá obsidian bậc thang, vòng đai đồng oxy hóa chạm hoa văn, đỉnh đặt tinh thể huyết ngọc quay chậm.',
      promptId: 'cloud-bpy-poe2-baroque-altar-pillar-generator',
      pipelineId: 'pipeline-poe2-school1-cloud-bpy-vaal-skilltree',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'poe2-asset-07',
      code: 'PR_Waypoint_Sun_Disc',
      name: 'Cổng Dịch Chuyển (Waypoint) Vòng Đồng Khắc Cổ Ngữ',
      category: 'prop',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '< 4,800 tris · 2 state: Tắt đá lạnh / Bật ngọc sáng',
      brief:
        'Đĩa sàn âm nền đính vòng chữ Vaal đồng tâm, các rãnh chữ sáng lên từng đoạn khi nhân vật lại gần.',
      promptId: 'vibe-diablo4-poe2-dark-magic-altar-waypoint-props',
      pipelineId: 'pipeline-poe2-school1-cloud-bpy-vaal-skilltree',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'poe2-asset-08',
      code: 'ENV_Ziggurat_Obsidian_Kit',
      name: 'Bộ Module Đền Thờ Ziggurat (Sàn, Bậc Thang, Lan Can)',
      category: 'environment',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '< 3,000 tris / mảnh · Snap lưới 4.0m chuẩn',
      brief:
        'Đá obsidian đen bóng nhẹ ở cạnh vát, kết hợp trim viền đồng vàng xỉn chạy liên mạch toàn map.',
      promptId: 'cloud-bpy-poe2-baroque-altar-pillar-generator',
      pipelineId: 'pipeline-modular-dungeon-props-atlas',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'poe2-asset-09',
      code: 'ENV_Corrupted_Temple_Pillar',
      name: 'Cột Đá Khắc Baroque & Tượng Vỡ Bám Gỉ Xanh',
      category: 'environment',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '< 5,200 tris · PolyHaven + AmbientCG PBR Remix 2K',
      brief:
        'Tượng thần Vaal sứt vai từ Hunyuan3D Cloud làm sạch mặt đáy, pha lớp rêu xanh verdigris ở vùng ẩm thấp.',
      promptId: 'plugin-hunyuan3d-cloud-space-prop-cleanup',
      pipelineId: 'pipeline-poe2-school2-hunyuan-midjourney-pbr',
      recommendedTool: 'hunyuan3d-space',
    },
    {
      id: 'poe2-asset-10',
      code: 'ENV_Biome_Mood_Tiles_Cards',
      name: 'Bộ Thẻ Biome Đền Rừng & Đầm Máu (Ánh Sáng Tham Chiếu)',
      category: 'environment',
      track: 'external-web-plugins',
      status: 'todo',
      budget: 'Reference Cards 16:9 + Splatmap 2K',
      brief:
        'Khóa tông màu toàn chương: obsidian 70%, đồng cổ 18%, gỉ xanh 8%, điểm nhấn huyết ngọc/vàng 4%.',
      promptId: 'plugin-midjourney-web-arpg-isometric-biome-cards',
      pipelineId: 'pipeline-poe2-school2-hunyuan-midjourney-pbr',
      recommendedTool: 'midjourney',
    },
    {
      id: 'poe2-asset-11',
      code: 'MAT_Obsidian_Verdigris_PBR',
      name: 'Material Pack: Obsidian Nhám + Đồng Vàng Xỉn + Gỉ Verdigris',
      category: 'environment',
      track: 'external-web-plugins',
      status: 'todo',
      budget: 'Seamless 2K ORM · Tương phản Metallic 0.88 vs Roughness 0.72',
      brief:
        'Tránh bết vàng nhựa; tách rõ vùng đồng sáng ở cạnh nổi và gỉ xanh #2D5149 trong hốc chạm trổ.',
      promptId: 'plugin-polyhaven-ambientcg-cloud-pbr-remix',
      pipelineId: 'pipeline-poe2-school2-hunyuan-midjourney-pbr',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'poe2-asset-12',
      code: 'PR_Destructible_Urns_Reliquary',
      name: 'Bình Gốm Đồng Cổ & Hòm Thánh Tích Có Thể Đập Vỡ',
      category: 'prop',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '< 1,400 tris nguyên + Pre-fracture 5 mảnh nhẹ',
      brief:
        'Dùng Cell Fracture trong Blender Colab tạo bản vỡ sẵn không cần physics nặng runtime.',
      promptId: 'free-blender-destructible-props-cell-fracture',
      pipelineId: 'pipeline-modular-dungeon-props-atlas',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'poe2-asset-13',
      code: 'VFX_Lightning_Storm_Dome',
      name: 'Kỹ Năng Sét · Mái Vòm Bão Sét & Tia Sét Chuỗi (Chain)',
      category: 'vfx-anim',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Additive Ribbon Trail + Distortion ring nhẹ',
      brief:
        'Tia sét xanh tím trắng sáng giật nhánh gãy khúc rõ ràng, có hào quang vòng đất chỉ rõ vùng giật.',
      promptId: 'vfx-arpg-lightning-chain-storm-dome',
      pipelineId: 'pipeline-arpg-skill-vfx-sfx-combat',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'poe2-asset-14',
      code: 'VFX_Frost_Crystal_Shatter',
      name: 'Kỹ Năng Băng · Vỡ Mảnh Pha Lê & Đóng Băng Quái',
      category: 'vfx-anim',
      track: 'free-cloud-code',
      status: 'todo',
      budget: '4-6 shard low-poly < 400 tris + Material overlay đóng băng',
      brief:
        'Phủ shader băng mờ lên thân quái trước khi nổ tung thành mảnh pha lê khi chết.',
      promptId: 'vfx-arpg-ice-frost-shatter-crystal-debris',
      pipelineId: 'pipeline-arpg-skill-vfx-sfx-combat',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'poe2-asset-15',
      code: 'VFX_Vaal_Portal_And_Aura',
      name: 'Cổng Xoáy Vaal & Hào Quang Buff Dưới Chân Nhân Vật',
      category: 'vfx-anim',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Scroll UV shader 2 lớp + Không che mất vòng telegraph boss',
      brief:
        'Vòng hào quang tinh gọn dưới chân hero để giữ sạch màn hình khi đánh trùm.',
      promptId: 'vfx-portal-buff-aura-healing-shield-shaders',
      pipelineId: 'pipeline-arpg-skill-vfx-sfx-combat',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'poe2-asset-16',
      code: 'VFX_Loot_Drop_Rarity_Beams',
      name: 'Cột Sáng Rớt Đồ Theo Phẩm Chất (Thường / Vàng / Divine Đỏ)',
      category: 'vfx-anim',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Billboard Beam Shader + Icon vòng sáng đáy đất',
      brief:
        'Phân biệt ngay từ rìa màn hình đồ Thường, Vàng, Unique và Ngọc Huyết bằng chiều cao & màu cột sáng.',
      promptId: 'vfx-loot-drop-beam-rarity-pillar-shader',
      pipelineId: 'pipeline-arpg-skill-vfx-sfx-combat',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'poe2-asset-17',
      code: 'UI_Passive_Skill_Tree_Atlas',
      name: 'Bảng Cây Kỹ Năng Bị Động (SVG Nút Vàng Đồng + Dây Nối)',
      category: 'ui-icon',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Vector SVG sạch nét + Sprite Atlas 2048px sắc ở mọi zoom',
      brief:
        'Sinh hệ nút tròn/kim cương/keystone với trạng thái Khóa, Có thể mở, Đã kích hoạt ánh vàng kim.',
      promptId: 'cloud-svg-canvas-arpg-skill-tree-node-atlas',
      pipelineId: 'pipeline-poe2-school1-cloud-bpy-vaal-skilltree',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'poe2-asset-18',
      code: 'UI_Skill_Gems_Glyph_Icons',
      name: 'Bộ 32 Icon Ngọc Kỹ Năng & Ấn Ký Vaal (Đọc Rõ Ở 48px)',
      category: 'ui-icon',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '128x128 px · Độ tương phản cao theo hệ Đỏ/Xanh Lá/Xanh Dương',
      brief:
        'Icon thanh skill bar có viền góc vát kim loại, tâm biểu tượng đơn giản sắc nét để nhìn lướt biết ngay chiêu.',
      promptId: 'plugin-ideogram-recraft-arpg-loot-glyph-atlas',
      pipelineId: 'pipeline-poe2-school2-hunyuan-midjourney-pbr',
      recommendedTool: 'leonardo-web',
    },
    {
      id: 'poe2-asset-19',
      code: 'UI_Vaal_Life_Mana_Shield_Orb',
      name: 'Cụm Bình Máu + Energy Shield & Mana Đồng Cổ (HUD)',
      category: 'ui-icon',
      track: 'free-cloud-code',
      status: 'todo',
      budget: 'Dual-layer fill shader + Khung chạm đồng Baroque',
      brief:
        'Bình Máu đỏ có lớp vòng cung Energy Shield xanh bọc ngoài và bình Mana xanh lam bên phải.',
      promptId: 'cloud-shader-arpg-mana-life-orb-blood-liquid',
      pipelineId: 'pipeline-poe2-school1-cloud-bpy-vaal-skilltree',
      recommendedTool: 'blender-cloud-bpy',
    },
    {
      id: 'poe2-asset-20',
      code: 'QA_CrossTool_GLB_Inspector',
      name: 'Kiểm Định Tự Động Toàn Bộ Mesh Ngoài -> Chuẩn Scale/Pivot PoE 2',
      category: 'environment',
      track: 'external-web-plugins',
      status: 'todo',
      budget: '1 unit = 1m · Pivot chân z=0 · Check non-manifold < 0',
      brief:
        'Chạy script QC tổng hợp sau khi gom asset từ Hunyuan3D/Meshy + Blender Cloud trước khi đưa vào màn Ziggurat.',
      promptId: 'plugin-blender-mcp-bridge-external-ai-qc',
      pipelineId: 'pipeline-poe2-school2-hunyuan-midjourney-pbr',
      recommendedTool: 'blender-cloud-bpy',
    },
  ],
};

const PRESET_PROJECT_IDS: Record<StarterPresetKey, string> = {
  'dst-25d-ink': 'proj-dst-25d-ink',
  'diablo4-grimdark': 'proj-diablo4-grimdark',
  'poe2-vaal-baroque': 'proj-poe2-vaal-baroque',
};

export function createProjectProfileFromPreset(
  presetId: StarterPresetKey,
  customName?: string,
  options?: { id?: string; enabled?: boolean }
): GameProjectProfile {
  const baseDna = PROJECT_STYLE_DNA_PRESETS[presetId];
  const now = new Date().toISOString();
  const projectName = customName?.trim() || baseDna.projectName;
  const slug = projectName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32);

  const id =
    options?.id ??
    `proj-${slug || presetId}-${Math.random().toString(36).slice(2, 6)}`;

  return {
    id,
    name: projectName,
    createdAt: now,
    updatedAt: now,
    styleDna: {
      ...baseDna,
      projectName,
      enabled: options?.enabled ?? true,
    },
    assets: STARTER_ASSET_BIBLE_TEMPLATES[presetId].map((item) => ({ ...item })),
  };
}

function resolveMatchingPresetFromLegacyDna(
  dna: ProjectStyleDna
): StarterPresetKey {
  if (
    dna.presetId === 'dst-25d-ink' ||
    dna.presetId === 'diablo4-grimdark' ||
    dna.presetId === 'poe2-vaal-baroque'
  ) {
    return dna.presetId;
  }
  if (dna.vibeFocus === 'DST') return 'dst-25d-ink';
  if (dna.vibeFocus === 'PoE 2') return 'poe2-vaal-baroque';
  return 'diablo4-grimdark';
}

function hasCustomLegacyChanges(dna: ProjectStyleDna): boolean {
  return (
    dna.enabled ||
    dna.presetId === 'custom' ||
    dna.projectName !== DEFAULT_PROJECT_STYLE_DNA.projectName ||
    dna.paletteHex !== DEFAULT_PROJECT_STYLE_DNA.paletteHex
  );
}

export function buildDefaultGameProjectsWorkspace(
  legacyStyleDna?: ProjectStyleDna
): GameProjectsWorkspace {
  const dstProj = createProjectProfileFromPreset('dst-25d-ink', undefined, {
    id: PRESET_PROJECT_IDS['dst-25d-ink'],
    enabled: true,
  });
  const d4Proj = createProjectProfileFromPreset(
    'diablo4-grimdark',
    undefined,
    {
      id: PRESET_PROJECT_IDS['diablo4-grimdark'],
      enabled: false,
    }
  );
  const poe2Proj = createProjectProfileFromPreset(
    'poe2-vaal-baroque',
    undefined,
    {
      id: PRESET_PROJECT_IDS['poe2-vaal-baroque'],
      enabled: true,
    }
  );

  const projects: GameProjectProfile[] = [d4Proj, dstProj, poe2Proj];
  let activeProjectId = d4Proj.id;

  if (legacyStyleDna && hasCustomLegacyChanges(legacyStyleDna)) {
    const targetPreset = resolveMatchingPresetFromLegacyDna(legacyStyleDna);
    const targetId = PRESET_PROJECT_IDS[targetPreset];
    activeProjectId = targetId;
    for (let i = 0; i < projects.length; i++) {
      if (projects[i].id === targetId) {
        projects[i] = {
          ...projects[i],
          name: legacyStyleDna.projectName,
          styleDna: { ...legacyStyleDna },
        };
      }
    }
  }

  return {
    activeProjectId,
    projects,
  };
}
