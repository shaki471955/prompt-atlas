import type { PromptItem } from '../../types/prompt';
import { buildDomainPack, type DomainPromptSpec } from './packBuilder';

const GAME_VFX_ANIM_CHAR_SPECS: readonly DomainPromptSpec[] = [
  // =========================================================================
  // SKILL VFX & SPELL EFFECTS (11 Prompts)
  // =========================================================================
  {
    id: 'vfx-arpg-fire-meteor-nova-diablo-poe2',
    title: 'Skill VFX: Thiên Thạch Lửa & Vòng Nổ Fire Nova Chuẩn ARPG (Vibe Diablo IV / PoE 2)',
    summary:
      'Dựng trọn bộ hiệu ứng chiêu thức Lửa đẳng cấp ARPG: Pha tụ lực (Anticipation) → Lõi thiên thạch rơi rực cháy → Sóng nổ Shockwave + Mảng đất cháy xém (Scorched Decal).',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Studio',
    framework: 'ARPG Multi-Stage Spell VFX Choreography',
    authorRole: 'Lead Game VFX Technical Artist',
    roleFocus:
      'thiết kế và triển khai hiệu ứng chiêu thức phép lửa nhiều giai đoạn chuẩn thẩm mỹ Diablo IV và Path of Exile 2',
    tags: [
      'skill-vfx',
      'diablo-4',
      'poe-2',
      'shader',
      'particles',
    ],
    votes: 489,
    copies: 1620,
    featured: true,
    variables: [
      {
        key: 'fire_skill_concept',
        label: 'Chiêu thức lửa muốn thiết kế',
        placeholder: 'VD: Fire Meteor từ trên trời giáng xuống, hoặc Fire Nova / Flame Wave quét vòng tròn',
        defaultValue: 'Thiên thạch lửa khổng lồ (Fire Meteor) rơi xuống điểm chỉ định kèm vòng sóng Fire Nova & đất cháy xém',
      },
      {
        key: 'vfx_target_engine',
        label: 'Engine triển khai VFX & Shader',
        placeholder: 'VD: Unity URP VFX Graph / Unreal Niagara / Godot 4 GPUParticles3D + Shader',
        defaultValue: 'Godot 4 GPUParticles3D + Spatial Shader (hoặc Unity VFX Graph / UE5 Niagara)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam hieu ung chieu thien thach lua hay vong no giong diablo poe2", hãy nêu giả định hợp lý và tự chia đúng 4 mốc thời gian (`0.0s Ground Telegraph -> 0.45s Descending Meteor -> 0.6s Peak Impact White Flash -> 0.65–3.0s Ember Smoke & Scorched Decal`) và xuất chi tiết công thức ngay không hỏi vòng vo.',
    constraints: [
      'CẤM DÙNG HẠT KHÓI TRÒN MỜ ĐƠN ĐIỆU: Hiệu ứng lửa ARPG đẹp nhờ **2 Lớp Đối Nghịch**: Lớp trong rực trắng vàng (`HDR Value > 2.0`, sắc bén bởi **Erosion / Alpha Cutoff Shader** cuộn ngược lên trên) và Lớp ngoài khói tro tối màu đen cam hấp thụ ánh sáng!',
      'TIMING ĐỈNH SẮC BÉN (PUNCHY IMPACT CURVE): Thời gian va chạm Peak Flash chỉ kéo dài `2–4 frames` (`0.05–0.08s`) với Scale bùng vọt ngay tức thì (Curve bậc nhanh) rồi kéo dài dư chấn tàn lửa (`Ember Sparks` + `Ground Crack Glow`) thật chậm `1.5–2.5s`.',
      'PHẢI CÓ DẤU VẾT MẶT ĐẤT & RUNG NHẸ: Khi thiên thạch chạm sàn, bắt buộc spawn **Ground Scorch Decal** nứt rực cam rồi nguội dần thành tro đen để skill có sức nặng vật lý.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Timeline Chi Tiết Từng Pha (Anticipation Ring → Trail Descent → Impact Core + Shockwave Distortion → Lingering Embers & Scorched Decal) Cho {{fire_skill_concept}}.',
      'Công Thức **Erosion Fire Shader** (Texture Noise + Vertical UV Panning + Blackbody ColorRamp Trắng→Vàng→Cam→Đỏ Thẫm→Khói Đen) Dựng Texture Từ Blender Free.',
      'Hệ Mesh VFX Dựng Nhanh Trong Blender (Cone Tia Rơi, Torus Sóng Xung Kích Giãn Nở, Vòm Nửa Cầu Cắt Mép Mềm).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cấu Hình Từng Emitter Trong {{vfx_target_engine}} Kèm Đèn Flash Nháy `0.15s` Và Cách Cắt Giảm Overdraw Khi Bắn Nhiều Skill Cùng Lúc.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test thả skill liên tục 5 phát cạnh nhau xem `Particle Count` & `Overdraw` giữ mượt 60fps và nhìn rõ vùng tâm nổ không bị bết trắng mất chi tiết.',
  },
  {
    id: 'vfx-arpg-lightning-chain-storm-dome',
    title: 'Skill VFX: Sét Giật Chain Lightning, Lôi Đánh Thẳng & Bão Điện Storm Dome (Đọc Rõ Trên Sàn Tối)',
    summary:
      'Làm hiệu ứng Sét đánh cực "giật" và sắc nét: đường sét gãy khúc ngẫu nhiên từ shader hoặc beam mesh, tia plasma chạy qua từng mục tiêu & vòng điện báo trước mặt đất.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'High-Contrast Electric Discharge VFX Pipeline',
    authorRole: 'Senior Combat VFX & Shader Artist',
    roleFocus:
      'xây dựng hiệu ứng chiêu thức Sét (Chain Lightning, Lightning Strike, Storm Dome) với độ tương phản sắc bén cho game hành động và ARPG',
    tags: [
      'skill-vfx',
      'lightning',
      'diablo-4',
      'poe-2',
      'shader',
    ],
    votes: 431,
    copies: 1350,
    variables: [
      {
        key: 'lightning_skill_kit',
        label: 'Bộ chiêu hệ Sét cần tạo',
        placeholder:
          'VD: Chain Lightning nảy 5 quái, Cột sét trời giáng có nhánh phụ, Bão từ trường Storm Dome',
        defaultValue: 'Bộ 3 Skill Sét: Chain Lightning nảy 4 mục tiêu, Sky Lightning Strike & Vòng Storm Dome AoE',
      },
      {
        key: 'lightning_palette',
        label: 'Tông màu điện lực phù hợp game',
        placeholder: 'VD: Lõi trắng xanh Cyan điện truyền thống, hoặc Sét đỏ tím Chaos PoE',
        defaultValue: 'Lõi trắng sáng HDR -> Viền Xanh Cyan điện -> Tia phụ Xanh Cobalt trên nền khói tối',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam hieu ung set giat phong cach poe2 diablo", hãy nêu giả định hợp lý và tự thiết kế combo **Procedural Jagged Ribbon Mesh + Stepped Noise Texture UV Panning + Ground Electric Arc Decals** và xuất trọn công thức shader + emitter ngay không hỏi vòng vo.',
    constraints: [
      'SÉT PHẢI NHẤP NHÁY CỰC NHANH & ĐỔI HÌNH DÁNG MỖI 2 FRAME: Nếu tia sét đứng yên cứng đơ trong 0.5 giây, trông sẽ như sợi dây nhựa phát sáng; BẮT BUỘC dùng **UV Random Step (`floor(TIME * 24.0)` Jump Offset)** kết hợp Flip ngang/dọc texture nhánh sét!',
      'ĐỘ TƯƠNG PHẢN LÕI TRẮNG: Lõi tâm tia sét luôn phải đạt giá trị HDR trắng tinh (`#FFFFFF * 3.0`) chỉ mảnh `20–30%` độ rộng tia, phần rìa ngoài mới tỏa màu {{lightning_palette}}.',
      'RÕ RANH GIỚI VÙNG SÁT THƯƠNG: Đối với Storm Dome AoE, cạnh tiếp xúc mặt đất phải có vòng điện chạy bám sàn rõ nét để người chơi biết đứng chỗ nào thì trúng đòn.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Cách Vẽ Bộ Texture Atlas 4 Tia Sét Chính + Nhánh Sét Phụ Trong Krita / Blender Shader Nodes (Khử Cạnh Cắt Đứt Ở Hai Đầu UV `0..1`).',
      'Kiến Trúc Triển Khai Đầy Đủ Cho {{lightning_skill_kit}} (Beam/Trail Renderer Từ Tay Hero Đến Quái + Vòm Dome Fresnel + Mặt Đất Cháy Sém).',
      'Shader **Stepped Lightning Arc** Có Độ Nhiễu Gãy Khúc Tức Thời & Chớp Sáng Nhân Vật Bị Giật (`Electric Rim Flash` 0.1s).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Hướng Dẫn Phối Đèn Chớp Điểm (`OmniLight Burst` Fading 80ms) Và Tia Lửa Văng (Sparks Collision Bounce) Cho Cảm Giác Điện Giật Đầy Uy Lực.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test bật skill sét trong căn phòng tối và căn phòng sáng tuyết trắng để xác nhận viền xanh đậm bao ngoài giúp lõi trắng không bị chìm vào nền tuyết.',
  },
  {
    id: 'vfx-arpg-necromancer-blood-bone-curse-aura',
    title: 'Skill VFX Hắc Ám: Giáo Xương, Vũng Máu Nổ, Làn Hồn Ma & Vòng Nguyền Rủa (Vibe Necromancer)',
    summary:
      'Xây bộ hiệu ứng đặc trưng hệ Hắc Ám / Necromancer trong Diablo IV & PoE 2: gai xương trồi mặt đất, máu bắn nhớp dính có specular ướt, hồn ma lượn & ấn ký nguyền rủa dưới sàn.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Dark Occult & Fluid Blood VFX Spec',
    authorRole: 'Lead Dark Fantasy VFX Artist',
    roleFocus:
      'thiết kế bộ hiệu ứng phép thuật hắc ám gồm xương, máu, hồn ma và vòng nguyền rủa cho nhân vật Necromancer / Warlock',
    tags: [
      'skill-vfx',
      'diablo-4',
      'poe-2',
      'necromancer',
      'dark-fantasy',
    ],
    votes: 447,
    copies: 1410,
    variables: [
      {
        key: 'occult_skill_set',
        label: 'Các skill hắc ám muốn tạo',
        placeholder: 'VD: Phóng giáo xương vỡ mảnh, Vũng máu sôi nổ corpse, Vòng cổ ngữ trừ giáp dưới chân quái',
        defaultValue: 'Bone Spear (Giáo xương + mảnh vỡ), Corpse Explosion (Vũng máu bắn + khói hồn) & Cursed Ground Sigil',
      },
      {
        key: 'visual_material_mix',
        label: 'Chất liệu đối lập tạo cảm giác ghê rợn',
        placeholder: 'VD: Máu đỏ sẫm bóng ướt (không rực neon giả) + Hồn ma xanh ngọc mờ + Xương trắng ố',
        defaultValue: 'Máu đỏ thẫm nhớt bóng ướt (Alpha Clip + High Specular) + Hồn ma xanh lục u ám + Xương ngà rạn nứt',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam skill necromancer xuong mau hon ma giong diablo", hãy nêu giả định hợp lý và tự lập bộ công thức 3 lớp (Solid 3D Bone Mesh Pieces + Glossy Eroding Blood Shader + Soft Ghostly Ribbon Trails + Inkscape Rune Sigil Decal) và xuất trọn bộ ngay không hỏi vòng vo.',
    constraints: [
      'MÁU TRONG GAME KHÔNG PHẢI ĐÈN NEON ĐỎ: Cấm làm hiệu ứng máu phát sáng Unlit đỏ chói lòa như sơn laser; máu đẹp như D4/PoE2 dùng **Lit/Specular Erosion Shader** với màu đỏ rượu thẫm `#4A0404 → #8A0B0B`, độ bóng ướt rất cao (`Roughness 0.08`) và rìa cắt sắc (`Alpha Scissor`) chứ không mờ như khói!',
      'HỒN MA & VÒNG NGUYỀN RỦA PHẢI DÙNG ADDITIVE/SOFT BLEND ĐỂ KHÔNG CHE MẤT MẶT ĐẤT: Ấn ký dưới chân quái vẽ bằng Inkscape/Krita sắc nét, quay chậm 2 vòng đồng tâm ngược chiều nhau.',
      'GAI XƯƠNG & MẢNH XƯƠNG TRỒI PHẢI CÓ BỤI ĐẤT BẮN LÊN: Khi giáo xương hoặc gai xương trồi lên, bắt buộc spawn vòng mảnh đá/đất vỡ quanh chân để không giống dán ảnh phẳng lên sàn.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Thiết Kế Chi Tiết Từng Skill Trong {{occult_skill_set}} Phối Hợp Chuẩn {{visual_material_mix}}.',
      'Shader **Wet Glossy Blood Splash / Pool** (Dùng Voronoi Alpha Cutout + Specular Highlight + Normal Ripple Mềm Để Giọt Máu Nhớt Như Thật).',
      'Quy Trình Vẽ Bộ Ấn Ký Cổ Ngữ Tam Tầng Trong **Inkscape** Miễn Phí Và Animate Vòng Xoay + Nhịp Đập Nguyền Rủa Trên Mặt Sàn.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Hướng Dẫn Dựng 4 Mảnh Xương Đâm Xiên + Vòng Khói Hồn Ma Uốn Lượn (`Ribbon Trail + Sine Distortion`) Trong Blender & Engine.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test vòng nguyền rủa dưới chân đàn quái đông xem lớp ký tự có làm ẩn khuất bóng chân hoặc vòng báo đòn của Boss hay không.',
  },
  {
    id: 'vfx-arpg-ice-frost-shatter-crystal-debris',
    title: 'Skill VFX: Đóng Băng Toàn Thân, Cột Băng Trồi & Vỡ Vụn Tinh Thể Voronoi (Ice/Frost Shatter)',
    summary:
      'Làm skill hệ Băng cực "đã tay": shader phủ sương giá dần lên giáp quái vật, tinh thể băng nhọn trồi lên từ mặt sàn & hiệu ứng vỡ vụn thành chục mảnh băng lấp lánh.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Ice Accumulation Shader & Crystal Shatter VFX',
    authorRole: 'Senior Shader & Particle VFX Artist',
    roleFocus:
      'xây dựng hiệu ứng phép băng giá gồm shader đóng băng bề mặt nhân vật, chông băng trồi và mảnh vỡ tinh thể sắc nét',
    tags: [
      'skill-vfx',
      'ice-frost',
      'shader',
      'blender-free',
      'particles',
    ],
    votes: 368,
    copies: 1120,
    variables: [
      {
        key: 'frost_skill_flow',
        label: 'Chuỗi hiệu ứng băng muốn triển khai',
        placeholder: 'VD: Bão băng Freezing Cone làm đóng băng quái thành tượng đá rồi vỡ tan khi bị đập',
        defaultValue: 'Frost Nova + Shader Đóng Băng Lên Da Thịt Quái + Bùng Vỡ Tinh Thể Băng Khi Quái Chết Đóng Băng',
      },
      {
        key: 'ice_shader_feel',
        label: 'Chất liệu khối băng (Tự nhiên đục mờ hay Phóng đại Fresnel lấp lánh)',
        placeholder: 'VD: Băng dày hơi đục có vết nứt bên trong (Fake Parallax Ice) và viền sáng Fresnel xanh ngọc',
        defaultValue: 'Khối băng tinh thể góc cạnh sắc lẹm, viền Fresnel xanh lơ rực sáng, lõi có vết rạn nội tại & tuyết mịn rơi',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam hieu ung bang tuyet dong bang quai xong vo tan", hãy nêu giả định hợp lý và tự thiết kế bộ 3 mảnh tinh thể băng low-poly trong Blender, viết shader Freeze Overlay (lên theo Mask Noise `freeze_amount 0..1`) và hệ hạt Mesh Shard Shatter rồi xuất ngay không hỏi vòng vo.',
    constraints: [
      'SỬ DỤNG MESH SHARDS THAY VÌ CHỈ HẠT VUÔNG 2D: Mảnh băng vỡ khi nổ phải là mesh 3D kim tự tháp/lăng trụ 6–12 tam giác xoay nhiều trục (Angular Velocity ngẫu nhiên) bắt ánh sáng chớp loé góc cạnh.',
      'SHADER ĐÓNG BĂNG QUÁI (`FREEZE ACCUMULATION`): Không đè 1 màu xanh đơn điệu lên toàn thân quái — dùng Noise Mask kết hợp `Normal.Y > 0` (tuyết bám mặt trên vai/đầu trước) và tăng `Specular/Smoothness` kèm viền Fresnel xanh lam sáng khi đạt `100% Frozen`.',
      'ÂM SẮC ĐỘC ĐÁO CỦA BĂNG: Luôn đi kèm làn hơi lạnh bốc từ trên xuống dưới (Cold Mist rơi nặng hơn không khí) thay vì bay vút lên như khói lửa.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Hướng Dẫn Dựng Bộ 5 Cụm Gai Băng & Mảnh Vỡ Lăng Trụ Low-Poly Trong Blender ({{ice_shader_feel}}).',
      'Code Shader **Fake Interior Ice Cracks** (Parallax Depth Texture Mờ Ám Bên Trong Tinh Thể + Fresnel Viền Sáng) Không Cần Raytracing.',
      'Shader Status Effect **Progressive Character Freeze** (`0.0 -> 1.0`) Cho {{frost_skill_flow}} Dễ Gắn Lên Mọi Material Quái Vật.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Setup Hạt Vỡ Băng Vật Lý Va Chạm Sàn & Hơi Lạnh Rơi Xuống Dưới Kèm Nhịp Giật Đòn Hit-Stop Khi Đập Vỡ Quái.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test chạy quá trình đóng băng trên một quái vật có animation đang chạy rồi dừng đứng (Animation Speed = 0) ngay mốc `freeze_amount = 1.0` trước khi bùng vỡ thành 15 mảnh shard.',
  },
  {
    id: 'vfx-melee-sword-slash-ribbon-smear-trails',
    title: 'Vệt Chém Kiếm Slash Arc Mesh, Smear Frame & Tia Lửa Va Chạm (Anime / Hack-and-Slash Feel)',
    summary:
      'Tạo cảm giác chém đã tay như Hades, Devil May Cry hay Diablo Rogue: dựng Sweep Arc Mesh cong trong Blender, shader bào mòn hai lớp, tia xẹt chéo & tàn lửa văng.',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Hack-and-Slash Melee Trail & Arc Mesh System',
    authorRole: 'Senior Combat Action VFX Artist',
    roleFocus:
      'thiết kế và tối ưu vệt chém kiếm cận chiến bằng Arc Mesh, UV Dissolve Shader và các hạt tia lửa va chạm cho game hành động',
    tags: [
      'skill-vfx',
      'melee-slash',
      'shader',
      'blender-free',
      'game-animation',
    ],
    votes: 456,
    copies: 1430,
    variables: [
      {
        key: 'weapon_slash_style',
        label: 'Loại đòn đánh cận chiến & phong cách thị giác',
        placeholder:
          'VD: Chém đại kiếm nặng nề tia lửa nóng rực, hoặc song đao nhanh bén sắc tím kiểu anime/Hades',
        defaultValue: 'Combo 3 nhát đại kiếm / katana (Chém ngang trái->phải, chém chéo ngược & đâm xoáy xuyên tâm)',
      },
      {
        key: 'slash_tech_stack',
        label: 'Kỹ thuật dựng Arc & triển khai engine',
        placeholder: 'VD: Blender Half-Torus UV Mesh + UV Offset Dissolve Shader trong Godot/Unity/UE5',
        defaultValue: 'Custom Arc/Crescent Mesh từ Blender + Two-Tone Dissolve Trail Shader & Impact Cross Spark',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam vet chem kiem cho game danh nhau dep dep", hãy nêu giả định hợp lý và tự cung cấp phương pháp **Custom Curved Arc Mesh + UV Erosion Progress Shader** (kiểm soát 100% hình lưỡi liềm đầu nhọn đuôi tan đẹp hơn hẳn Trail Renderer tự động) và xuất quy trình ngay không hỏi vòng vo.',
    constraints: [
      'TẠI SAO TRAIL RENDERER GẮN ĐUÔI KIẾM THƯỜNG BỊ XẤU Ở GÓC CHÉM NHANH: Khi đòn chém diễn ra chỉ trong `3–4 frames (0.06s)`, Trail Renderer nội suy theo đường thẳng bị gãy khúc đa giác thô! Bắt buộc dùng **3D Curved Slash Arc Mesh** dựng sẵn UV trải thẳng trong Blender rồi dùng Shader quét biến `progress (0->1)` theo góc chém!',
      'PHẢI CÓ CHÊNH LỆCH ĐỘ DÀY & ĐUÔI TAN XÉ SỢI: Mặt UV của vệt chém luôn có cạnh ngoài sắc nét (`Razor Edge`), bên trong phân sợi tia (`Streak Noise`) tan dần về đuôi bằng hàm mũ hoặc Alpha Erosion.',
      'PHỐI HỢP CHẶT VỚI FRAME HOẠT HỌA: Spawn Slash Mesh đúng ở **Active Swing Frame 1** (không spawn từ đầu động tác vung tay lấy đà!) và spawn kèm `Cross Flare Spark` ngay tại điểm giao cắt trúng quái.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Hướng Dẫn Dựng Bộ 3 Mesh Chém (`Horizontal Arc`, `Diagonal Crescent`, `Thrust Cone`) Có UV Chảy Đều `0..1` Trong Blender.',
      'Texture Streak & Shader Hai Lớp (Lõi Trắng Sắc Bén + Rìa Màu Nguyên Tố Có Skew/Pan & Dissolve Mask) Cho {{weapon_slash_style}}.',
      'Công Thức Tạo Điểm Va Chạm (`Impact Cross Star + Directional Sparks + Micro Freeze 40ms`) Khi Chém Trúng Kẻ Địch.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Hướng Dẫn Gắn Và Kích Hoạt Animation Event Trong {{slash_tech_stack}} Khớp Chuẩn Từng Khung Hình Của Nhân Vật.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): làm chậm tốc độ game (`TimeScale = 0.15`) để kiểm tra lưỡi kiếm của nhân vật nằm khớp sát mép sáng ngoài cùng của Slash Arc Mesh xuyên suốt cung chém.',
  },
  {
    id: 'vfx-boss-aoe-telegraph-danger-zone-clarity',
    title: 'VFX Cảnh Báo Đòn Boss (AoE Telegraph Circles, Cones, Laser Lines Rõ Trong 0.3 Giây)',
    summary:
      'Giúp combat công bằng và kịch tính như FFXIV, PoE 2, Diablo IV, Lost Ark: thiết kế vùng báo nguy hiểm hình tròn, nón, tia thẳng có thanh đếm ngược lấp đầy trực quan.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'Readable Combat AoE Telegraph Shader System',
    authorRole: 'Senior Encounter & Combat UX Artist',
    roleFocus:
      'thiết kế shader và đồ họa vùng cảnh báo đòn đánh AoE của Boss đảm bảo công bằng, dễ đọc trong tích tắc giữa chiến trường hỗn loạn',
    tags: [
      'skill-vfx',
      'telegraph',
      'boss',
      'shader',
      'arpg',
    ],
    votes: 411,
    copies: 1270,
    variables: [
      {
        key: 'telegraph_shapes_list',
        label: 'Các dạng hình học đòn nguy hiểm cần báo trước',
        placeholder: 'VD: Vòng tròn nổ, Hình quạt (Cone), Đường thẳng lao tới (Charge Lane), Vòng an toàn ngược (Donut)',
        defaultValue: '4 Dạng chuẩn: Circle Explosion, Cone Frontal Cleave, Line Charge/Laser & Safe-Inner Donut Ring',
      },
      {
        key: 'telegraph_style_fit',
        label: 'Phong cách hòa nhập thế giới (Sci-Fi sắc nét vs Dark Fantasy Cổ Ngữ)',
        placeholder: 'VD: Dark Fantasy nét cọ lửa/máu cổ ngữ không bị giống vòng laser công nghệ giả tạo',
        defaultValue: 'Dark Fantasy Grimdark (viền rìa gồ ghề cổ ngữ/rạn nứt lửa đỏ nhưng vẫn cực rõ ranh giới Hitbox)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam vong bao do chieu boss cho de ne", hãy nêu giả định hợp lý và tự thiết kế hệ shader đa dụng chạy bằng tham số **Procedural Polar/SDF Math (`fill_progress 0..1`)** để dùng 1 material cho mọi góc nón, bán kính vòng tròn và chiều dài đường thẳng ngay không hỏi vòng vo.',
    constraints: [
      'BẮT BUỘC PHÂN BIỆT 2 LỚP THỜI GIAN: Lớp nền ngoài (`Outer Boundary`) vẽ ngay toàn bộ phạm vi tối đa của đòn đánh (mờ 25–35%), và Lớp đếm ngược bên trong (`Inner Expanding Fill`) dâng dần từ `0% -> 100%` trùng khít **exact hitbox radius** để người chơi căn đúng frame né (Dodge Roll)!',
      'KHẮC PHỤC LỖI ĐỊA HÌNH LỒI LÕM: Tuyệt đối không đặt một mặt phẳng Quad 2D trôi lơ lửng dễ bị đâm xuyên biến mất vào dốc cầu thang; dùng **Projected Decal** hoặc **Shader Depth/Height Fade**.',
      'KHÔNG ĐƯỢC HY SINH ĐỘ RÕ RANH GIỚI CHO TÍNH THẨM MỸ: Dù là {{telegraph_style_fit}}, đường viền ngoài cùng của Hitbox vẫn phải có viền nét sáng rực rõ 2–4px giúp người chơi biết chính xác đứng lệch 1 bước chân có bị trúng không.',
    ],
    deliverables: [
      'Kiến Trúc 1 Master Shader Toàn Năng Điều Khiển Được {{telegraph_shapes_list}} Qua Uniform (`shape_type`, `cone_angle`, `inner_radius`, `charge_progress 0..1`).',
      'Bộ Texture Mask Cho {{telegraph_style_fit}} (Vết Nứt Đỏ / Đường Cổ Ngữ / Sóng Nhịp) Thay Cho Mảng Đỏ Phẳng Công Nghiệp.',
      'Quy Tắc Phối Màu Cảnh Báo Chuẩn Hệ Thống (Màu Đỏ Cam = Né Đòn / Tím Đen = Đòn Không Thể Chắn / Xanh Lục-Vàng = Vùng An Toàn Cần Đứng Vào).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cách Đồng Bộ `charge_progress` Với Thời Gian Wind-up Animation Của Boss Để Đòn Ra Đúng Ngay Khoảnh Khắc Fill Đạt `100%`.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test thử đường kính vòng tròn báo hiệu ngoài khớp 100.0% với kích thước `CollisionShape / Physics SphereCast` thực tế gây sát thương.',
  },
  {
    id: 'vfx-portal-buff-aura-healing-shield-shaders',
    title: 'Shader Vòng Portal Dịch Chuyển, Khiên Năng Lượng Fresnel & Hào Quang Buff/Hồi Máu',
    summary:
      'Dựng các hiệu ứng duy trì liên tục đẹp mắt mà cực nhẹ: cổng dịch chuyển xoáy hút không gian, khiên bảo vệ lục giác phản ứng khi bị đánh & vòng buff hồi máu dưới chân.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Persistent Aura, Fresnel Shield & Portal Shaders',
    authorRole: 'Senior Technical Shader Artist',
    roleFocus:
      'viết shader và hiệu ứng liên tục cho cổng dịch chuyển, khiên bảo hộ và hào quang buff trạng thái chạy mượt trên GPU',
    tags: [
      'skill-vfx',
      'shader',
      'portal',
      'shield',
      'aura',
    ],
    votes: 353,
    copies: 1050,
    variables: [
      {
        key: 'persistent_vfx_list',
        label: 'Các hiệu ứng duy trì muốn xây dựng',
        placeholder: 'VD: Cổng không gian Town Portal xoáy sâu, Khiên băng/năng lượng Fresnel nứt khi bị bắn, Vòng hồi máu',
        defaultValue: 'Town Portal Xoáy Không Gian + Khiên Fresnel Lục Giác Phản Ứng Hit + Vòng Buff/Heal Sinh Lực Dưới Chân',
      },
      {
        key: 'shader_language_target',
        label: 'Ngôn ngữ Shader / Engine áp dụng',
        placeholder: 'VD: Godot 4 Shading Language (.gdshader), Unity Shader Graph, hoặc Unreal Material Graph',
        defaultValue: 'Godot 4 .gdshader & Unity HLSL/Shader Graph (kèm hướng dẫn chuyển đổi qua lại)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam cong portal va khien nang luong buff hoi mau", hãy nêu giả định hợp lý và tự áp dụng toán học **Polar Coordinate Swirl** (cho Portal), **Fresnel Power + Depth Intersection** (cho Khiên) và **Rising Spark/Cross Particle + Ground Ring** (cho Heal) rồi viết code shader hoàn chỉnh ngay không hỏi vòng vo.',
    constraints: [
      'BÍ QUYẾT KHIÊN BẢO HỘ ĐẸP (FRESNEL + INTERSECTION GLOW): Đừng bọc nhân vật trong một quả cầu xanh đục che mất người! Tâm quả cầu phải rất trong suốt (`Alpha 0.05–0.1`), chỉ sáng rực ở **rìa góc nhìn (Fresnel)** và **đường giao cắt với mặt đất/vật thể (`Depth Fade / Intersection Mask`)**.',
      'HIỆU ỨNG KHIÊN RUNG SÓNG TẠI ĐIỂM BỊ BẮN (`HIT RIPPLE`): Truyền vị trí đòn đánh (`hit_world_pos`, `hit_time`) vào uniform shader để mặt khiên lóe sóng gợn ra từ đúng chỗ đạn găm vào!',
      'CỔNG PORTAL PHẢI CÓ CHIỀU SÂU GIẢ (PARALLAX VORTEX): Xoáy UV theo tọa độ cực (`atan2`, `length`) kết hợp 2 lớp sao/mây quay lệch tốc độ để người nhìn có cảm giác lỗ sâu hút vào bên trong.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Mã Nguồn Shader Đầy Đủ Cho {{persistent_vfx_list}} Bằng {{shader_language_target}} (Chạy Ngay Không Pseudocode).',
      'Toán Học **Polar UV Swirl Mapping** Để Texture Vuông Tự Cuộn Xoáy Tròn Hút Vào Tâm Mà Không Bị Rối Đỉnh.',
      'Hệ Thống Phản Ứng Hit-Ripple & Vỡ Khiên (Dissolve Threshold) Khi Khiên Hết Máu.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cách Tạo Nhẹ Các Đốm Sáng Hồi Máu (`Additive Soft Cross/Leaf Particles`) Bay Lên Dọc Theo Thân Nhân Vật.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng thuật toán `atan(uv.y, uv.x)` không bị đường cắt dọc (Mipmap seam at `-PI/+PI`) bằng cách truyền biến dẫn xuất `fwidth()` hoặc dùng sampling thủ công `textureGrad`.',
  },
  {
    id: 'vfx-2d-handdrawn-impact-smoke-spritesheet',
    title: 'Vẽ Hiệu Ứng 2D (Nổ Bụi, Độc Khói, Máu Bắn, Chém Lửa) Thành Sprite Sheet Sắc Nét (Krita + Free Tools)',
    summary:
      'Hướng dẫn từng bước vẽ hiệu ứng VFX 2D vẽ tay phong cách anime/indie/DST trong Krita Animation Timeline: nguyên lý bẻ khối, bọt khói, timing dồn lực & xuất flipbook.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Pro',
    framework: '2D Frame-by-Frame VFX Timing & Shape Breakdown',
    authorRole: 'Senior 2D Effects Animator',
    roleFocus:
      'diễn hoạt từng khung hình hiệu ứng chiến đấu 2D (khói bụi, va chạm, nổ, vệt chém, máu bắn) bằng Krita và xuất flipbook atlas cho game',
    tags: [
      'skill-vfx',
      '2d-asset',
      'krita',
      'flipbook',
      'sprite-sheet',
    ],
    votes: 364,
    copies: 1090,
    variables: [
      {
        key: 'vfx_2d_pack_items',
        label: 'Loạt hiệu ứng 2D muốn tự vẽ/tạo',
        placeholder:
          'VD: Vệt chém kiếm, Vòng bụi đáp đất khi nhảy, Đám khói nổ hoạt hình, Giọt máu văng',
        defaultValue: 'Bộ 4 VFX 2D cốt lõi: Dust Puff (Bụi bước/đáp đất), Hit Spark, Explosion Smoke & Toxic Acid Splash',
      },
      {
        key: 'style_2d_vfx',
        label: 'Ngôn ngữ nét vẽ (Mực đen kiểu comic/DST hay Mảng màu sạch không viền)',
        placeholder: 'VD: Mảng màu không viền bóng sắc kiểu Hades/Dead Cells hoặc Nét mực đen kiểu Don\'t Starve',
        defaultValue: 'Mảng màu không viền sắc nét 2 nấc (Light Core + Colored Shadow Shape) hỗ trợ tái sử dụng cho nhiều màu',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "tap ve hieu ung no khoi 2d cho game trong krita", hãy nêu giả định hợp lý và tự áp dụng kỹ thuật vẽ **White-Grey-Black Value Mask** (vẽ trắng đen để trong engine đổi sang Lửa Đỏ / Khói Độc Xanh / Băng Lam tùy ý chỉ bằng `Modulate Color`) và xuất quy trình từng frame ngay không hỏi vòng vo.',
    constraints: [
      'CHIẾN THUẬT VẼ BẰNG TRẮNG ĐEN / XÁM ĐỂ NHÂN BẢN 10 MÀU (`COLOR TINT READY`): Với mảng khói, hit spark, giọt nổ {{style_2d_vfx}}, hãy vẽ theo thang sáng xám-trắng tinh khiết (nhấn 2 vùng sáng Core + vùng tối Shadow) để sang Engine đổi thành Lửa/Độc/Băng/Huyết chỉ bằng một dòng chỉnh màu (`Color Modulate / Gradient Map Shader`)!',
      'NGUYÊN TẮC HÌNH KHỐI TÀN RÃ (EROSION BREAKUP): Khói hay lửa KHÔNG BAO GIỜ thu nhỏ tròn vo lại rồi biến mất; nó phải phình to, tách dần thành các khối lớn-vừa-nhỏ có lỗ thủng ở giữa (Negative Space Holes) cho đến khi tan sạch.',
      'BẮT ĐẦU TỪ FRAME ĐỈNH VÀ FRAME CUỐI TRƯỚC (KEY-TO-INBETWEEN): Không vẽ mò từ frame 1 tới frame 12 — luôn khóa `Frame 1 (Spark)`, `Frame 3 (Max Explosive Peak)` trước rồi mới lấp in-betweens để kiểm soát tốc độ.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Kịch Bản Số Lượng Frame & Tốc Độ Phát (`Frame Timing Chart`) Cho Từng Hiệu Ứng Trong {{vfx_2d_pack_items}}.',
      'Quy Trình Vẽ Trong Krita Animation Timeline (Onion Skinning, Color Separation & Tapered Eraser Carving Holes Để Khói Nổ Có Khối Chuyên Nghiệp).',
      'Hướng Dẫn Xuất & Đóng Gói Bằng Công Cụ Free (`Krita Sprite Sheet Plugin` Hoặc `Free Texture Packer`) Thành Flipbook Sạch Lưới.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Mẹo Shader **Palette Gradient Mapping** Trong Engine Biến 1 Sheet Trắng Xám Thành 5 Nguyên Tố Khác Nhau (Lửa/Độc/Sét/Băng/Hư Không).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test phát ở `24fps` và kiểm tra frame cuối cùng đã tan mất hoàn toàn (0% pixel dư) để không bị chớp tắt đột ngột khi sprite kết thúc.',
  },
  {
    id: 'vfx-projectile-arrow-fireball-impact-kit',
    title: 'Lifecycle VFX Đường Đạn (Mũi Tên Phép, Cầu Lửa, Đạn Ma): Cast → Flight Trail → Hit Impact',
    summary:
      'Làm mọi đường đạn phép bắn ra cảm giác "có tốc độ và lực xuyên": đồng bộ Muzzle Flash tại tay bắn, thân đạn lõi sáng + ruy-băng đuôi lướt gió & nổ đúng góc va chạm bề mặt.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Full Projectile Lifecycle VFX & Pooling Architecture',
    authorRole: 'Senior Combat VFX & Runtime Optimization Artist',
    roleFocus:
      'thiết kế trọn vòng đời hiệu ứng đường đạn phép thuật (Cast Muzzle, Projectile Body & Trail, Surface Impact) bảo đảm mượt mà khi bắn liên thanh',
    tags: [
      'skill-vfx',
      'projectile',
      'particles',
      'optimization',
      'shader',
    ],
    votes: 359,
    copies: 1070,
    variables: [
      {
        key: 'projectile_arsenal',
        label: 'Các loại đạn / phép tầm xa cần làm',
        placeholder: 'VD: Cầu lửa Fireball bay xoáy, Tên năng lượng xuyên thấu, Quả cầu độc nổ tung',
        defaultValue: 'Bộ 3 đường đạn: Firebolt (Bay xoáy rực lửa), Arcane Homing Orb (Quỹ đạo lượn ruy-băng) & Piercing Arrow',
      },
      {
        key: 'projectile_perf_limit',
        label: 'Số lượng đạn tối đa đồng thời & vấn đề cần tránh',
        placeholder: 'VD: 40–100 viên đạn trên màn hình cùng lúc, tránh bị cắt cụt đuôi trail đột ngột khi chạm tường',
        defaultValue: 'Lên tới 80 viên đồng thời @ 60fps — tránh lỗi biến mất đuôi trail gắt khi chạm quái (Linger Trail Cleanup)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam hieu ung ban cau lua hay ten phep ma khong bi giat khi ban nhieu", hãy nêu giả định hợp lý và tự thiết kế mô hình **4-Stage Prefab Lifecycle** kèm kỹ thuật **Detach & Fade Trail On Hit** (giữ đuôi lửa tan tự nhiên sau khi đầu đạn đã va chạm biến mất) và xuất quy trình ngay không hỏi vòng vo.',
    constraints: [
      'CẤM XÓA ĐUÔI TRAIL NGAY LẬP TỨC KHI ĐẠN TRÚNG ĐÍCH (`QUEUE_FREE / DESTROY ON HIT BUG`): Lỗi hay gặp nhất làm đạn trông rẻ tiền là vừa chạm quái thì cả vệt đuôi dài 3 mét biến mất phụt trong 1 khung hình! Bắt buộc tách đầu đạn (ẩn lõi & tắt collider ngay lúc hit) và chờ `0.4s` cho đuôi Ribbon Trail/Particle tự thu hồi rồi mới trả về Object Pool.',
      'XOAY HIỆU ỨNG VA CHẠM THEO PHÁP TUYẾN BỀ MẶT (`SURFACE HIT NORMAL ALIGNMENT`): Nếu mũi tên cắm vào tường hoặc quái bên trái, tia lửa va chạm phải văng bật ngược lại theo hướng `HitNormal` chứ không xuyên thẳng xuyên tường.',
      'THÂN ĐẠN PHẢI DỄ ĐỌC Ở TỐC ĐỘ CAO: Kéo dài lõi đạn dọc theo trục chuyển động + đặt Muzzle Flash lúc bắn để người chơi cảm nhận ngay điểm xuất phát lực.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Phác Đồ 4 Pha Cho {{projectile_arsenal}} (Pha 1: Muzzle Burst → Pha 2: Rotating Core + Ribbons → Pha 3: Hit Normal Impact Burst → Pha 4: Lingering Trail Decay).',
      'Thiết Kế Đầu Đạn 3D Nhẹ + Texture Ribbon Trail Có Wobbly Turbulence (Trong Blender Free) Giúp Cầu Lửa Bay Xoáy Tự Nhiên.',
      'Kỹ Thuật **Poolable Projectile Cleanup** Xử Lý Đẹp Vấn Đề {{projectile_perf_limit}} Không Gây Giật GC Hay Cụt Đuôi Trail.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Bảng Kiểm Đọc Đường Đạn Trong Đêm Tối & Trên Nền Sáng (Contrast Halo Outline Quanh Đầu Đạn Địch).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test bắn cầu lửa sát mặt tường cách `1 mét` kiểm chứng đuôi lửa tự thu hết vào điểm va chạm mượt mà, không văng ra sau lưng tường hoặc biến mất đột ngột.',
  },
  {
    id: 'vfx-loot-drop-beam-rarity-pillar-shader',
    title: 'VFX Cột Sáng Rơi Đồ Huyền Thoại (Loot Drop Beam, Vòng Sàn & Tinh Linh Rực Theo Phẩm Chất ARPG)',
    summary:
      'Tạo cảm giác "đã mắt" tột độ mỗi lần rớt đồ Legendary/Mythic như Diablo IV & PoE 2: cột sáng chạm trời, vòng cổ ngữ xoay trên đất, hạt bay bổng & chớp sáng lúc chạm đất.',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Starter',
    framework: 'Iconic ARPG Loot Drop Beam & Rarity Feedback Kit',
    authorRole: 'Senior ARPG Feedback & Juice Artist',
    roleFocus:
      'thiết kế hiệu ứng cột sáng và phản hồi thị giác khi vật phẩm hiếm rơi ra mặt đất chuẩn dòng game ARPG Diablo / PoE',
    tags: [
      'skill-vfx',
      'diablo-4',
      'poe-2',
      'loot',
      'arpg',
    ],
    votes: 392,
    copies: 1230,
    variables: [
      {
        key: 'rarity_tiers',
        label: 'Các cấp độ hiếm cần phân biệt cột sáng',
        placeholder: 'VD: Rare (Vàng nhẹ thấp), Unique/Legendary (Cam cháy rực cao), Mythic/Primal (Đỏ tím + cột sao)',
        defaultValue: '4 Cấp: Magic (Xanh thấp lóe nhẹ), Rare (Vàng ánh sáng ngắn), Legendary (Cam rực cao 5m), Mythic (Tím/Đỏ Đỉnh Ngôi Sao)',
      },
      {
        key: 'loot_engine_setup',
        label: 'Engine triển khai cột sáng',
        placeholder: 'VD: Godot 4 Shader + Mesh, Unity URP, hoặc UE5 Niagara',
        defaultValue: 'Godot 4 / Unity URP (Single Additive Billboard Beam Shader + Ground Halo Ring)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam cot sang roi do legend giong diablo moi lan rot do cam", hãy nêu giả định hợp lý và tự lập bản thiết kế **Vertical Y-Billboard Beam Shader** (chỉ 1 tấm quad phẳng luôn xoay hướng mặt về camera trục Y nhưng cho chiều cao vô tận mượt cạnh ở đáy) kèm Animation Nhảy Vồng Parabola + Impact Flash và xuất ngay không hỏi vòng vo.',
    constraints: [
      'MỀM MẠI HAI ĐẦU CỘT SÁNG (SMOOTH GRADIENT FADE TOP/BOTTOM & EDGE): Cấm làm hình trụ phát sáng cứng đơ cắt ngang mặt đất — phải nhân UV Fade `smoothstep` mờ từ chân chạm đất đi lên và mờ hẳn về 0% ở đỉnh, kết hợp Fresnel mờ hai cạnh đứng để không thấy mép tấm Quad.',
      'PHẢN HỒI ĐỈNH RƠI CHẠM SÀN (`THE BOUNCE & CHIME MOMENT`): Vật phẩm rơi từ quái phải bay vòng cung 0.35s, ngay giây chạm đất mới **Bật Nảy 1 Nhịp + Bắn Cột Sáng + Lóe Sao Ngang (`Starburst Flare`)** đồng bộ âm thanh Leng Keng (Loot Filter Sound)!',
      'TÁCH MÀU KHÔNG GÂY MÙ MẮT KHI RƠI 10 MÓN CÙNG LÚC: Đồ Thường/Magic không có cột sáng vĩnh viễn (chỉ lóe 0.5s khi chạm đất), chỉ giữ cột đứng cho đồ Legendary/Mythic ({{rarity_tiers}}).',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Thiết Kế Mesh & Công Thức **Additive Soft Loot Beam Shader** (Có Tia Sáng Cuộn Lên Trên & Fresnel Cạnh Mờ) Cho {{loot_engine_setup}}.',
      'Bảng Thông Số Chiều Cao, Màu HDR, Tốc Độ Chớp & Kích Thước Ground Halo Cho Đủ 4 Cấp {{rarity_tiers}}.',
      'Timeline Hoạt Họa Rơi Đồ (Pop Arc → Đất Chạm Nảy → Starburst Flare → Looping Pillar & Rising Motes).',
      'Checklist Ngăn Lỗi Loạn Sáng Nếu Rớt 15 Món Cùng Chỗ (Distance Fade Khi Camera Ở Xa + Label Collision Stack).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): xoay camera hoặc chạy nhân vật ngang qua cột sáng để kiểm chứng Y-Billboard beam luôn hướng về người nhìn không bị xẹp thành đường chỉ mỏng.',
  },
  {
    id: 'vfx-shader-dissolve-burn-petrify-death-effect',
    title: 'Shader Trạng Thái & Chết Của Quái Vật (Hóa Tro Dissolve, Cháy Đen, Hóa Đá, Nhiễm Độc, Hit-Flash)',
    summary:
      'Thay vì làm quái chết tự nhiên biến mất phụt vô duyên: tạo 1 bộ Uber Status/Death Shader gắn được lên mọi nhân vật/quái vật trong game cho cả hit-flash lẫn tan xác.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'Character Status & Death Dissolve Shader Suite',
    authorRole: 'Senior Character Shader & Technical Artist',
    roleFocus:
      'xây dựng bộ shader hiệu ứng trạng thái chiến đấu và tan rã khi chết (Hit-Flash, Ash Dissolve, Burn, Petrify, Poison) dùng chung cho mọi nhân vật',
    tags: [
      'skill-vfx',
      'shader',
      'dissolve',
      'character-asset',
      'godot',
    ],
    votes: 422,
    copies: 1340,
    variables: [
      {
        key: 'status_effects_needed',
        label: 'Các hiệu ứng trạng thái & tan xác cần gộp',
        placeholder: 'VD: Chớp trắng khi trúng đòn (Hit-Flash), Hóa tro bay khi chết, Hóa đá xám, Nhiễm độc xanh',
        defaultValue: 'Combo 5 trong 1: Hit-Flash Trắng/Đỏ, Ash Burn Dissolve (0->1), Đóng Đá Petrify, Viền Độc/Lửa & Ghost Cloak',
      },
      {
        key: 'engine_shader_format',
        label: 'Engine triển khai shader nhân vật',
        placeholder: 'VD: Godot 4 Spatial/CanvasItem Shader hoặc Unity URP Shader Graph',
        defaultValue: 'Godot 4 .gdshader & Unity URP Shader Graph (3D PBR + Hỗ trợ bản 2D Sprite)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam hieu ung quai bi danh chop trang voi chet tan bien thanh tro bui", hãy nêu giả định hợp lý và tự gom tất cả hiệu ứng thành 1 Master Overlay/Dissolve Shader sạch tham số uniform (`flash_weight`, `dissolve_amount`, `petrify_weight`, `status_tint`) và viết mã đầy đủ cho {{engine_shader_format}} , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'TRÁNH LỖI MẤT BÓNG HOẶC LỘ MẶT TRONG KHI DISSOLVE: Khi quái tan biến từ trên xuống hoặc theo lỗ Noise, phần mép tan chảy phải có rãnh lửa/ma thuật cháy rực (`Emission Burn Edge Width = 0.04`) trước khi bị `discard` (`Alpha Scissor`) để cắt hẳn ra khỏi màn hình!',
      'HIT-FLASH KHÔNG PHẢI CHỈ TÔ TRẮNG XÓA NHƯ HÌNH NỘM: Phối `mix(albedo, hit_flash_color, flash_weight)` kèm `emission` cường độ `1.2–2.0` trong đúng `60–90ms` để đòn đánh vừa nảy cảm giác trúng đích rõ ràng mà không bị chói đau mắt.',
      'KHÔNG PHÁT SINH DRAW CALL MỚI KHI GẮN SHADER LÊN 50 QUÁI: Dùng **Per-Instance Uniform (`instance uniform` trong Godot 4 hoặc `MaterialPropertyBlock` trong Unity)** để mỗi con quái chết/chớp riêng lẻ không phải nhân bản Material tốn RAM!',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Kiến Trúc 1 Master Material Có Đủ Nút Điều Khiển {{status_effects_needed}} Dùng Chung Cho Mọi Nhân Vật/Quái.',
      'Code Shader Đầy Đủ ({{engine_shader_format}}) Cho Cả Phiên Bản 3D Mesh Và 2D Sprite (Chú Thích Rõ Từng Biến `instance uniform`).',
      'Texture `Seamless Perlin/Cellular Burn Noise` (Bake Miễn Phí Từ Blender) Tạo Mép Cháy Tro Lởm Chởm Chân Thực Khi Quái Tan.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cách Kèm Thêm `10–20 Hạt Tàn Tro (Embers)` Bay Lên Theo Cùng Tiến Độ `dissolve_amount` Khi Boss/Quái Tan Biến.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test cho 2 con quái đứng cạnh nhau — con A đang bị Hit-Flash và tan xác, con B vẫn đứng bình thường — để xác nhận không bị dính hiệu ứng sang con khác do dùng chung Material không có Per-Instance Uniform.',
  },

  // =========================================================================
  // COMBAT ANIMATION & RIGGING (9 Prompts)
  // =========================================================================
  {
    id: 'anim-blender-combat-combo-3hit-anticipation',
    title: 'Blender Combat Animation: Combo 3 Nhát Chém Có Lực (Anticipation, Follow-Through & Cancel Window)',
    summary:
      'Khắc phục bệnh nhân vật đánh như múa dẻo không có sức nặng: làm chủ nhịp thời gian (Timing), lấy đà ngược (Anticipation), giữ khung trúng (Hit-Stop) & chuyển combo trong Blender.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Melee Combat 3-Hit Combo & Frame-Data Animation Spec',
    authorRole: 'Principal Combat Gameplay Animator',
    roleFocus:
      'diễn hoạt chuỗi đòn đánh combo 3 nhát có trọng lượng, tốc độ chớp nhoáng và cửa sổ chuyển chiêu chuẩn game hành động trong Blender',
    tags: [
      'game-animation',
      'blender-free',
      'combat-combo',
      'rigging',
      'melee',
    ],
    votes: 478,
    copies: 1540,
    featured: true,
    variables: [
      {
        key: 'weapon_combat_archetype',
        label: 'Vũ khí & phong cách combo muốn diễn hoạt',
        placeholder:
          'VD: Kiếm khiên cân bằng, Song đao sát thủ cực nhanh, hoặc Đại búa hai tay nặng nề kiểu Souls/PoE2',
        defaultValue: 'Combo 3 nhát Kiếm / Đại Kiếm (Nhát 1 chém ngang nhanh -> Nhát 2 chém ngược bước lên -> Nhát 3 bổ nặng xuống đất)',
      },
      {
        key: 'frame_rate_budget',
        label: 'Chuẩn FPS & khung Frame Data mong muốn',
        placeholder: 'VD: Animate ở 30fps hoặc 60fps; tổng mỗi nhát ~18–26 frames gồm Windup/Active/Recovery',
        defaultValue: '60fps (hoặc 30fps scale x2): Wind-up ngắn 6–10f -> Active Swing 3–4f -> Recovery/Cancel 14–18f',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "animation chem kiem trong blender sao cho luc va da tay nhu game hanh dong", hãy nêu giả định hợp lý và tự chia Graph Editor thành **Fast Snap Curve (Lấy đà chậm -> Chém vọt chỉ trong 3 frame -> Hãm lại từ từ kèm Follow-through)**, quy định rõ Frame Data và xuất quy trình chi tiết ngay không hỏi vòng vo.',
    constraints: [
      'QUY LUẬT VÀNG 3 PHA CỦA COMBAT ANIMATION: Không bao giờ chia đều thời gian cho vung kiếm và chém xuống (`Linear Speed = 0 cảm giác lực`)! Phải nén pha **Active Swing** xuống chỉ còn `2–4 frames` (gần như dịch chuyển tức thời qua 120 độ cung chém, giữ nguyên đầu cuối sắc nét), dành phần lớn frame cho **Anticipation (Vặn hông lấy đà)** và **Recovery/Follow-through (Thắng đà theo quán tính vũ khí)**.',
      'CHUYỂN ĐỘNG BẮT ĐẦU TỪ HÔNG VÀ VAI TRƯỚC KHI TỚI TAY (HIP & SPINE LEAD): Trong Blender Rigify/Armature, hông (`Root/Hips`) phải xoay & bước chân trụ xuống trước `2 frames`, vai kéo theo, cuối cùng mới văng cẳng tay và mũi kiếm ra ngoài tạo độ quất roi (Whip Action)!',
      'CỬA SỔ NỐI COMBO & HỦY ĐÒN (`CANCEL WINDOW`): Mỗi đòn trong combo 3 nhát phải kết thúc tư thế Hold/Recovery với chân và hông có thể xoay chuyển mượt sang đòn kế tiếp HOẶC cắt về Idle.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bảng Breakdown Frame Data Từng Nhát (`Attack_01`, `Attack_02`, `Attack_03`) Chuẩn {{frame_rate_budget}} Cho {{weapon_combat_archetype}}.',
      'Hướng Dẫn Chỉnh Dáng Key Poses Trong Blender (Contact, Extreme Stretch, Overshoot Pose & Weapon Arc Tracking Bằng Ghost/Motion Path).',
      'Bí Quyết Bẻ Cong Đường Cong Trong **Blender Graph Editor** (Vector Handles Cho Khoảnh Khắc Chém Xé Gió vs Ease-Out Cho Pha Phanh Đà).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cách Đặt `Animation Notifies / Events` (Bật Hitbox, Spawn Slash VFX, SFX Whoosh, Camera Shake & Input Buffer Window) Đồng Bộ Trong Engine.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): bật tính năng **Motion Paths** trên đầu mũi kiếm trong Blender để ngắm đường quỹ đạo cung chém phải tròn đều không bị zíc-zắc giật ngược.',
  },
  {
    id: 'anim-blender-idle-walk-run-dodge-locomotion',
    title: 'Bộ Locomotion Cơ Bản Trong Blender (Idle Thở, Đi Bộ, Chạy 8 Hướng, Lăn Né Dodge Roll)',
    summary:
      'Hoàn thiện toàn bộ các động tác di chuyển cốt lõi nhất của bất kỳ nhân vật 3D nào trong Blender Action/NLA Editor mà không bị trượt chân trên mặt đất.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Blender NLA Locomotion Loop & Foot-Lock SOP',
    authorRole: 'Senior Character Locomotion Animator',
    roleFocus:
      'diễn hoạt trọn bộ hành động di chuyển cơ bản (Idle, Walk, Run, Strafe, Dodge Roll) chuẩn vòng lặp sạch không trượt chân trong Blender',
    tags: [
      'game-animation',
      'blender-free',
      'locomotion',
      'rigify',
      'nla',
    ],
    votes: 388,
    copies: 1200,
    variables: [
      {
        key: 'locomotion_character_mood',
        label: 'Tính cách nhân vật & trạng thái mang vũ khí',
        placeholder: 'VD: Chiến binh cầm đại kiếm nặng, hoặc Sát thủ khom người chạy nhanh hai tay dao găm',
        defaultValue: 'Chiến binh ARPG cầm vũ khí một tay sẵn sàng chiến đấu (Ready Stance Idle, Walk, Run, Dodge Dash/Roll)',
      },
      {
        key: 'root_motion_choice',
        label: 'Kiểu di chuyển (In-Place đứng yên tại gốc vs Root Motion)',
        placeholder: 'VD: In-Place (Code di chuyển Capsule, an toàn cho game nhanh/multiplayer) hay Root Motion cho Dodge Roll',
        defaultValue: 'In-Place cho Idle/Walk/Run (tránh lệch hitbox) + Optional Root Motion/Curve cho Dodge Roll',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam bo di chay nhay ne don cho nhan vat game trong blender", hãy nêu giả định hợp lý và tự lập bảng khóa Keyframes (Contact → Down → Passing → Up → Contact) ở tốc độ chuẩn `30fps`, giải quyết lỗi lặp 1 frame trùng ở cuối chu kỳ (`End Frame - 1`) và xuất hướng dẫn ngay không hỏi vòng vo.',
    constraints: [
      'KHÓA VÒNG LẶP KHÔNG BỊ KHỰNG 1 FRAME (`SEAMLESS LOOP FRAME RULE`): Nếu Frame `0` và Frame `24` giống hệt nhau, khi xuất sang game từ `0..24` nhân vật sẽ đứng khựng lại 2 lần ở Frame 24 và Frame 0! BẮT BUỘC đặt `Export End Frame = 23` (trừ đi frame cuối trùng) hoặc cài trong Graph Editor `Cycle Modifier`!',
      'CHỐNG TRƯỢT CHÂN ĐẾ (`FOOT SLIDE FIX`): Trong pha Contact xuống tới Passing khi bàn chân đặt trên sàn (`In-Place` animation), đồ thị dịch chuyển Y/Z của bàn chân IK phải là đường thẳng đều tốc độ (`Linear Interpolation`) chứ không phải Bezier cong làm chân lướt lùi vọt qua lại!',
      'THỞ KHÔNG ĐỀU NHÀM CHÁN TRONG IDLE: Thêm lệch pha (Offset Keyframes 3–4 frames) giữa Hông, Ngực, Đầu và Vũ khí để nhân vật đứng chờ nhìn sống động có sức nặng.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Kịch Bản Bộ 5 Clip ({{locomotion_character_mood}}) Kèm Độ Dài Frame Chuẩn (`Idle 60f`, `Walk 32f`, `Run 20f`, `Dodge 24f`) Theo {{root_motion_choice}}.',
      'Quy Trình Diễn Hoạt 4 Dáng Khóa Bước Chạy (Contact/Down/Pass/High) + Cách Copy-Flip `Ctrl+Shift+V` Cho Nửa Chu Kỳ Sau Trong Blender.',
      'Kỹ Thuật Khóa Chân IK Phẳng Tuyến Tính (`Vector/Linear`) Cho Đế Bàn Chân & Mẹo Tách Lớp `NLA Tracks` Xuất Nhiều Action Trong Cùng 1 File `.glb`/`.fbx`.',
      'Checklist Test Import Vào Blender NLA & Blend Tree Trong Godot/Unity Để Chuyển Từ Idle → Run → Dodge Không Bị Gãy Xương.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kéo `Playback` qua vòng nối từ Frame cuối quay lại Frame 1 trong Blender Graph Editor kiểm tra đường cong mọi xương liên tục đạo hàm không gãy khúc.',
  },
  {
    id: 'anim-mixamo-to-blender-rigify-retarget-clean',
    title: 'Lấy Animation Free Mixamo Chuyển Sang Rigify / Custom Rig Blender + Sửa Lỗi Trượt Chân & Root Bone',
    summary:
      'Tận dụng kho ngàn animation miễn phí của Mixamo cho bất kỳ nhân vật tự dựng nào trong Blender mà không bị gãy vai, xoắn tay hay lún chân xuống sàn.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Mixamo-to-Rigify Retargeting & Cleanup Pipeline',
    authorRole: 'Senior Motion Retargeting Specialist',
    roleFocus:
      'chuyển đổi hàng loạt animation miễn phí từ Mixamo sang bộ xương Rigify hoặc xương custom trong Blender sạch lỗi biến dạng và trượt chân',
    tags: [
      'mixamo',
      'blender-free',
      'rigify',
      'game-animation',
      'free-tools',
    ],
    votes: 454,
    copies: 1460,
    featured: true,
    variables: [
      {
        key: 'retarget_rig_setup',
        label: 'Tình huống xương nhân vật hiện tại của bạn',
        placeholder:
          'VD: Nhân vật tự dựng Rigify muốn xài Mixamo, hoặc nhân vật tải sẵn/Hunyuan3D muốn gắn Mixamo nhưng bị lỗi vai và hông',
        defaultValue: 'Nhân vật tự model trong Blender gắn bộ xương Rigify (hoặc Meta-Rig tùy chỉnh) cần chạy animation từ Mixamo',
      },
      {
        key: 'cleanup_plugin_choice',
        label: 'Add-on Retarget miễn phí sử dụng',
        placeholder: 'VD: Mixamo Add-on for Blender / Rokoko Studio Live Free / Arp/Expy Kit',
        defaultValue: 'Mixamo Rig Control / Rokoko Retarget Free Add-on + Blender NLA Offset Correction',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lay animation tren mixamo bo vao blender bi xoan tay voi lun chan xuong dat", hãy nêu giả định hợp lý và tự giải thích nguyên nhân (`Rest Pose T-Pose vs A-Pose`, `Bone Roll lệch`, `In-Place Root Offset`) và xuất hướng dẫn xử lý từng bước miễn phí ngay không hỏi vòng vo.',
    constraints: [
      'NGUYÊN TẮC BẮT BUỘC VỀ TƯ THẾ GỐC (`REST POSE PARITY`): Nếu nhân vật của bạn dựng bằng A-Pose nhưng Mixamo mặc định chạy T-Pose, trước khi retarget PHẢI chỉnh cánh tay đối chiếu khớp góc hoặc bật Auto-Map Pose Correction — nếu không cánh tay sẽ đâm vào sườn khi hạ xuống!',
      'TRẢ QUYỀN KIỂM SOÁT VỀ `ROOT BONE` TRÊN SÀN (`Z=0`): Mixamo hay đẩy toàn bộ dịch chuyển chạy tới trước lên xương Hông (`mixamorig:Hips`) khiến game khó điều khiển va chạm. Phải chỉ rõ cách tách thành **In-Place** (hoặc chuyển trục XY từ Hips sang `Root_Bone` đặt ở `(0,0,0)`).',
      'BẮT BUỘC QUA LỚP SỬA BẰNG `NLA ADDITIVE OFFSET LAYER`: Mixamo thường làm vai hơi sụp hoặc bàn tay xuyên ngực nhân vật mặc giáp dày; không được sửa từng frame thủ công mà dùng 1 Layer Offset cộng thêm trong NLA Editor!',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Quy Trình Map Xương Chính Xác Từ Mixamo Sang {{retarget_rig_setup}} Dùng {{cleanup_plugin_choice}} (Hoàn Toàn Free).',
      'Cách Xử Lý 4 Lỗi Kinh Điển: Tay Xoắn 180° (Bone Roll), Vai Sụp Vào Giáp, Bàn Chân Lún Sàn & Chuyển Hips Move Sang Root Motion / In-Place.',
      'Kỹ Thuật Tạo **Additive Correction Layer** Trong Blender NLA Để Nới Rộng Cánh Tay (Tránh Xuyên Áo Giáp Vai To) Cho Tất Cả 20 Animation Chỉ Trong 2 Phút.',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Checklist Giảm Trọng Lượng File Khi Xuất (`Bake Visual Keying` + Tắt Không Xuất Xương Điều Khiển Control Bones Sang Game Engine).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test xuất thử sang `.glb` và kiểm tra xương Deform sạch sẽ (`DEF-*`), gót chân chạm đúng `Z = 0` trong idle và không xuất hiện cảnh tay gãy ngược khi vung rìu.',
  },
  {
    id: 'anim-cascadeur-free-physics-combat-motion',
    title: 'Diễn Hoạt Đòn Đánh Nặng Có Trọng Lượng Bằng Cascadeur Free → Blender / Engine',
    summary:
      'Công cụ miễn phí cực đỉnh cho Indie Dev (Cascadeur Free): tự động tính toán Trọng Tâm (Center of Mass), Quán Tính, Lực Bật Phản Ứng khiến cú vung búa nặng y như thật.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Cascadeur Physics-Assisted Combat Motion Workflow',
    authorRole: 'Senior Physics-Assisted Action Animator',
    roleFocus:
      'sử dụng Cascadeur phiên bản miễn phí kết hợp Blender để tạo các chuyển động chiến đấu có trọng lượng, quán tính và độ nảy vật lý chân thực',
    tags: [
      'cascadeur',
      'free-tools',
      'game-animation',
      'blender-free',
      'combat-combo',
    ],
    votes: 402,
    copies: 1250,
    variables: [
      {
        key: 'heavy_combat_move',
        label: 'Động tác chiến đấu cần độ nặng & vật lý thật',
        placeholder: 'VD: Đập đại búa từ trên không xuống vỡ đất, hoặc cú đá bay kèm ngã bật ngược khi bị đánh',
        defaultValue: 'Nhân vật nhảy lên bổ đại chùy hai tay xuống sàn kèm độ rung lún gối & cú hất văng khi dính đòn',
      },
      {
        key: 'roundtrip_pipeline',
        label: 'Luồng chuyển file giữa Blender và Cascadeur',
        placeholder: 'VD: Rig từ Blender FBX -> Auto-Rig Cascadeur -> Bake Physics -> FBX/GLB ngược về Blender hoặc thẳng Engine',
        defaultValue: 'Blender Deform FBX -> Cascadeur Quick Rig & AutoPhysics -> Export Back to Blender NLA Cleanup',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "animation nhay chem bi lo lung trong nhu khong co trong luong", hãy nêu giả định hợp lý và tự đề xuất workflow dùng tính năng **AutoPhysics + Ballistic Trajectory + AutoPosing** của Cascadeur Free theo luồng {{roundtrip_pipeline}} và xuất hướng dẫn ngay không hỏi vòng vo.',
    constraints: [
      'SỬ DỤNG ĐÚNG PHẠM VI BẢN MIỄN PHÍ CASCADEUR (FREE PLAN): Nhắc rõ giới hạn export / dung lượng hoặc mẹo sử dụng bản free hợp lệ cho học tập/indie (< giới hạn doanh thu theo license hiện hành) và xử lý clean FBX sang Blender.',
      'KHÔNG PHỤ THUỘC MÙ QUÁNG VÀO AI AUTOPOSING: Người làm game phải tự đặt ít nhất 4–5 **Key Poses Extreme** (vặn cột sống, nghiêng trọng tâm qua bàn chân trụ) trước khi bật nút `AutoPhysics` để vật lý tính ra phản ứng đỡ chân tự nhiên.',
      'SỬA ĐƯỜNG QUỸ ĐẠO NHẢY BẰNG BALLISTIC TRAJECTORY: Đảm bảo cung nhảy parabol đúng trọng lực Trái Đất (`g = 9.8m/s²`), không bị chậm lơ lửng giả ở đỉnh cú nhảy.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Quy Trình Chuẩn Bị Nhân Vật Từ Blender Sang Cascadeur ({{roundtrip_pipeline}}) Sao Cho Không Mất UV Hay Lệch Scale 100x.',
      'Các Bước Dựng Key Poses & Bật `AutoPhysics / Fulcrum Points` Để Tạo Độ Nặng Cho {{heavy_combat_move}}.',
      'Tinh Chỉnh Quỹ Đạo Nhảy `Ballistic Arc` & Tác Động Giảm Chấn Đầu Gối Khi Tiếp Đất (Landing Compression).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Quy Trình Mang Ngược Animation Vào Blender Để Gán Vũ Khí Rời, Thêm Secondary Weapon Vibrate & Xuất Sang Game Engine.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): bật thanh hiển thị **Center of Mass (CoM)** xanh lá trong Cascadeur đảm bảo khi nhân vật đứng trên 1 chân chuẩn bị giáng búa, hình chiếu CoM nằm gọn trên điểm đỡ bàn chân trụ.',
  },
  {
    id: 'anim-boss-telegraph-stagger-phase-transition',
    title: 'Bộ Animation Boss Chuẩn Game (Wind-Up Telegraph, Đòn Quét, Stagger Choáng, Chuyển Phase & Chết)',
    summary:
      'Thiết kế trạng thái chuyển động cho Boss ARPG/Soulsborne: giơ vũ khí lên ngưng 0.4s đủ cho người chơi phản ứng, quét đòn uy lực, bị đánh choáng khuỵu gối & gào chuyển Phase 2.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Studio',
    framework: 'Boss Combat Readability & Stagger State Animation',
    authorRole: 'Principal Boss Encounter Animator',
    roleFocus:
      'diễn hoạt trọn bộ hành động chiến đấu cho Boss (Telegraph Wind-Up, Cleave, Stagger Break, Phase Transition, Death) đảm bảo công bằng và kịch tính',
    tags: [
      'game-animation',
      'boss',
      'telegraph',
      'soulsborne',
      'diablo-4',
    ],
    votes: 419,
    copies: 1310,
    variables: [
      {
        key: 'boss_anatomy_weapon',
        label: 'Dáng Boss & vũ khí chính',
        placeholder: 'VD: Boss hiệp sĩ khổng lồ cao 4m dùng đại kiếm hai tay, hoặc Quái vật 4 tay vồ vập',
        defaultValue: 'Boss Hiệp sĩ Hắc Ám khổng lồ cao 4.5m cầm Đại Chùy/Đại Kiếm hai tay',
      },
      {
        key: 'boss_move_suite',
        label: 'Danh sách đòn & phản ứng trạng thái cần dựng',
        placeholder: 'VD: Overhead Smash có rặn gồng 0.6s, Sweep 180°, Stagger quỳ 2s, Phase 2 Roar & Death ngã gục',
        defaultValue: '5 Moves: Overhead Smash (Wind-Up Rõ), Horizontal Sweep, Stagger Break Loop, Phase-2 Power Roar & Dramatic Death',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam animation cho boss sao cho de ne va hoanh trang giong dark souls poe2", hãy nêu giả định hợp lý và tự lập thông số **Anticipation Hold Pause** (khựng ở đỉnh giơ vũ khí kèm run nhẹ bắp tay để báo tín hiệu sắp bổ xuống!) và xuất bộ specs diễn hoạt chi tiết ngay không hỏi vòng vo.',
    constraints: [
      'NGUYÊN TẮC CỐT LÕI TELEGRAPH BOSS (`HOLD & MICRO-VIBRATION`): Khác với đánh nhanh của Hero, Boss phải có đoạn **Hold tại đỉnh Wind-up (`0.35–0.65s`)** — cánh tay và đầu vũ khí dường như giữ hơi căng cứng (thêm rung vi mô tần số nhẹ trên mũi vũ khí) trước khi đập xuống cực nhanh trong `4 frames` để game thủ kịp thấy tín hiệu phản xạ!',
      'ĐỘ NẶNG CỦA BƯỚC CHÂN BOSS: Mỗi lần Boss dậm chân hoặc chùy chạm sàn, khung xương `Root/Ground` cần truyền tín hiệu Event **Camera Shake + Dust Ring Burst** khớp chính xác `0.00s` tại frame va chạm.',
      'TƯ THẾ STAGGER & PHASE TRANSITION RÕ RỆT: Khi vỡ thanh Stagger, đầu & thân gập sụp xuống thấp ngang tầm kiếm của Hero trong `2–3 giây` mời gọi người chơi lao vào kết liễu.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bảng Breakdown Chi Tiết Từng Clip Trong {{boss_move_suite}} (Thời Lượng Wind-up / Active / Recovery / Recovery Vulnerability) Cho {{boss_anatomy_weapon}}.',
      'Kỹ Thuật Tạo **Tension Hold + Heavy Slam Impact** (Biên Độ Cột Sống Ưỡn Ngược → Gập Sâu) Trong Blender.',
      'Thiết Kế Chuỗi **Phase 2 Transition** (Đấm Ngực / Cắm Kiếm Xuống Sàn / Ngửa Cổ Gào Kèm Sóng Gió Thổi Tạt Áo Choàng).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Danh Sách Animation Event Triggers Đồng Bộ Âm Thanh Gầm, Đèn Mắt Sáng, AoE Telegraph Và Hitbox Bật/Tắt.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): thử chơi làm Hero nhìn từ góc isometric hoặc 3rd-person đối mặt Boss ở 100% tốc độ thật để kiểm chứng đòn Overhead Smash cho người chơi cửa sổ phản ứng rõ >= `0.4s` không bị đánh úp bất công.',
  },
  {
    id: 'anim-2d-skeletal-puppet-godot-dragonbones',
    title: 'Diễn Hoạt Rối 2D Xương Mượt (Foot IK, Lưới Áo Tóc Deform & Đổi Tay) Bằng Godot Skeleton2D / DragonBones Free',
    summary:
      'Thay thế Spine Pro đắt đỏ bằng công cụ miễn phí 100% (**Godot Skeleton2D + Polygon2D** hoặc **DragonBones Free**): bẻ lưới áo choàng, khóa gót chân IK & xoay đầu 2.5D.',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Free 2D Skeletal Mesh Deformation & IK Pipeline',
    authorRole: 'Senior 2D Technical Rigging Artist',
    roleFocus:
      'dựng xương và diễn hoạt nhân vật rối 2D có lưới biến dạng vải/tóc và chân IK bằng công cụ miễn phí Godot Skeleton2D hoặc DragonBones',
    tags: [
      'game-animation',
      'spine',
      'godot',
      'free-tools',
      '2d-asset',
    ],
    votes: 381,
    copies: 1180,
    variables: [
      {
        key: 'rig_2d_character',
        label: 'Nhân vật 2D muốn lắp xương biến dạng',
        placeholder: 'VD: Nữ pháp sư mặc váy dài và tóc bay phong cách Hollow Knight / Salt & Sanctuary / DST',
        defaultValue: 'Nữ sát thủ / pháp sư 2D có áo choàng rủ, tóc dài & vũ khí cần đổi dáng bàn tay khi chiến đấu',
      },
      {
        key: 'free_2d_tool',
        label: 'Công cụ 2D Skeletal miễn phí lựa chọn',
        placeholder: 'VD: Godot 4 Native Polygon2D + Skeleton2D (Zero external tool!) hoặc DragonBones Free',
        defaultValue: 'Godot 4 Polygon2D + Skeleton2D + TwoBoneIK (100% Native Free) hoặc DragonBones Pro Free',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "khong co tien mua spine pro muon lam animation nhan vat 2d bang xuong va be luoi vai", hãy nêu giả định hợp lý và tự hướng dẫn quy trình miễn phí dùng **Godot 4 Polygon2D Mesh + Skeleton2D** (hoặc **Krita -> DragonBones**) có cả 2.5D Fake Head Turn và xuất ngay không hỏi vòng vo.',
    constraints: [
      'PHẢI DÙNG MESH DEFORMATION CHO VÁY/ÁO CHOÀNG/TÓC: Không gắn cả mảnh váy vào 1 xương xoay cứng như tấm gỗ — phải chia lưới `Internal Vertices` cho Polygon2D trong {{free_2d_tool}} và tô Weight Paint mượt qua `3–4` xương đuôi áo!',
      'CÀI ĐẶT CHÂN IK (`TWO-BONE IK` / TARGET PIN): Đặt 2 mục tiêu IK cho 2 bàn chân chạm sàn để khi nhân vật nhún người thở (Idle Breathing) hay co gối chuẩn bị nhảy, bàn chân dán chặt xuống đất không xuyên qua sàn.',
      'HỖ TRỢ ĐỔI TƯ THẾ BÀN TAY/MẶT (`REGION SWAP`): Cài đặt hệ đổi nhanh sprite bàn tay mở ↔ tay nắm kiếm hoặc mắt mở ↔ mắt nhắm ngay trong cây Animation.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Sơ Đồ Tách Lớp Photoshop/Krita Chuẩn Bị Cho Rối 2D (Chừa Joint Overlap + Hướng Khớp Thẳng Tư Thế Thư Giãn) Của {{rig_2d_character}}.',
      'Quy Trình Dựng Lưới Tam Giác (`Polygon2D UV & Internal Vertices`), Weight Paint Mềm Và Gắn Xương Cha-Con Trong {{free_2d_tool}}.',
      'Cách Tạo Ảo Giác **Fake 2.5D Xoay Đầu/Ngực** Trong Game 2D Chỉ Bằng Dịch Chuyển Tịnh Tiến Layer Mũi-Mắt-Tóc.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Thiết Lập `Spring Bone / Secondary Motion` Cho Tóc & Dải Lụa Tự Động Phấp Phới Khi Nhân Vật Chạy Nhảy.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test cúi thấp hông nhân vật xuống 30% và nhấc bước chân để xác nhận lưới váy không bị gấp xoắn tam giác đen và gót chân bám chặt mặt sàn.',
  },
  {
    id: 'anim-pixel-handdrawn-frame-timing-smear',
    title: 'Kỹ Thuật Nhịp Frame 2D/Pixel (Smear Frames, Squash-Stretch & Hit-Stop) Làm Đòn Đánh Siêu Bén',
    summary:
      'Vì sao game Dead Cells, Blasphemous, Katana Zero đánh sướng đến vậy dù ít frame: bí mật về Timing Bất Đều, Smear Frame xé bóng kiếm và 4–6 frames Hit-Stop.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: '2D Smear-Frame, Timing Asymmetry & Hit-Stop Craft',
    authorRole: 'Senior 2D Action & Pixel Animator',
    roleFocus:
      'tối ưu nhịp thời gian chuyển động, vẽ frame kéo vệt Smear và thiết kế phản hồi Hit-Stop giúp animation 2D/Pixel Art đánh cực bén với ít khung hình',
    tags: [
      'game-animation',
      'pixel-art',
      '2d-asset',
      'smear-frame',
      'libresprite',
    ],
    votes: 399,
    copies: 1240,
    variables: [
      {
        key: 'action_2d_subject',
        label: 'Động tác hành động 2D cần tăng uy lực',
        placeholder: 'VD: Cú chém nhanh Katana, Đấm móc ngược, Hoặc Lướt Dash để lại dư ảnh',
        defaultValue: 'Combo 2 nhát chém kiếm nhanh & Cú lướt Dash của hiệp sĩ Pixel/2D',
      },
      {
        key: 'frame_budget_2d',
        label: 'Ngân sách số lượng frame cho phép',
        placeholder: 'VD: Cả cú chém chỉ 5–7 frames nhưng cảm giác phải nhanh, nảy và rõ lực',
        defaultValue: '5–7 frames mỗi nhát chém (Vẽ trong LibreSprite / Pixelorama / Krita)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "ve animation 2d pixel danh nhau sao cho nhanh manh ma it ton frame", hãy nêu giả định hợp lý và tự phân bổ tỷ lệ frame bất đối xứng (2 frames Anticipation giữ lâu -> Đúng 1 frame Smear Arc kéo dài -> 2–3 frames Hold Recovery) và xuất trọn bộ hướng dẫn vẽ ngay không hỏi vòng vo.',
    constraints: [
      'KHÔNG BAO GIỜ ĐỂ MỌI FRAME CHẠY CÙNG MỘT THỜI LƯỢNG (`CONSTANT FRAME DURATION = BORING`): Trong {{frame_budget_2d}}, Frame Lấy Đà (`100–140ms`) chậm vừa đủ mắt đọc, Frame Chém Smear (`45–60ms`) cực lẹ, Frame Kết Thúc Hold (`110–150ms`) để đọng lực!',
      'DÙNG **SMEAR FRAME** THAY CHO 5 FRAME TRUNG GIAN: Ở đúng 1 khung hình vung kiếm tốc độ cao, kéo giãn lưỡi kiếm thành dải cung sáng cắt qua cả khung người (mờ cạnh đuôi bằng pixel đứt đoạn hoặc cọ sọc tốc độ) rồi biến mất gọn gàng ở frame kế tiếp.',
      'KẾT HỢP **HIT-STOP + MICRO WHITE FLASH + CAMERA KICK**: Code engine dừng animation đúng `50–80ms` ở frame chạm quái — hiệu ứng cảm giác đánh tăng gấp 3 lần không tốn thêm một nét vẽ nào!',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bảng Phân Bổ Thời Lượng Từng Khung (`Frame Duration in ms`) Cho {{action_2d_subject}} Với Chỉ {{frame_budget_2d}}.',
      'Hướng Dẫn Vẽ 3 Dạng **Smear Frames** Kinh Điển (Arc Blade Smear, Multiple-Blade Echo & Speed-Line Stretch) Trong LibreSprite / Krita.',
      'Kỹ Thuật Áp Dụng `Squash & Stretch` Bảo Toàn Thể Tích (Ép Lùn 15% Phải Phình Ngang 15%) Khi Nhảy & Đáp Đất.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Công Thức Lập Trình `Hit-Stop` + `Single-Frame Screen Shake` Đồng Bộ Với Frame Va Chạm Trong Godot / Unity.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): xem tua lại ở 100% tốc độ bình thường để đảm bảo 1-frame Smear không bị kéo dài quá `70ms` khiến mắt nhìn nhầm thành cái quạt lớn bị méo.',
  },
  {
    id: 'anim-hit-react-knockback-additive-upperbody',
    title: 'Hệ Thống Hit-React 4 Hướng, Knockback & Blend Chạy-Vừa-Chém/Bắn (Upper-Body Layered Blend)',
    summary:
      'Giải quyết vấn đề game thực chiến: làm sao để nhân vật vừa chạy né vừa bắn cung/ném phép cùng lúc, và quái bị đánh từ trái/phải/trước đều giật người đúng hướng.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Upper-Body Layered Blend & Additive Hit-Reaction',
    authorRole: 'Principal Gameplay Animation Programmer/Artist',
    roleFocus:
      'thiết kế cây Animation State Machine và quy trình blend nửa thân trên (Upper-Body Layer) cùng Additive Hit-React đa hướng cho game hành động',
    tags: [
      'game-animation',
      'blender-free',
      'hit-react',
      'state-machine',
      'godot',
    ],
    votes: 377,
    copies: 1160,
    variables: [
      {
        key: 'layered_combat_need',
        label: 'Tình huống vừa di chuyển vừa chiến đấu cần làm',
        placeholder: 'VD: Vừa chạy 8 hướng vừa bắn cung/giơ khiên hoặc thi triển phép phép tức thời',
        defaultValue: 'Vừa chạy 8 hướng vừa giơ khiên / chém nhanh / bắn phép ở thân trên + Quái giật người đúng hướng đòn đánh',
      },
      {
        key: 'target_anim_tree',
        label: 'Engine triển khai Animation Tree / Mask',
        placeholder: 'VD: Godot 4 AnimationTree BoneMask, Unity Animator Avatar Mask, UE5 Layered Blend Per Bone',
        defaultValue: 'Godot 4 AnimationTree (`Filter BoneMask`) / Unity `AvatarMask` / UE5 `Layered Blend Per Bone`',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam sao de nhan vat vua chay vua danh va quai bi danh giat dung huong", hãy nêu giả định hợp lý và tự hướng dẫn quy trình chia **Bone Mask từ xương `Spine_01` trở lên** + **Additive Hit-Reaction Pose (chỉ 8–12 frames giật vai/đầu cực ngắn)** không ngắt animation chạy của quái , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'CHỌN ĐÚNG XƯƠNG CHIA TÁCH (`SPINE_01 / LOWER CHEST CUTOFF`): Khi vừa chạy vừa bắn/đỡ khiên, tuyệt đối không chia mask ngay từ `Hips` (sẽ làm chân chạy bị khóa cứng đơ); chia từ đốt sống ngực `Spine_01` trở lên để hông & chân chạy tự do theo hướng di chuyển!',
      'DÙNG **ADDITIVE ANIMATION LAYER** CHO HIT-REACT TRÊN QUÁI THƯỜNG: Khi quái bị bắn liên thanh 5 phát/giây, nếu liên tục reset về đầu clip `Hit_Fullbody`, quái sẽ đứng đơ giật lag mãi không di chuyển được! Chuyển sang **Additive 4-Way Hit Flinch** cộng trực tiếp lực giật vào vai và đầu ngay khi quái đang bước đi.',
      'CHỐNG XOẮN VẶN THÂN TRÊN KHI CHẠY LÙI BẮN TỚI: Dùng Aim Offset / Procedural Spine Twist nhẹ nếu nhân vật chạy sang ngang mà phải quay mặt nhìn mục tiêu.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Sơ Đồ Tách Lớp Xương & Tạo Mask Chính Xác Trong {{target_anim_tree}} Cho {{layered_combat_need}}.',
      'Quy Trình Diễn Hoạt Bộ 4 Clip **Additive Hit-Flinch** (`Hit_Front`, `Hit_Back`, `Hit_Left`, `Hit_Right`) Ngắn `8–12f` Trong Blender Để Cộng Lên Mọi Trạng Thái Khác.',
      'Thiết Kế **Heavy Knockback & Knockdown Get-Up Loop** (Khi Đòn Nặng Đánh Ngã Văng Quái Thật Sự).',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Checklist Tinh Chỉnh Blend-In/Blend-Out (`0.08s–0.15s`) Tránh Gãy Xương Khi Chuyển Trạng Thái Nhanh Trong Combat.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test chạy vòng tròn liên tục trong khi bấm phím bắn phép/vung kiếm tốc độ cao để xác nhận chân không trượt và vai xoay tự nhiên khớp hướng tấn công.',
  },
  {
    id: 'anim-blender-camera-shake-skill-cinematic-cut',
    title: 'Diễn Hoạt Camera Chiêu Cuối (Ultimate Skill Cutscene), Trauma Shake & Zoom Cảm Xúc Trong Blender',
    summary:
      'Biến chiêu cuối (Ultimate) hoặc màn xuất hiện Boss trở nên mãn nhãn đẳng cấp game AAA: dựng Camera Rig lắc theo tần số Trauma, góc máy thấp ngước anh hùng & chuyển mượt về camera chơi.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Game Camera Rig, Trauma Shake & Ultimate Framing',
    authorRole: 'Senior Cinematics & Gameplay Camera Designer',
    roleFocus:
      'thiết kế chuyển động camera điện ảnh cho chiêu cuối, màn xuất hiện Boss và hệ thống rung chấn Trauma Shake mượt mà',
    tags: [
      'game-animation',
      'blender-free',
      'camera',
      'skill-vfx',
      'boss',
    ],
    votes: 341,
    copies: 990,
    variables: [
      {
        key: 'cinematic_moment',
        label: 'Khoảnh khắc muốn dựng camera điện ảnh',
        placeholder: 'VD: Chiêu Ultimate của Hero bay chém nứt đất, hoặc Intro Boss bước ra khỏi sương mù',
        defaultValue: 'Chiêu Ultimate chém vầng trăng khuyết & Màn Boss Intro bước từ bóng tối ra gầm vang (3 giây)',
      },
      {
        key: 'camera_transition_rule',
        label: 'Cách chuyển về camera điều khiển chính',
        placeholder: 'VD: Blend trả mượt trong 0.4s về lại góc Isometric/3rd-Person ngay sau đòn kết thúc',
        defaultValue: 'Blend trả mượt trong 0.35s về góc Isometric / Third-Person (hỗ trợ skip bằng 1 nút bấm)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "muon lam camera quay dep khi tung tuyet chieu hoac boss ra san", hãy nêu giả định hợp lý và tự thiết lập công thức **Squirrel Eiserloh Trauma-Squared Shake (`shake = trauma^2`)**, góc máy Dutch Tilt / Low-Angle Heroic FOV Whip và quy trình export Camera Curve từ Blender ngay không hỏi vòng vo.',
    constraints: [
      'CHỐNG RUNG LẮC GÂY CHÓNG MẶT (`NO UNCONTROLLED SIN-WAVE SHAKE`): Rung camera chuyên nghiệp dùng **Perlin Noise Smooth Rotational Pitch/Yaw/Roll** (giảm dịch chuyển vị trí X/Y, ưu tiên xoay góc nhỏ `0.5°–2.5°` nhân với `trauma²`) để rung mạnh ở frame va chạm và tắt êm mượt tuyệt đối!',
      'BẢO ĐẢM KẾT NỐI KHÔNG CẮT CỤT VỀ GAMEPLAY ({{camera_transition_rule}}): Frame cuối của camera chiêu cuối hoặc Boss Intro phải tiến dần về góc và FOV tương đồng với gameplay camera để khi chuyển giao người chơi không bị mất phương hướng.',
      'TRÁNH LẤP NHÂN VẬT BẰNG TƯỜNG HAY CỘT: Dựng khối tường che thử trong Blender hoặc bật Camera SpringArm Collision Check ngay trong cảnh test.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Storyboard & Bảng Keyframe Camera (FOV Whip `35° -> 55° -> 40°`, Dutch Angle Tilt & Slow-Mo Framing) Cho {{cinematic_moment}}.',
      'Setup Camera Rig + Focus Target Empty Trong Blender Cho Phép Artist Diễn Hoạt Song Song Camera Với Chiêu Thức Nhân Vật.',
      'Code **Trauma-Squared Camera Shake** + Rule Chuyển Tiếp {{camera_transition_rule}} Trong Engine (Godot/Unity/UE5).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Bảng Kiểm An Toàn Trải Nghiệm Người Chơi (Tuỳ Chọn Giảm Rung Màn Hình Trong Settings Accessibility & Nút Skip Boss Intro).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test bật chiêu cuối ngay sát tường góc hẹp xem camera có đâm xuyên ra ngoài bản đồ nhìn thấy hư không hoặc bị cột nhà che mất nhân vật hay không.',
  },

  // =========================================================================
  // CHARACTER PRODUCTION DEEP DIVE (5 Prompts)
  // =========================================================================
  {
    id: 'char-isometric-arpg-readability-silhouette-proportions',
    title: 'Tỷ Lệ Nhân Vật & Đọc Dáng Isometric/Top-Down (Vibe Diablo / PoE 2 / Hades / League)',
    summary:
      'Tại sao tự model nhân vật 3D theo tỷ lệ người thật 1:1 đưa vào game góc nhìn trên cao nhìn lại bị gầy, đầu nhỏ xíu và tay chân dính cục? Đây là bộ công thức chỉnh tỷ lệ studio.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Isometric Proportion Exaggeration & Contrast Matrix',
    authorRole: 'Lead Isometric Character Art Director',
    roleFocus:
      'tối ưu tỷ lệ giải phẫu, độ lớn trang bị và phân tầng giá trị màu sắc cho nhân vật nhìn từ camera Isometric hoặc Top-Down',
    tags: [
      'character-asset',
      'isometric',
      'diablo-4',
      'poe-2',
      'hades-style',
    ],
    votes: 439,
    copies: 1390,
    variables: [
      {
        key: 'camera_view_angle',
        label: 'Góc nhìn & khoảng cách camera thực tế của game',
        placeholder: 'VD: Top-Down 60° khoảng cách 14m (kiểu LoL/Hades) hoặc Isometric 48° khoảng cách 11m (Diablo/PoE2)',
        defaultValue: 'Isometric ARPG 48°–55° ở khoảng cách zoom tiêu chuẩn (~12m, nhân vật chiếm ~13% chiều cao màn hình)',
      },
      {
        key: 'character_archetype_style',
        label: 'Nhân vật & phong cách đồ họa',
        placeholder: 'VD: Pháp sư áo choàng Dark Fantasy, hoặc Đấu sĩ Stylized',
        defaultValue: 'Chiến binh & Pháp sư Dark Fantasy cần phân biệt rõ ngay giữa bầy 20 quái vật',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "model nhan vat dua vao game nhin tu tren xuong bi be ti va roi mat", hãy nêu giả định hợp lý và tự lập bản quy đổi **Top-Down Proportion Multipliers** (Đầu & Cầu Vai +15–25%, Cẳng tay & Bàn tay +20%, Đùi & Bàn chân gọn vừa, Top-Down Brightness Gradient) và xuất quy chuẩn ngay không hỏi vòng vo.',
    constraints: [
      'QUY LUẬT PHÓNG ĐẠI PHẦN TRÊN (`HERO TOP-HEAVY EXAGGERATION`): Từ góc {{camera_view_angle}}, bàn chân luôn bé và ở xa/tối hơn còn Đầu, Mũ, Vai Giáp và Vũ khí nằm gần camera nhất! Bắt buộc tăng kích thước Đầu/Vai/Bàn Tay/Vũ Khí thêm `15–30%` so với tỉ lệ nhân trắc học thực tế.',
      'PHÂN BỔ ĐỘ SÁNG TỪ CHÂN LÊN ĐẦU (`VERTICAL VALUE GRADIENT`): Chân/Ủng phải tối sẫm hòa vào mặt đất (`Value 15–30%`) để nhân vật bám đất chắc; Sáng dần lên Thắt lưng (`45%`) và Sáng rõ nhất ở Ngực-Vai-Mặt-Vũ Khí (`65–90%`)!',
      'CHỪA KHOẢNG THỞ GIỮA TAY VÀ THÂN (`NEGATIVE SPACE ARM GAP`): Tạo tư thế Idle hơi dạng khom tay mở rộng khỏi eo để bóng silhouette không dính thành một khối vuông khó phân biệt cánh tay đang chém.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bảng Thông Số Nhân Tỉ Lệ Cơ Thể (`Shoulder`, `Head`, `Hands`, `Weapon Scale`, `Feet Taper`) Chuẩn {{camera_view_angle}} Cho {{character_archetype_style}}.',
      'Quy Trình Kéo Nắn Nhanh Tỉ Lệ Trong Blender (`Lattice Modifier` + `Sculpt Grab`) Trên Bất Kỳ Mesh Người Hoặc AI Mesh Nào Trong 5 Phút.',
      'Công Thức Sơn / Shader **Top-Down Value Gradient & Grounding Shadow Anchor** Để Nhân Vật Tự Nổi Bật Giữa Bầy Quái.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Test Kiểm Định "Squint & 12-Meter Camera Screenshot Check" Trong Blender Viewport Trước Khi Rig Và Animation.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): phóng camera Blender ra đúng khoảng cách 12m góc `50°`, đặt cạnh 5 block quái màu xám — nếu nhìn lướt `0.5 giây` biết ngay nhân vật đang nhìn hướng nào và cầm vũ khí gì thì đạt.',
  },
  {
    id: 'char-ai-concept-to-modular-3d-hero-workflow',
    title: 'Pipeline Solo Complete Hero: Concept AI → Hunyuan3D/Sculpt → Retopo → Rig → 10 Animation Chiến Đấu',
    summary:
      'Bản đồ thực chiến A-to-Z làm ra MỘT nhân vật Hero game 3D hoàn chỉnh chạy được mượt trong engine chỉ với toàn bộ công cụ miễn phí (AI + Blender + Mixamo/Cascadeur).',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'End-to-End Zero-Cost Solo Hero Production Pipeline',
    authorRole: 'Principal Indie Character Technical Director',
    roleFocus:
      'tổng hợp quy trình toàn diện từ concept AI đến nhân vật 3D sạch lưới, có trang bị tháo lắp và 10 animation chiến đấu bằng 100% công cụ miễn phí',
    tags: [
      'character-asset',
      'free-tools',
      'hunyuan3d',
      'blender-free',
      'mixamo',
    ],
    votes: 495,
    copies: 1680,
    featured: true,
    variables: [
      {
        key: 'hero_project_spec',
        label: 'Nhân vật Hero mục tiêu & tựa game tham chiếu vibe',
        placeholder:
          'VD: Kỵ sĩ hắc ám cầm kiếm gãy vibe Dark Souls / PoE2 dùng cho game hành động Unity/Godot',
        defaultValue: 'Thợ săn quỷ mặc áo choàng & giáp vai cầm kiếm runes (Vibe Diablo IV / PoE 2) cho Godot 4 / Unity',
      },
      {
        key: 'solo_time_budget',
        label: 'Quỹ thời gian & ngân sách tam giác',
        placeholder: 'VD: Hoàn thiện trong 5–7 buổi tối (~15 giờ), nhân vật ~12,000 tris + 10 animations',
        defaultValue: '5 Giai đoạn (~12–16 giờ làm thật), Hero 12k–15k tris, 1–2 Texture Set 2K + 10 Animations NLA',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "muon tu lam 1 nhan vat game tu dau den cuoi bang blender va ai free nhung khong biet thu tu cac buoc", hãy nêu giả định hợp lý và tự đóng vai tổng công trình sư trải ra đúng **5 Phase khép kín theo {{solo_time_budget}}**, chỉ rõ mỗi bước dùng công cụ gì miễn phí và tránh lỗi chết người ở đâu , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'KHÔNG NHẢY CÓC SAI THỨ TỰ PIPELINE: Bắt buộc tuân thủ thứ tự sắt: `(1) Concept AI + Krita Fix Tỉ Lệ -> (2) AI 3D Base / Blockout -> (3) Clean Quad Retopology + UV Seams + Cycles Bake -> (4) Rigify/Mixamo Weight Paint & Data Transfer Giáp -> (5) 10 NLA Animations & Engine Lookdev Test`. Cấm rig hay skin trên mesh chưa clean topo!',
      'CHỈ SỬ DỤNG 100% TOOL MIỄN PHÍ: Flux/ComfyUI (2D Concept) + Krita + Hunyuan3D 2.0/TRELLIS + Blender 4.x + Mixamo/Cascadeur Free + Godot/Unity.',
      'TRÁNH LÀM ĐẦU TỦ QUÁ LÂU VÀO CHI TIẾT VÔ HÌNH: Tập trung 80% thời gian vào Silhouette, Khớp Vai/Hông biến dạng đẹp và 3 đòn đánh cực chất thay vì tạc từng lỗ chân lông dưới đế giày.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bản Đồ Lộ Trình 5 Giai Đoạn Chi Tiết Theo {{solo_time_budget}} Cho {{hero_project_spec}} (Rõ Input → Tool → Output Của Từng Bước).',
      'Checklist Các Bẫy Chết Người Cần Tránh Giữa Các Bước (Quên Apply Scale Trước Khi Rig, Weight Paint Lỗi Vùng Nách, UV Trùng Khi Tách Áo Choàng, Sai Hướng Trục Xuất GLB/FBX).',
      'Danh Sách 10 Animation Cốt Lõi Nhất Đủ Tạo Demo Chiến Đấu Hoàn Chỉnh (Idle, Walk, Run, Dodge, 3-Hit Combo, Hit-React, Cast Skill, Death).',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Hướng Dẫn Nghiệm Thu Toàn Bộ Nhân Vật Trong Lookdev & Playground Test Của Engine Đích.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng nhân vật hoàn thiện cuối cùng không vượt quá `15k tris`, `<= 2 Material Slots`, không xuyên thịt qua giáp khi thực hiện trọn vẹn 10 animation.',
  },
  {
    id: 'char-enemy-mob-family-recolor-silhouette-variants',
    title: 'Đẻ Nhanh 5 Biến Thể Quái Vật (Lính Thường, Cung Thủ, Cảm Tử, Tinh Anh, Thủ Lĩnh) Từ 1 Gốc Rig',
    summary:
      'Tối ưu năng suất indie team 1 người: từ 1 khung xương & bộ mesh gốc trong Blender, dùng 3 kỹ thuật tái sử dụng (Swap Đầu/Vũ Khí + Scale Lattice + Palette Mask) đẻ ra cả gia tộc quái vật.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'Mob Family Modular Re-Use & Silhouette Variant System',
    authorRole: 'Senior Creature Production Technical Artist',
    roleFocus:
      'thiết kế họ quái vật đa dạng vai trò chiến đấu bằng cách tái sử dụng 70% bộ xương, lưới và animation từ một nguyên mẫu trong Blender',
    tags: [
      'character-asset',
      'blender-free',
      'modular-armor',
      'rigging',
      'arpg',
    ],
    votes: 362,
    copies: 1090,
    variables: [
      {
        key: 'mob_family_theme',
        label: 'Chủng tộc / Gia tộc quái vật muốn nhân bản',
        placeholder: 'VD: Tộc Bộ Xương Hầm Mộ, hoặc Tộc Yêu Tinh Đầm Lầy, hoặc Tín Đồ Bị Tha Hóa',
        defaultValue: 'Tộc Tín Đồ Bị Nguyền (Cultists) gồm 5 vai trò: Xáp lá cà, Bắn phép/Nỏ, Nổ cảm tử, Tinh Anh giáp nặng, Tướng chỉ huy',
      },
      {
        key: 'variant_budget_goal',
        label: 'Mục tiêu tiết kiệm thời gian & VRAM',
        placeholder: 'VD: Dùng chung 1 Skeleton + 70% Animations + 1 Material Mask Texture',
        defaultValue: 'Dùng chung 1 Skeleton gốc + Tái sử dụng 75% Animation Locomotion + 1 Shader Hue/Emissive Variant Mask',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam sao de tao nhieu loai quai khac nhau ma khong phai model rig lai tu dau", hãy nêu giả định hợp lý và tự thiết lập **5-Archetype Visual Rule** (Đổi Silhouette Lớn Bằng Mũ/Vai/Vũ Khí + Bóp Tỉ Lệ Gù/To + Đổi Tông Màu Máu/Độc/Lửa Qua Color Mask) và xuất ngay không hỏi vòng vo.',
    constraints: [
      'NGUYÊN TẮC CẤM "RECOLOR LƯỜI BIẾNG": Chỉ đổi từ màu xanh sang màu đỏ là chưa đủ — người chơi cần nhận ra vai trò quái (Cung thủ vs Nổ cảm tử vs Tinh anh) ngay lập tức dù bị mù màu! Mỗi biến thể BẮT BUỘC khác ít nhất 2 điểm Silhouette lớn: (1) Tư thế / Tỉ lệ khung người (`Lattice Scale Vai/Bụng`) và (2) Phụ kiện trên lưng/đầu/vũ khí.',
      'KHÔNG ĐỔI TỈ LỆ XƯƠNG CỘT SỐNG GỐC LÀM GÃY ANIMATION: Dùng xương Scale cục bộ hoặc `Mesh Variant + NLA Posture Offset` (làm con gù lưng, con ưỡn ngực) thay vì thay đổi cấu trúc Hierarchy xương.',
      'NHÂN BẢN BỘ MÀU BẰNG `ID MASK + SHADER GRADIENT SWAP`: Dùng chung 1 Texture Albedo + 1 R-G-B Mask (vùng áo choàng, vùng da, vùng phát sáng) để chỉnh trong Engine thành hàng chục bộ màu khác nhau tốn 0KB VRAM.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bảng Thiết Kế Phân Biệt Hình Dáng & Vũ Khí Cho Cả 5 Archetypes Trong {{mob_family_theme}}.',
      'Quy Trình Dựng Thân Gốc + Gắn 5 Bộ Phụ Kiện Đầu/Vai/Lưng Khác Nhau Trên Cùng 1 Rig Trong Blender Để Đạt {{variant_budget_goal}}.',
      'Shader **RGB Color-Mask Tint** Cho Phép Engine Sinh Biến Thể Quái Độc (Xanh) / Quái Lửa (Đỏ) / Quái Băng (Lam) Chỉ Với 1 Material.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cách Dùng `Blender NLA Additive Track` Để Tạo Dáng Đi Khác Biệt (Đi Khập Khiễng vs Chạy Khom vs Bước Hiên Ngang) Từ Cùng 1 Walk Cycle.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): xếp cả 5 biến thể quái đứng cạnh nhau trong cảnh tối camera isometric — kiểm tra cả hình dáng bóng đen (`Silhouette Only`) xem mắt thường gọi tên đúng ngay từng loại quái.',
  },
  {
    id: 'char-hair-fur-cloth-lowpoly-cards-blender',
    title: 'Làm Tóc, Lông Thú & Vải Rách Low-Poly Siêu Đẹp Dưới 3,000 Tris Bằng Alpha Hair Cards Blender',
    summary:
      'Tránh lỗi làm tóc nhân vật game nặng hàng trăm ngàn tam giác từ Blender Particle/Sculpt: hướng dẫn dựng Hair Cards uốn Curve mượt mà, bake texture sợi tóc & alpha sắc nét.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Game-Ready Alpha Hair Cards & Fur Shells Pipeline',
    authorRole: 'Senior Character Groom & Technical Artist',
    roleFocus:
      'dựng tóc, râu, lông thú và vải tơi tả cho nhân vật game nhẹ tối đa bằng kỹ thuật Alpha Hair Cards và Fur Shells trong Blender',
    tags: [
      'character-asset',
      'hair-curves',
      'blender-free',
      'alpha-cards',
      'optimization',
    ],
    votes: 366,
    copies: 1110,
    variables: [
      {
        key: 'groom_target',
        label: 'Kiểu tóc, lông thú hoặc tua vải cần làm',
        placeholder:
          'VD: Tóc dài xõa rối thợ săn, Bộ lông sói quàng vai áo giáp, hoặc Vạt áo rách tả tơi',
        defaultValue: 'Tóc dài buộc nửa của nữ chiến binh & Cổ áo lông sói trên vai áo giáp Dark Fantasy',
      },
      {
        key: 'card_poly_and_alpha_spec',
        label: 'Ngân sách tam giác tóc & kiểu hiển thị Alpha Engine',
        placeholder: 'VD: <= 2,800 tris, Texture tóc 1024px, Alpha Hash/Scissor chống lỗi xếp thứ tự trong suốt',
        defaultValue: '<= 2,800 tris cho tóc & lông vai, dùng Alpha Scissor / Dithered Alpha Hash để không bị lỗi Sorting',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam toc va long thu cho nhan vat game trong blender ma khong bi nang", hãy nêu giả định hợp lý và tự hướng dẫn quy trình 2 bước miễn phí: **(1) Render Bake Hair Strips từ Blender Particle/GeoNodes -> (2) Xếp Hair Cards bằng Bezier Curve/Profile** rồi giải quyết triệt để lỗi Alpha Sorting , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'CẤM XÀI `ALPHA BLEND` MỀM ĐƠN THUẦN CHO TÓC NHIỀU LỚP TRONG GAME ENGINE (`TRANSPARENCY SORTING BUG`): Khi các lớp tóc chồng lên nhau dùng Alpha Blend truyền thống, lớp tóc phía sau gáy thường nhảy vọt hiện đè lên mặt! BẮT BUỘC dùng **Alpha Scissor / Alpha Test (Clip > 0.35)** kết hợp **Dithered Alpha Hashing (`Alpha Hashed`)**!',
      'XẾP TẦNG 3 LỚP ĐỂ TÓC KHÔNG BỊ HÓI KHI NHÌN TỪ TRÊN XUỐNG: Lớp 1 (`Scalp Cap` bọc sát da đầu sơn màu nền tóc + AO), Lớp 2 (`Large Clumps` các dải card bản to che khối chính), Lớp 3 (`Flyaway Strands` vài sợi mảnh bay rìa tạo sinh khí).',
      'TẤT CẢ HAIR CARDS CHIA CHUNG 1 TEXTURE ATLAS: Vẽ/Bake 5 biến thể dải tóc (dày, vừa, thưa, bết, đuôi nhọn) nằm gọn trên cùng 1 tấm `1024px` (Alpha + Normal + Flow/Tangent Map + Root-to-Tip Ambient Occlusion Gradient).',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Quy Trình Bake Texture Tóc 5 Lọn Đa Dạng Bằng **Blender Hair Curves + Orthographic Camera** (Xuất Đủ Alpha, Normal, Depth AO, Specular Flow).',
      'Kỹ Thuật Xếp Đặt Hair Cards Siêu Nhanh Trong Blender (`Path Curve + Taper Profile` Có Sẵn UV Trải Thẳng 0..1) Cho {{groom_target}}.',
      'Hướng Dẫn Tạo Vải Rách & Cổ Áo Lông Vai Dưới Ngưỡng {{card_poly_and_alpha_spec}} Kèm Cách Chuyển Custom Normals Từ Khối Cầu Để Tóc Óng Mượt Không Lộ Cạnh Tấm Card.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cách Khắc Phục Lỗi `Alpha Transparency Sorting` Khi Đưa Sang Godot / Unity / Unreal Và Setup Chuyển Động Rung Nhẹ Cho Phần Đuôi Tóc.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): xoay nhân vật dưới góc camera isometric nhìn từ đỉnh đầu xuống và nhìn nghiêng ngược sáng để kiểm chứng không thấy da đầu trọc hói và các lớp tóc sau không nhảy đè lên lớp trước.',
  },
  {
    id: 'char-boss-weakpoint-armor-break-visual-states',
    title: 'Boss Có Điểm Yếu Phát Sáng & Vỡ Giáp/Gãy Sừng Theo Giai Đoạn (Modular Part Destruction System)',
    summary:
      'Tạo cảm giác chiến đấu tương tác sướng tay như Monster Hunter / Dark Souls: chém gãy khiên, phá giáp ngực để lộ lõi tim yếu phát sáng & kích hoạt vết nứt Phase 2.',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'Destructible Boss Weakpoint & Multi-State Mesh/Shader',
    authorRole: 'Principal Boss Technical & Lookdev Artist',
    roleFocus:
      'thiết kế cơ chế vỡ giáp, gãy sừng và lộ điểm yếu phát sáng theo giai đoạn máu của Boss kết hợp modular mesh và shader mask',
    tags: [
      'character-asset',
      'boss',
      'destructible',
      'shader',
      'blender-free',
    ],
    votes: 385,
    copies: 1200,
    variables: [
      {
        key: 'boss_breakable_parts',
        label: 'Các bộ phận Boss có thể đánh vỡ & điểm yếu',
        placeholder: 'VD: Phá vỡ chiếc khiên sắt khổng lồ, chém gãy 1 bên sừng, vỡ giáp ngực lộ tim quỷ phát sáng',
        defaultValue: 'Giáp vai trái, Khiên tay trái, Sừng bên phải (rớt ra chiến trường) & Lõi ngực nứt vỡ lộ tim lửa đỏ',
      },
      {
        key: 'destruction_visual_method',
        label: 'Cách chuyển trạng thái khi bị đánh gãy',
        placeholder: 'VD: Tắt sub-mesh nguyên vẹn -> Spawn mảnh vỡ vật lý bay văng -> Bật vết nứt Emissive trên thân dưới',
        defaultValue: 'Toggle Modular Sub-Mesh + Spawn mảnh RigidBody văng ra + Shader Damage/Emissive Mask ở vùng thịt bị lộ',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam boss bi danh vo giap gay sung lo diem yeu khi danh", hãy nêu giả định hợp lý và tự lập kiến trúc **Layered Armor over Complete Sub-Body** (tạo sẵn lớp thân thịt hoàn chỉnh dưới giáp để khi mảnh giáp rớt đi không bị rỗng ruột!) và xuất chi tiết pipeline Blender + Engine ngay không hỏi vòng vo.',
    constraints: [
      'KHÔNG ĐỂ LỖ THỦNG RỖNG RUỘT KHI GIÁP VỠ: Sai lầm hay gặp là xóa phần ngực bên dưới để tối ưu polygon, rồi khi giáp vỡ ra lại thấy xuyên thấu nhìn ra sau lưng Boss! Bắt buộc giữ lưới phần thân/tim/gốc sừng gãy hoàn chỉnh nằm sẵn phía dưới các mảnh {{boss_breakable_parts}}.',
      'THAY ĐỔI TÍN HIỆU SHADER RÕ RÀNG TỪ XA: Trước khi vỡ hoàn toàn (`HP Bộ Phận < 30%`), cho vết nứt trên giáp sáng rực dần lên hoặc tóe khói để báo hiệu sắp phá được; ngay lúc vỡ tung, tắt sub-mesh giáp và phun nổ kèm spawn mảnh vỡ nặng rơi lăn xuống đất!',
      'GẮN CHUNG TRÊN 1 RIG SKELETON: Mọi mảnh giáp phá vỡ vẫn phải skin/weight paint vào đúng xương của Boss (hoặc Parent thẳng vào Socket Bone nếu là sừng/mảnh cứng không uốn cong).',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Quy Trình Dựng Lưới Hai Lớp (`Inner Scorched/Broken Core` + `Outer Breakable Armor Shells`) Trong Blender Cho {{boss_breakable_parts}}.',
      'Cấu Trúc Đặt Tên Mesh (`Part_Horn_R_Intact`, `Part_Horn_R_Broken_Stump`, `Part_Horn_R_Debris`) & Đặt Pivot Rơi Cho {{destruction_visual_method}}.',
      'Shader **Boss Damage Accumulation Mask** (Chuyển Sắc Tối Cháy, Mạng Vết Máu/Nứt Sáng Theo Mức Độ Hỏng Của Từng Vùng Vertex Color / UV Channel).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Logic Tương Tác Gameplay Ngắn Gọn: Phá Giáp -> Hit-Stop Lớn + Khựng Stagger -> Nhân Hệ Số Sát Thương Điểm Yếu Khi Đánh Vào Tim Lộ Thiên.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test tắt từng mảnh giáp & sừng trên bộ xương đang chạy animation đánh mạnh trong Blender để xác nhận không có lỗ thủng UV đen hay khoảng trống rỗng bên trong cơ thể Boss.',
  },
];

export const GAME_VFX_ANIM_CHAR_PACK: PromptItem[] = buildDomainPack(
  GAME_VFX_ANIM_CHAR_SPECS
);
