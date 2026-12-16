import type { PromptItem } from '../../types/prompt';
import { buildDomainPack, type DomainPromptSpec } from './packBuilder';

const GAME_VIBES_STYLES_SPECS: readonly DomainPromptSpec[] = [
  // =========================================================================
  // DIABLO IV & PATH OF EXILE 2 (9 Prompts — Dark Fantasy Isometric ARPG)
  // =========================================================================
  {
    id: 'vibe-diablo4-poe2-dark-arpg-art-bible-prompt',
    title: 'Dark Fantasy ARPG Art Bible (Chuẩn Vibe Diablo IV & Path of Exile 2 — Grimdark Isometric)',
    summary:
      'Lập Art Bible chuẩn Gothic Grimdark như Diablo IV / PoE 2: kiểm soát dải sáng tối Value để sàn u ám vẫn rõ nhân vật, bảng màu đất-sắt-máu & độ ẩm bề mặt.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Studio',
    framework: 'Grimdark Isometric ARPG Art Bible',
    authorRole: 'Principal ARPG Art Director',
    roleFocus:
      'xây dựng Art Bible định hướng mỹ thuật Dark Fantasy ARPG chuẩn Diablo IV và Path of Exile 2',
    tags: [
      'diablo-4',
      'poe-2',
      'dark-fantasy',
      'grimdark',
      'arpg',
    ],
    votes: 486,
    copies: 1590,
    featured: true,
    variables: [
      {
        key: 'arpg_region_concept',
        label: 'Khu vực / thế giới ARPG muốn định hình vibe',
        placeholder: 'VD: Nghĩa trang tuyết lầy ám ảnh hay Phế tích đền huyết tế ngập tro núi lửa',
        defaultValue: 'Thánh đường bị nguyền rủa & Vùng đầm lầy tro cốt kiểu Diablo IV / Path of Exile 2',
      },
      {
        key: 'visual_priority_focus',
        label: 'Ưu tiên nổi bật (Visual Hierarchy)',
        placeholder: 'VD: Tách rõ quái + tia phép trên nền đất tối kể cả khi 40 con quái cùng lao vào',
        defaultValue: 'Nền đất độ sáng thấp 15–35%, nhân vật/quái 45–70% có rim-light lạnh, Skill VFX & Loot phát sáng 90–100%',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc người dùng chỉ ghi "muon lam asset game giong diablo 4 hay poe2 ma khong bi toi om mo mit", hãy nêu giả định hợp lý và tự thiết lập nguyên tắc Value Hierarchy 3 Tầng (Environment Low-Contrast / Actors Rim-Lit / VFX High-Luminance) và xuất trọn bộ Art Bible ngay không hỏi vòng vo.',
    constraints: [
      'CHỐNG BỆNH "TỐI THUI KHÔNG THẤY ĐƯỜNG": Game dark fantasy đẹp như PoE2/Diablo IV KHÔNG BAO GIỜ chỉ là cảnh tối đen — bắt buộc tạo **Atmospheric Height Fog** nhẹ tách tiền cảnh/hậu cảnh, dùng ánh sáng lạnh (Moonlight/Slate Blue) đối chọi ánh lửa nến/máu ấm (Ember Orange/Crimson).',
      'KỶ LUẬT GIÁ TRỊ SÁNG TỐI (VALUE SEPARATION): Sàn & tường bị ép dải sáng Albedo từ `25–90 sRGB`, tuyệt đối không đặt họa tiết trắng sáng rối mắt dưới chân nhân vật khiến người chơi mất dấu con trỏ hoặc vùng nguy hiểm (AoE telegraph).',
      'VẬT LIỆU ĐỜI THỰC TÀN PHÁ (WEATHERED REALISM): Hạn chế màu neon bão hòa gắt trên đá và sắt; mọi bề mặt phải kể câu chuyện thời gian (rỉ sét ăn kẽ, ẩm mốc góc đáy, vết sứt lưỡi rìu, màng nhện/tro bụi).',
    ],
    deliverables: [
      'Hệ Thống Bảng Màu Hex & Dải Giá Trị Sáng (Value Budget: Background / Props / Player-Mob / Skill VFX-Loot) Cho {{arpg_region_concept}}.',
      'Quy Chuẩn Tỷ Lệ Hình Khối Kiến Trúc & Đạo Cụ Góc Nhìn Isometric `45°–55°` Đảm Bảo {{visual_priority_focus}}.',
      'Bộ Từ Khóa Prompt Đồng Bộ Cho AI (Flux/ComfyUI) Sinh Concept Chuẩn Grimdark Mà Không Bị Biến Thành High-Fantasy Sáng Chói.',
      'Checklist Hiệu Chuẩn Đèn Trong Blender / Engine (Volumetric Fog + Directional Rim Light + Specular Wetness) Khi Test Bản Demo.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): chuyển toàn bộ ảnh mẫu sang **Grayscale Value Mode** và nheo mắt 5 giây để xác minh người chơi nhận ra ngay vị trí Hero, Quái và Skill VFX mà không bị nền tường nuốt chửng.',
  },
  {
    id: 'vibe-diablo4-poe2-character-class-armor-sets',
    title: 'Thiết Kế Nhân Vật & Bộ Giáp Class ARPG (Barbarian, Necromancer, Sorceress, Monk — Vibe D4/PoE2)',
    summary:
      'Tạo concept & spec 3D cho giáp trụ theo từng cấp tiến độ (Từ giẻ rách Level 1 đến bộ giáp huyền thoại End-game) đậm chất nặng nề, tà mị của Diablo IV / PoE2.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'ARPG Class Armor Tier Progression Matrix',
    authorRole: 'Senior ARPG Character Concept & Lookdev Lead',
    roleFocus:
      'thiết kế nhân vật theo class và hệ giáp trụ tiến hóa theo cấp độ đậm chất Diablo IV / Path of Exile 2',
    tags: [
      'diablo-4',
      'poe-2',
      'character-asset',
      'armor',
      'dark-fantasy',
    ],
    votes: 432,
    copies: 1360,
    variables: [
      {
        key: 'hero_class_concept',
        label: 'Class nhân vật & phong cách chiến đấu',
        placeholder:
          'VD: Necromancer điều khiển xương và máu, hoặc Warrior búa hai tay mặc giáp lông thú xương sọ',
        defaultValue: 'Blood Necromancer / Grim Templar mặc áo choàng da sờn kết hợp giáp xương & thép khắc cổ ngữ',
      },
      {
        key: 'tier_progression',
        label: 'Các bậc nâng cấp giáp cần thể hiện',
        placeholder: 'VD: Starter (Vải rách/Da thô) → Mid-game (Giáp sắt xước) → Endgame (Giáp huyền thoại phát sáng)',
        defaultValue: '3 Tiers: Tier 1 (Starter Da/Vải Sờn) → Tier 2 (Plate Sắt Xỉn) → Tier 3 (Mythic Giáp Hư Không)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi tên class như "lam giap phap su hoac chien binh kieu poe2", hãy nêu giả định hợp lý và tự lập bảng Silhouette Reading (từ camera cách nhân vật 12 mét) + bảng 3 tier tiến hóa vật liệu và xuất trọn bộ specification ngay không hỏi vòng vo.',
    constraints: [
      'CHỈNH TỶ LỆ ĐỂ ĐỌC TỪ CAMERA TRÊN CAO: Phóng đại độ dày cầu vai (Pauldrons), mũ trụ, vũ khí và vạt áo choàng khoảng 1.2x–1.35x so với giải phẫu thực tế để nhân vật không bị gầy nhỏ lọt thỏm trong khung hình isometric.',
      'KỶ LUẬT CHẤT LIỆU TỐI ĐA 3 NHÓM CHÍNH TRÊN 1 BỘ GIÁP: Da thú/Vải dệt thô (Roughness `0.75–0.92`) + Thép rèn sần rỉ (`0.35–0.65`) + Vàng/Đồng xỉn hoặc Ngọc cổ ngữ (`Emissive điểm xuyết < 5% diện tích`). Cấm phát sáng lòe loẹt toàn thân như game di động rác.',
      'KIỂM SOÁT LỚP VẢI & DÂY XÍCH KHÔNG RỐI KHI ANIMATION: Vạt áo trước/sau phải cắt xẻ ở hông (slit skirt) để nhân vật bước chạy mạnh mà lưới giáp đùi không xuyên qua vải.',
    ],
    deliverables: [
      'Bảng Định Hình Silhouette & Tỷ Lệ Camera Isometric Cho {{hero_class_concept}} (Đảm Bảo Nhận Diện Class Ngay Ở Bóng Đen).',
      'Ma Trận Tiến Hóa Trang Bị {{tier_progression}} (Số Lớp Giáp, Độ Phức Tạp Vật Liệu, Điểm Phát Sáng Tối Đa < 5%).',
      'Prompt AI Tạo Sheet Concept Chuẩn Vibe D4/PoE2 Kèm Chia Vùng Màu Đen-Nâu-Sắt-Đỏ Tương Phản Tốt.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Thông Số Chuẩn Khi Đẩy Vào Blender / Hunyuan3D: Poly Budget Nhân Vật (`12k–18k tris`), Cắt Module Áo-Vai-Mũ & Kiểm Tra Weight Paint Khi Chém.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): thu nhỏ bản concept xuống kích thước thực tế khi nhân vật đứng giữa màn hình (`~140px chiều cao`) để xác nhận vũ khí, cầu vai và đầu vẫn tách bạch tức thì.',
  },
  {
    id: 'vibe-diablo4-poe2-grotesque-boss-monster-design',
    title: 'Thiết Kế Quái Vật & Boss Kinh Dị Dark Fantasy (Vibe PoE 2 / Diablo IV — Silhouette + Hit Readability)',
    summary:
      'Thiết kế quái bầy đàn và Boss dị dạng (xương ghép, thịt thối, ký sinh, giáp cổ nguyền) vừa ghê rợn chi tiết vừa dễ đọc đòn đánh telegraph cho người chơi.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'ARPG Monster & Boss Anatomy-to-Combat Spec',
    authorRole: 'Lead Creature & Boss Concept Artist',
    roleFocus:
      'thiết kế quái vật và Boss Dark Fantasy có tính dị dạng ấn tượng nhưng vẫn đảm bảo đọc rõ hướng đòn và animation trong chiến đấu ARPG',
    tags: [
      'diablo-4',
      'poe-2',
      'boss',
      'creature',
      'dark-fantasy',
    ],
    votes: 451,
    copies: 1420,
    variables: [
      {
        key: 'boss_creature_concept',
        label: 'Ý tưởng quái vật hoặc Boss',
        placeholder:
          'VD: Giáo chủ biến dị nhiều tay cầm chuông sắt, hoặc quái nhện bọc sọ người hầm ngục',
        defaultValue: 'Tổng giám mục biến dị lưng mọc xương sườn mở rộng, kéo chiếc chùy chuông đồng khổng lồ',
      },
      {
        key: 'combat_role_scale',
        label: 'Vai trò chiến đấu & kích thước so với Hero',
        placeholder: 'VD: Quái bầy đàn 1.0x Hero / Elite to 1.6x / Boss khổng lồ 3.0x có 2 pha biến đổi',
        defaultValue: 'Act Boss cao gấp 2.8x Hero, có 2 Phase chiến đấu và 2 tay vũ khí đánh quét rộng',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ nhập thô "boss kieu poe2 quai vat ghe ron nhieu tay", hãy nêu giả định hợp lý và tự áp dụng nguyên lý **Focal Contrast + Attack Limb Readability** (cánh tay/vũ khí đánh phải có tông sáng hoặc hiệu ứng khác hẳn nền thân tối), chia tỷ lệ chuẩn {{combat_role_scale}} và xuất bản thiết kế ngay không hỏi vòng vo.',
    constraints: [
      'NGUYÊN TẮC QUAN TRỌNG NHẤT CỦA BOSS ARPG: Chi tiết dị dạng ghê rợn (xương, thịt, xúc tu) KHÔNG ĐƯỢC làm nhòe ranh giới đâu là bộ phận vung đòn! Tay đánh chính / Miệng phun độc phải có điểm neo màu hoặc ánh phát quang nhẹ giúp người chơi đọc wind-up trong `0.25s`.',
      'PHÂN CẤP ĐỘ DÀY CHI TIẾT (DETAIL DENSITY): Chỉ tập trung chi tiết dày đặc ở Đầu, Ngực, Tay vũ khí (30% diện tích); chừa 70% vùng lưng/chân/vải rủ đơn giản hơn để mắt không bị "nhiễu thị giác".',
      'TƯƠNG THÍCH RIG & HUNYUAN3D/BLENDER: Tránh tạo 20 xúc tu mảnh xoắn đan xen vào nhau làm gãy retopo và cực hình khi weight paint; gộp thành 3–5 cụm xúc tu to có chuyển động mạnh.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Bản Thiết Kế Giải Phẫu Dị Dạng & Câu Chuyện Bề Mặt (Skin Tear, Bone Fuse, Corrupted Metal) Cho {{boss_creature_concept}}.',
      'Biểu Đồ Tỷ Lệ So Sánh Với Hero (`1.8m`) Cho {{combat_role_scale}} & Điểm Tụ Thị Giác Để Đọc Đòn Đánh.',
      'Quy Chuẩn Biến Hình Phase 2 (Vỡ Giáp / Lộ Lõi Tim Phát Sáng / Gãy Sừng) Bằng Modular Sub-Mesh & Emissive Crack Mask.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Prompt Concept Art AI + Thông Số Retopology/Rigging Trong Blender (Giới Hạn Xương `<= 75 bones`, Chừa Vùng Mềm Cho Deformation).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng từ góc camera isometric `50°` nhìn xuống lưng Boss xem cánh tay đánh chính và phần mặt/sừng vẫn lộ rõ vượt khỏi thân mình khi giơ đòn lên.',
  },
  {
    id: 'vibe-diablo4-poe2-isometric-dungeon-crypt-kit',
    title: 'Bộ Kit Kiến Trúc Hầm Mục, Nhà Thờ Cổ & Catacombs Góc Nhìn Isometric (Vibe D4 / PoE 2)',
    summary:
      'Dựng bộ module tường, cột, cầu thang, lưới sắt và trần vòm Gothic nhìn từ trên xuống không bao giờ che khuất nhân vật (Camera Cutaway & Fade Specs).',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Isometric Gothic Dungeon Modularity & Occlusion Spec',
    authorRole: 'Senior ARPG Level & Environment Artist',
    roleFocus:
      'thiết kế bộ kiến trúc modular hầm ngục Gothic chuẩn góc nhìn isometric tránh che khuất người chơi như Diablo IV / Path of Exile 2',
    tags: [
      'diablo-4',
      'poe-2',
      'modular-kit',
      'dungeon',
      'isometric',
    ],
    votes: 382,
    copies: 1170,
    variables: [
      {
        key: 'dungeon_architecture_type',
        label: 'Loại kiến trúc hầm ngục Gothic',
        placeholder: 'VD: Hầm mộ catacomb sọ người, hoặc đại sảnh giáo đường đá đổ nát ngập nước',
        defaultValue: 'Hầm mộ Catacomb lót gạch ẩm + Hành lang vòm Gothic sập một phần có rào sắt rỉ',
      },
      {
        key: 'isometric_camera_spec',
        label: 'Góc camera & chiều cao tối đa tường tiền cảnh',
        placeholder: 'VD: Camera nghiêng 48°, tường trước camera cao tối đa 1.8m hoặc tự động fade dither',
        defaultValue: 'Camera nghiêng 48° FOV 38°, hệ lưới 4x4m, tường tiền cảnh cao <= 2.2m hoặc cut-away dither mask',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam map ham mo nha tho kieu diablo poe", hãy nêu giả định hợp lý và tự xây bộ 14 mảnh modular cốt lõi trên lưới 4m × 4m, thiết kế kỹ thuật vát thấp tường mặt tiền (Foreground Cutaway Walls) + Dither Fade Shader và xuất ngay không hỏi vòng vo.',
    constraints: [
      'GIẢI QUYẾT TRIỆT ĐỂ LỖI CHE KHUẤT NHÂN VẬT: Đối với camera góc {{isometric_camera_spec}}, mọi tường/cột cao > 2.5m phải được cắt vát chéo phần đỉnh bị đổ nát (Broken Ruins) HOẶC tích hợp Shader **Screen-Space Dither Transparency Sphere** quanh vị trí Player.',
      'CHỐNG HÀNH LANG CHẬT HẸP DỄ MẮC KẸT PATHFINDING: Hành lang đi lại tối thiểu rộng `3m–4m` (gấp đôi chiều ngang vai quái to), mọi đồ trang trí chân tường phải đặt gọn vào lề với collider trơn (Capsule/Box mượt thay vì lưới nhọn).',
      'TÁI SỬ DỤNG 100% QUA 2 TRIM SHEETS: Mọi mảnh tường, vòm, cầu thang dùng chung `1 Gothic Stone Trim Sheet` + `1 Floor Tileable Material`.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Danh Sách 14 Mảnh Modular Cốt Lõi (Sàn 4x4, Tường Vỡ, Tường Góc Trong/Ngoài, Cổng Vòm, Hàng Rào Sắt, Cầu Thang Xuống Tầng) Chuẩn {{dungeon_architecture_type}}.',
      'Layout Bố Trí Trim Sheet `2048px` (Đá Chạm Khắc Gothic, Hốc Xương, Viền Cột, Mảng Đá Mẻ) Cho Blender / Material Maker.',
      'Thiết Kế Giải Pháp Camera Cutaway & Shader Đục Lỗ Mờ Dither Khi Player Đi Sau Cột/Tường Lớn Theo {{isometric_camera_spec}}.',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Checklist Lightmap / Ánh Sáng Đuốc Ấm 2700K vs Ánh Trăng Lạnh 7500K + Fog Thấp Sát Sàn Cho Không Khí Ma Mị.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test dựng nhanh 1 căn phòng hình chữ L + 1 cột chính giữa dưới góc camera 48° để khẳng định nhân vật chạy vòng sau tường luôn dễ thấy.',
  },
  {
    id: 'vibe-diablo4-poe2-legendary-weapons-loot-icons',
    title: 'Bộ Vũ Khí Huyền Thoại, Nhẫn Ngọc & Icon Loot Rarity (Vibe Diablo IV / Path of Exile 2)',
    summary:
      'Thiết kế cặp đồng bộ: Icon 2D sắc bén trong hòm đồ grid 1x2 / 2x3 + Model 3D cầm tay cho vũ khí Unique, bình Flask, Ngọc Skill Gem & Trang sức cổ.',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Unique Loot 2D-Inventory & 3D-Equip Parity',
    authorRole: 'Senior RPG Loot & Prop Art Lead',
    roleFocus:
      'thiết kế bộ vũ khí huyền thoại, nhẫn bùa và trang sức từ icon kho đồ 2D sắc nét đến model 3D tương ứng phong cách Diablo IV / PoE 2',
    tags: [
      'diablo-4',
      'poe-2',
      'weapon-asset',
      'game-icons',
      'loot',
    ],
    votes: 396,
    copies: 1220,
    variables: [
      {
        key: 'unique_item_list',
        label: 'Nhóm trang bị / vật phẩm muốn thiết kế',
        placeholder: 'VD: 5 vũ khí Unique (Kiếm máu, Gậy sét, Cung xương, Búa dung nham, Khiên quỷ) + 5 Nhẫn/Ngọc',
        defaultValue: 'Bộ Unique Loot: Đại kiếm Hút Hồn, Gậy Đầu Lâu Sét, Nhẫn Mắt Quỷ, Bình Máu Pha Lê & Ngọc Cổ Ngữ',
      },
      {
        key: 'inventory_grid_spec',
        label: 'Hệ kích thước ô kho đồ & nền hiển thị',
        placeholder: 'VD: Grid slots 1x1, 1x2, 2x3 kiểu PoE2 / Diablo, nền tối viền rực theo độ hiếm',
        defaultValue: 'PoE2-style Slot Grid (1x1 nhẫn/ngọc, 1x3 bình, 2x4 đại kiếm/gậy) kèm bản 3D Game Mesh',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "ve icon do vip va vu khi giong diablo poe2", hãy nêu giả định hợp lý và tự lập thông số ánh sáng kim loại sắc cạnh + độ bóng ngọc/pha lê nội tại (Subsurface/Refraction feel) cho từng loại slot {{inventory_grid_spec}} và xuất quy trình hoàn chỉnh , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'CHI TIẾT KỂ CHUYỆN TRÊN VŨ KHÍ UNIQUE: Vũ khí Unique phải nhìn ra ngay tính năng ngay cả khi chưa đọc dòng chữ — VD kiếm hút máu có rãnh máu tụ dọc sống kiếm; gậy sét có khe lồng nhốt cầu sét nứt.',
      'ĐỒNG NHẤT BẢNG MÀU ĐỘ HIẾM (RARITY VISUAL LANGUAGE): Magic (`Blue #3B82F6`), Rare (`Gold #FACC15`), Unique (`Burnt Bronze/Amber #EA580C`), Corrupted/Mythic (`Crimson/Violet #DC2626`).',
      'QUY TRÌNH 3D->2D TIẾT KIỆM GẤP ĐÔI: Nếu đã dựng vũ khí 3D trong Blender, hướng dẫn dùng Render Studio Đèn Rim Cứng góc chuẩn để xuất luôn 1 phát thành Icon 2D sắc lẹm rồi sơn điểm xuyết 2 phút trong Krita.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Thiết Kế Ý Tưởng Đặc Trưng Cho Từng Món Trong {{unique_item_list}} (Vật Liệu Chủ Đạo, Điểm Phát Sáng Ma Pháp, Dấu Ấn Rỉ Sét/Cổ Ngữ).',
      'Kịch Bản Studio Lighting Trong Blender Để Chụp 1 Lần Thành Icon 2D Sắc Nét Khớp Mọi Tỉ Lệ Ô {{inventory_grid_spec}}.',
      'Bộ Prompt AI (ComfyUI/Krita) Sinh Icon Pha Lê, Bình Máu & Nhẫn Cận Cảnh Nền Đen Phẳng Không Lệch Tông Grimdark.',
      'Bảng Chuẩn Đóng Gói Texture & Metadata Icon (Socket Overlay Slots, Stack Count Corner Padding, Rarity Frame Layering).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): đặt 5 món Icon cạnh nhau trên bảng kho đồ tối `2x4 + 1x1` đảm bảo không bị mất đường viền (edge contrast) của chuôi kiếm đen vào nền hòm đồ đen.',
  },
  {
    id: 'vibe-diablo4-poe2-gothic-arpg-hud-orbs-skilltree',
    title: 'HUD Cầu Máu-Mana Gothic, Hotbar Skill, Passive Tree & Tooltip Vật Phẩm (Vibe Diablo / PoE 2)',
    summary:
      'Thiết kế UI đặc trưng của dòng game ARPG Dark Fantasy: bình cầu chất lỏng máu/mana sủi bọt bằng shader, khung viền thép chạm trổ, cây kỹ năng chằng chịt & tooltip đồ hiếm.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'Gothic ARPG HUD & Liquid Orb UI Spec',
    authorRole: 'Senior ARPG UI & Shader Artist',
    roleFocus:
      'thiết kế giao diện HUD cầu máu/mana, thanh kỹ năng, cây nội tại và tooltip trang bị chuẩn ARPG Gothic',
    tags: [
      'diablo-4',
      'poe-2',
      'game-ui',
      'arpg',
      'shader',
    ],
    votes: 408,
    copies: 1260,
    variables: [
      {
        key: 'hud_theme_details',
        label: 'Chất liệu khung HUD & họa tiết hai bên cầu máu',
        placeholder: 'VD: Tượng quỷ bằng đồng ôm cầu máu bên trái, thiên thần đá vỡ ôm cầu năng lượng bên phải',
        defaultValue: 'Khung đồng cổ & đá nứt có phù điêu quỷ giữ cầu Máu (trái) và hồn ma/sắt giữ cầu Mana (phải)',
      },
      {
        key: 'ui_interactive_features',
        label: 'Tính năng động cần có trên HUD',
        placeholder: 'VD: Cầu máu lắc sóng khi bị đánh, đồng hồ hồi chiêu radial, tooltip so sánh 2 món đồ',
        defaultValue: 'Shader sóng chất lỏng trong cầu Máu/Mana, Radial Cooldown quét tối, Tooltip độ hiếm & Gem Socket Slots',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam thanh mau hinh qua cau va bang skill giong diablo poe2", hãy nêu giả định hợp lý và tự lên thiết kế khung vector + Krita metallic finish + đoạn shader chất lỏng UV Wave cắt mặt tròn cho quả cầu máu/mana và xuất trọn bộ ngay không hỏi vòng vo.',
    constraints: [
      'TỐI ĐA KHÔNG GIAN CHIẾN ĐẤU: Toàn bộ cụm Bottom HUD chỉ được chiếm `<= 14%–18%` chiều cao màn hình (`1080p`), không lấn tâm màn hình nơi nhân vật đang né đòn.',
      'QUẢ CẦU MÁU KHÔNG ĐƯỢC VẼ TĨNH MỘT MÀU ĐỎ BỆT: Phải tách 4 lớp riêng biệt để engine làm hiệu ứng sống động: `Back Dark Rim` → `Animated Liquid Shader (UV Wave + Fill Threshold)` → `Glass Specular Glint Overlay` → `Metal Ornamental Frame`.',
      'TYPOGRAPHY DỄ ĐỌC Ở CỠ CHỮ NHỎ: Khung tiêu đề dùng Serif/Gothic trang trí, nhưng mọi chỉ số thuộc tính (+15% Fire Res, DPS, Mana Cost) BẮT BUỘC dùng Sans-Serif / Condensed rõ nét với contrast cao trên nền tối `92% opacity`.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Bản Dựng Kiến Trúc Cụm Bottom Action Bar + 2 Quả Cầu Máu/Mana Theo {{hud_theme_details}}.',
      'Công Thức Shader Chất Lỏng Sủi Bọt & Mực Nước Lên Xuống (`fill_amount` 0..1 + Dual Sin Wave + Swirl Texture) Cho Quả Cầu HUD.',
      'Thiết Kế Quy Chuẩn {{ui_interactive_features}} (Nền Tooltip Vật Phẩm, Cách Tách Frame Rarity Header & Nút Kết Nối Passive Tree Trạng Thái Locked/Reachable/Allocated).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Quy Trình Vẽ Miễn Phí Bằng Inkscape + Krita (Layer Tách Mask, Kính Phản Chiếu & Export PNG Atlas Sẵn Kéo Vào Godot/Unity).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test HUD trên màn hình `16:9 (1920x1080)` và `21:9 Ultrawide` xác minh quả cầu không che mất góc skill hotbar hoặc rìa dưới khi player chạy xuống dưới.',
  },
  {
    id: 'vibe-diablo4-poe2-biome-ground-decals-weather',
    title: 'Biome Địa Hình Dark ARPG, Decals Vết Máu/Nứt Đá & Hiệu Ứng Thời Tiết Sương Mù (D4/PoE2)',
    summary:
      'Làm môi trường game ARPG sống động có hồn: thiết kế Ground PBR ẩm ướt vũng nước phản chiếu lửa, hệ thống Decal vết máu/bùn/chữ cổ ngữ & Mưa/Sương mù.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Dark Biome Ground, Decal Storytelling & Weather Atmosphere',
    authorRole: 'Senior World Lookdev & Biome Artist',
    roleFocus:
      'thiết kế mặt đất địa hình biome, decal kể chuyện và thời tiết sương mù mang không khí đặc trưng của Diablo IV / Path of Exile 2',
    tags: [
      'diablo-4',
      'poe-2',
      'environment',
      'decals',
      'biome',
    ],
    votes: 357,
    copies: 1060,
    variables: [
      {
        key: 'biome_setting',
        label: 'Biome u ám muốn dàn dựng',
        placeholder: 'VD: Đầm lầy xác chết mưa phùn sấm chớp, hoặc đồng tro núi lửa cháy ngầm',
        defaultValue: 'Đầm lầy nghĩa địa mưa phùn có vũng nước bùn phản chiếu ánh đuốc & đường đá cổ nứt vỡ',
      },
      {
        key: 'decal_atlas_list',
        label: 'Bộ Decals kể chuyện cần có trên mặt đất',
        placeholder: 'VD: Vũng máu khô/tươi, vết nứt sàn, vương vãi xương sọ lá mục, vòng ma pháp cháy xém',
        defaultValue: 'Atlas Decal 4x4: Vết máu loang, đường nứt đá, rêu bám khe, tro cháy xém & dấu chân xe ngựa hằn bùn',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "map nhin phang li qua lam sao co khong khi am u nhu poe2", hãy nêu giả định hợp lý và tự dựng quy trình 4 lớp chiều sâu (Puddle Wetness Roughness Modulation → Decal Storytelling Atlas → Height Fog/Ground Miasma → Ambient Dripping Rain/Embers) và xuất ngay không hỏi vòng vo.',
    constraints: [
      'BÍ QUYẾT TẠO CHẤT ƯỚT ĐẮT GIÁ KHÔNG TỐN NƯỚC THẬT: Giảm `Roughness` xuống `0.05–0.12` ở các vùng vũng bùn thấp (`Height < threshold`) trên mặt đất và làm tối `Albedo * 0.55` (vật liệu ướt luôn sẫm màu hơn vật liệu khô!) để bắt phản chiếu ánh lửa và sấm chớp.',
      'PHÁ LẶP BẰNG DECAL LAYER: Mọi lối rẽ, trước cổng hầm ngục, quanh bàn thờ phải dán `Decals` (bụi tro, vết máu kéo lê, lá rụng đọng góc tường) để xóa sạch đường giao cắt thô cứng giữa tường 90° và mặt sàn.',
      'CHỐNG CHE MỜ CHIẾN ĐẤU: Sương mù (Volumetric/Distance Fog) phải bắt đầu cách camera xa hơn nhân vật (`Fog Start > Camera Distance`) hoặc chỉ bay là là sát mắt cá chân để không làm bạc phếch độ tương phản của Hero.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Công Thức Shader Mặt Đất Ướt Có Vũng Nước Tự Động Theo Height Map Cho {{biome_setting}}.',
      'Thiết Kế Tấm Texture Atlas {{decal_atlas_list}} (Cách Chụp/Vẽ Alpha Mềm Không Bị Lộ Khung Vuông Trên Sàn).',
      'Setup Ánh Sáng & Thời Tiết 4 Tầng (Moonlight Directional + Warm Torch Pools + Low Ground Miasma Particle + Rain Drops Ripple On Puddles).',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Checklist Performance Giữ Mượt 60fps Khi Dùng Decals & Hạt Mưa Trên Đám Đông Quái Vật.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): đặt 1 ngọn đuốc hoặc chiêu lửa bay sát mặt đất kiểm tra vũng nước có bắt specular highlight gợn sáng sắc nét mà không bị lóa trắng toàn màn hình.',
  },
  {
    id: 'vibe-diablo4-poe2-dark-magic-altar-waypoint-props',
    title: 'Props Tương Tác Huyền Bí (Bàn Thờ Máu, Waypoint Cổng Dịch Chuyển, Tượng Quỷ — Vibe D4/PoE2)',
    summary:
      'Tạo các "mốc điểm nhấn thị giác" (Landmark Interactive Props) trong màn chơi ARPG: Bàn thờ Shrine, Waypoint khắc cổ ngữ phát sáng, hòm rương bị xích với đủ 3 trạng thái Idle/Hover/Activated.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Interactive ARPG Landmark Prop State Design',
    authorRole: 'Senior Interactive Prop Artist',
    roleFocus:
      'thiết kế và dựng các đạo cụ tương tác mang tính biểu tượng (Shrines, Waypoints, Altars, Demon Statues) cho game Dark Fantasy ARPG',
    tags: [
      'diablo-4',
      'poe-2',
      'props',
      'shrine',
      'blender-free',
    ],
    votes: 344,
    copies: 990,
    variables: [
      {
        key: 'landmark_prop_idea',
        label: 'Đạo cụ tương tác chính cần làm',
        placeholder:
          'VD: Đá dịch chuyển Waypoint khắc vòng tròn đồng xoay lơ lửng, hoặc Bàn thờ Hiến Tế chảy máu',
        defaultValue: 'Bia đá Waypoint cổ ngữ phát sáng xanh lam & Bàn thờ Shrine tượng quỷ nứt chứa lõi lửa đỏ',
      },
      {
        key: 'interaction_states',
        label: 'Các trạng thái hoạt động trong game',
        placeholder: 'VD: Unlit (Chưa kích hoạt) → Hover Highlight → Activating Pulse → Active Permanent Glow',
        defaultValue: '4 States: Dormant (Tắt tối) → Hover Outline → Activation Burst → Active Looping Glow',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam tram dich chuyen va shrine buff giong diablo", hãy nêu giả định hợp lý và tự thiết kế cấu trúc hình khối cao vượt đám quái + cơ chế chuyển trạng thái vật liệu/ánh sáng 4 bước và xuất đầy đủ từ concept tới Blender mesh/shader , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'PHẢI NỔI BẬT GIỮA BẦY QUÁI (VISUAL LANDMARK RULE): Waypoint/Shrine thường nằm giữa bãi quái đông đúc nên silhouette phải có dáng thẳng đứng hoặc vòng tròn/vương miện dễ nhận diện ngay, khác biệt hẳn với đá tảng trang trí nền.',
      'THIẾT KẾ SẴN CHO HOẠT ĐỘNG ĐỘNG (MODULAR MOVING PARTS): Nếu bàn thờ có lõi xoay hay vòng đồng lơ lửng, BẮT BUỘC tách thành các sub-mesh con (`Pedestal_Base`, `Floating_Core`, `Rotating_Rune_Ring`) có pivot ở đúng tâm xoay ngay từ Blender.',
      'THỂ HIỆN RÕ {{interaction_states}} CHỈ BẰNG SHADER MASK: Nhúng 1 kênh `Emissive Rune Mask` sạch để lập trình viên tăng giảm cường độ phát sáng từ `0 -> 8` mượt mà mà không cần đổi model.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Concept & Phân Tách Sub-Mesh Cho {{landmark_prop_idea}} Đảm Bảo Đọc Rõ Silhouette Khi Quái Bao Vây.',
      'Quy Trình Modeling + Chạm Khắc Cổ Ngữ (Rune Floaters / Cycles Normal + Emissive Mask Bake) Trong Blender Miễn Phí.',
      'Thiết Kế State Machine Hình Ảnh Cho {{interaction_states}} (Thay Đổi Tham Số Emissive, Point Light Pulse & Vài Hạt Sparks Nhẹ).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Bảng Kiểm Collider Va Chạm (Smooth Cylinder/Box Quanh Bệ Đá Để Nhân Vật Không Kẹt Khi Đi Vòng Quanh Shrine).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng pivot các vòng xoay hoặc lõi bay trong Blender xem xoay quanh trục Local Z của chính nó không bị lắc lệch tâm.',
  },
  {
    id: 'vibe-diablo4-poe2-corrupted-pbr-material-library',
    title: 'Thư Viện Công Thức Vật Liệu PBR Grimdark (Thép Rèn Rỉ, Đá Ẩm Rêu, Xương Vàng Ố, Da Nứt)',
    summary:
      'Cung cấp bộ thông số PBR chuẩn vật lý + công thức node Material Maker / Blender cho 6 chất liệu cốt lõi làm nên chất nặng và "bẩn" chân thực của Diablo IV & Path of Exile 2.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Grimdark PBR Physically-Based Recipe Library',
    authorRole: 'Lead Lookdev & Material Specialist',
    roleFocus:
      'xây dựng thư viện công thức vật liệu PBR chính xác về độ nhám và dải Albedo cho thế giới Dark Fantasy Grimdark',
    tags: [
      'diablo-4',
      'poe-2',
      'pbr',
      'material-maker',
      'blender-free',
    ],
    votes: 376,
    copies: 1150,
    variables: [
      {
        key: 'material_family',
        label: 'Bộ vật liệu Grimdark muốn phối',
        placeholder: 'VD: Thép rèn sần, đồng cổ oxi hóa, đá mộ ướt, xương khô ố, da thuộc rạn, gỗ cháy',
        defaultValue: '6 Chất liệu lõi ARPG: Forged Dark Steel, Aged Brass, Wet Crypt Stone, Yellowed Bone, Cracked Leather, Charred Timber',
      },
      {
        key: 'authoring_tool',
        label: 'Phần mềm xây vật liệu (Miễn phí)',
        placeholder: 'VD: Blender Shader Nodes hoặc Material Maker (hay cả hai)',
        defaultValue: 'Blender Shader Nodes & Material Maker (100% Free Open-Source)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam vat lieu sat ri, xuong, da giong poe2 nhin cho that", hãy nêu giả định hợp lý và tự xuất bảng tra cứu Albedo Hex + Metallic + Roughness Min/Max + Edge/Cavity Wear Recipe chuẩn PBR cho cả 6 chất liệu trong {{authoring_tool}} , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'TUÂN THỦ NGHIÊM NGẶT GIÁ TRỊ PBR (NO FAKE PLASTIC): Sắt rèn có `Metallic = 1.0` ở phần kim loại trần (Albedo tối vừa `#6B7075`, Roughness `0.28–0.45`) nhưng vùng gỉ sét PHẢI tụt `Metallic = 0.0` (điện môi oxit sắt, Albedo nâu cam tối `#4A2B1D`, Roughness `0.78–0.92`)!',
      'ĐỘ TƯƠNG PHẢN ROUGHNESS TẠO NÊN SỰ THẬT: Bí quyết làm PoE2 đẹp là độ tương phản trên bản đồ **Roughness** (cạnh lồi bị ma sát bóng hơn mặt lõm tích bụi) chứ không phải tô vẽ màu mè lên Albedo.',
      'PHÙ HỢP {{authoring_tool}}: Tất cả công thức node phải dùng được 100% miễn phí không phụ thuộc thư viện Substance trả phí.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bảng Thông Số Vật Lý Chuẩn PBR (BaseColor Hex / Linear RGB, Metallic 0–1, Roughness Range, Normal Strength) Cho {{material_family}}.',
      'Công Thức Tạo Lớp Micro-Storytelling (Cạnh Xước Sáng + Góc Kẹt Đọng Bụi AO + Bề Mặt Búa Đập Sần Sùi) Trong {{authoring_tool}}.',
      'Cách Tạo Biến Thể "Bị Nguyền / Dính Máu" (`Corrupted / Bloodstained Overlay`) Phủ Nhanh Lên Mọi Vật Liệu Chỉ Bằng 1 Mask.',
      'Checklist Thử Nghiệm Dưới 2 Đèn Đối Lập (Cold Sky Fill + Warm Torch Rim) Để Chắc Chắn Không Vật Liệu Nào Bị Biến Thành Nhựa Dẻo.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng không đặt `Metallic` ở mức lửng lơ `0.4–0.6` đại trà trừ các hạt bụi mờ chuyển tiếp, và kiểm chứng dải Albedo không vượt khỏi ngưỡng vật lý thực.',
  },

  // =========================================================================
  // DON'T STARVE TOGETHER / DST (6 Prompts — 2.5D Hand-Drawn Gothic Paper-Cut)
  // =========================================================================
  {
    id: 'vibe-dst-dont-starve-art-style-lock-bible',
    title: 'Art Style Bible "Don\'t Starve Together" (Nét Mực Run, Cross-Hatching, Giấy Dầu & 2.5D Gothic)',
    summary:
      'Giải mã trọn vẹn DNA đồ họa của Klei Entertainment trong Don\'t Starve Together: tỷ lệ dị biệt Tim Burton, nét cọ mực wobbly dày-mỏng, gạch chéo cross-hatch & bảng màu trầm ấm.',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'DST Hand-Drawn Paper-Cut Style Bible',
    authorRole: 'Lead Stylized 2D/2.5D Art Director',
    roleFocus:
      'giải mã và chuẩn hóa Art Bible phong cách vẽ mực thủ công 2.5D kiểu Don\'t Starve Together cho toàn bộ dự án game sinh tồn',
    tags: [
      'dont-starve',
      'dst',
      '2.5d',
      'hand-drawn',
      'krita',
    ],
    votes: 472,
    copies: 1510,
    featured: true,
    variables: [
      {
        key: 'dst_world_theme',
        label: 'Chủ đề sinh tồn / thế giới kiểu DST của bạn',
        placeholder: 'VD: Rừng ma ám mùa thu & hang động nấm phát sáng, hoặc đảo cướp biển u ám',
        defaultValue: 'Khu rừng sinh tồn u ám thời kỳ Victoria ma mị có bóng đêm rình rập & khu trại lửa ấm',
      },
      {
        key: 'ink_texture_constraints',
        label: 'Công cụ vẽ & thông số nét mực mục tiêu',
        placeholder: 'VD: Vẽ trong Krita / Inkscape, canvas 512px, cọ mực khô bất đối xứng không dùng nét vector thẳng tắp',
        defaultValue: 'Krita Freehand Dry Ink Brush + Paper Overlay Texture, cấm đường thẳng vector cứng hay gradient 3D bóng láng',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "muon ve asset game giong don\'t starve together", hãy tự tổng hợp đầy đủ 5 trụ cột thị giác DST (Tỷ lệ đầu to mắt thâm / Độ nghiêng bất đối xứng / Nét mực thô rung / Bóng đổ gạch chéo Cross-Hatch / Overlay chất giấy), nêu giả định hợp lý và xuất trọn Art Bible ngay không hỏi vòng vo.',
    constraints: [
      'CẤM ĐƯỜNG THẲNG HOÀN HẢO & MÀU BÓNG LÁNG 3D: Mọi cạnh bàn ghế, cây cối, nhà cửa trong style DST phải hơi cong vẹo bất đối xứng (organic wobble), nét viền ngoài dày biến thiên từ `4px–10px` kiểu bút lông chấm mực.',
      'TẠO KHỐI BẰNG CROSS-HATCHING (GẠCH CHÉO BÚT SẮT) THAY VÌ MỜ DẦN SOFT BRUSH: Phần tối của tảng đá, thân cây, khuôn mặt được gạch những đường sọc chéo mật độ khác nhau trên layer riêng.',
      'CHỌN BẢNG MÀU TRẦM CỔ ĐIỂN (MUTED DESATURATED BASE + POPS): Nền đất & cây giữ độ bão hòa màu thấp (`Saturation 18–40%`, nghiêng tông xám-nâu-rêu-tím tro) để lửa trại, quái vật bóng tối và vật phẩm cần nhặt bật lên tức thì.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bản Phân Tích 5 Quy Luật Hình Khối & Tỷ Lệ (Big Head / Skinny Limbs / Skewed Tapered Silhouettes) Của {{dst_world_theme}}.',
      'Thông Số Bộ Cọ Mực Krita (Tapered Ink Outline + Cross-Hatching Brush + Grunge Paper Overlay Multiply 12%) Theo {{ink_texture_constraints}}.',
      'Bảng Màu 4 Mùa / Ngày-Đêm (Day Warm Parchment → Dusk Deep Amber → Night Sinister Blue Tint) Để World Cảm Giác Sống Động.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Prompt AI + Negative Prompt Khóa Style Sketchy Ink Paper-Cut (Để Có Thể Dùng ComfyUI/Flux Tạo Nhanh Ý Tưởng Rồi Đem Về Krita Vẽ Lại Nét Chuẩn).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): đặt các prop mới vẽ cạnh screenshot tham chiếu phong cách DST để kiểm tra độ dày nét mực ngoại biên, mật độ cross-hatch và độ bão hòa màu đã đồng nhất chưa.',
  },
  {
    id: 'vibe-dst-character-puppet-parts-swap-sheet',
    title: 'Bộ Sprite Tách Mảnh Nhân Vật Kiểu Don\'t Starve Together (Mặc Mũ, Cầm Đồ, Thay Biểu Cảm)',
    summary:
      'Tạo cấu trúc Atlas tách bộ phận (Build Bank / Cutout Puppet Parts) chuẩn DST: đầu, tóc, mũ, áo, tay cầm 4 góc (Front/Side/Back) để nhân vật đeo bất kỳ trang bị nào trong game.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'DST Cutout Puppet Symbol-Swap Architecture',
    authorRole: 'Senior 2D Cutout Character Artist',
    roleFocus:
      'thiết kế và cắt tách bộ phận sprite nhân vật 2D dạng rối thay đồ linh hoạt chuẩn Don\'t Starve Together',
    tags: [
      'dont-starve',
      'dst',
      'puppet-rig',
      'sprite-sheet',
      'character-asset',
    ],
    votes: 414,
    copies: 1300,
    variables: [
      {
        key: 'dst_survivor_concept',
        label: 'Ý tưởng nhân vật sinh tồn phong cách DST',
        placeholder: 'VD: Thợ máy đeo kính tròn tóc rối, hoặc cô bé thuật sĩ mặc áo khoác rộng có quạ đi theo',
        defaultValue: 'Nhà thám hiểm gầy guộc mắt quầng thâm, áo choàng cài khuy lệch và túi đeo hông',
      },
      {
        key: 'puppet_angle_views',
        label: 'Số hướng quay & các ô trang bị thay thế',
        placeholder: 'VD: 3 hướng gốc (Down/Front, Side + Flip, Up/Back) kèm Hat, Weapon, Torso Armor',
        defaultValue: '3 Hướng (Front/Down, Side + Horizontal Flip, Back/Up) + 3 Swap Slots (Mũ/Đầu, Thân Áo, Tay Vũ Khí)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam nhan vat kieu don\'t starve doi duoc mu va cam vu khi", hãy nêu giả định hợp lý và tự thiết lập hệ **Symbol-Swap 3 Hướng** (`Down`, `Side`, `Up`), quy tắc giấu khớp cổ/khuỷu tay bằng khớp bo tròn (Overlap Joint Caps) và xuất quy trình cắt Atlas trong Krita ngay không hỏi vòng vo.',
    constraints: [
      'KHỚP NỐI TRÒN CHỐNG LỘ KHE (OVERLAP JOINT CAPS): Khi tay chân kiểu DST xoay, khuỷu tay và cổ tay phải vẽ đầu bo tròn chồng lấn vào nhau (`Joint Circle Overlap`) để khi gập 120° không bao giờ bị hở hoặc gấp nhọn.',
      'VẼ 3 HƯỚNG THAY VÌ 4 HƯỚNG (TIẾT KIỆM 25% CÔNG SỨC): Chỉ cần vẽ `Down (Nhìn xuôi)`, `Up (Nhìn sau)` và `Right/Side` (lật ngang thành `Left` trong engine — chỉ ngoại lệ đổi tay cầm đồ khi lật!).',
      'CHỪA VÙNG ĐỆM TRÊN ĐỈNH ĐẦU CHO MŨ (`HAT OVERRIDE ANCHOR`): Khi đội mũ bảo hiểm hoặc mũ lông, phần chỏm tóc phồng phải tách thành layer riêng có thể ẩn/bẹt đi (`head_hair_top` vs `head_base`) để mũ không bị tóc đâm xuyên qua.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bảng Danh Sách Toàn Bộ 14–18 Mảnh Bộ Phận Rời (Torso, Arm Upper/Lower, Hand, Leg, Foot, Head_Down/Side/Up, Face Eyes/Mouth Swap) Cho {{dst_survivor_concept}}.',
      'Quy Ước Đặt Pivot Point Chính Xác Tại Từng Mảnh & Khoảng Chồng Lấn Khớp Nối Chuẩn {{puppet_angle_views}}.',
      'Quy Trình Vẽ & Sắp Xếp Trong Krita (Export Script Hoặc Layer-to-PNG) Kèm Tọa Độ Gắn Vũ Khí (`hand_item_anchor`) & Mũ (`hat_anchor`).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cách Ghép & Chuyển Đổi Hình (Swap Region/Texture) Trong Godot `Skeleton2D` Hoặc Unity `SpriteResolver`.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): gập tay nhân vật hết cỡ 135° và thử đội 2 loại mũ rộng vành / mũ chóp cao để xác nhận khớp khuỷu tay không gãy và tóc không xuyên lên nóc mũ.',
  },
  {
    id: 'vibe-dst-25d-billboard-world-blender-godot-unity',
    title: 'Dựng Thế Giới 2.5D Giấy Dựng (Paper-Cut Billboards Trong Không Gian 3D) Kiểu DST & Cult of the Lamb',
    summary:
      'Tự làm game nhìn y hệt Don\'t Starve Together hay Cult of the Lamb: đặt nhân vật & cây 2D dựng đứng trên mặt đất 3D thật để tự xử lý Z-sorting, đổ bóng mềm & xoay camera.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: '2.5D Upright-Sprite in 3D World Pipeline',
    authorRole: 'Senior 2.5D Hybrid Shader & World Artist',
    roleFocus:
      'xây dựng thế giới 2.5D kết hợp sprite vẽ tay 2D với địa hình 3D thật theo phong cách Don\'t Starve Together và Cult of the Lamb',
    tags: [
      'dont-starve',
      'dst',
      '2.5d',
      'billboard',
      'godot',
    ],
    votes: 463,
    copies: 1470,
    featured: true,
    variables: [
      {
        key: 'world_25d_engine',
        label: 'Engine triển khai thế giới 2.5D',
        placeholder: 'VD: Godot 4 (Sprite3D + World3D), Unity URP (Quad Mesh Shader) hoặc Blender Preview',
        defaultValue: 'Godot 4 (Sprite3D Y-Billboard) / Unity URP (Unlit-Lit Custom Billboard Shader)',
      },
      {
        key: 'camera_tilt_and_shadow',
        label: 'Góc nghiêng camera & kiểu bóng đổ mong muốn',
        placeholder: 'VD: Camera nghiêng 38°–45°, bóng đổ dài chạm mặt đất như giấy cắt đứng + gió đung đưa',
        defaultValue: 'Camera 40° nhìn xuống, Sprite nghiêng nhẹ hướng mặt về camera (Spherical/Cylindrical Y-Billboard) + bóng đổ Cast Shadow xuống sàn 3D',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam game 2d dung trong moi truong 3d giong dst hay cult of the lamb", hãy nêu giả định hợp lý và tự phân tích kỹ ưu điểm tự động hóa Depth Z-Buffer (không phải đau đầu code Y-sorting), viết shader Y-Axis Billboard chống bẹp + đổ bóng hai mặt và xuất trọn quy trình cho {{world_25d_engine}} , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'CHỈ XOAY TRỤC Y (CYLINDRICAL Y-BILLBOARD) HOẶC LOCK CAMERA: Cấm dùng Full Spherical Billboard làm cây và nhà ngả ngửa ra sau khi camera di chuyển tới sát mép trên màn hình! Giữ nhân vật đứng thẳng hoặc nghiêng đồng bộ `15–20°` cho hợp góc camera {{camera_tilt_and_shadow}}.',
      'XỬ LÝ BÓNG ĐỔ SPRITE 2D LÊN ĐẤT 3D: Sprite 2D mặc định dễ mất bóng hoặc đổ bóng thành một hình chữ nhật đen kịt — BẮT BUỘC dùng **Alpha Scissor / Alpha Clipping (`alpha > 0.5`)** trong Shadow Pass để cây & nhân vật đổ bóng đúng hình tán lá/mũ lên mặt đất 3D!',
      'CHỐNG XUYÊN SÀN (DEPTH BIAS / PIVOT AT BOTTOM): Mọi Sprite3D / Quad phải đặt `Origin/Pivot = Bottom-Center` chạm sát `Y = 0` và xoay nhẹ hoặc offset Z tối thiểu để chân nhân vật không bị sàn đất 3D cắt lẹm mất nửa bàn chân.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Kiến Trúc Cảnh 3D Kết Hợp Sprite 2D Theo {{camera_tilt_and_shadow}} Trong {{world_25d_engine}} (Setup Camera FOV Hẹp `25–35°` Để Không Méo Phối Cảnh).',
      'Code Shader / Cài Đặt `Alpha-Clipped Shadow Casting` & `Wind Sway Vertex Offset` (Làm Cây & Cỏ Đung Đưa Như Tờ Giấy Cắm Cọc).',
      'Cách Làm Mặt Đất 3D Phối Hợp Gờ Đá / Cạnh Sông Kiểu Giấy Dán (Layered Turf Edges Có Đường Viền Mực Đen Lượn Sóng).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Quy Trình Dựng Thử & Lookdev Trước Toàn Bộ Màn Chơi 2.5D Này Ngay Trong Blender Camera Viewport Trước Khi Đưa Vào Code.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): cho nhân vật đi vòng quanh trước mặt và ra sau lưng 1 cái cây to để khẳng định Z-Buffer tự che phủ chính xác không bị lộn layer và bóng đổ khớp hình silhouette thật.',
  },
  {
    id: 'vibe-dst-quirky-monsters-fauna-props-sheet',
    title: 'Quái Vật Dị Hợm, Cây Cối & Đạo Cụ Sinh Tồn Style Don\'t Starve (Hài Hước Rùng Rợn, Cross-Hatch)',
    summary:
      'Thiết kế trọn gói hệ sinh thái sinh tồn kiểu DST: cây thông ma, bụi dâu, đống lửa trại, nhện mắt to, heo người mặc khố với nét vẽ méo mó đáng yêu pha kinh dị.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'DST Ecosystem Props & Creature Language',
    authorRole: 'Senior Stylized Creature & Prop Designer',
    roleFocus:
      'thiết kế sinh vật, thực vật và công trình sinh tồn hài hước u ám mang bản sắc mỹ thuật Don\'t Starve Together',
    tags: [
      'dont-starve',
      'dst',
      'props',
      'creature',
      'krita',
    ],
    votes: 352,
    copies: 1040,
    variables: [
      {
        key: 'survival_ecosystem_set',
        label: 'Nhóm sinh vật & đạo cụ sinh tồn cần làm',
        placeholder:
          'VD: Cây quái biết đi, con trâu sừng xù, đống lửa đá, máy chế tạo khoa học & bụi cỏ',
        defaultValue: 'Bộ Biome Rừng U Ám: Cây thông ma vặn vẹo, Bụi dâu gai, Đống lửa trại đá, Quái nhện 4 mắt & Hầm trú',
      },
      {
        key: 'state_variations',
        label: 'Các trạng thái vòng đời / tương tác của prop',
        placeholder: 'VD: Cây non/trưởng thành/chết cháy; Bụi có trái/đã hái; Lửa trại to/sắp tắt',
        defaultValue: '3–4 States mỗi prop: Nguyên vẹn / Đang thu hoạch hoặc Bị đốt cháy thành than / Trạng thái ban đêm',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "ve cay coi quai vat cong trinh kieu dst", hãy nêu giả định hợp lý và tự áp dụng quy tắc "bóp méo hình học bất cân xứng + tỷ lệ mắt kỳ quặc + tách trạng thái thu hoạch/bị cháy" cho {{survival_ecosystem_set}} và xuất hướng dẫn chi tiết ngay không hỏi vòng vo.',
    constraints: [
      'QUY TẮC THIẾT KẾ "QUÁI DỊ NHƯNG ĐỌC ĐƯỢC CHỨC NĂNG" (READABLE WEIRDNESS): Người chơi nhìn phát phải biết ngay đây là thứ hái được (màu trái đỏ nổi trên bụi tối), thứ đốt được hay thứ sẽ cắn mình (răng/mắt hung tợn phóng đại).',
      'MỌI PROP ĐỀU CÓ TRẠNG THÁI CHẾT/CHÁY/TÀN TẠ ({{state_variations}}): Thiết kế riêng overlay vết cháy than & góc rũ xuống để tiết kiệm thời gian vẽ lại toàn bộ.',
      'KHÔNG VẼ ĐỐI XỨNG CỨNG: Tán cây luôn lệch sang một bên hoặc tạo tầng hình thang nhọn; hòn đá lửa trại có viên to viên méo chen chúc.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Công Thức Cách Điệu Hóa Silhouette Cho Từng Món Trong {{survival_ecosystem_set}} (Phóng Đại Chi Tiết Hài Hước/Kỳ Dị Kiểu Tim Burton).',
      'Bộ Biến Thể Trạng Thái {{state_variations}} Bằng Kỹ Thuật Layer Swap & Burn Overlay Trong Krita (Không Cần Vẽ Lại Nét Viền Gốc).',
      'Prompt AI + Bước Chỉnh Tay Nét Mực Krita Để Biến Ảnh Thô Thành Sprite Sạch Sẵn Dùng Cho Thế Giới 2.5D.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Quy Tắc Tỉ Lệ Chiều Cao Giữa Nhân Vật, Bụi Cây, Tường Rào Và Cây Lớn Để Bản Đồ Có Nhịp Điệu Rõ Ràng.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): rà soát tất cả cây/bụi có cạnh dưới chạm đất (Ground Contact Skirt/Tuft Grass) để trông như cắm xuống đất chứ không lơ lửng giả tạo.',
  },
  {
    id: 'vibe-dst-handdrawn-parchment-ui-crafting-icons',
    title: 'UI Giấy Da Cũ, Đồng Hồ Ngày-Đêm, Thanh Máu-Đói-Tỉnh Táo & Icon Chế Tạo Kiểu Don\'t Starve',
    summary:
      'Thiết kế UI sinh tồn vẽ tay đầy cá tính như DST: khung gỗ/giấy dầu xé rách viền, đồng hồ 16 múi giờ Ngày-Hoàng hôn-Đêm, badge Đói/Não/Máu & bảng Crafting Menu.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Diegetic Paper-Craft Survival UI System',
    authorRole: 'Senior Survival Game UI Designer',
    roleFocus:
      'thiết kế giao diện HUD giấy da vẽ tay, đồng hồ sinh tồn và hệ icon chế tạo mang cảm giác thủ công Don\'t Starve Together',
    tags: [
      'dont-starve',
      'dst',
      'game-ui',
      'game-icons',
      'krita',
    ],
    votes: 339,
    copies: 970,
    variables: [
      {
        key: 'survival_meters',
        label: 'Các chỉ số sinh tồn & cụm UI cần làm',
        placeholder: 'VD: Đồng hồ Ngày/Đêm, chỉ số Hunger (Dạ dày), Sanity (Não), Health (Tim), Thanh Inventory đáy màn hình',
        defaultValue: 'Đồng hồ mặt trời 16-Segment Day/Dusk/Night, 3 Badge Máu/Đói/Não & Thanh Craft Menu bên trái',
      },
      {
        key: 'ui_animation_feedback',
        label: 'Phản hồi động khi chỉ số nguy hiểm',
        placeholder: 'VD: Khi não tụt thấp icon rung lắc + mũi tên chỉ hướng xuống, tim đập phồng to',
        defaultValue: 'Nửa tối đen dâng lên trong vòng tròn badge, rung giật nét mực + mũi tên lên/xuống mạnh khi gần chết/điên',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "ve giao dien game sinh ton kieu don\'t starve", hãy nêu giả định hợp lý và tự thiết kế bộ khung giấy nâu + mực đen + chất liệu sáp/gỗ cho {{survival_meters}}, kèm các lớp shader/mask lấp đầy mực tối theo % và xuất ngay không hỏi vòng vo.',
    constraints: [
      'GIAO DIỆN CHẤT LIỆU THẬT (DIEGETIC HANDCRAFTED FEEL): Cấm dùng góc bo tròn phẳng lỳ CSS/Bootstrap hay thanh progress bar chữ nhật hiện đại; mọi ô đồ, nút bấm đều phải có viền nét mực xiên lệch nhẹ và nền giấy nhám/vỏ gỗ.',
      'BIỂU TƯỢNG DỄ HIỂU KHÔNG CẦN ĐỌC CHỮ: Dạ dày (Đói), Bộ não (Tỉnh táo), Trái tim (Máu) phải tự biểu hiện trạng thái qua biểu cảm/hiệu ứng ({{ui_animation_feedback}}) chứ không chỉ là con số %.',
      'DÙNG MASK TÁCH LỚP CHO THANH CHỈ SỐ TRÒN: Tách rõ `Background Dark Ink` → `Liquid/Fill Mask Up-Down` → `Center Icon (Brain/Heart/Stomach)` → `Thick Sketchy Ring Frame` để chạy animation mượt ở 60fps.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bố Cục Chuẩn Cụm HUD Sinh Tồn ({{survival_meters}}) Không Che Vùng Trung Tâm Nhân Vật & An Toàn Tỉ Lệ Màn Hình.',
      'Thiết Kế Chi Tiết Đồng Hồ Ngày-Hoàng Hôn-Đêm 16 Múi Giờ Với Kim Quay + Vẽ Icon Thời Tiết/Mùa Bốn Góc.',
      'Quy Trình Vẽ Icon Đồ Chế Tạo Kiểu Bút Sắt + Giấy Cổ Trong Krita (Kèm Khung Xanh=Craft Được / Vàng=Cần Máy / Đỏ=Thiếu Nguyên Liệu).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Kịch Bản Hiệu Ứng {{ui_animation_feedback}} Trong Godot / Unity Để UI Rung Nhịp Đầy Cảm Xúc Khi Sinh Tồn Khắc Nghiệt.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test kéo giá trị Đói/Não/Máu từ `100%` xuống `10%` trên nền màn hình ban đêm đen kịt để xác nhận viền giấy sáng/nét mực vẫn dễ nhìn đọc số.',
  },
  {
    id: 'vibe-dst-sketchy-line-boil-animation-workflow',
    title: 'Animation "Line Boil" Nét Vẽ Run 2.5D & Cutout Puppet Trong Krita + Godot / Blender (Kiểu DST)',
    summary:
      'Tạo hiệu ứng hoạt hình đặc trưng khiến nhân vật 2D trông như nét bút chì/mực đang sống động mỗi giây (3-frame sketchy boil + khớp xương rời không bị cứng như flash).',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Hand-Drawn Line Boil + Cutout Skeletal Hybrid',
    authorRole: 'Senior 2D Cutout & Traditional Animator',
    roleFocus:
      'kết hợp kỹ thuật nét rung Line Boil 3 khung hình với diễn hoạt xương Cutout Puppet trong Krita, Godot hoặc Blender để tạo chuyển động sống động kiểu DST',
    tags: [
      'dont-starve',
      'dst',
      'line-boil',
      'game-animation',
      'krita',
    ],
    votes: 367,
    copies: 1100,
    variables: [
      {
        key: 'animation_cycle_needed',
        label: 'Động tác cần làm mượt mà đầy chất vẽ tay',
        placeholder: 'VD: Đứng thở rùng mình (Idle), Chạy cầm đuốc, Chặt cây/Đào cuốc, Hoảng sợ ban đêm',
        defaultValue: 'Chuỗi Idle rùng mình sợ tối, Run vung tay, Chop/Mine 6 frames & Hit-React ngã ngửa',
      },
      {
        key: 'line_boil_approach',
        label: 'Cách thực hiện nét rung Line Boil',
        placeholder: 'VD: Shader UV Noise bước nhảy 8fps (nhẹ nhất) hoặc 3-frame hand-traced head/torso swap',
        defaultValue: 'Kết hợp Hybrid: 3-frame Line Boil vẽ tay cho đầu/mặt + Shader UV Step-Noise 6fps cho thân áo',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam animation nhan vat giong don\'t starve ma khong bi cung do", hãy nêu giả định hợp lý và tự thiết lập công thức **Stepped Keyframes (12fps / on Twos) + Squash & Stretch + Line Boil UV Shader**, chỉ rõ cách làm miễn phí và xuất ngay không hỏi vòng vo.',
    constraints: [
      'TRÁNH BỆNH "NHỰA FLASH MƯỢT VÔ HỒN": Tuyệt đối không để chuyển động xương cắt ghép chạy nội suy mượt 60fps đều tăm tắp (Linear Interpolation); phải khóa nhịp hoặc step keyframe kiểu `12–15 fps` (On Twos/Fours) kết hợp `Overshoot` và `Squash/Stretch` rõ lực.',
      'DÙNG SHADER STEPPED UV DISPLACEMENT CHO LINE BOIL ĐỂ TIẾT KIỆM THỜI GIAN: Chỉ rõ công thức `floor(TIME * 6.0)` đẩy qua hàm Noise tần số thấp làm mép nét mực rung nhẹ 6 lần/giây mà không cần vẽ lại từng frame toàn thân!',
      'TÁI SỬ DỤNG LƯỚI BỘ PHẬN RỜI: Khi chặt rìu hoặc đánh, chỉ cần đổi sprite bàn tay/đầu (frame nhăn mặt) ngay ở frame va chạm (`Impact Peak`) là nhân vật đã có hồn hơn gấp 5 lần.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Kịch Bản Diễn Hoạt Nhịp Thời Gian (Timing & Spacing + Anticipation) Cho {{animation_cycle_needed}}.',
      'Quy Trình Vẽ Bộ 3-Frame Line Boil Thủ Công Cho Đầu/Tóc/Mắt Trong Krita & Cách Đưa Vào Khung Rối.',
      'Đoạn Code Shader `2D Sketchy Line Boil` (`floor(TIME * fps)`) Cho {{line_boil_approach}} Tiết Kiệm 90% Dung Lượng Sprite Sheet.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Mẹo Thêm Chi Tiết "Lửa Mắt, Khói Thở Lạnh, Mồ Hôi Sợ Hãi" Theo Trigger Trạng Thái Trong Engine.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test chạy vòng lặp Idle 10 giây kiểm chứng bước nhảy Line Boil vừa đủ tạo sức sống (`1.0–1.8 px` biên độ) chứ không giật rung chói mắt gây chóng mặt.',
  },

  // =========================================================================
  // OTHER ICONIC GAME VIBES (10 Prompts — Hades, Darkest Dungeon, Hollow Knight, Souls, Anime, HD-2D, PS1, Horde, Cyberpunk, Cozy)
  // =========================================================================
  {
    id: 'vibe-hades-supergiant-isometric-bold-ink-art',
    title: 'Art Style "Hades / Supergiant" (Nét Mực Đen Đậm, Bóng Khối Góc Cạnh & Màu Thần Thoại Rực Rỡ)',
    summary:
      'Tái hiện phong cách vẽ tay đẳng cấp Supergiant Games (Hades 1/2): mảng bóng tối đen tuyệt đối góc cạnh (Angular Black Shadows) phối hợp dải màu Neon/Vàng/Đỏ rực rỡ cực hút mắt.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Studio',
    framework: 'Supergiant Bold-Ink & Saturated-Shadow Style Spec',
    authorRole: 'Lead Stylized Action-Roguelike Art Director',
    roleFocus:
      'xây dựng asset nhân vật, đấu trường và chân dung thần thoại mang nét mực đen góc cạnh và màu sắc rực rỡ chuẩn Hades',
    tags: [
      'hades-style',
      'isometric',
      'stylized',
      'cel-shading',
      'krita',
    ],
    votes: 424,
    copies: 1320,
    variables: [
      {
        key: 'mythic_subject',
        label: 'Nhân vật thần thoại hoặc đấu trường cần làm',
        placeholder: 'VD: Á thần dùng song thương sét, hoặc đấu trường địa ngục dung nham cột đá vỡ',
        defaultValue: 'Nữ thần chiến tranh tay cầm giáo lửa + Đấu trường đá cẩm thạch tối nứt sáng dòng dung nham',
      },
      {
        key: 'pipeline_format',
        label: 'Định dạng asset (3D->2D Sprite như Hades hay 3D Toon Shader)',
        placeholder: 'VD: Dựng 3D Blender Toon Shader xuất sprite như Hades 1/2 hoặc chạy 3D real-time',
        defaultValue: 'Dựng 3D Blender NPR Toon Shader (Shadow Ink + Rim Light) để chạy 3D real-time hoặc bake sprite 2.5D',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "muon lam asset game phong cach hades dep ruc ro", hãy nêu giả định hợp lý và tự phân tích bộ 3 công thức lõi của Jen Zee / Supergiant (Góc cạnh khối cơ thể Angular Shapes / Mảng đen đặc tạo hình trong bóng / Màu nóng-lạnh va chạm rực rỡ ở rìa ánh sáng) và xuất trọn bộ quy trình ngay không hỏi vòng vo.',
    constraints: [
      'MẢNG ĐEN TUYỆT ĐỐI TẠO ĐỘ SANG (SOLID BLACK SHADOW BLOCKING): Bóng tối trên nếp áo, hốc xương, mặt sàn không dùng xám nhạt mờ nhạt mà cắt mảng đen góc cạnh sắc lẹm theo hình học (Graphic Comic Shadows).',
      'PHỐI MÀU BÃO HÒA CAO NHƯNG CÓ ĐIỂM NGHỈ: Đặt nền đấu trường ở tông tím than / đỏ sẫm trung tính (`Saturation 30–50%`) để nhân vật & phép thuật tông Cam Vàng / Cyan / Magenta (`Saturation 85–100%`) tỏa sáng rực rỡ.',
      'BLEND SÁNG TỐI TRÊN BLENDER / KRITA: Hướng dẫn thiết lập Blender **ColorRamp Constant/Stepped + Sharp Rim Light** phối hợp Grease Pencil hoặc Inverted Hull Ink Outline dày `2–4px`.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bộ Quy Chuẩn Hình Khối & Màu Sắc Chuẩn Supergiant Games Cho {{mythic_subject}} (Tỉ Lệ Mảng Đen 40% - Midtone 40% - Neon Rim 20%).',
      'Node Graph Blender NPR Cel-Shader ({{pipeline_format}}) Tạo Bóng Đổ Đen Sắc Lẹm + Đường Viền Mực Đậm Biến Thiên Theo Độ Dày.',
      'Quy Trình Tô Sơn Chiếu Sáng Chồng Đè Trong Krita Để Biến Render 3D / Ảnh AI Thành Chân Dung Hội Thoại Đậm Chất Tranh Truyện Hades.',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Checklist Test Đọc Rõ Nhân Vật Khi Đấu Trường Nổ Đầy Skill Màu Rực.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng nhân vật vẫn có bóng đen góc cạnh sắc nét khi xoay 360 độ trong Blender hoặc ở tất cả các góc chạy Isometric.',
  },
  {
    id: 'vibe-darkest-dungeon-heavy-ink-gothic-comic',
    title: 'Art Style "Darkest Dungeon" (Mực Đen Chiaroscuro Đậm Đặc, Mắt Khuất Bóng & Tranh Khắc Gỗ)',
    summary:
      'Làm game turn-based RPG / Roguelike tối tăm căng thẳng kiểu Darkest Dungeon: nét mực gai góc kiểu Mike Mignola, mắt giấu dưới bóng tối, mảng đen 60% khung hình.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Gothic Chiaroscuro Comic & Deep-Shadow RPG Spec',
    authorRole: 'Senior Gothic Comic Game Artist',
    roleFocus:
      'thiết kế nhân vật, quái vật và phông nền đấu trường nét mực chiaroscuro đậm đặc kiểu Darkest Dungeon',
    tags: [
      'darkest-dungeon',
      'gothic',
      'krita',
      '2d-asset',
      'dark-fantasy',
    ],
    votes: 391,
    copies: 1200,
    variables: [
      {
        key: 'dd_squad_and_foes',
        label: 'Nhân vật / Quái vật & Hầm ngục',
        placeholder: 'VD: 4 anh hùng đội hình (Hiệp sĩ, Đạo tặc, Y sĩ mặt nạ chim, Thầy tu) đối đầu bộ xương dị giáo',
        defaultValue: 'Nhân vật Đạo tặc/Thợ săn mặc áo choàng sờn đối đầu quái vật sọ thú trên hành lang gạch tối',
      },
      {
        key: 'animation_pose_method',
        label: 'Kiểu diễn hoạt chiến đấu',
        placeholder: 'VD: Puppet 2D Idle đứng thở + đổi sang Keyframe Impact Pose nghiêng màn hình phóng to khi đánh',
        defaultValue: 'Idle Puppet Rời + Đổi Sang Dynamic Action Key Pose Phóng To Kèm Nét Mực Chớp Sáng Khi Ra Đòn (Combat Hit Freeze)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "ve nhan vat ham nguc giong darkest dungeon", hãy nêu giả định hợp lý và tự áp dụng kỹ thuật **Mike Mignola Heavy Black Shadows** (giấu đôi mắt trong hốc bóng đen sâu thẳm trừ lúc tinh thần bùng nổ hoặc stress), tách lớp cho {{animation_pose_method}} và xuất quy trình ngay không hỏi vòng vo.',
    constraints: [
      'KỶ LUẬT HỐC MẮT ĐEN (SHADED EYE SOCKETS): Cấm vẽ con ngươi long lanh anime — toàn bộ vùng hốc mắt, dưới vành mũ, gầm giáp được tô bằng bóng đen đặc `Hex #08080A` tạo cảm giác nặng nề ám ảnh.',
      'CHẤT MỰC KHÔ & ĐƯỜNG KẺ THẲNG GÃY KHÚC: Sử dụng nét vẽ góc cạnh gãy khúc (straight angular strokes), gạch nét bóng song song cứng cáp thay vì đường cong mềm mượt.',
      'TƯƠNG PHẢN KHI RA ĐÒN ({{animation_pose_method}}): Để tránh đánh đòn bị nhạt nhòa trên nền tối, phải tạo riêng 1 tấm ảnh `Combat Strike Pose` có đường viền trắng/vàng chớp + lớp nền tối đi tạm thời 0.4s.',
    ],
    deliverables: [
      'Quy Chuẩn Bố Cục Chiaroscuro (60% Mảng Đen Đặc, 25% Midtone Nâu/Xám Lạnh, 15% Highlight Sáng Gắt) Cho {{dd_squad_and_foes}}.',
      'Bộ Cọ Krita Dry Ink & Grunge Stipple + Quy Trình Vẽ Chữ Thập Bóng Tối Không Lem Mờ.',
      'Cấu Trúc Tách File Cho {{animation_pose_method}} (Idle Puppet Parts + Attack/Hurt Full-Body Impact Key Pose + Stress Halo Icon).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Prompt AI + Bước Đẩy Ngưỡng Contrast (`Posterize / Threshold + Ink Overpaint`) Trong Krita Để Sửa Ảnh AI Ra Đúng Chất Darkest Dungeon Trong 10 Phút.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): bật thử lớp đen đặc lên 100% ở các vùng hốc tối để chắc chắn bóng dáng của 4 anh hùng đứng hàng ngang vẫn đọc rõ từng người không dính bết vào nhau.',
  },
  {
    id: 'vibe-hollow-knight-ori-atmospheric-2d-biomes',
    title: 'Môi Trường 2D Parallax Sâu Thẳm & Nhân Vật Nét Sạch (Vibe Hollow Knight / Ori)',
    summary:
      'Xây dựng màn chơi Platformer / Metroidvania 2D có chiều sâu hun hút: 6–8 lớp Parallax mờ sương phía sau, lớp tiền cảnh tối sắc nét ở rìa & đèn phát quang sinh học.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Multi-Plane 2D Parallax & Silhouette Clarity Spec',
    authorRole: 'Lead 2D Metroidvania World Artist',
    roleFocus:
      'thiết kế thế giới 2D có chiều sâu nhiều lớp Parallax, sương mù phát quang và nhân vật dễ đọc theo phong cách Hollow Knight / Ori',
    tags: [
      'hollow-knight',
      '2d-asset',
      'parallax',
      'environment',
      'krita',
    ],
    votes: 417,
    copies: 1290,
    variables: [
      {
        key: 'metroidvania_biome',
        label: 'Khu vực hang động / rừng đêm muốn xây',
        placeholder: 'VD: Thành phố mưa vĩnh cửu thủy tinh xanh, hoặc khu rừng nấm phát sáng dưới lòng đất',
        defaultValue: 'Thánh địa hang động tinh thể rêu xanh phát quang & tàn tích gạch đá ẩm ướt',
      },
      {
        key: 'parallax_layers_count',
        label: 'Số tầng độ sâu Parallax & cơ chế ánh sáng',
        placeholder: 'VD: 7 tầng (Foreground Đen Sắc → Playable Tile → 4 Tầng Nền Mờ Sương → Sky Glow)',
        defaultValue: '7 tầng Parallax (Foreground Framing → Playable Platform → 4 Mid/Back Depth Layers → Atmospheric Gradient Sky)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam map game 2d di canh chieu sau dep nhu hollow knight", hãy nêu giả định hợp lý và tự lập bản đồ **7-Layer Atmospheric Perspective** (giảm dần contrast và phủ màu sương mù theo độ xa camera) kèm phân tách Playable Terrain vs Decoration để nhân vật luôn nổi bật 100% , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'CHỐNG LẪN NỀN VÀ SÀN ĐI LẠI (PLAYABLE VS BACKGROUND RULE): Tầng sân chơi (`Layer 0 Playable`) phải có độ nét cạnh cao nhất và mặt trên sàn phẳng rõ hitbox; mọi tầng nền phía sau (`Layers -1..-4`) BẮT BUỘC giảm độ tương phản xuống < 35% và pha dần về màu sương mù biome!',
      'TIỀN CẢNH ĐEN MỜ ĐÓNG KHUNG (`FOREGROUND SILHOUETTE LAYER +1`): Đặt vài rễ cây, cột đá tối gần sát màn hình (di chuyển nhanh hơn nhân vật `scroll_scale 1.25–1.4` kèm Gaussian Blur nhẹ) để tạo ngay cảm giác không gian 3D hun hút.',
      'NHÂN VẬT PHẢI SÁNG/TRẮNG HOẶC MÀU NỔI ĐỐI NGHỊCH VỚI NỀN: Nếu hang động tối màu xanh chàm, nhân vật chính bắt buộc mang mảng áo/mặt sáng sắc nét để bay nhảy tốc độ cao vẫn bám mắt.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Kiến Trúc Phân Tầng {{parallax_layers_count}} (Kèm `Scroll Scale`, `Opacity`, `Blur`, `Color Tint Curve`) Cho {{metroidvania_biome}}.',
      'Quy Trình Thiết Kế Bộ Tile Đất/Tường 2D Vẽ Tay (Cạnh Sàn Rõ Ràng + Gờ Cỏ Rủ + Prop Bụi Phát Quang Trang Trí Không Có Collider).',
      'Công Thức Vẽ Môi Trường Trong Krita / Blender Layer Stack + Particle Đom Đóm/Bụi Sáng Additive.',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Checklist Thử Nghiệm Chạy Nhanh & Dash Qua 5 Màn Hình Xem Tiền Cảnh Có Che Lấp Bẫy Chông Hay Lỗ Nhảy Không.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng nhân vật nhảy qua nền tối, nền phát quang và tiền cảnh đi qua đều giữ nguyên độ nhận diện rõ nét trong mọi tình huống.',
  },
  {
    id: 'vibe-soulsborne-elden-ring-monolithic-ruins',
    title: 'Kiến Trúc Tàn Tích Khổng Lồ & Tượng Hiệp Sĩ Đá (Vibe Elden Ring / Dark Souls Trong Blender Free)',
    summary:
      'Tạo cảm giác choáng ngợp kiểu Soulsborne với nguồn lực ít: dựng kiến trúc quy mô vĩ đại (Megalithic Ruins), tượng đá xói mòn, sương vàng/tro & ánh sáng ngược dramatic trong Blender.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Studio',
    framework: 'Soulsborne Monumental Scale & Erosion Pipeline',
    authorRole: 'Senior Soulsborne Architectural & Lookdev Artist',
    roleFocus:
      'dựng và phối cảnh kiến trúc tàn tích khổng lồ, tượng cổ và bầu khí quyển bi tráng mang phong cách Elden Ring / Dark Souls trong Blender',
    tags: [
      'soulsborne',
      'blender-free',
      'architecture',
      'environment',
      'dark-fantasy',
    ],
    votes: 435,
    copies: 1370,
    variables: [
      {
        key: 'monumental_landmark',
        label: 'Công trình / Bối cảnh Soulsborne muốn làm',
        placeholder: 'VD: Cây cầu đá khổng lồ bắc qua vực sương dẫn vào tòa tháp chuông đổ nát',
        defaultValue: 'Cây cầu vòm đá khổng lồ vỡ nát với hai hàng tượng hiệp sĩ cụt đầu dẫn tới thánh đường u ám',
      },
      {
        key: 'era_and_palette',
        label: 'Không khí ánh sáng (Elden Ring Vàng Tro / Dark Souls Lạnh Tro / Bloodborne Đêm Đỏ)',
        placeholder: 'VD: Ánh nắng chiều vàng úa Erdtree lẫn sương xám, hoặc đêm trăng lạnh Gothic Bloodborne',
        defaultValue: 'Elden Ring Gold-Ash Dusk (Nắng chiều vàng hổ phách xuyên sương xám & đá vôi xói mòn)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam map lau dai tang da khong lo kieu elden ring dark souls", hãy nêu giả định hợp lý và tự lập kỹ thuật **Forced Scale Contrast** (đặt các bậc thềm nhỏ 20cm cạnh cột cao 40m), Sculpt VDM / Voronoi phá gờ đá cổ và xuất quy trình Blender hoàn chỉnh ngay không hỏi vòng vo.',
    constraints: [
      'BÍ QUYẾT KÍCH THƯỚC KHỔNG LỒ (SCALE INDICATORS): Một cột đá 50 mét không trông to nếu thiếu chi tiết tỷ lệ con người đặt cạnh! Phải đặt các bậc cầu thang đá cao đúng `0.18m`, lan can cao `1.0m` hoặc khung cửa người đi lọt `2.2m` ngay dưới chân vòm đá cao `35m`.',
      'CHỈ DÙNG 2–3 MẢNH LỚN LẮP GHÉP + TEXTURE WORLD-ALIGNED / TRIPLANAR: Khi dựng công trình lớn hàng trăm mét, cấm unwrap từng tảng đá nhỏ — dùng Trim Sheet + Triplanar Noise Blending (lớp rêu, lớp vết ố nước mưa chảy từ trên xuống) để không bị lặp.',
      'THỦ THUẬT ÁNH SÁNG BI TRÁNG (DRAMATIC BACKLIT SILHOUETTE): Đặt hướng mặt trời chếch ngược góc camera (`Back-Side Rim Light`) xuyên qua màn sương thể tích (`Volumetric Scatter / Mist Pass`) để từng ngọn tháp nổi viền sáng huyền bí.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Phác Thảo Bố Cục Dẫn Mắt & Nhấn Tỷ Lệ Người-vs-Kiến Trúc Khổng Lồ Cho {{monumental_landmark}}.',
      'Quy Trình Dựng & Phá Cạnh Mòn Đá Cổ Trong Blender Bằng `Boolean + Remesh/Voronoi Sculpt + Triplanar Wear Shader`.',
      'Setup Ánh Sáng, Bầu Trời & Volumetric Fog Chuẩn {{era_and_palette}} Trong Blender EEVEE Next / Game Engine.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Tối Ưu LOD Xa + Mẹo Biến Các Tháp Phía Xa Thành 2.5D Distant Card Mesh Giúp Tiết Kiệm 70% Polygon Cho Đấu Trường Chính.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): đặt hình nộm người `1.8m` ngay lối vào cây cầu/đền đá và chụp khung hình tỷ lệ game để kiểm chứng cảm giác nhỏ bé choáng ngợp truyền đúng tới người nhìn.',
  },
  {
    id: 'vibe-genshin-ghibli-stylized-anime-3d-shader',
    title: 'Nhân Vật Anime 3D & Bầu Trời Painterly (Vibe Genshin Impact / Ghibli Cel-Shader Blender Free)',
    summary:
      'Làm nhân vật Anime 3D trong Blender không bị mặt thô bóng kỳ quặc: sửa Custom Face Normals (SDF/Normal Proxy Sphere), Toon Shader 2 nấc sắc nét & mây Ghibli.',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'Anime NPR Cel-Shading & Clean Face Normal SOP',
    authorRole: 'Senior Stylized Anime Technical Artist',
    roleFocus:
      'dựng và thiết lập shader Anime 3D sạch bóng mặt, tóc óng ánh và mây trời painterly chuẩn Genshin Impact / Studio Ghibli bằng Blender',
    tags: [
      'anime-3d',
      'blender-free',
      'cel-shading',
      'npr',
      'character-asset',
    ],
    votes: 459,
    copies: 1450,
    variables: [
      {
        key: 'anime_asset_focus',
        label: 'Nhân vật hoặc khung cảnh Anime 3D muốn làm',
        placeholder: 'VD: Nữ kiếm sĩ tóc bay hai màu phong cách Genshin, hoặc cánh đồng cối xay gió Ghibli',
        defaultValue: 'Nhân vật pháp sư/kiếm sĩ Anime 3D tóc nhiều lọn & Khung cảnh thảo nguyên mây bồng bềnh Ghibli',
      },
      {
        key: 'outline_shadow_method',
        label: 'Kỹ thuật viền nét & đổ bóng mặt',
        placeholder: 'VD: Face Normal Transfer + Inverted Hull Solidify Outline + Vertex Color Outline Thickness',
        defaultValue: 'Blender Normal Proxy / Face SDF + Inverted Hull Backface Culling Outline + Painterly Sky Shader',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam nhan vat anime 3d giong genshin trong blender bi bong den o mui va cam", hãy nêu giả định hợp lý và tự chẩn đoán ngay nguyên nhân là lưới mũi/má khiến Normal gãy bóng dưới Toon Ramp và cung cấp giải pháp **Face Normal Transfer / SDF Map** + **Inverted Hull Outline** ngay không hỏi vòng vo.',
    constraints: [
      'BẮT BUỘC SỬA NORMAL KHUÔN MẶT (ZERO UGLY NOSE SHADOWS): Tuyệt đối không dùng thẳng bóng PBR hay Normal thô lên mặt anime; hướng dẫn cụ thể cách dùng `Data Transfer` từ 1 quả cầu phẳng mịn (`Proxy Sphere`) sang vùng mặt trừ mắt/mũi, HOẶC dùng **Face Shadow SDF Threshold Texture** xoay theo góc hướng đầu!',
      'ĐỘ DÀY NÉT VIỀN CHỐNG RĂNG CƯA (INVERTED HULL VERTEX CONTROL): Sử dụng `Solidify Modifier` (`Flip Normals = On`, `Material Offset = 1`, `Backface Culling = On`) kết hợp `Vertex Group Weight` để làm nét viền mỏng/biến mất ở mũi, dày đều ở áo choàng và tóc.',
      'MÀU BÓNG KHÔNG BAO GIỜ XÁM ĐEN: Bóng da người pha sắc hồng đào/tím nhạt ấm (`#E5A19A`), bóng cỏ xanh ngọc pha xanh dương cổ điển kiểu Ghibli (`#2E6F64`).',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Quy Trình Fix Bóng Mặt Anime Sạch 100% Trong Blender Với `Data Transfer Normal Proxy` Cho {{anime_asset_focus}}.',
      'Setup Toon Shader 2-Tone + Angel Ring Specular Tóc + Colored Shadow Ramp Trong Blender EEVEE / Godot / Unity.',
      'Thiết Kế Viền Mực {{outline_shadow_method}} Không Bị Rối Mắt Khi Zoom Xa Gần.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Shader Bầu Trời & Tán Cây Painterly Ghibli (Dùng Normals Proxy + Brush Alpha Texture) Chạy Mượt Real-Time.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): xoay đèn Directional Sun `360°` quanh mặt nhân vật trong Blender Viewport để xác nhận phần má và mũi không xuất hiện mảng bóng hình tam giác gãy.',
  },
  {
    id: 'vibe-hd2d-octopath-pixel-in-3d-diorama',
    title: 'Diorama "HD-2D" (Pixel Art Sprite Sắc Nét Trong Môi Trường 3D Đèn Thật — Vibe Octopath Traveler)',
    summary:
      'Kết hợp tinh hoa hai thế giới: pixel art nhân vật gọn nhẹ đặt vào thế giới nhà cửa/suối/ánh sáng 3D lung linh, độ sâu trường ảnh Tilt-Shift & phản chiếu nước.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Studio',
    framework: 'HD-2D Pixel-Sprite-in-3D-Diorama Architecture',
    authorRole: 'Lead HD-2D Indie Game Artist',
    roleFocus:
      'thiết kế và đồng bộ pixel art 2D với kiến trúc 3D ánh sáng hiện đại, Tilt-Shift DoF và bóng nước theo phong cách HD-2D Octopath Traveler',
    tags: [
      'hd-2d',
      'pixel-art',
      '3d-diorama',
      'blender-free',
      'godot',
    ],
    votes: 426,
    copies: 1330,
    variables: [
      {
        key: 'hd2d_scene_idea',
        label: 'Khung cảnh Diorama HD-2D muốn dựng',
        placeholder: 'VD: Làng tuyết đêm đèn lồng gỗ ấm cạnh cầu đá bắt qua suối phản chiếu',
        defaultValue: 'Thị trấn cảng gỗ cổ ban đêm đèn lồng vàng soi xuống mặt nước & đường lát đá ẩm',
      },
      {
        key: 'pixel_density_ratio',
        label: 'Tỷ lệ Texel Density đồng bộ giữa Sprite 2D và 3D Environment',
        placeholder: 'VD: 16 hoặc 32 pixel = 1 mét 3D cho cả nhân vật lẫn texture tường gạch 3D',
        defaultValue: '32 pixels = 1 meter (khóa Nearest Filter trên cả Sprite 2D và Texture Low-Poly 3D)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam game pixel trong moi truong 3d giong octopath", hãy nêu giả định hợp lý và tự khóa quy tắc vàng **Uniform Texel Density (`32 px/m`) + Crisp Nearest Filtering + Warm Bloom & Tilt-Shift DoF** rồi xuất toàn bộ kiến trúc cho Godot/Unity/Blender ngay không hỏi vòng vo.',
    constraints: [
      'ĐỒNG BỘ MẬT ĐỘ PIXEL GIỮA 2D VÀ 3D (NO PIXEL MISMATCH): Nếu nhân vật vẽ theo cỡ `32x48 px` (cao ~1.5m), thì bức tường 3D cao `3m` BẮT BUỘC dùng texture pixel art đúng cỡ `96px` (`32 px/m`) và tắt lọc mờ (`Nearest/Point Filter`), CẤM ghép sprite pixel thô đứng cạnh tường 3D texture PBR 4K nhẵn mịn!',
      'ÁNH SÁNG 3D LÀ LINH HỒN CỦA HD-2D: Dùng đèn ấm (`PointLight`) + Fog mờ + Screen-Space Reflections/Planar Water Reflection + Bokeh Tilt-Shift Depth of Field (mờ trên cao & sát đáy màn hình như mô hình sa bàn thu nhỏ).',
      'CHỐNG BỊ LỆCH MÀU SPRITE TRƯỚC ĐÈN NÓNG: Nhân vật sprite cần nhận nhẹ ánh sáng môi trường (hoặc Rim Light) + đổ bóng thật xuống nền 3D nhưng vẫn giữ được nét viền sạch.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bảng Quy Đổi Tỷ Lệ {{pixel_density_ratio}} Từ Pixel Sprite (LibreSprite/Pixelorama) Sang Kích Thước Khối Trong Blender Cho {{hd2d_scene_idea}}.',
      'Quy Trình Dựng Nhà & Mái Ngói 3D Áp Texture Pixel Art (Low-Poly Boxes + Bevel + Nearest Filtering UV Grid Alignment).',
      'Setup Post-Processing "Sa Bàn HD-2D" (Tilt-Shift Depth of Field + Vignette + Warm Bloom Threshold > 1.0 + Water Ripple Shader).',
      'Checklist Import & Đóng Gói Cho Godot 4 / Unity URP Bảo Đảm Không Bao Giờ Bị Shimmering Khi Camera Di Chuyển Ngang.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): đặt nhân vật đứng sát tường gạch 3D để kiểm tra kích thước 1 viên gạch và 1 điểm pixel mắt nhân vật đồng đều mật độ, không có texture 3D bị mờ hoặc quá nét.',
  },
  {
    id: 'vibe-ps1-lowpoly-retro-horror-dither-asset',
    title: 'Asset Low-Poly Retro PS1 / Lethal Company (Texture 128px, Vertex Snap & Dithering Shader)',
    summary:
      'Tạo phong cách kinh dị hoặc phiêu lưu retro thập niên 90 đang cực hot trên Steam (Mouthwashing, Crow Country, Lethal Company): ít polygon siêu nhẹ, làm siêu nhanh mà cực có chất.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Starter',
    framework: 'PS1 Retro Low-Poly & Ordered Dithering Pipeline',
    authorRole: 'Senior Retro 3D Lookdev Artist',
    roleFocus:
      'thiết kế asset 3D low-poly phong cách PS1 retro với texture phân giải thấp, hiệu ứng vertex jitter và ordered dithering shader',
    tags: [
      'ps1-retro',
      'low-poly',
      'blender-free',
      'horror',
      'shader',
    ],
    votes: 384,
    copies: 1190,
    variables: [
      {
        key: 'retro_game_premise',
        label: 'Bối cảnh / Quái vật phong cách PS1',
        placeholder: 'VD: Trạm không gian bỏ hoang rỉ sét hoặc khu phố sương mù kiểu Silent Hill 1',
        defaultValue: 'Hành lang bệnh viện bỏ hoang & Quái vật mặt biến dạng phong cách PS1 Survival Horror',
      },
      {
        key: 'retro_shader_features',
        label: 'Hiệu ứng PS1 muốn giả lập',
        placeholder: 'VD: Độ phân giải 320x240, 15-bit Color Dithering, Vertex Jitter nhẹ & Texture Nearest',
        defaultValue: 'Texture 128x128/256x256 Nearest Filter, Bayer 4x4 Color Dithering & Subtle Vertex Snap',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam do hoa cu ky kieu ps1 lethal company", hãy nêu giả định hợp lý và tự thiết lập quy chuẩn siêu tiết kiệm (`200–600 tris/prop`, `128px Nearest Texture`, `No Normal Maps — Paint Everything in Diffuse`), viết kèm shader Bayer Dithering + Vertex Jitter có nút chỉnh chống chóng mặt và xuất ngay không hỏi vòng vo.',
    constraints: [
      'NÓI KHÔNG VỚI SMOOTH & NORMAL MAP: Toàn bộ asset PS1 phải giữ `Flat` hoặc `Gouraud Vertex Lighting`, tắt hết lọc mờ ảnh (`Closest / Nearest`) và vẽ thẳng bóng góc cạnh + bụi bẩn vào texture `64x64` – `256x256 px`.',
      'DÙNG DỮ LIỆU ẢNH THẬT DOWNSCALE (PHOTO-SOURCING): Mẹo vàng tạo chất retro chân thực như Silent Hill / Resident Evil: chụp ảnh tường xi măng, vết rỉ sét rồi thu nhỏ về `128px` + giảm còn `32–64 màu Indexed Palette` trong Krita/GIMP.',
      'KIỂM SOÁT VERTEX SNAP CHỐNG CHÓNG MẶT: Khi viết shader PS1 {{retro_shader_features}}, bắt buộc giữ biến `jitter_strength` tinh tế (hoặc option tắt trong Settings) và giữ **Affine Texture Warping** ở mức nhẹ để người chơi không nhức mắt.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Quy Chuẩn Dựng Lưới Siêu Nhanh Trong Blender Cho {{retro_game_premise}} (Prop `80–350 tris`, Character `400–900 tris` Kèm Hard Edge UV Splits).',
      'Quy Trình Biến Ảnh Chụp Thành Texture PS1 `128x128` Bằng Krita/GIMP (`Indexed Palette` + `Floyd-Steinberg Dithering` + Tắt Filtering).',
      'Đoạn Code Shader Hoàn Chỉnh Cho {{retro_shader_features}} (Vertex Grid Snapping + 4x4 Bayer Matrix Ordered Dither + 320x240 Downscale SubViewport).',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Checklist Bố Trí Đèn Pin, Đèn Đỏ Báo Động & Sương Mù Đen Ngắn (`Distance Fog Clamp`) Tạo Không Khí Kinh Dị Đỉnh Cao.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test chạy cảnh trên khung cửa sổ `1080p` qua SubViewport `320x240` (hoặc `480x270`) xác nhận chữ UI riêng vẫn sắc nét không bị mờ theo pixel màn chơi.',
  },
  {
    id: 'vibe-vampire-survivors-topdown-horde-readability',
    title: 'Asset Game Bầy Đàn Top-Down (Vibe Vampire Survivors / Brotato — Rõ Nét Khi Có 500 Quái)',
    summary:
      'Thiết kế sprite quái, đạn, ngọc kinh nghiệm và hiệu ứng nổ sao cho màn hình chứa cùng lúc 500–1,000 con quái + hàng chục chiêu bắn tự động mà mắt người chơi vẫn đọc được để né.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Bullet-Heaven Horde Readability & Batching Spec',
    authorRole: 'Senior Top-Down Arcade Systems Artist',
    roleFocus:
      'thiết kế sprite, bảng màu tương phản và shader gom draw call để hàng trăm quái vật và đạn trên màn hình vẫn dễ quan sát và chạy 60fps',
    tags: [
      'horde-survival',
      'top-down',
      '2d-asset',
      'vfx-optimization',
      'sprite-sheet',
    ],
    votes: 346,
    copies: 1030,
    variables: [
      {
        key: 'horde_theme',
        label: 'Chủ đề game bầy đàn top-down',
        placeholder: 'VD: Nghĩa địa ma cà rồng gothic, hay hành tinh quái vật ngoài không gian hoạt hình',
        defaultValue: 'Hầm ngục quái vật bầy đàn (Bộ xương, Dơi, Ma trơi, Boss khổng lồ) & 12 vũ khí tự động',
      },
      {
        key: 'readability_stack',
        label: 'Quy tắc ưu tiên độ nét nhìn trên màn hình',
        placeholder: 'VD: Nền tối -> Quái bình thường -> Player & Đạn địch sáng viền rực -> XP Gems nhỏ gọn',
        defaultValue: 'Layer Priority: Nền rất tối ít họa tiết -> Quái 2 khung hình -> Đạn địch đỏ viền trắng -> Player nổi bật nhất',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "ve quai va hieu ung cho game giong vampire survivors brotato", hãy nêu giả định hợp lý và tự thiết lập **Visual Triage Priority** (tránh nhầm lẫn giữa đạn của mình vs đạn của địch!), thiết kế 2–4 frame squash walk siêu nhẹ và xuất quy trình ngay không hỏi vòng vo.',
    constraints: [
      'PHÂN BIỆT RẠCH RÒI ĐẠN TA VS ĐẠN ĐỊCH (FRIENDLY VS ENEMY THREAT CLARITY): Mọi đường đạn & phép của người chơi nên dùng màu lạnh/vàng nhẹ kèm **độ trong suốt (`Alpha 0.45–0.7`)** khi chồng nhiều chiêu; đạn gây hại của quái/Boss BẮT BUỘC đặc màu (`Alpha 1.0`), có viền trắng/đỏ rực chớp sáng!',
      'TỐI GIẢN KHUNG HÌNH & GOM 1 ATLAS CHUNG: Mỗi loại quái chỉ cần `2–4 frames` nhảy nhún (Squash-Stretch Flipbook hoặc Shader Sine Bounce trên GPU) để vẽ hàng ngàn con bằng 1 `MultiMesh` / `SpriteBatch`.',
      'NỀN ĐẤT PHẢI TRẦM TỊT: Cấm vẽ hoa lá sặc sỡ rườm rà trên mặt sàn vì khi quái phủ kín 80% màn hình, nền rối sẽ gây hoa mắt nghiêm trọng.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Phân Tầng Sáng Tối & Độ Bão Hòa ({{readability_stack}}) Cho Toàn Bộ Màn Hình {{horde_theme}}.',
      'Quy Trình Thiết Kế Quái Bầy Đàn 2–4 Frames + Biến Thể Elite/Boss (Tăng Size 1.8x + Viền Phát Sáng) Trên 1 Texture Atlas Chung.',
      'Shader GPU Squash-Stretch & Hit-Flash White (`flash_amount` Per-Instance Color) Cho Hàng Ngàn Quái Mà Không Tốn CPU AnimationPlayer.',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Checklist Tinh Chỉnh Opacity Của Hiệu Ứng Vũ Khí Khi Nâng Cấp Lên Cấp Tối Đa Để Người Chơi Luôn Thấy Lỗ Hở Né Đòn.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test phóng màn hình với 400 quái vây kín + 6 vũ khí bắn cùng lúc để xác định vị trí của nhân vật chính và đạn nguy hiểm trong vòng 1 giây.',
  },
  {
    id: 'vibe-cyberpunk-scifi-hardsurface-neon-assets',
    title: 'Asset Sci-Fi / Cyberpunk Hard-Surface (Props Cơ Khí, Neon Hỏng, Decal Đường Ướt Trong Blender)',
    summary:
      'Làm asset Sci-Fi nhìn đẳng cấp không bị rỗng đơn giản: kỹ thuật phân chia Panel Lines trong Blender (Bevel + Trim Sheet), hộp đèn Neon vỡ/nhấp nháy & màn hình Hologram.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Sci-Fi Trim-Sheet Hard-Surface & Neon Emissive SOP',
    authorRole: 'Senior Sci-Fi Hard-Surface Artist',
    roleFocus:
      'dựng và lên chất liệu các đạo cụ cơ khí, bảng hiệu neon và bảng điều khiển Sci-Fi Cyberpunk tối ưu bằng Blender Trim Sheet',
    tags: [
      'cyberpunk',
      'scifi',
      'blender-free',
      'trim-sheet',
      'hardsurface',
    ],
    votes: 374,
    copies: 1140,
    variables: [
      {
        key: 'scifi_asset_kit',
        label: 'Các đạo cụ / kiến trúc Cyberpunk cần dựng',
        placeholder: 'VD: Máy bán hàng tự động cũ dán sticker, cổng an ninh, drone tuần tra & bảng neon hỏng',
        defaultValue: 'Bộ hẻm Cyberpunk: Tủ điện cáp nối, Máy bán hàng tự động cũ, Drone chiến đấu & Bảng hiệu Neon vỡ',
      },
      {
        key: 'scifi_palette_and_wear',
        label: 'Tông màu vật liệu & mức độ xuống cấp',
        placeholder: 'VD: Kim loại sơn xước xanh quân đội + nhựa vàng công nghiệp cũ, bụi dầu & rò điện Cyan/Magenta',
        defaultValue: 'Nhựa ABS ố vàng công nghiệp + Thép sơn tróc đen nhám, vết băng dính/sticker & Neon Cyan/Magenta nhấp nháy',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam do scifi cyberpunk tu may ban hang den drone trong blender", hãy nêu giả định hợp lý và tự lên thiết kế **1 Sci-Fi Universal Panel Trim Sheet** (khe cắt panel, ống thông gió, ốc vít, dải đèn LED, sticker cảnh báo) + Shader Neon Flicker và xuất trọn gói ngay không hỏi vòng vo.',
    constraints: [
      'CHỐNG HÌNH KHỐI HỘP TRỐNG RỖNG: Đồ Sci-Fi đẹp nhờ **Layered Silhouette + Micro-Bevel Panel Cuts** — luôn chia rõ 3 tầng: Khung vỏ lớn (Primary Armor) → Khe rãnh, bản lề, tản nhiệt (Secondary Cutouts) → Ốc vít, tem cảnh báo, dây cáp nối (Tertiary Details từ Decal/Trim Sheet).',
      'HẠN CHẾ CHẠY BOOLEAN GÂY NÁT LƯỚI CHO GAME PROP: Khuyên dùng **Trim Sheet Panel Cuts** hoặc **Cycles Floaters Bake** (đặt các mảnh ốc/khe nổi lơ lửng ngay trên mặt phẳng High-Poly rồi bake xuống Low-Poly) thay vì đục hàng trăm lỗ Boolean.',
      'KIỂM SOÁT NEON BLOOM: Tránh bật toàn bộ bức tường phát sáng mù mắt; chỉ dùng Emissive trên chữ neon, khe LED mảnh (`< 10%` diện tích) kết hợp `Flicker Noise` và sơn vết bẩn bụi mờ trên kính hộp đèn.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bản Đồ Phân Bổ **Sci-Fi Universal Trim Sheet `2048px`** (Ốc Vít, Khe Tản Nhiệt, Khe Cắt Panel 45°/90°, Dây Cáp, Sticker & Dải Đèn) Cho {{scifi_asset_kit}}.',
      'Quy Trình Dựng Low-Poly Sạch Bằng **Weighted Normals + Single-Bevel Edge** (Tránh Cắt Lưới Nặng Mà Góc Cạnh Vẫn Bắt Sáng Cực Đẹp).',
      'Cách Tạo Material {{scifi_palette_and_wear}} Có Sơn Tróc Cạnh Lồi, Vết Dán Decal & Shader Bảng Hiệu Neon Bị Chập Chờn/Chảy Scanline.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Thiết Kế Dây Cáp Điện Treo Mềm Bằng `Curve + Array` Kèm Atlas Tem Cảnh Báo & Chữ Ký Hiệu Viễn Tưởng (Tạo Bằng Inkscape).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): bật ánh sáng HDRI tối kiểm tra góc vát `Weighted Normals` của tủ điện/drone có bị vệt bóng kéo chéo (shading gradient error) trên mặt phẳng rộng hay không.',
  },
  {
    id: 'vibe-cozy-stardew-animal-crossing-pastel-assets',
    title: 'Asset Cozy Game Ấm Áp (Nhà Gỗ Mái Cong, Vườn Cây & Nhân Vật Chibi — Vibe Animal Crossing / Cozy)',
    summary:
      'Tạo thế giới game thư giãn ấm áp bán chạy: tỷ lệ mũm mĩm thân thiện (Round & Chunky Shapes), không góc nhọn gai góc, màu pastel nhẹ mắt & ánh nắng chiều mềm.',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Starter',
    framework: 'Cozy Rounded-Shape & Warm-Pastel Art Spec',
    authorRole: 'Senior Cozy Stylized Environment Artist',
    roleFocus:
      'thiết kế nhà cửa, cây cối, nông trại và nhân vật dễ thương tỷ lệ tròn trịa ấm áp theo phong cách Animal Crossing / Cozy Indie',
    tags: [
      'cozy-game',
      'stylized',
      'blender-free',
      'pastel',
      'free-tools',
    ],
    votes: 356,
    copies: 1080,
    variables: [
      {
        key: 'cozy_village_items',
        label: 'Công trình / Đồ vật muốn dựng trong game Cozy',
        placeholder: 'VD: Tiệm bánh mì mái ngói cong, xe đạp rổ hoa, luống rau cà rốt & mèo thu hoạch',
        defaultValue: 'Tiệm trà & làm bánh gỗ mái cong, giếng nước đá cuội tròn, xe gỗ bán hoa & nhân vật nông dân chibi',
      },
      {
        key: 'cozy_lighting_mood',
        label: 'Tông màu & thời điểm ánh sáng đặc trưng',
        placeholder: 'VD: Pastel nắng sớm mật ong ấm, hoặc ánh đèn vàng rực trong quán chiều mưa',
        defaultValue: 'Pastel Kem-Mật Ong-Xanh Bạc Hà dưới nắng chiều ấm 4500K + bóng đổ tông tím oải hương mềm mại',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam do game cute de thuong giong animal crossing stardew valley", hãy nêu giả định hợp lý và tự thiết lập quy tắc hình khối tròn mập (`Bevel mọi cạnh tối thiểu 2–4cm`), màu bóng đổ pastel (Shadow Tint Tím/Hồng không xám bùn), chất liệu mịn ít nhiễu và xuất quy trình ngay không hỏi vòng vo.',
    constraints: [
      'QUY TẮC HÌNH KHỐI "AN TOÀN & MẬP MẠP": Loại bỏ góc nhọn sắc 90° — dùng `Blender Lattice / Simple Deform` bẻ hơi phồng bụng nhà cửa, phồng mái ngói nhẹ, phóng to tay nắm cửa/cúc áo/cánh hoa để nhìn đáng yêu ngay từ xa.',
      'KHÔNG DÙNG MÀU BÙN HOẶC NOISE RỐI MẮT: Vật liệu trong Cozy Game cần giữ bề mặt sạch (Low Micro-Frequency Noise), thể hiện chi tiết bằng **Color Gradients** mềm mại và độ chuyển sắc sáng-tối ấm áp.',
      'BÓNG ĐỔ KHÔNG ĐƯỢC ĐEN TỐI: Chỉnh màu `Ambient Light / Shadow Tint` ngả sang xanh lavender nhạt hoặc tím hồng pastel thay vì xám đen lạnh lẽo.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Bộ Quy Chuẩn Hình Khối Mũm Mĩm & Tỉ Lệ Cửa Sổ/Mái Nhà Đáng Yêu Cho {{cozy_village_items}} Trong Blender.',
      'Bảng Màu Pastel {{cozy_lighting_mood}} (Gỗ Sồi Ấm, Ngói Cam Đất Nhạt, Cỏ Xanh Mát Mắt, Ánh Đèn Cửa Sổ Vàng Mật) Kèm Thông Số Subsurface Nhẹ Cho Hoa Lá.',
      'Kỹ Thuật Tạo Vân Gỗ & Ngói Mịn Màng Bằng `Blender Procedural Gradient + Krita Soft Brush` (Không Quá Chi Tiết Khô Cứng).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Thiết Kế Góc Camera Mềm + Hiệu Ứng Lá Rơi Chậm, Khói Ống Khói Tròn Vo & Bounce Khi Nhân Vật Tương Tác Nhặt Đồ.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): đặt 1 cây cối, 1 tiệm bánh và 1 nhân vật vào cảnh nắng chiều kiểm chứng không có cạnh kim loại sắc lạnh hay mảng bóng tối đen xám làm gắt cảm giác thư giãn.',
  },
];

export const GAME_VIBES_STYLES_PACK: PromptItem[] = buildDomainPack(
  GAME_VIBES_STYLES_SPECS
);
