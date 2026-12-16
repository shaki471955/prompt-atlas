import type { PromptItem } from '../../types/prompt';
import { buildDomainPack, type DomainPromptSpec } from './packBuilder';

const GAME_ASSET_AI_FREE_SPECS: readonly DomainPromptSpec[] = [
  {
    id: 'free-ai-3d-concept-to-hunyuan-trellis-blender',
    title: 'Pipeline Concept Ảnh AI → Hunyuan3D 2.0 / TRELLIS.2 → Blender Game-Ready GLB (100% Free)',
    summary:
      'Biến 1 ý tưởng sơ sài thành asset 3D game-ready miễn phí hoàn toàn bằng Flux/ComfyUI → Hunyuan3D 2.0/2.1 hoặc TRELLIS.2 → Blender retopo, bake PBR và xuất GLB/FBX.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'AI-to-Open3D Game Asset Pipeline (Zero-Budget)',
    authorRole: 'Senior 3D Pipeline Technical Artist',
    roleFocus:
      'thiết kế quy trình khép kín tạo 3D Game Asset từ ảnh AI bằng bộ công cụ mã nguồn mở miễn phí (ComfyUI + Hunyuan3D / TRELLIS.2 + Blender)',
    tags: [
      'free-tools',
      'hunyuan3d',
      'trellis',
      'comfyui',
      'blender-free',
    ],
    votes: 492,
    copies: 1640,
    featured: true,
    variables: [
      {
        key: 'asset_brief',
        label: 'Mô tả asset 3D cần tạo',
        placeholder:
          'VD: Rương kho báu Gothic bọc sắt gỉ có đầu lâu đồng, hoặc tượng đá bị rêu phủ trong hầm ngục',
        defaultValue:
          'Lư hương chiến trận Gothic bằng đồng xỉn và xương thú cho game ARPG isometric',
      },
      {
        key: 'gpu_vram_budget',
        label: 'Cấu hình VRAM / Web Demo miễn phí',
        placeholder: 'VD: GPU 8GB VRAM local, 12GB VRAM, hoặc chỉ chạy web Space/Colab free',
        defaultValue: 'GPU 8GB–12GB VRAM (hoặc HuggingFace Space / Google Colab miễn phí)',
      },
      {
        key: 'target_engine_budget',
        label: 'Engine & ngân sách polygon mục tiêu',
        placeholder: 'VD: Godot 4 / Unity URP, prop 2.5k–4k tris, texture 1024px',
        defaultValue: 'Godot 4 Forward+ / Unity URP — hero prop <= 4,000 tris, texture 1024x1024',
      },
    ],
    messyInputRule:
      'Nếu mô tả asset còn sơ sài, sai chính tả hoặc thiếu ngữ cảnh phần cứng, hãy nêu giả định hợp lý và chủ động chọn mô hình 3D open-source vừa khít VRAM (Hunyuan3D 2.0 6GB shape / TripoSG 8GB / TRELLIS.2 trên Colab/HF Space), nêu rõ 3 giả định đầu vào và xuất trọn bộ quy trình ngay không hỏi vòng vo.',
    constraints: [
      'CHỈ DÙNG công cụ miễn phí 100%: Flux.1-dev / SDXL (ComfyUI) → Rembg/BiRefNet tách nền → Hunyuan3D 2.0/2.1 hoặc TRELLIS.2 → Blender 4.x.',
      'CẤM đưa mesh thô vừa sinh từ AI (thường 50k–300k tam giác nát UV và lủng lỗ) thẳng vào game engine; BẮT BUỘC đi qua bước Decimate/Retopo + Bake High-to-Low PBR.',
      'RÀNG BUỘC ẢNH ĐẦU VÀO: Ép prompt 2D xuất ảnh nền trắng/xám phẳng (unlit neutral lighting), góc 3/4 rõ silhouette, không đổ bóng gắt (hard cast shadow) để AI 3D không nướng nhầm bóng đen vào Albedo.',
      'KỶ LUẬT TÀI NGUYÊN: Ghi rõ cấu hình `--low_vram_mode` hoặc độ phân giải voxel/octree phù hợp {{gpu_vram_budget}} để không tràn VRAM (OOM).',
    ],
    deliverables: [
      'Prompt Tạo Concept 2D Sạch Nền (Orthographic / 3/4 Neutral Lit) Sẵn Dán Vào ComfyUI / Flux Để Cho Mesh Ít Lỗi Nhất.',
      'Cài Đặt Từng Bước Cho Hunyuan3D 2.0/2.1 Hoặc TRELLIS.2 Theo {{gpu_vram_budget}} (Kèm Flag Giảm VRAM & Định Dạng Xuất GLB).',
      'Pipeline Làm Sạch Trong Blender ({{target_engine_budget}}): Fix Non-Manifold, Voxel Remesh / Quad Retopo, Auto-UV Smart Project/Seam & Bake Normal/Roughness/Albedo.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Bảng Kiểm Nghiệm Thu GLB/FBX Trước Khi Kéo Vào Godot / Unity / Unreal (Scale 1m, Origin Bottom-Center, Mipmap Padding).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng không có tool trả phí bắt buộc trong quy trình, đầy đủ edge case khi AI tạo mặt sau bị mờ/chảy nhựa và cách cứu trực tiếp bằng Blender Mirror/Sculpt.',
  },
  {
    id: 'free-blender-cleanup-ai-generated-mesh',
    title: 'Làm Sạch Mesh AI Bị Nhão/Lỗi UV (Hunyuan/Tripo/Meshy) Trong Blender Miễn Phí',
    summary:
      'Cứu và chuẩn hóa mesh 3D sinh bởi AI từ trạng thái nhiều tam giác rác, UV vụn 1000 mảnh thành low-poly sạch lưới, gọn UV 1 texture duy nhất để chạy 60fps.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'AI-Mesh Cleanup & Re-Bake SOP',
    authorRole: 'Senior Blender Retopology Specialist',
    roleFocus:
      'cứu lỗi hình học, tái lập topo (retopology) và re-bake texture cho model 3D xuất từ AI ngay trong Blender',
    tags: [
      'blender-free',
      'free-tools',
      'hunyuan3d',
      'retopology',
      'cleanup',
    ],
    votes: 446,
    copies: 1410,
    variables: [
      {
        key: 'mesh_defect_symptom',
        label: 'Mô tả mesh AI đang lỗi gì',
        placeholder:
          'VD: Mesh 180k tris quá nặng, UV bị cắt nhỏ li ti như nhiễu hạt, mặt sau lưng áo bị bẹt dính liền',
        defaultValue:
          'Mesh xuất GLB 140k tris bị dính vertex rác, UV nát vụn ngàn mảnh, mặt sau hơi nhòe chi tiết',
      },
      {
        key: 'target_polycount',
        label: 'Số tam giác (Tris) sau khi làm sạch',
        placeholder: 'VD: 1,500 tris (prop nền), 5,000 tris (vũ khí), 12,000 tris (nhân vật)',
        defaultValue: '3,500–5,000 tris kèm Normal + Roughness map 1024px',
      },
    ],
    messyInputRule:
      'Nếu mô tả lỗi mesh AI còn sơ sài hoặc sai chính tả, hãy tự giả định đó là GLB 100k+ tam giác mang 1 texture Albedo 2K nhúng sẵn các bóng tối ảo, nêu giả định và xuất trọn quy trình Blender 6 bước để xử lý ngay không hỏi vòng vo.',
    constraints: [
      'BẮT BUỘC giữ nguyên bản gốc làm `HighPoly_AI` trong Collection riêng, nhân bản sang `LowPoly_Clean` trước khi giảm lưới.',
      'CẤM dùng Decimate bừa bãi trên nhân vật cần khớp uốn cong (armature deformation); phân biệt rõ lúc nào dùng Planar/Collapse Decimate (đá, vũ khí) và lúc nào dùng QuadriFlow / Shrinkwrap Poly-by-Poly (nhân vật, giáp).',
      'KỶ LUẬT UV & BAKE: Phải tạo UV mới liền mạch trên `LowPoly_Clean` (dùng `UVPackmaster` free built-in packing hoặc `LightMap/Smart UV + Manual Seams`), rồi dùng Blender Cycles `Selected to Active` để chuyển toàn bộ Diffuse/Albedo, Normal và Roughness từ mesh AI sang UV sạch.',
      'KHỬ BÓNG ĐỔ ẢO (Delighting): Bắt buộc hướng dẫn khử vùng tối chết cháy từ ánh sáng môi trường của ảnh AI trước khi dùng làm Albedo game.',
    ],
    deliverables: [
      'Checklist Chẩn Đoán & Gỡ Rác Hình Học (Merge by Distance, Delete Loose, Recalculate Normals, Fill Holes, Smooth Sculpt Vùng Nhão).',
      'Phác Đồ Giảm Lưới Về {{target_polycount}} Cho Từng Loại Asset (Props Cứng vs Sinh Vật Cần Rig) Đang Bị {{mesh_defect_symptom}}.',
      'Hướng Dẫn Từng Nút Bấm Cycles Bake `Selected to Active` (Diffuse Color Pass Không Bóng Đổ + Tangent Normal + Roughness + Margin 16px).',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Node Shader Blender Khử Vùng Cháy Sáng / Tối Chết (AI Albedo Delighting) Để Texture Ăn Đèn Thật Trong Engine.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng lại thứ tự `Selected (High) -> Active (Low)` trong Blender Cycles Bake và kiểm tra cage Ray Distance tránh lỗi đen/loang màu khi nghiệm thu.',
  },
  {
    id: 'free-comfyui-ipadapter-game-art-style-lock',
    title: 'Khóa Đồng Nhất Art Style Cho 100+ Asset Game Bằng ComfyUI + IP-Adapter + ControlNet (Free)',
    summary:
      'Khắc phục bệnh mỗi lần AI vẽ ra một kiểu khác nhau: xây workflow ComfyUI local khóa nét vẽ, bảng màu và góc nhìn cho toàn bộ vũ khí, icon, NPC cùng một thế giới.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'ComfyUI Style-Lock Production Architecture',
    authorRole: 'Lead AI Technical Artist',
    roleFocus:
      'xây dựng pipeline ComfyUI cục bộ dùng IP-Adapter, ControlNet và Style Anchor để sinh hàng loạt asset game đồng bộ phong cách',
    tags: [
      'comfyui',
      'free-tools',
      'style-consistency',
      'ip-adapter',
      'controlnet',
    ],
    votes: 468,
    copies: 1520,
    featured: true,
    variables: [
      {
        key: 'game_style_anchor',
        label: 'Phong cách đồ họa mục tiêu',
        placeholder:
          'VD: Dark Fantasy nét cọ sơn dầu như Diablo IV, hoặc nét mực run thủ công kiểu Don\'t Starve Together',
        defaultValue:
          'Dark Fantasy ARPG kiểu Path of Exile 2 / Diablo IV (vật liệu sắt thép xước, đá rêu lạnh, ánh sáng rim nhẹ)',
      },
      {
        key: 'asset_batch_type',
        label: 'Loạt asset cần sản xuất hàng loạt',
        placeholder: 'VD: 40 biểu tượng kỹ năng, 20 vũ khí cận chiến hoặc 15 biến thể quái vật',
        defaultValue: '30 concept vũ khí & giáp trụ đồng bộ cùng tỷ lệ góc nhìn 3/4',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi tên 1 tựa game hoặc mô tả ngắn thiếu tham số kỹ thuật, hãy nêu giả định hợp lý và tự đề xuất 1 kiến trúc node ComfyUI chuẩn (Checkpoint + IP-Adapter Plus Face/Style + Canny/Depth ControlNet + BiRefNet Alpha Mask) theo {{game_style_anchor}} và xuất trọn gói ngay không hỏi vòng vo.',
    constraints: [
      'CẤM phụ thuộc vào prompt chữ đơn thuần để giữ art style — BẮT BUỘC kết hợp 2–3 Style Reference Images qua `IPAdapter Unified Loader` (Weight `0.55–0.75`, Weight Type `Style Transfer (SDXL/Flux)`).',
      'RÀNG BUỘC CẤU TRÚC: Bắt buộc dùng `ControlNet Canny / Depth / Scribble` nhận từ ảnh blockout thô trong Blender hoặc Krita để khóa đúng tỷ lệ silhouette game, tránh AI tự sáng tạo hình thù không khớp hitbox.',
      'BẮT BUỘC dùng cùng 1 bộ Positive/Negative Style Prefix + Sampler + Scheduler + Seed Strategy (hoặc LoRA miễn phí tự train nhẹ) cho cả lô {{asset_batch_type}}.',
      'CHỈ DÙNG công cụ cục bộ miễn phí (ComfyUI, Flux Schnell/Dev GGUF hoặc SDXL Lightning, RMBG-2.0 / BiRefNet).',
    ],
    deliverables: [
      'Sơ Đồ Đấu Nối Node ComfyUI Khóa Phong Cách Cho {{game_style_anchor}} (Loader → IP-Adapter → ControlNet → KSampler → Background Removal).',
      'Bảng Thông Số Chuẩn Từng Node (Denoise, CFG, IP-Adapter Weight, Start/End Percent Để Không Bị Cháy Ảnh Hoặc Mất Dáng Blockout).',
      'Quy Trình 3-Bước Tạo Bảng Tham Chiếu Style Sheet (Style Anchor Board 4 Ảnh Gốc) Trước Khi Sinh {{asset_batch_type}}.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Mẫu Batch Queue Prompt Cho 5 Asset Mẫu Kèm Rubric Chấm Điểm Độ Đồng Nhất Màu Sắc / Nét Vẽ / Ánh Sáng.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng cơ chế cân bằng `IP-Adapter Weight` với `ControlNet Strength` để ảnh AI vừa giống style mẫu vừa bám sát hình dáng blockout của người làm game.',
  },
  {
    id: 'free-ai-orthographic-tpose-apose-character',
    title: 'Tạo Bảng Character Turnaround Chuẩn A-Pose / T-Pose Bằng AI + Krita Để Dựng 3D Blender',
    summary:
      'Sinh concept nhân vật 3 góc nhìn (Front / Side / Back) thẳng hàng khớp tỷ lệ chiều cao trong Krita, loại bỏ biến dạng phối cảnh để làm blueprint dựng hình Blender.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Orthographic Character Blueprint Protocol',
    authorRole: 'Senior Character Concept Artist',
    roleFocus:
      'thiết kế và hiệu chỉnh turnaround sheet A-Pose/T-Pose chuẩn tỷ lệ chỉnh hình để model và rig nhân vật game',
    tags: [
      'character-asset',
      'free-tools',
      'krita',
      'blender-free',
      'turnaround',
    ],
    votes: 389,
    copies: 1180,
    variables: [
      {
        key: 'character_concept',
        label: 'Ý tưởng nhân vật',
        placeholder:
          'VD: Kỵ sĩ bóng đêm mặc giáp nứt phát sáng xanh lam, cầm đại kiếm hoặc thầy trừ tà phong cách anime',
        defaultValue:
          'Thợ săn quỷ Dark Fantasy áo choàng da rách, vai giáp bất đối xứng và mặt nạ đồng xỉn',
      },
      {
        key: 'proportion_system',
        label: 'Hệ tỷ lệ & góc camera game',
        placeholder: 'VD: Real 7.5 đầu, Isometric ARPG tay chân hơi to (6 đầu), hay Chibi 3 đầu',
        defaultValue: 'ARPG Isometric 6.5 đầu (vai rộng, tay giáp to để đọc rõ từ camera trên cao)',
      },
    ],
    messyInputRule:
      'Nếu mô tả nhân vật sơ sài hoặc sai chính tả, hãy nêu giả định hợp lý và tự chọn A-Pose góc cánh tay xuôi 45 độ (dễ weight paint vùng nách hơn T-Pose), dựng bảng tỷ lệ {{proportion_system}} và xuất quy trình 5 bước ngay không hỏi vòng vo.',
    constraints: [
      'KỶ LUẬT CHỈNH HÌNH (ORTHOGRAPHIC): Cấm dùng góc chụp 3/4, góc nghiêng từ dưới lên hoặc tay vắt chéo — BẮT BUỘC `front view, side view, back view, A-pose, symmetrical alignment, flat neutral lighting`.',
      'TRÁNH LỖI AI GƯƠNG MẶT BỊ LỆCH GIỮA MẶT TRƯỚC VÀ MẶT BÊN: Bắt buộc kiểm tra trong Krita bằng đường dẫn ngang (Horizontal Guides) ở Đỉnh đầu, Mắt, Cằm, Vai, Khuỷu tay, Hông, Đầu gối, Mắt cá.',
      'CHỈ DÙNG công cụ miễn phí: ComfyUI/Flux/Bing/Leonardo free tier sinh ảnh gốc → Krita (`Liquify` + `Transform` + `Mirror Tool`) nắn thẳng khớp guide trước khi kéo vào Blender (`Image Reference`).',
    ],
    deliverables: [
      'Bộ Prompt Đa Lớp Cho Front / Side / Back Sheet Chuẩn {{proportion_system}} Của {{character_concept}}.',
      'Kỹ Thuật Ép Căn Thẳng Bằng OpenPose Skeleton Guide (Miễn Phí Trên Web/ComfyUI) Để AI Không Vẽ Sai Dáng Tay A-Pose.',
      'Quy Trình 6 Bước Nắn Khớp Turnaround Trong Krita Bằng Horizontal Guides & Liquify Để Sai Số < 2%.',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Checklist Setup Reference Planes Trong Blender (Numpad 1/3/Ctrl+1, Orthographic, Backface Culling & Opacity).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): rà soát lại tất cả khớp vai/khuỷu tay/đầu gối giữa góc Front và Side xem có cùng cao độ Y trước khi đưa vào Blender chặn lưới.',
  },
  {
    id: 'free-material-maker-procedural-pbr-textures',
    title: 'Tạo Bộ Texture PBR Lặp Liền Mạch Bằng Material Maker (100% Free Thay Substance Designer)',
    summary:
      'Xây graph node vật liệu đá rêu, gỗ mục, gạch cổ, kim loại rỉ sét trong phần mềm miễn phí Material Maker (trên nền Godot), xuất đủ 5 map PBR Albedo/ORM/Normal.',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'Material Maker Node-Graph Architecture',
    authorRole: 'Senior Procedural Material Artist',
    roleFocus:
      'thiết kế đồ thị node tạo vật liệu PBR seamless miễn phí bằng Material Maker thay thế hoàn toàn Substance Designer',
    tags: [
      'material-maker',
      'free-tools',
      'pbr',
      'tileable',
      'textures',
    ],
    votes: 412,
    copies: 1290,
    variables: [
      {
        key: 'material_target',
        label: 'Loại bề mặt vật liệu cần làm',
        placeholder:
          'VD: Đá lát hầm ngục ẩm ướt nứt nẻ có rêu xanh, hoặc ván gỗ thuyền cổ mục nát',
        defaultValue: 'Đá phiến nhà thờ Gothic nứt vỡ xen rêu ẩm và bụi tro cho sàn hầm ngục ARPG',
      },
      {
        key: 'export_target_engine',
        label: 'Chuẩn đóng gói kênh (Channel Packing)',
        placeholder: 'VD: Godot PBR / Unreal ORM (AO+Rough+Metal) / Unity MaskMap',
        defaultValue: 'ORM Packed (R=AO, G=Roughness, B=Metallic) + Albedo + DirectX/OpenGL Normal',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc người dùng chỉ gõ tên chất liệu thô (vd "da ham nguc", "go cu"), hãy nêu giả định hợp lý và tự phân rã thành 4 tầng vật lý (Macro Shapes → Medium Wear/Cracks → Micro Grain → Dirt/Moss Blend), chọn chuẩn {{export_target_engine}} và xuất công thức node Material Maker ngay không hỏi vòng vo.',
    constraints: [
      'CHỈ DÙNG tên node có thật trong **Material Maker** (như `Bricks`, `Voronoi`, `FBM Noise`, `Slope Blur`, `Ambient Occlusion`, `Normal Map`, `Blend`, `Colorize`, `Splatter`).',
      'CẤM tạo Roughness đồng nhất một màu bệt (flat grey); BẮT BUỘC dẫn xuất Roughness từ ít nhất 3 lớp: vết nứt tối (nhám `0.85–0.95`), mặt đá mòn hơi bóng (`0.45–0.65`) và rêu/bụi (`0.80–0.95`).',
      'KIỂM SOÁT KỸ THUẬT SEAMLESS: Mọi node nhiễu và splatter đều phải bật chế độ tileable (`Repeat` / UV wrap `0..1`) để không lộ đường cắt 4 cạnh khi lát sàn lớn.',
      'QUY ƯỚC NORMAL MAP: Chỉ rõ chuyển đổi OpenGL (Y+) cho Blender/Godot/Unity hay DirectX (Y-) cho Unreal Engine trong bước Export.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Cây Kiến Trúc Graph 4 Tầng Trong Material Maker Cho {{material_target}} (Macro Height → Micro Surface → Roughness Variation → Albedo Grading).',
      'Danh Sách Đấu Nối Từng Node Cụ Thể Kèm Khoảng Giá Trị Tham Số Gợi Ý (Scale, Octaves, Persistence, Slope Blur Intensity).',
      'Cách Tạo 3 Biến Thể Nhanh (Clean / Cracked / Heavily Mossy-Bloodstained) Từ Cùng 1 File `.ptex` Để Phối Vertex Paint.',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Cấu Hình Template Export {{export_target_engine}} Đóng Gói Gọn Dung Lượng VRAM Kèm Checklist Kiểm Tra Độ Lặp Tile 3x3.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng không nhầm lẫn tên node riêng của Substance Designer sang Material Maker và xác minh công thức Normal Y+ vs Y- theo engine đích.',
  },
  {
    id: 'free-ai-photo-to-pbr-maps-krita-blender',
    title: 'Biến Ảnh AI Thành Bộ 5 Map PBR Seamless Khử Bóng (Krita + Blender Shader Bake Free)',
    summary:
      'Chuyển ảnh texture sinh từ AI (thường bị lộ viền cắt và dính sáng gắt) thành 5 map PBR lát gạch/đất/da chuẩn game bằng Krita Wrap-Around + Blender.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'AI-Texture Delight & Seamless PBR Pipeline',
    authorRole: 'Senior Surface & Texture Artist',
    roleFocus:
      'biến ảnh texture 2D từ AI thành bộ vật liệu PBR liền mạch (Albedo, Normal, Roughness, Height, AO) bằng phần mềm miễn phí',
    tags: [
      'free-tools',
      'pbr',
      'krita',
      'blender-free',
      'tileable',
    ],
    votes: 365,
    copies: 1090,
    variables: [
      {
        key: 'ai_texture_source',
        label: 'Mô tả ảnh AI hoặc chất liệu nguồn',
        placeholder: 'VD: Ảnh vỏ cây cổ thụ từ ComfyUI, hoặc nền đất bùn sỏi đá hơi bị cháy sáng góc phải',
        defaultValue: 'Ảnh sàn gạch cổ nứt từ Flux/ComfyUI nhưng bị vệt sáng chéo và lộ đường nối 4 cạnh',
      },
      {
        key: 'texture_res',
        label: 'Độ phân giải & tỷ lệ lặp thực tế',
        placeholder: 'VD: 1024x1024 phủ diện tích 2m x 2m trong game',
        defaultValue: '1024x1024 px (tỷ lệ phủ 2m x 2m)',
      },
    ],
    messyInputRule:
      'Nếu người dùng chỉ gửi tên ảnh hoặc nói sơ sài "anh ai bi lo vien", hãy nêu giả định hợp lý và tự áp dụng quy trình Krita Wrap-Around (`W`) + High-Pass Brightness Flattening + Materialize/Blender Height-to-Normal và xuất ngay không hỏi vòng vo.',
    constraints: [
      'KHỬ SÁNG ĐỀU (Brightness/Shadow Flattening): Bắt buộc loại bỏ chênh lệch sáng tối diện rộng (Low-frequency illumination gradient) bằng kỹ thuật High-Pass + Inverted Blur hoặc Krita Filter trước khi chuyển sang bước Seamless.',
      'KIỂM TRA SEAMLESS BẰNG CHẾ ĐỘ WRAP-AROUND: Bấm phím `W` trong Krita để thấy ngay đường cắt giữa màn hình và dùng Clone/Heal Brush với alpha mềm xóa dấu vết nối.',
      'CẤM dùng 1 tấm ảnh Albedo phẳng làm Normal Map trực tiếp mà không qua bước tạo Height Map đen trắng (loại bỏ màu phản xạ, tăng tương phản hốc sâu).',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bước 1–3 Trong Krita: Cắt Tỷ Lệ Vuông, Khử Vệt Sáng Gắt (Equalize Low Frequency) & Xóa Đường Nối Seamless Với Phím `W` Cho {{ai_texture_source}}.',
      'Bước 4–5 Tách Height → Normal / AO / Roughness Bằng Công Cụ Free (Blender Shader Nodes / Materialize / Laigter) Ở Cỡ {{texture_res}}.',
      'Công Thức Node Blender Kiểm Thử Vật Liệu Với Đèn Xoay Góc Hẹp (Raking Light Check) Để Phát Hiện Normal Ngược Chiều.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Bảng Kiểm Chất Lượng PBR (Kiểm Tra Albedo Range 30–240 sRGB Không Đen Kịt 0 Không Cháy Trắng 255).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng lại dải giá trị Albedo PBR chuẩn (`30–240 sRGB`) và cách thử tiling `Mapping Scale 3x3` trên plane Blender để chắc chắn không lộ pattern lặp ô vuông.',
  },
  {
    id: 'free-blender-handpainted-texture-krita-bridge',
    title: 'Vẽ Texture Hand-Painted Stylized Lên Model 3D Bằng Blender Texture Paint + Krita Bridge',
    summary:
      'Thiết lập quy trình vẽ tay trực tiếp trên khối 3D (phong cách WoW, League of Legends, Torchlight, Indie Stylized) kết hợp Blender Projection Painting và cọ Krita.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Hand-Painted Diffuse Projection Workflow',
    authorRole: 'Senior Stylized 3D Character Artist',
    roleFocus:
      'vẽ texture hand-painted không phụ thuộc đèn PBR bằng Blender Texture Paint phối hợp cọ Krita',
    tags: [
      'blender-free',
      'krita',
      'hand-painted',
      'stylized',
      'free-tools',
    ],
    votes: 354,
    copies: 1020,
    variables: [
      {
        key: 'stylized_prop_or_char',
        label: 'Asset cần vẽ tay hand-painted',
        placeholder: 'VD: Khiên rìu Viking stylized, tiệm thuốc ma thuật gỗ cong hoặc giáp chiến binh',
        defaultValue: 'Rìu chiến Viking stylized tay cầm bọc da và lưỡi rune cổ',
      },
      {
        key: 'lighting_style',
        label: 'Phong cách đổ khối (Bake Light vào Diffuse)',
        placeholder: 'VD: Unlit Top-Down Gradient (tối dưới chân sáng dần lên vai) + Crisp Edge Highlight',
        defaultValue: 'Unlit Top-Down Warm-to-Cool Gradient + Pointiness Edge Highlights',
      },
    ],
    messyInputRule:
      'Nếu mô tả asset còn sơ sài hoặc sai chính tả, hãy nêu giả định hợp lý và tự gợi ý bảng màu 5 nấc (Shadow Cool Purple/Teal → Base Midtone → Warm Specular Highlight), tạo base map từ Cycles AO + Pointiness và xuất ngay quy trình vẽ , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'NGUYÊN TẮC VÀNG HAND-PAINTED: Bắt buộc bake sẵn **Ambient Occlusion** + **Top-Down Z-Gradient** + **Geometry Pointiness** vào làm layer nền trong Blender trước khi đặt nét cọ đầu tiên để tiết kiệm 60% thời gian tô khối.',
      'KHÔNG ĐỔ BÓNG BẰNG MÀU ĐEN HOẶC XÁM ĐỤC: Bóng tối luôn phải dịch sắc độ về tông lạnh (`Cool Blue/Violet`), vùng sáng dịch về tông ấm (`Warm Gold/Peach`).',
      'TẬN DỤNG KRITA EXTERNAL EDIT (`Quick Edit`): Trình bày rõ cách xuất viewport snapshot trực tiếp từ Blender sang Krita để vẽ chi tiết sắc nét rồi `Apply` chiếu ngược về UV mesh.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Node Graph Blender Bake Lớp Lót Hand-Painted Tự Động (Pointiness + Baked AO + World Z-Gradient) Cho {{stylized_prop_or_char}}.',
      'Thiết Lập Bộ Cọ & Color Palette 5 Nấc Chuẩn {{lighting_style}} Trong Blender & Krita (Dùng Layer Multiply/Soft Light/Color Dodge Hợp Lý).',
      'Quy Trình Vẽ Chồng Chéo 3 Vòng: Khóa Big Forms → Khắc Vết Chặt/Vân Gỗ Trung Bình → Vẽ Edge Highlights & Mắt/Kim Loại.',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Checklist Chống Bể Nét Qua Seams UV (Bleed Margin `4–8px`, Smooth Mirror Across X Symmetry, Kiểm Tra Trên Unlit Viewport).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): nghiệm thu tác phẩm dưới chế độ `Viewport Shading: Flat + Texture` (không bật đèn scene) để bảo đảm khối asset vẫn nổi 3D rõ nét nhờ nét vẽ tay.',
  },
  {
    id: 'free-blender-3d-to-2d-isometric-sprite-baker',
    title: 'Render Nhân Vật 3D Blender Thành Sprite Sheet 2D 8 Hướng Isometric (Camera Rig + bpy)',
    summary:
      'Dựng model & animation 1 lần trong Blender rồi tự động quay bàn xoay 8 hướng để xuất Sprite Sheet 2D sắc nét cho game Diablo 2 / Factorio / Project Zomboid / Indie 2.5D.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Studio',
    framework: '3D-to-2D Isometric Sprite Automation',
    authorRole: 'Senior Technical Animator & Tool Maker',
    roleFocus:
      'tự động hóa xuất sprite sheet đa hướng góc nhìn Isometric từ nhân vật 3D có animation trong Blender bằng Python bpy',
    tags: [
      'blender-free',
      'python-bpy',
      'sprite-sheet',
      'isometric',
      'game-animation',
    ],
    votes: 438,
    copies: 1350,
    variables: [
      {
        key: 'sprite_subject_actions',
        label: 'Nhân vật & các động tác cần render',
        placeholder: 'VD: Chiến binh Idle (6f), Walk (8f), Attack (8f), Death (10f) ở góc 8 hướng',
        defaultValue: 'Hiệp sĩ ARPG: Idle (6 frames), Run (8 frames), Heavy Slash (8 frames) × 8 hướng',
      },
      {
        key: 'camera_and_cell_spec',
        label: 'Góc camera & kích thước mỗi ô sprite',
        placeholder: 'VD: Isometric True 35.264° / Dimetric 2:1 (30°), cell 128x128 hoặc 256x256 px',
        defaultValue: 'Dimetric Isometric 2:1 (X-rot 60°, Orthographic), cell 256x256 px nền trong suốt',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc chưa rõ góc camera hay cỡ ô sprite, hãy nêu giả định hợp lý và tự khóa Orthographic Dimetric `X = 60°` (chuẩn 2:1 game isometric), `Step` khung hình gọn 8–12fps, giữ origin dưới chân nhân vật cố định và viết full script Python `bpy` chạy được ngay không hỏi vòng vo.',
    constraints: [
      'PHẢI DÙNG `Orthographic Camera` để nhân vật quay 8 hướng không bị méo phối cảnh hay thay đổi kích thước khi di chuyển giữa các ô tilemap.',
      'KHÓA TÂM ĐẾ (FOOT PIVOT LOCK): Toàn bộ animation walk/attack phải giữ nhân vật xoay quanh gốc `(0,0,0)` cố định hoặc tắt Root Z/XY offset khi bake sprite sheet để vào Godot/Unity không bị giật nhảy.',
      'CHỐNG VIỀN RĂNG CƯA ĐEN (ALPHA PREMULTIPLY): Bắt buộc thiết lập `Film -> Transparent`, `Color Management -> Standard/AgX`, lọc anti-aliasing phù hợp (tắt nếu xuất pixel-art crisp, bật nhẹ nếu painterly) và hỗ trợ xuất thêm cả Normal Map pass nếu engine cần chiếu sáng 2D động.',
      'SCRIPT PYTHON `bpy` ĐẦY ĐỦ: Không viết placeholder — script phải tự xoayEmpty chứa Camera/Đèn 8 góc `45°`, đặt frame step và đặt tên file chuẩn `{action}_dir{d}_f{frame:02d}.png`.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Thiết Lập Scene & Camera Rig Chuẩn {{camera_and_cell_spec}} Trong Blender (Camera + 3-Point Rim Light Xoay Cùng Nhau Hay Cố Định Hướng Đèn Thế Giới).',
      'Full Script Python `bpy` Hoàn Chỉnh (Có Comment Từng Block) Tự Động Render Đủ {{sprite_subject_actions}} Cho 8 Hướng.',
      'Lệnh Miễn Phí Dùng `ImageMagick` Hoặc `Free Texture Packer` Để Ghép Hàng Loạt PNG Thành Atlas Sprite Sheet + File JSON Tọa Độ Cho Godot / Unity.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Mẹo Tùy Chọn Xuất Đồng Thời Normal Pass & Shadow Blob Tách Rời Để Lighting 2D Trong Engine Đạt Độ Sâu Như 3D.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm tra công thức góc xoay `radians(d * 45)` quanh trục Z trong script `bpy`, đảm bảo đèn Key Light không quay làm nhấp nháy bóng và không có lỗi tên biến hay syntax.',
  },
  {
    id: 'free-blender-geonodes-procedural-dungeon-kit',
    title: 'Blender Geometry Nodes Tạo Bộ Modular Dungeon (Tường, Cột, Gạch Vỡ, Cổng Vòm Tự Động)',
    summary:
      'Xây các công cụ Geometry Nodes trong Blender miễn phí để kéo slider là sinh ra hàng loạt mảnh tường đá vỡ, cột trụ rêu, cầu thang hầm ngục đồng nhất texel density.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Studio',
    framework: 'Geometry Nodes Modular Kitbash Engineering',
    authorRole: 'Senior Procedural Environment Artist',
    roleFocus:
      'xây dựng generator bằng Blender Geometry Nodes để sản xuất nhanh bộ kiến trúc modular sạch lưới dùng cho hầm ngục game',
    tags: [
      'blender-free',
      'geonodes',
      'modular-kit',
      'dungeon',
      'free-tools',
    ],
    votes: 421,
    copies: 1310,
    variables: [
      {
        key: 'dungeon_theme_grid',
        label: 'Chủ đề hầm ngục & bước lưới modular',
        placeholder: 'VD: Nhà thờ Gothic bỏ hoang hệ lưới 4m x 4m, cao tường 4m hoặc cống ngầm',
        defaultValue: 'Hầm ngục Gothic & Đền đá cổ hệ lưới 4m x 4m (Wall 4x4m, Pillar 1x1x4m, Archway)',
      },
      {
        key: 'damage_and_wear',
        label: 'Mức độ tàn phá & tham số cần chỉnh',
        placeholder: 'VD: Tỷ lệ mất viên gạch, độ sứt mẻ cạnh đá, rễ cây leo bám và rêu trên mặt trên',
        defaultValue: 'Slider độ vỡ gạch, mức độ sứt cạnh Voronoi, rêu phủ mặt top và biến thể ngẫu nhiên Seed',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc yêu cầu chỉ nói chung "lam dungeon trong blender", hãy nêu giả định hợp lý và tự thiết lập kích thước module lưới chẵn 4m (`2m/4m grid snap`), gán sẵn Trim Sheet UV trong GeoNodes và xuất đầy đủ công thức đấu node ngay không hỏi vòng vo.',
    constraints: [
      'NHẤT QUÁN HỆ LƯỚI (GRID SNAP): Mọi mảnh sinh từ Geometry Nodes phải bám khít kích thước ngoại biên {{dungeon_theme_grid}} tại 2 đầu nối để ghép trong Unity/Godot/Unreal không hở khe ánh sáng (light leak).',
      'TRÁNH LƯỚI NẶNG HÀNG TRIỆU POLYGON: Sau khi áp hiệu ứng vỡ/sứt trên viên gạch (`Voronoi/Noise Displacement`), bắt buộc dùng `Bake High-to-Low` hoặc `Decimate Planar + Merge by Distance` trước khi xuất sang game engine.',
      'GIỮ NGUYÊN UV HOẶC TRIPLANAR BAKE: Chỉ rõ cách giữ attribute `UVMap` (`Store Named Attribute`) khi tạo khối trong Geometry Nodes để áp thẳng 1 Trim Sheet đá thay vì phải unwrap từng viên gạch.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Danh Sách 8–10 Mảnh Modular Tối Thiểu Đủ Lắp Mọi Căn Phòng Hầm Ngục Chuẩn {{dungeon_theme_grid}}.',
      'Kiến Trúc Đấu Nối Geometry Nodes Chi Tiết Cho {{damage_and_wear}} (Curve/Grid → Instance Brick → Seed Random Delete → Edge Chipping → UV Transfer).',
      'Quy Trình `Realize Instances` + Chuyển Sang Low-Poly Kèm Collision Box Đơn Giản (`UCX_` / Simple Box) Cho Engine.',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Checklist Test Ghép 4 Góc Tường Trong Blender Array Modifier Để Bảo Đảm Không Z-Fighting Hay Khe Hở Ánh Sáng.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng lại bước `Store Named Attribute (UVMap, Vector, Face Corner)` trong Geometry Nodes giúp bảo toàn UV sau khi xuất FBX/GLB.',
  },
  {
    id: 'free-blender-geonodes-stylized-trees-rocks-foliage',
    title: 'Tạo Vô Hạn Biến Thể Cây Cối, Đá Tảng & Cỏ Stylized Bằng Blender GeoNodes + Foliage Atlas',
    summary:
      'Tạo hàng chục cây cổ thụ, đá tảng và bụi cỏ tối ưu draw call trong Blender bằng Geometry Nodes + baking tán lá Alpha Card nhẹ nhàng chạy mượt 60fps.',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Procedural Nature & Foliage Atlas Pipeline',
    authorRole: 'Senior Environment & Foliage Artist',
    roleFocus:
      'tạo cây cối, đá tảng và thảm cỏ tối ưu game bằng Blender Geometry Nodes và quy trình bake Alpha Card Foliage',
    tags: [
      'blender-free',
      'geonodes',
      'foliage',
      'trees-rocks',
      'free-tools',
    ],
    votes: 378,
    copies: 1140,
    variables: [
      {
        key: 'biome_nature_style',
        label: 'Loại cây cối / đá & không khí biome',
        placeholder: 'VD: Cây khô xoắn ma mị đầm lầy, thông tuyết rậm hay cây sồi stylized tròn trịa',
        defaultValue: 'Rừng cổ thụ u ám Dark Fantasy (cây cong vặn, rễ trồi mặt đất, đá tảng góc cạnh)',
      },
      {
        key: 'foliage_poly_budget',
        label: 'Ngân sách tam giác & shader gió',
        placeholder: 'VD: Cây lớn 1,800–3,000 tris, cụm cỏ < 80 tris, có Vertex Color rung gió',
        defaultValue: 'Cây lớn <= 2,500 tris, cụm cỏ <= 100 tris, Vertex Color (Red=Wind Sway, Blue=Ambient Shadow)',
      },
    ],
    messyInputRule:
      'Nếu mô tả cây đá sơ sài hoặc sai chính tả, hãy nêu giả định hợp lý và tự chọn phương pháp nhánh cây `Curve to Mesh` + tán lá `Alpha Card Cluster` dùng chung 1 Atlas texture 1024px và xuất quy trình hoàn chỉnh ngay không hỏi vòng vo.',
    constraints: [
      'KỶ LUẬT NORMAL TÁN LÁ (SPHERICAL NORMAL TRANSFER): Bắt buộc dùng modifier `Data Transfer` sao chép Custom Normals từ 1 khối cầu mượt sang các lá phẳng Alpha Card để cây có mảng sáng tối khối cầu mềm mại thay vì lốm đốm đen góc nhọn.',
      'TRÁNH OVERDRAW GÂY TỤT FPS: Khi làm lá trên mặt phẳng Alpha Card, hãy cắt lưới đa giác ôm sát viền chùm lá (6–8 đỉnh) thay vì để hình vuông 4 đỉnh đầy khoảng trống trong suốt.',
      'CHUYỂN ĐỘNG GIÓ KHÔNG TỐN CPU: Hướng dẫn tô `Vertex Color` từ gốc (`0.0`) lên ngọn (`1.0`) trong Geometry Nodes để Vertex Shader trong Godot/Unity/UE5 tự làm rung lá.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Pipeline Tạo Atlas Nhành Lá 4 Biến Thể Bằng Blender Render Trực Giao (Albedo + Alpha + Normal + Roughness) Trong 1 Tấm Texture.',
      'Setup Geometry Nodes Sinh Thân Cây & Đá Tảng Tự Động Với 1 Slider Seed Cho {{biome_nature_style}}.',
      'Kỹ Thuật `Data Transfer` Chỉnh Custom Split Normals + Sơn `Vertex Color` Chuẩn {{foliage_poly_budget}}.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cách Tạo 3 Mức LOD (LOD0 Full Card → LOD1 Ít Card → LOD2 Billboard Cross-Plane) Không Bị Giật Hình Khi Camera Tiến Lại Gần.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng bước Apply Modifier / Convert to Mesh có giữ nguyên `Custom Split Normals Data` và `Color Attribute` khi xuất `.glb`/`.fbx`.',
  },
  {
    id: 'free-blender-armor-cloth-kitbash-library',
    title: 'Xây Thư Viện Kitbash Giáp Trụ, Dây Da, Xích Sắt & Vải Rách Dùng Chung Cho Mọi Nhân Vật Blender',
    summary:
      'Làm 1 lần dùng cả dự án: dựng bộ phụ kiện giáp (pauldrons, khóa thắt lưng, đinh tán, dây da Curve, vải rách, xích sắt) kèm Trim Sheet PBR để lắp nhanh 10 bộ giáp.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'Reusable Asset Kitbash & Trim-Sheet System',
    authorRole: 'Senior Character & Hard-Surface Artist',
    roleFocus:
      'xây dựng thư viện phụ kiện giáp trụ và vải da kitbash tái sử dụng bằng Blender Asset Browser và Trim Sheet',
    tags: [
      'blender-free',
      'kitbash',
      'character-asset',
      'armor',
      'trim-sheet',
    ],
    votes: 361,
    copies: 1080,
    variables: [
      {
        key: 'armor_genre',
        label: 'Thể loại trang bị & phong cách',
        placeholder: 'VD: Giáp sắt Gothic dark fantasy, áo da thợ săn sinh tồn hay giáp cơ khí sci-fi',
        defaultValue: 'Giáp Gothic Knight & Áo choàng da xích sắt thợ săn quỷ',
      },
      {
        key: 'asset_browser_scope',
        label: 'Số lượng mảnh trong bộ thư viện',
        placeholder: 'VD: 20 mảnh (6 giáp vai, 5 khóa đai, 4 dây/xích Curve, 5 vạt vải rách)',
        defaultValue: '24 mảnh kitbash chia 4 nhóm (Giáp tấm, Dây đai/Khóa, Xích sắt Curve, Vải rách/Chỉ khâu)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc yêu cầu chỉ nêu chung chung "lam giap nhanh", hãy nêu giả định hợp lý và tự thiết kế hệ thống `Blender Asset Browser` gắn 1 Trim Sheet chung cho dây đai/khóa đồng/viền giáp và xuất ngay không hỏi vòng vo.',
    constraints: [
      'TẤT CẢ MẢNH PHẢI DÙNG CHUNG 1–2 MATERIAL TRIM SHEET: Cấm tạo mỗi khóa thắt lưng một bộ texture riêng lẻ làm phình số lượng material slot trong engine.',
      'THUẬN TIỆN BÁM BỀ MẶT: Mảnh phụ kiện nhỏ (đinh tán, khóa, huy hiệu) phải đặt Origin tại mặt đáy tiếp xúc để kéo từ Asset Browser thả lên bề mặt giáp nhân vật bằng chế độ `Snap -> Face Project + Align Rotation to Target`.',
      'CHUẨN BỊ CHO RIGGING: Các dây đai & vạt giáp rời phải giữ cạnh lưới gọn gàng, sẵn sàng nối vào Weight Paint xương hông/ngực/vai bằng `Data Transfer`.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bản Thiết Kế 1 Tấm Trim Sheet `2048x2048` Chứa Đủ Viền Giáp Chạm Trổ, Dây Da May Chỉ, Mắt Xích & Khóa Đồng Cho {{armor_genre}}.',
      'Danh Sách {{asset_browser_scope}} Kèm Cấu Trúc Pivot, Curve Array (Cho Dây Xích/Dây Da Vòng Quanh Người) & Mẹo Khắc Cạnh Mòn Stylized.',
      'Cách Đóng Gói Thành `Blender Asset Library` Có Ảnh Preview Thumbnail Tự Động & Tag Tìm Kiếm Nhanh.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Quy Trình Hợp Nhất (Merge + Weld + Weight Transfer) Bộ Giáp Sau Khi Lắp Ráp Để Thành 1 Mesh Nhân Vật Chạy Mượt Trong Game.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng mọi mảnh kéo từ Asset Browser đều khớp tỷ lệ real-world và chỉ tiêu tốn tối đa 1–2 Draw Call khi gộp lên nhân vật.',
  },
  {
    id: 'free-blender-weapon-asset-pipeline-socket-pbr',
    title: 'Pipeline Tạo Vũ Khí Hero Game (Kiếm, Búa, Gậy Phép, Cung) Từ Blockout Tới Socket Pivot Blender',
    summary:
      'Quy trình chuẩn tạo mọi vũ khí game trong Blender: silhouette cực rõ, vát cạnh High-Poly bắt sáng, Low-Poly < 2k tris, UV tối đa texel lưỡi kiếm & đặt Bone Socket đúng tay cầm.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Hero Weapon Production & Socket Attachment SOP',
    authorRole: 'Senior Weapon & Prop Artist',
    roleFocus:
      'thiết kế và chuẩn hóa pipeline sản xuất vũ khí game từ tạo dáng silhouette đến đặt pivot socket gắn tay nhân vật',
    tags: [
      'blender-free',
      'weapon-asset',
      'pbr',
      'baking',
      'free-tools',
    ],
    votes: 394,
    copies: 1210,
    variables: [
      {
        key: 'weapon_concept',
        label: 'Loại vũ khí & điểm nhấn ma thuật/vật liệu',
        placeholder:
          'VD: Đại kiếm sắt rỉ có rãnh phát sáng dung nham, hoặc trượng gỗ quấn rễ chứa viên ngọc hồn',
        defaultValue: 'Đại kiếm Gothic lưỡi nứt phát sáng cổ ngữ kèm chuôi bọc da và đầu lâu đồng',
      },
      {
        key: 'view_distance_budget',
        label: 'Góc nhìn game & giới hạn thông số',
        placeholder: 'VD: Góc thứ nhất FPS (5k tris, 2K tex) hoặc Isometric (1.2k tris, 1K tex)',
        defaultValue: 'Isometric / Action 3rd-Person: <= 2,200 tris, Texture 1024x1024 + Emissive Mask',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam kiem/bua game", hãy nêu giả định hợp lý và tự áp dụng chuẩn cân bằng hình dáng Big-Medium-Small, hướng lưỡi +Z/+Y rõ ràng theo engine, và xuất đầy đủ quy trình tạo vũ khí ngay không hỏi vòng vo.',
    constraints: [
      'KỶ LUẬT ĐỌC DÁNG TỪ XA: Độ dày lưỡi kiếm và bản rộng crossguard phải phóng đại hơn thực tế 1.3x–1.5x để khi nhìn ở góc {{view_distance_budget}} không bị mảnh tàng hình hoặc nhấp nháy pixel (aliasing).',
      'ƯU TIÊN TEXEL DENSITY KHÔNG ĐỒNG ĐỀU CÓ CHỦ ĐÍCH: Mặt lưỡi kiếm/ngọc phép được chiếm diện tích UV lớn gấp 2x phần cán cầm hay mặt khuất sau chuôi.',
      'CHUẨN HÓA PIVOT TAY CẦM: Origin vũ khí BẮT BUỘC đặt chính giữa điểm nắm của lòng bàn tay phải (`Grip Center`), trục lưỡi hướng dọc theo chuẩn Forward của engine để coder gắn vào Hand Bone Socket `0,0,0` không phải xoay tay.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Checklist Blockout Tỷ Lệ & Cân Bằng Hình Khối Big-Medium-Small Cho {{weapon_concept}} Trong Blender.',
      'Quy Trình High-Poly Sculpt/Bevel → Low-Poly Bake Normal/AO/ID + Kênh Emissive Map Cho Rãnh Cổ Ngữ Phát Sáng.',
      'Công Thức Vật Liệu Kim Loại Bắt Sáng Cạnh Sắc (Edge Specular Highlights) Cho {{view_distance_budget}} Mà Không Cần Đèn Quá Gắt.',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Quy Tắc Đặt Origin, Forward Axis (Godot `-Z`/`+Y`, Unity `+Z`, UE `+X`) & Hộp Va Chạm (Hitbox Trigger Mesh) Cho Sát Thương Cận Chiến.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng trục hướng mũi vũ khí và tọa độ Grip Pivot bảo đảm khi gắn vào `hand_r` socket sẽ tự khớp tay cầm ngay lập tức.',
  },
  {
    id: 'free-blender-destructible-props-cell-fracture',
    title: 'Tạo Props Phá Hủy Được (Thùng Gỗ, Lu Đá, Tượng Cổ) Bằng Blender Cell Fracture + UV Mặt Trong',
    summary:
      'Biến các vật thể đập vỡ trong game ARPG (Diablo/PoE) trở nên đã tay: dùng Blender Cell Fracture tách mảnh vỡ tự động, gán vật liệu lõi vỡ & xuất prefab.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Destructible Prop Shatter & Inner-UV SOP',
    authorRole: 'Senior Technical Environment Artist',
    roleFocus:
      'thiết kế props tương tác đập vỡ cho game bằng Blender Cell Fracture, gán vật liệu lõi bên trong và xuất mảnh vật lý tối ưu',
    tags: [
      'blender-free',
      'destructible',
      'cell-fracture',
      'arpg',
      'free-tools',
    ],
    votes: 342,
    copies: 980,
    variables: [
      {
        key: 'prop_type_material',
        label: 'Vật thể muốn đập vỡ & chất liệu',
        placeholder: 'VD: Thùng rượu gỗ đai sắt, bình gốm cổ chứa vàng, hoặc bia mộ đá rêu',
        defaultValue: 'Thùng gỗ sồi đai sắt rỉ & Hũ gốm hầm ngục vỡ tung khi bị skill đánh trúng',
      },
      {
        key: 'fragment_count_budget',
        label: 'Số mảnh vỡ & engine mục tiêu',
        placeholder: 'VD: 8–14 mảnh/prop cho Unity/Godot Physics, hoặc Chaos Geometry Collection UE5',
        defaultValue: '10–14 mảnh vỡ tối ưu cho Godot RigidBody3D / Unity Prefab Swap',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc yêu cầu chỉ nói "muon dap vo thung do giong diablo", hãy nêu giả định hợp lý và tự thiết lập kỹ thuật Prefab Swap (Static Mesh nguyên vẹn đổi sang cụm RigidBody ngay frame bị đánh), bật sẵn addon `Cell Fracture` tích hợp trong Blender và xuất trọn quy trình ngay không hỏi vòng vo.',
    constraints: [
      'PHẢI GÁN MATERIAL SLOT THỨ 2 CHO MẶT CẮT BÊN TRONG (`Inner_Material`): Nếu thiếu, khi vỡ ra mặt cắt sẽ bị đen xì hoặc lấy nhầm UV vỏ gỗ sơn bóng loáng vô lý.',
      'KIỂM SOÁT CHỒNG LẤN MẢNH VỠ (SHATTER COLLISION GAP): Các mảnh vỡ sau khi fracture phải có khoảng hở nhẹ hoặc Convex Hull collider riêng gọn ghẽ để không phát nổ văng xuyên tường ngay frame spawn.',
      'TỐI ƯU HIỆU NĂNG: Tổng số mảnh không vượt quá {{fragment_count_budget}}; khuyên dùng kỹ thuật Prefab Swap + Fading Out biến mất sau 3 giây thay vì mô phỏng vật lý liên tục khi prop chưa bị đụng tới.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Quy Trình Bật & Cấu Hình `Cell Fracture` Add-on Có Sẵn Trong Blender Cho {{prop_type_material}} (Point Source Own Particles / Annotation Pencil Để Vỡ Tự Nhiên Theo Thớ Gỗ/Vết Nứt).',
      'Thiết Lập `Material Index = 1` + Box UV Projection Cho Toàn Bộ Mặt Cắt Lõi Bên Trong Sau Khi Tách Mảnh.',
      'Cấu Trúc Export 2 Biến Thể Gọn Nhẹ (`Prop_Intact.glb` + `Prop_Fractured_Parts.glb`) Đúng Tâm Pivot Với {{fragment_count_budget}}.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Pseudo-Code Hoặc Hướng Dẫn Ngắn Tích Hợp Đập Vỡ + Lực Đẩy Radial Impulse + Rơi Loot Vào Engine Khi Nhận Sát Thương.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng bước `Origin to Geometry` cho từng mảnh vỡ con trước khi xuất GLB để mỗi mảnh xoay quanh trọng tâm riêng của nó trong physics engine.',
  },
  {
    id: 'free-blender-lowpoly-trim-uv-mobile-asset',
    title: 'Tối Ưu Asset Low-Poly Nhẹ Siêu Tốc Bằng Bảng Màu Palette UV & Single Trim Sheet (Blender Free)',
    summary:
      'Làm game mobile, WebGL hoặc dự án indie đông nhân vật không bị giật lag: kỹ thuật Palette UV 1 pixel, gộp chung 100 vật thể vào đúng 1 Material duy nhất.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Starter',
    framework: 'Ultra-Light DrawCall & Palette-UV Workflow',
    authorRole: 'Senior Mobile & WebGL Technical Artist',
    roleFocus:
      'tối ưu tuyệt đối số lượng draw call và dung lượng texture cho game mobile/indie bằng kỹ thuật Palette UV và Trim Sheet trong Blender',
    tags: [
      'blender-free',
      'low-poly',
      'trim-sheet',
      'mobile-game',
      'free-tools',
    ],
    votes: 369,
    copies: 1120,
    variables: [
      {
        key: 'asset_collection_goal',
        label: 'Loạt asset cần dựng siêu nhẹ',
        placeholder:
          'VD: 40 đạo cụ quán trọ & vũ khí low-poly, hoặc nguyên màn chơi đảo sinh tồn WebGL',
        defaultValue: '35 đạo cụ làng mạc & trang bị nhân vật low-poly giữ nguyên 1 Material duy nhất',
      },
      {
        key: 'shading_look',
        label: 'Kiểu đổ bóng (Flat Faceted / Smooth Gradient / Lit)',
        placeholder: 'VD: Faceted sắc nét như Synty/Tunic hoặc Gradient mượt có AO giả',
        defaultValue: 'Stylized Smooth + Baked Vertex AO trên bảng màu 128x128 px',
      },
    ],
    messyInputRule:
      'Nếu mô tả sơ sài như "asset nhe cho mobile web", hãy nêu giả định hợp lý và tự chọn bảng màu gradient atlas `256x256 px` (có dải sáng-tối sẵn), dùng 1 Shader Vertex Color + Palette UV duy nhất và xuất hướng dẫn thực hành ngay không hỏi vòng vo.',
    constraints: [
      'CHỐNG RÒ MÀU MIPMAP BLEED (TEXTURE BLEEDING): Khi co cả face UV thành 1 chấm nhỏ vào ô màu trên palette, TUYỆT ĐỐI không đặt chấm UV sát mép ô màu (phải đặt chính giữa ô màu >= 8x8 px, không dùng texture linear mipmap gây lem màu biên).',
      'TRÁNH LỖI TẠO HÀNG CHỤC MATERIAL TRÙNG: Mọi prop trong bộ {{asset_collection_goal}} chỉ được phép trỏ tới **1 Material Master** duy nhất để Engine tự động Static/GPU Instancing Batching.',
      'KHẮC PHỤC SỰ ĐƠN ĐIỆU CỦA MÀU PHẲNG: Bắt buộc hướng dẫn kỹ thuật chọn dải màu Gradient Strip + nhúng Ambient Occlusion vào `Vertex Color` để low-poly vẫn có chiều sâu cao cấp.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Thiết Kế Bảng Màu Atlas / Gradient Strip `256x256` (Gồm Matte Palette, Metallic Ramp, Glowing Emissive Slots) Cho {{shading_look}}.',
      'Kỹ Thuật Gán Màu Siêu Tốc Trong Blender (`UV Scale = 0`, `Cursor Snap`, Tách Ô UV Cho Nhanh Gấp 5 Lần Sơn Tay) Cho {{asset_collection_goal}}.',
      'Cách Bake Smooth Ambient Occlusion Vào `Color Attribute` Của Mesh Để Shader Cực Nhẹ Mà Vẫn Có Bóng Góc Kẹt.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Bảng Kiểm Hiệu Năng Game: 1 Material, UV Zero Bleed, Không Có Texture Rác 2K Cho Ô Màu Đơn Giản.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng lại cài đặt Texture Sampling (`Closest` nếu muốn màu tách rạch ròi hoặc padding >= 4px nếu `Linear`) tránh sọc màu ở khoảng cách xa.',
  },
  {
    id: 'free-ai-game-icon-batch-pipeline-krita',
    title: 'Sản Xuất Hàng Loạt 50+ Icon Kỹ Năng, Vũ Khí, Thuốc Đồng Bộ Bằng AI + Khung Chuẩn Krita',
    summary:
      'Tạo hàng loạt icon ô vuông đẹp đều như studio cho RPG/ARPG/MOBA: khóa khung viền, hướng sáng góc trên-trái 45° và màu độ hiếm (Common → Mythic) bằng Krita + AI.',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Batch Game Icon Production & Krita Master Stack',
    authorRole: 'Senior Game UI & Icon Artist',
    roleFocus:
      'sản xuất hàng loạt icon kỹ năng, trang bị và vật phẩm game đồng nhất ánh sáng bằng AI kết hợp Master Template trong Krita',
    tags: [
      'game-icons',
      'krita',
      'free-tools',
      'comfyui',
      'rpg-ui',
    ],
    votes: 405,
    copies: 1270,
    variables: [
      {
        key: 'icon_category_vibe',
        label: 'Loại icon & phong cách đồ họa game',
        placeholder:
          'VD: Icon kỹ năng phép thuật & bình máu kiểu Diablo IV, hoặc icon đồ ăn/công cụ kiểu Don\'t Starve',
        defaultValue: 'Bộ 50 icon kỹ năng chiến đấu, bình thuốc & nhẫn cổ vật phong cách Dark Fantasy ARPG',
      },
      {
        key: 'icon_resolution',
        label: 'Kích thước hiển thị thực tế & tỉ lệ khung',
        placeholder: 'VD: Ô 128x128 px hiển thị ở cỡ nhỏ 48x48 px trong thanh skill',
        defaultValue: 'File master 512x512 px, xuất atlas 128x128 px (kiểm đọc ở cỡ 48x48 px)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ nhập ngắn "lam icon skill va item game giong nhau", hãy nêu giả định hợp lý và tự thiết lập Krita Master Stack gồm 4 layer khóa (Rarity Background → Subject Mask → Rim Highlight Overlay → Beveled Frame) cùng batch prompt AI và xuất ngay không hỏi vòng vo.',
    constraints: [
      'TEST THU NHỎ CỠ NHỎ (THUMBNAIL LEGIBILITY): Icon đẹp ở 512px nhưng nát ở 48px là thất bại — BẮT BUỘC giới hạn mỗi icon tối đa 1 chủ thể chính + tối đa 2 dải màu tương phản lớn, CẤM nhồi chi tiết li ti.',
      'KHÓA HƯỚNG SÁNG & VIỀN MẶT ĐỂ KHỚP NHAU: Mọi icon phải dùng chung hướng sáng `Top-Left 45°` + 1 file nền radial gradient tối dần về góc + 1 frame khung tách riêng khỏi ruột icon trong engine.',
      'TÁCH LAYER RỜI ĐỂ TÁI SỬ DỤNG ĐỘ HIẾM: Rarity màu Trắng/Xanh/Vàng/Cam/Tím phải dùng làm layer nền hoặc glow shader trong engine chứ không vẽ chết dính vào ảnh AI.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Cấu Trúc File Krita `.kra` Master Template Chuẩn {{icon_resolution}} (Layer Tách Nền, Khung An Toàn Padding 14%, Rim Glow Overlay & Bộ Lọc Sharpen Downscale).',
      'Template Prompt AI Sinh Ruột Icon Nền Đen Phẳng / Nền Trắng Sạch Để Tách Nền Nhanh Trong 1 Click Cho {{icon_category_vibe}}.',
      'Quy Tắc Chỉnh Sửa Nhanh Trong Krita (5 Phút/Icon): Cắt Nền, Đẩy Contrast Silhouette, Thêm Điểm Sáng Mắt/Cạnh Góc 45° & Downscale Không Nhòe.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Script/Lệnh Krita Hoặc ImageMagick Batch Export Xuất Toàn Bộ 50 Icon Thành Atlas/PNG Chuẩn Tên `icon_{group}_{name}.png`.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng bước Preview thu nhỏ về `48x48 px` và chuyển đen trắng (Grayscale Value Check) để chắc chắn mỗi icon có giá trị sáng-tối tách biệt.',
  },
  {
    id: 'free-ai-game-portrait-dialogue-expression-sheet',
    title: 'Tạo Bộ Chân Dung NPC & 6 Biểu Cảm Hội Thoại Giữ Nguyên Khuôn Mặt (ComfyUI/Flux + Krita)',
    summary:
      'Khắc phục lỗi AI vẽ mỗi biểu cảm ra một người khác nhau: dùng Flux Kontext / IP-Adapter FaceID + lưới Krita để tạo bộ Portrait 6 sắc thái (Bình thường, Giận, Buồn, Cười, Hoảng, Nghi ngờ).',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'Character Portrait Consistency & Expression Matrix',
    authorRole: 'Lead Narrative & Character UI Artist',
    roleFocus:
      'tạo bộ chân dung đối thoại (Dialogue Portraits) đa biểu cảm giữ trọn vẹn nhận dạng khuôn mặt bằng AI miễn phí + Krita',
    tags: [
      'portrait',
      'comfyui',
      'krita',
      'free-tools',
      'visual-novel',
    ],
    votes: 358,
    copies: 1050,
    variables: [
      {
        key: 'npc_profile_style',
        label: 'Mô tả nhân vật & phong cách chân dung',
        placeholder:
          'VD: Thầy tu mù mặt sẹo phong cách Gothic Darkest Dungeon, hoặc cô tiểu thư anime dịu dàng',
        defaultValue: 'Nữ giả kim thuật tóc bạc có kính bảo hộ da & vết tàn nhang phong cách vẽ tay Hades/ARPG',
      },
      {
        key: 'expression_list',
        label: 'Các biểu cảm & phụ kiện cần tách lớp',
        placeholder: 'VD: Neutral, Angry, Smirk, Hurt, Shocked, Sad (cỡ 512x512 px nền trong)',
        defaultValue: '6 biểu cảm (Neutral, Smirk, Furious, Wounded, Shocked, Thoughtful) nền trong suốt',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc chỉ ghi vắn tắt 1 câu mô tả nhân vật, hãy nêu giả định hợp lý và tự chọn góc chân dung 3/4 nhìn về bên phải (tiện lật `flip_h` khi đối thoại), giữ nguyên y phục/tóc ở lớp cơ sở và chỉ thay vùng mắt-lông mày-miệng trong Krita/Inpaint , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'PHƯƠNG PHÁP KHÓA THÂN & TÓC CƠ SỞ (BASE BODY LOCK): Không generate lại cả người cho từng biểu cảm — bắt buộc sinh 1 ảnh `Neutral Master`, khóa toàn bộ tóc/áo/phụ kiện bằng Mask chỉ Inpaint phần mặt (kết hợp IP-Adapter FaceID / Seed cố định + Denoise `0.42–0.55`).',
      'KỸ THUẬT GHÉP MẮT MIỆNG TRONG KRITA (TIẾT KIỆM 80% DUNG LƯỢNG): Hướng dẫn cắt riêng cặp mắt & miệng các biểu cảm làm sprite overlay đè lên 1 base portrait duy nhất nếu làm Visual Novel / RPG Indie.',
      'KHÔNG ĐỔI ĐƯỜNG VIỀN TÓC & CHIỀU SÁNG: Đặt đường hướng dẫn (Guides) ở mắt, mũi, vai để mọi biểu cảm khi chuyển frame hội thoại không bị giật nhảy khung hình.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Workflow Tạo `Master Base Portrait` + Quy Trình Inpaint Mask / Expression Grid Cho {{npc_profile_style}}.',
      'Bộ Prompt Kiểm Soát Cơ Mặt Chính Xác Cho Từng Trạng Thái Trong {{expression_list}} (Mô Tả Rõ Độ Nhướng Lông Mày, Khóe Miệng, Đồng Tử Mắt).',
      'Quy Trình Cắt Tách Sprite Layers (`Base_Bust` + `Eyes_Variants` + `Mouth_Variants`) Trong Krita Chống Giật Khung Hình.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Hướng Dẫn Tách Nền Tóc Con Mượt (Alpha Halo Removal) & Xuất Bộ File PNG Đóng Gói Cho Dialogue System.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): bật tắt luân phiên 6 layer biểu cảm chồng lên nhau trong Krita ở tỷ lệ 100% để xác nhận vai, đầu và tóc đứng yên tuyệt đối không dịch chuyển.',
  },
  {
    id: 'free-ai-tileable-terrain-splatmap-splatting',
    title: 'Bộ Texture Địa Hình Seamless + Height Splatmap Phối Cỏ, Bùn, Đá, Tro Tàn Không Bị Lặp Ô Vuông',
    summary:
      'Giải quyết lỗi mặt đất game bị lặp họa tiết ô vuông (tiling artifact): tạo 4–6 texture terrain PBR + Height Blend Mask để pha trộn tự nhiên trong Blender / Godot / Unity / UE.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Height-Based Terrain Splatting & Anti-Tiling',
    authorRole: 'Senior World-Building & Terrain Artist',
    roleFocus:
      'thiết kế hệ thống texture địa hình kết hợp Height-Lerp Blending và kỹ thuật phá lặp ô vuông cho bản đồ game',
    tags: [
      'terrain',
      'splatmap',
      'pbr',
      'free-tools',
      'shader',
    ],
    votes: 349,
    copies: 1010,
    variables: [
      {
        key: 'terrain_biome_layers',
        label: '4 lớp địa hình của khu vực',
        placeholder: 'VD: Bùn đất tối, đá cuội ướt, cỏ héo cháy, tuyết lẫn tro núi lửa',
        defaultValue: 'Đất bùn tối, Đá cuội ẩm, Thảm cỏ úa vàng, Lớp tro tàn cháy sém',
      },
      {
        key: 'target_engine',
        label: 'Engine triển khai shader địa hình',
        placeholder: 'VD: Godot 4 Terrain3D / Unity URP Shader Graph / Unreal Landscape Material',
        defaultValue: 'Godot 4 Shader / Unity URP Shader Graph (4-layer Height Blend + Stochastic UV)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "nen dat game bi lap nhin gia qua", hãy nêu giả định hợp lý và tự tạo 4 layer {{terrain_biome_layers}}, thêm thuật toán pha Height Blend (cỏ lấp rãnh giữa đá thay vì mờ đục vào nhau) + Macro Noise Tint variation và xuất ngay không hỏi vòng vo.',
    constraints: [
      'CẤM BLEND ĐỊA HÌNH BẰNG LINEAR ALPHA THÔNG THƯỜNG (nếu chỉ mờ mờ vào nhau trông như bôi sơn giả): BẮT BUỘC dùng **Height-Lerp Blending** (so sánh Height Map của đá với độ ẩm/bùn để bùn lọt khe đá trước khi tràn lên mặt đá).',
      'PHÁ VỠ HIỆU ỨNG LẶP Ô VUÔNG (ANTI-TILING): Áp dụng ít nhất 2 kỹ thuật không tốn tài nguyên — `Macro Color Noise Multiply` + `2-Scale Dual UV Blending` hoặc `Hex/Stochastic UV Offset` cho phần nền nhìn từ trên cao.',
      'KIỂM SOÁT KHOẢNG SÁNG TỐI NỀN ĐẤT: Độ sáng Albedo mặt đất phải trầm hơn nhân vật và skill VFX (giữ tương phản giá trị Value tập trung quanh 20–45% cho game dark fantasy, 35–60% cho stylized).',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Hướng Dẫn Tạo 4 Bộ Texture Seamless + Height Map Cân Bằng Độ Tương Phản Cho {{terrain_biome_layers}} Bằng Material Maker / Krita.',
      'Thuật Toán **Height-Lerp Blend** (Công Thức Toán Học + Node Setup Cho {{target_engine}}) Giúp Ranh Giới Cỏ-Đá-Bùn Sắc Nét Tự Nhiên.',
      'Thiết Lập Phá Lặp Địa Hình Dual-Scale & Macro Variation Map Để Bản Đồ Rộng 500m Không Thấy Hoa Văn Lặp Lại.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Bảng Kiểm Quy Đổi Độ Sáng Nền Đất So Với Nhân Vật & Skill VFX Để Tránh Mất Tầm Nhìn Khi Chiến Đấu.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng công thức Height-Lerp không bị chia cho `0` khi độ tương phản (Contrast) gần bằng 0 và xem toàn cảnh từ camera góc game.',
  },
  {
    id: 'free-ai-normal-map-2d-sprite-dynamic-lighting',
    title: 'Tạo Normal Map & Emission Map Cho Sprite 2D Bằng Laigter / Krita / Blender Để Bắt Đèn 2D Động',
    summary:
      'Làm game 2D có ánh sáng thật rọi từng viên gạch và nhân vật (như Dead Cells, Sea of Stars, Darkest Dungeon, DST): hướng dẫn tạo Normal Map cho ảnh 2D hoàn toàn miễn phí.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Pro',
    framework: '2D Dynamic Normal-Lit Sprite Pipeline',
    authorRole: 'Senior 2D Lighting & Shader Technical Artist',
    roleFocus:
      'tạo Normal Map, Specular và Emission Mask cho sprite 2D bằng công cụ miễn phí Laigter, Krita và Blender để chiếu sáng động trong engine',
    tags: [
      '2d-lighting',
      'normal-map',
      'laigter',
      'krita',
      'free-tools',
    ],
    votes: 387,
    copies: 1190,
    variables: [
      {
        key: 'sprite_target_2d',
        label: 'Loại sprite 2D cần bắt sáng động',
        placeholder: 'VD: Tường gạch hầm ngục + cột đuốc, hoặc sprite nhân vật tay cầm đèn lồng',
        defaultValue: 'Tường đá hầm ngục, rương báu & sprite nhân vật tay cầm kiếm phép 2D',
      },
      {
        key: 'engine_2d_pipeline',
        label: 'Engine sử dụng 2D Light',
        placeholder: 'VD: Godot 4 CanvasTexture (Light2D), Unity URP 2D Renderer, hoặc GameMaker',
        defaultValue: 'Godot 4 CanvasTexture (PointLight2D) / Unity URP 2D Renderer (Secondary Textures)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc mô tả ngắn "muon sprite 2d bat anh sang duoc duoc nhu dead cells", hãy nêu giả định hợp lý và tự hướng dẫn quy trình miễn phí dùng **Laigter** (open-source), kết hợp tô bản đồ độ cao thủ công (Hand-painted Height Mask) trong Krita và setup đúng trong {{engine_2d_pipeline}} , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'KHÔNG TẠO NORMAL TỪ NẾP VẼ TỐI TRỰC TIẾP: Nếu ném thẳng ảnh 2D có nét viền đen vào tool sinh Normal, công cụ sẽ hiểu nhầm nét mực là rãnh sâu bị lỗi bẹp giả; BẮT BUỘC dùng Krita vẽ nhanh `Volume Height Paint` (trắng nhô ra, xám lùi sâu) hoặc dùng Blender Smooth Sphere Normal Bake cho sprite 2D.',
      'CHỐNG RÒ SÁNG KHI LẬT NHÂN VẬT (`flip_h`): Chỉ rõ lỗi kinh điển khi lật sprite khiến hướng đèn Normal map trên trục X bị ngược chiều, kèm cách xử lý Shader / Engine.',
      'CHỈ DÙNG công cụ miễn phí: **Laigter** (open-source), **Krita** (Phong/Tangent Normal filter hoặc vẽ height), **Blender**. ',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Cách Vẽ nhanh Layer `Volume Height Map` Trong Krita (Mất 3 Phút) Cho {{sprite_target_2d}} Trước Khi Đưa Vào Laigter.',
      'Thông Số Chuẩn Trong Laigter (Diffuse, Height, Specular Threshold, Softness, Parallax) & Cách Vẽ Tách Kênh `Emission Mask` (Đuốc, Cổ Ngữ, Mắt Sáng).',
      'Hướng Dẫn Đóng Gói & Gắn `CanvasTexture` / `Sprite Secondary Textures` Trong {{engine_2d_pipeline}}.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cách Khắc Phục Lỗi Đảo Chiều Ánh Sáng Trục X Khi Nhân Vật 2D Quay Trái/Phải (`scale.x = -1` vs `flip_h`).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng khi di chuyển 1 ngọn đèn màu đỏ/vàng quay 360 độ quanh sprite trong engine xem hướng phồng lồi trên mũi, áo giáp và gạch đá phản xạ đúng chiều vật lý.',
  },
  {
    id: 'free-krita-inkscape-game-ui-hud-9slice-kit',
    title: 'Thiết Kế Bộ HUD Game, Thanh Máu, Khung Kho Đồ & 9-Slice UI Panel Bằng Inkscape + Krita (Free)',
    summary:
      'Thiết kế UI game chuẩn vector phóng to không vỡ (Inkscape) rồi lên chất liệu đồng/gỗ/parchment trong Krita, cắt 9-slice co giãn gọn đẹp mọi tỷ lệ màn hình.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Vector-to-Painterly 9-Slice Game UI Kit',
    authorRole: 'Senior Game UI/UX Technical Artist',
    roleFocus:
      'thiết kế bộ HUD, khung đối thoại và UI panel 9-slice chuyên nghiệp bằng Inkscape và Krita miễn phí',
    tags: [
      'game-ui',
      '9slice',
      'inkscape',
      'krita',
      'free-tools',
    ],
    votes: 372,
    copies: 1130,
    variables: [
      {
        key: 'ui_genre_aesthetic',
        label: 'Thể loại game & chất liệu khung UI',
        placeholder:
          'VD: Dark Fantasy khung đồng cổ chạm khắc + đá phiến, hoặc Cozy Game khung gỗ sồi + giấy da',
        defaultValue: 'Action RPG Dark Fantasy: Khung đồng xỉn chạm hoa văn, ngọc cầu máu/mana & nền đá tối',
      },
      {
        key: 'ui_screens_needed',
        label: 'Các thành phần HUD & cửa sổ cần tạo',
        placeholder: 'VD: Thanh HP/MP/Stamina, Hotbar 8 skill, Tooltip vật phẩm, Button 3 trạng thái',
        defaultValue: 'Minimap/Orbs HUD, Hotbar 8 Skill, Inventory Frame 9-Slice, Item Tooltip & 3-State Button',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "ve ui hud thanh mau khung do cho game", hãy nêu giả định hợp lý và tự áp dụng quy trình Inkscape Vector Silhouette → Krita Texture & Bevel → 9-Slice Safe Padding và xuất trọn gói ngay không hỏi vòng vo.',
    constraints: [
      'KỶ LUẬT 9-SLICE: Khung panel & button BẮT BUỘC chia rõ vùng góc cố định (Corner Insets) và vùng dải lặp/giãn phẳng (Center Tile/Stretch Edge) — CẤM vẽ họa tiết chéo chạy dọc cạnh giãn khiến khung bị méo rách khi đổi kích thước.',
      'CHỐNG RỐI MẮT TRONG COMBAT: Nền bảng Inventory/Tooltip phải đạt tối thiểu độ mờ đục `80–90%` hoặc Gaussian Blur tối để chữ nhỏ luôn đạt độ tương phản >= `4.5:1` trên mọi địa hình sáng tối.',
      'ĐỦ TRẠNG THÁI TƯƠNG TÁC: Mọi nút bấm & slot skill phải thiết kế đủ `Normal / Hover / Pressed / Disabled / Cooldown Mask`.',
    ],
    deliverables: [
      'Bản Dựng Vector Nền Trong Inkscape (Lưới Đều, Bo Góc Chẵn Pixel, Đủ Biến Thể {{ui_screens_needed}}) Cho {{ui_genre_aesthetic}}.',
      'Quy Trình Đổ Chất Liệu Đá/Kim Loại/Chạm Khắc Chiều Sâu Trong Krita (Bevel Inner Shadow + Wear + Gold Rim Highlights).',
      'Thông Số Cắt Lưới `9-Slice Margin (Top, Right, Bottom, Left px)` Và Cách Thiết Kế Thanh Máu Có Lớp Giật Đỏ Chậm (Damage Lag Bar).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Bộ Asset Atlas + Bảng Màu Hex Cho Các Cấp Độ Phẩm Chất Item (Common/Magic/Rare/Unique) Sẵn Sàng Kéo Vào Engine.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test kéo giãn bảng khung 9-slice ra các tỷ lệ `200x60 px` và `900x500 px` để khẳng định 4 góc trang trí không biến dạng.',
  },
  {
    id: 'free-libresprite-pixelorama-isometric-tileset',
    title: 'Vẽ Pixel Art Tileset Isometric & Sprite Nhân Vật Chuẩn Lưới Bằng LibreSprite / Pixelorama (Free)',
    summary:
      'Thay thế Aseprite miễn phí 100%: làm chủ Pixelorama/LibreSprite để vẽ tileset autotile, tường Isometric 2:1 và sprite nhân vật không bị lỗi pixel lệch (mixels) hoặc đường răng cưa gãy (jaggies).',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Pixel Art Craft & Tilemap Autotile Rules',
    authorRole: 'Senior Pixel Art Director',
    roleFocus:
      'thiết kế pixel art sprite và bộ tileset autotile chuẩn lưới 100% miễn phí bằng LibreSprite và Pixelorama',
    tags: [
      'pixel-art',
      'libresprite',
      'pixelorama',
      'free-tools',
      'tilemap',
    ],
    votes: 363,
    copies: 1110,
    variables: [
      {
        key: 'pixel_world_spec',
        label: 'Chủ đề pixel art & cỡ lưới tile',
        placeholder: 'VD: Top-down dungeon 16x16 px hoặc Isometric dark RPG 64x32 px, palette tối giản',
        defaultValue: 'Dark Fantasy Dungeon 32x32 px (hoặc Isometric 64x32 px) dùng palette 24–32 màu Lospec',
      },
      {
        key: 'animation_cycle_target',
        label: 'Các ô tile & animation sprite cần làm',
        placeholder: 'VD: 16-tile blob terrain + tường, đuốc cháy 4f, hero walk/attack 6f',
        defaultValue: 'Bộ Autotile sàn/tường (16 hoặc 47-tile Blob) + Đuốc cháy 4f + Hero Idle/Walk/Attack 6f',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc mô tả pixel art ngắn gọn hoặc chưa chọn kích thước tile, hãy nêu giả định hợp lý và tự chuẩn hóa về lưới `32x32` (hoặc `64x32` cho isometric), chọn bảng màu giới hạn `24–32 màu` từ Lospec có Hue-Shifting sẵn và xuất hướng dẫn chi tiết ngay không hỏi vòng vo.',
    constraints: [
      'CẤM "MIXELS" & PILLOW SHADING: Tất cả asset trong cùng màn hình phải tuân thủ 1 kích thước pixel thống nhất; tuyệt đối tránh viền tối bo tròn đều xung quanh không rõ hướng sáng (Pillow Shading).',
      'SỬA ĐƯỜNG NÉT GÃY & CỤM ĐƠN (JAGGIES & ORPHANS): Chỉ rõ quy tắc giảm pixel thừa ở góc L (doubles) để đường cong kiếm/áo choàng mướt mắt.',
      'CHỌN ĐÚNG CÔNG CỤ MÃ NGUỒN MỞ: Dùng **LibreSprite** (fork miễn phí của Aseprite) hoặc **Pixelorama** (viết trên Godot, hỗ trợ trực tiếp isometric grid & palette).',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Quy Tắc Chọn Bảng Màu Hue-Shifting (Tối Lạnh ↔ Sáng Ấm) Cho {{pixel_world_spec}} & Thiết Lập Lưới Isometric `2:1` / Orthogonal.',
      'Ma Trận Bố Trí Tilemap `16-Tile / 47-Tile Blob Autotile` Đủ Mọi Góc Tường Trong/Ngoài Cho {{animation_cycle_target}}.',
      'Quy Trình Vẽ Chuyển Động Pixel Nhanh (Block Silhouette 3 Màu Trước → Smear Frames → Anti-Alias Chọn Lọc → Tô Chi Tiết Cuối).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cấu Hình Import Chống Mờ Ảnh Trong Engine (Filter = `Nearest` / `Point No Filter`, Compression = `Lossless / Uncompressed`, Pixel Snap).',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng không có pixel kích thước lệch (sub-pixel rotation) và cấu hình import engine đã tắt lọc Bilinear/Mipmaps.',
  },
  {
    id: 'free-blender-grease-pencil-2d-vfx-spritesheet',
    title: 'Vẽ & Render Flipbook VFX 2D (Chém Kiếm, Khói Nổ, Sét Giật) Bằng Blender Grease Pencil Free',
    summary:
      'Dùng Blender Grease Pencil vẽ hiệu ứng chiêu thức 2D siêu mượt với onion skin, Sculpt Push để kéo dãn smear frame và thêm Glow/Distortion tự động từ Compositor.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'Grease Pencil Flipbook VFX Production',
    authorRole: 'Senior 2D/3D Hybrid VFX Artist',
    roleFocus:
      'vẽ animation VFX 2D và xuất sprite sheet flipbook chất lượng cao bằng Blender Grease Pencil miễn phí',
    tags: [
      'blender-free',
      'grease-pencil',
      'vfx-spritesheet',
      'skill-vfx',
      'flipbook',
    ],
    votes: 398,
    copies: 1240,
    variables: [
      {
        key: 'vfx_2d_effect',
        label: 'Hiệu ứng chiêu thức 2D muốn vẽ',
        placeholder: 'VD: Vệt chém trăng lưỡi liềm lửa đỏ, cột sét giáng, hoặc bùng khói độc nổ',
        defaultValue: 'Vệt chém kiếm lửa đỏ + Bùng khói va chạm & Tia sét nổ hình quạt 12 frames',
      },
      {
        key: 'flipbook_grid_spec',
        label: 'Bố cục Flipbook Sheet & tốc độ khung hình',
        placeholder: 'VD: Lưới 4x4 (16 frames @ 24fps), size 1024x1024 (256px/frame)',
        defaultValue: 'Flipbook 4x4 (12–16 frames @ 24fps), tổng atlas 1024x1024 px alpha trong suốt',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "ve hieu ung chem kiem no khoi 2d", hãy nêu giả định hợp lý và tự chia cấu trúc nhịp 3 pha (`1-2f Anticipation Flash -> 2-3f Peak Explosive Arc -> 6-10f Erode & Dissolve Wisps`), bật Onion Skinning và xuất quy trình Grease Pencil ngay không hỏi vòng vo.',
    constraints: [
      'NGUYÊN TẮC HÌNH KHỐI VFX ĐẸP: Tạo đường nét sắc nhọn hình lưỡi liềm/sóng nhọn biến thiên (Tapered Strokes) + chia mảng sáng tâm (White-Yellow Core) và viền ngoài (Red/Orange/Violet Halo) bằng Grease Pencil Effects (`Glow` + `Rim`).',
      'TẬN DỤNG SCULPT `PUSH` & `TIME OFFSET` MODIFIER TRONG BLENDER: Không phải vẽ lại từng frame từ đầu — kéo dãn frame hiện tại cho tan rã mượt mà thay vì vẽ mới cứng đơ.',
      'KHÓA CỐ ĐỊNH KHUNG AN TOÀN: Mọi nét vẽ của frame đỉnh (Peak Frame) phải lọt gọn trong vùng 85% khung camera Orthographic, tuyệt đối không bị cắt mất rìa khi đóng vào lưới {{flipbook_grid_spec}}.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Thiết Lập Blender 2D Animation Workspace & Camera Orthographic `1:1` Cho {{vfx_2d_effect}}.',
      'Kịch Bản Từng Frame Theo Pha 1–2–3 (Anticipation Spark → Peak Impact Shape → Erosion & Breaking Wisps) Dùng Onion Skinning.',
      'Công Thức Grease Pencil Visual Effects + Compositor (`Glare Fog Glow` + Premultiplied Alpha) Để Tia Sáng Rực Như Shader.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cách Nối 16 Frame Render Thành Tấm Flipbook Chuẩn {{flipbook_grid_spec}} Kèm Thiết Lập Particle Material (Flipbook Texture Animation) Trong Engine.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): xem lặp (Loop Playback) trong Blender đảm bảo ở tốc độ thực tế 24fps/30fps hiệu ứng tan biến sạch về Alpha = 0 ở frame cuối không bị khựng.',
  },
  {
    id: 'free-blender-shader-noise-vfx-texture-baker',
    title: 'Bake Bộ Noise Texture VFX Dùng Chung (Voronoi, Swirl, Vết Nứt, Khói) Bằng Blender Shader Nodes',
    summary:
      'Thay vì xin/tải texture VFX lộn xộn trên mạng, tự dùng Blender Shader Nodes (Noise, Voronoi, Wave) + Bake Plane để đẻ ra bộ texture VFX 100% seamless và bản quyền sạch.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Procedural VFX Texture Pack Generation',
    authorRole: 'Senior Real-Time VFX Artist',
    roleFocus:
      'tổng hợp và bake thư viện texture noise chuyên dụng cho shader VFX game bằng Blender Shader Nodes',
    tags: [
      'blender-free',
      'vfx-textures',
      'skill-vfx',
      'shader',
      'voronoi',
    ],
    votes: 416,
    copies: 1320,
    variables: [
      {
        key: 'vfx_textures_needed',
        label: 'Các loại texture VFX muốn bake',
        placeholder:
          'VD: Lửa cuộn, sóng sét, vết nứt mặt đất, khói tan (dissolve mask), vòng tròn ma pháp',
        defaultValue: 'Combo 6 texture grayscale VFX: Fire Wisp, Erosion Noise, Ground Cracks, Caustics/Lightning, Radial Gradient, Channel-Packed RGBA',
      },
      {
        key: 'packing_resolution',
        label: 'Độ phân giải & đóng gói kênh R-G-B-A',
        placeholder: 'VD: 512x512 px Grayscale hoặc gộp 3 mask vào 1 file RGB tiết kiệm bộ nhớ',
        defaultValue: '512x512 px Channel-Packed RGB (R=Soft Noise, G=Sharp Voronoi, B=Curl Gradient)',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ gõ "lam texture cho hieu ung skill", hãy nêu giả định hợp lý và tự lập bộ 6 texture cốt lõi nhất đủ làm 80% mọi skill ARPG (Lửa, Băng, Sét, Máu, Khói, Portal) và chỉ rõ công thức node UV Seamless trên một mặt Plane Blender , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'LẶP LIỀN MẠCH TUYỆT ĐỐI (TRUE SEAMLESS IN SHADERS): Dùng công thức ánh xạ tọa độ `UV` qua hình cầu/hình xuyến 4D (`4D Noise/Voronoi` phối trộn hàm sin/cos hoặc `Tileable 4D Torus Mapping`) để texture cuộn UV `panning` vô tận trong shader không bao giờ lộ vết cắt.',
      'KHÔNG NƯỚNG NHẦM MÀU (LINEAR DATA): Khi bake map Grayscale cho Mask VFX, đặt Color Space = `Non-Color` / `Raw` và tắt Lighting (`Emission Shader -> Bake Emit Pass`) để giữ chính xác độ dốc toán học 0..1.',
      'TỐI ƯU ĐÓNG GÓI KÊNH: Hướng dẫn trộn 3 map Grayscale khác nhau vào 3 kênh `R`, `G`, `B` bằng node `Combine Color` trong Blender để shader lấy 1 lúc 3 mask chỉ qua 1 lần đọc texture (texture sample).',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Công Thức Node Blender `Seamless 4D Torus Noise Mapping` (Bảo Đảm Cuộn 100% Mượt Không Vết Nối).',
      '6 Công Thức Node Cụ Thể Tạo {{vfx_textures_needed}} (Kèm ColorRamp, Vector Math & Distortion Mix).',
      'Thiết Lập Đóng Gói `Combine Color (R+G+B)` Và Quy Trình Bake Ra Ảnh {{packing_resolution}} Bằng `Cycles Emit Pass`.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Cách Dùng Chính Bộ Texture Vừa Bake Để Tạo Shader Lửa / Hòa Tan (Dissolve) Trong Godot / Unity / Unreal.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng lại công thức 4D Torus `(cos(2πu), sin(2πu), cos(2πv), sin(2πv))` trong Blender Shader Nodes bảo đảm u=0 khớp 100% với u=1 và v=0 khớp v=1.',
  },
  {
    id: 'free-blender-cloth-cape-baking-game-bones',
    title: 'Biến Áo Choàng & Cờ Vải Mô Phỏng Trong Blender Thành Xương Game Nhẹ Hoặc Shader Bay Gió',
    summary:
      'Làm áo choàng phấp phới giống nhân vật Diablo / Dark Souls mà không làm treo máy: chọn giữa chuỗi 4–6 xương động lực học, Shape Keys bake, hay Vertex Shader Mask.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Cloth Simulation to Real-Time Game Rig/Shader',
    authorRole: 'Principal Character Rigging Technical Artist',
    roleFocus:
      'chuyển đổi mô phỏng vải Cloth Simulation từ Blender sang hệ xương nhẹ hoặc vertex shader chạy thời gian thực trong game engine',
    tags: [
      'blender-free',
      'cloth',
      'rigging',
      'game-animation',
      'free-tools',
    ],
    votes: 337,
    copies: 960,
    variables: [
      {
        key: 'cloth_element',
        label: 'Phần vải/tóc cần rung chuyển trong game',
        placeholder: 'VD: Áo choàng dài rách gấu, cờ chiến bang hội, dải lụa hông, hay tóc dài',
        defaultValue: 'Áo choàng rách gấu nhân vật + dải băng hông dài trong game hành động 3rd-person / Isometric',
      },
      {
        key: 'runtime_method',
        label: 'Phương pháp chạy trong engine mong muốn',
        placeholder: 'VD: Chain Bone Dynamics (Godot SpringBone / Unity Cloth / UE KawaiiPhysics) hoặc Vertex Shader',
        defaultValue: 'Bone Chain (4–5 xương vật lý nhẹ) cho áo choàng chính + Vertex Shader Mask cho gấu áo phụ',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc người dùng chỉ hỏi "lam ao choang bay cho nhan vat game bang blender", hãy nêu giả định hợp lý và tự phân biệt rõ khi nào dùng Xương Xích (Bone Chain Spring) và khi nào Bake Loop vào Idle Animation hoặc dùng Vertex Wind Shader rồi xuất ngay không hỏi vòng vo.',
    constraints: [
      'CẤM XUẤT MESH CLOTH SIM RAW HÀNG NGÀN FRAME VERTEX CACHE (.mdd/.abc) CHO GAME THƯỜNG: Rất nặng và không tương thích linh hoạt khi nhân vật xoay chuyển; BẮT BUỘC dùng {{runtime_method}}.',
      'KHẮC PHỤC LỖI XUYÊN LƯNG (CLIPPING): Thiết kế Weight Gradient mượt giữa xương Spine/Shoulder và dãy xương áo choàng + đặt góc giới hạn (Angle Limit / Capsule Collider) ở lưng và mông.',
      'MẸO BAKE LOOP CHO CỜ XÍ / ÁO ĐỨNG YÊN: Nếu dùng Cloth Sim Blender cho Cờ hay Mành rèm môi trường, hướng dẫn kỹ thuật Cross-Fade MDD/Shape Keys để animation lặp vòng `0..60f` không bị khựng.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Bảng So Sánh 3 Cách Đưa Vải Vào Game (Bone Chain Spring vs Vertex Wind Shader vs Loop Shape-Key Bake) Theo Chi Phí CPU/GPU.',
      'Quy Trình Dựng Dây Xương & Gradient Weight Paint Mượt (Tắt Đứt Gãy Tam Giác) Cho {{cloth_element}} Trong Blender.',
      'Công Thức Tô `Vertex Color R/G` Để Lập Trình Shader Bay Gió Rách Gấu Kết Hợp Phối Sóng Sin Nhiều Tần Số.',
      'Checklist Thiết Lập Capsule Collider & Spring/Stiffness Trong {{runtime_method}} Để Nhân Vật Lộn Nhào Không Bị Lật Ngược Áo Choàng.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): test chạy động tác nhảy & lăn tránh đòn (Dodge Roll) kiểm chứng xương áo choàng không xuyên thẳng vào ngực hay bị kéo dài bất thường.',
  },
  {
    id: 'free-blender-character-modular-equipment-swap',
    title: 'Hệ Thống Thay Đổi Giáp Mũ Vũ Khí Modular Dùng Chung 1 Bộ Xương Trong Blender (Data Transfer)',
    summary:
      'Làm nhân vật mặc đồ nhặt rớt trong game RPG (như Diablo IV, PoE 2, DST): hướng dẫn cắt thân nhân vật theo module và truyền Weight Paint chuẩn 100% không hở khe.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Studio',
    framework: 'Modular Character Equipment & Weight Transfer System',
    authorRole: 'Lead Modular Character Pipeline TD',
    roleFocus:
      'thiết kế nhân vật game có thể tháo lắp trang bị mũ/áo giáp/găng/giày dùng chung 1 skeleton trong Blender',
    tags: [
      'blender-free',
      'character-asset',
      'modular-armor',
      'rigging',
      'free-tools',
    ],
    votes: 429,
    copies: 1340,
    variables: [
      {
        key: 'equipment_slots',
        label: 'Các ô trang bị muốn thay đổi',
        placeholder: 'VD: Head (Mũ/Tóc), Torso (Giáp ngực), Hands (Găng), Legs/Boots (Giày)',
        defaultValue: '5 Slots: Head (Mũ/Tóc), Chest (Áo giáp), Shoulders (Vai), Hands (Găng), Boots (Giày)',
      },
      {
        key: 'engine_skeleton_sharing',
        label: 'Engine triển khai gộp xương',
        placeholder: 'VD: Godot Skeleton3D, Unity SkinnedMeshRenderer Retarget, UE5 Leader Pose Component',
        defaultValue: 'Godot 4 Skeleton3D / Unity SkinnedMeshRenderer / UE5 Leader Pose Component',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ gõ "lam sao de nhan vat mac do khac nhau khi nhat trang bi", hãy nêu giả định hợp lý và tự thiết kế hệ Body Split Zones + Reference Mannequin Weight Transfer trong Blender và cơ chế đồng bộ xương trong engine ngay không hỏi vòng vo.',
    constraints: [
      'KHÓA VỊ TRÍ ĐƯỜNG CẮT MODULE (SEAM LOOPS): Các chỗ tách giữa Cổ-Ngực, Cổ Tay, Cổ Chân PHẢI dùng chung cùng 1 vòng đỉnh (Edge Loop) trùng khít 100% vị trí & có **Normal giống hệt nhau** để ghép đồ không lộ đường gờ sáng tối.',
      'CHỐNG XUYÊN THỊT KHI MẶC GIÁP (CLIPPING PREVENTION): Dựng 2 chiến lược rõ ràng: Ẩn sub-mesh thịt bên dưới giáp (Body Culling Groups) hoặc tạo giáp bọc rộng hơn `1.5–2cm` nhưng dùng chung Weight Paint từ thân gốc qua `Data Transfer (Nearest Face Interpolated)`.',
      'PHẢI CÓ 1 FILE `Master_Skeleton.blend` DUY NHẤT: Tuyệt đối cấm mỗi bộ giáp export ra một bộ xương khác thứ tự tên hoặc khác Roll/Rest Pose.',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Sơ Đồ Phân Chia Vùng Cơ Thể Chuẩn {{equipment_slots}} (Vị Trí Cắt Đường Viền Vòng Cổ, Cổ Tay, Đầu Gối An Toàn Không Biến Dạng Khi Co Duỗi).',
      'Quy Trình Copy Weight Paint Siêu Chính Xác Từ `Base_Mannequin` Sang Giáp Nặng Nhiều Lớp Bằng `Data Transfer Modifier` + `Limit Total 4 Bones/Vertex` Trong Blender.',
      'Cách Khóa Custom Normals Ở Đường Nối Da Thịt & Quy Ước Đặt Tên Mesh/Armature Khi Xuất GLB/FBX.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Hướng Dẫn Gắn Tất Cả Mảnh Vào 1 Bộ Xương Chạy Animation Chung Trong {{engine_skeleton_sharing}}.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng mọi mảnh giáp sau khi nhận Weight đều đảm bảo tối đa 4 bones ảnh hưởng trên mỗi vertex (`Normalize All -> Limit Total 4`) để không lỗi skinning trong engine.',
  },
  {
    id: 'free-blender-baked-lightmap-vertex-color-tricks',
    title: 'Dùng Vertex Color & Baked AO Trong Blender Làm Đẹp Asset Indie Ngang AAA Với Chi Phí GPU = 0',
    summary:
      'Bí quyết của các game indie bán chạy: nhúng trực tiếp bóng kẹt góc AO, vết bẩn chân tường và chuyển sắc độ vào Vertex Color / Lightmap để vật thể có chiều sâu kể cả trên máy yếu.',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Vertex-Color Shading & Micro-Contrast Optimization',
    authorRole: 'Senior Rendering Optimization Artist',
    roleFocus:
      'tối ưu chất lượng hiển thị bề mặt và chiều sâu ánh sáng cho game indie bằng Vertex Color và Baked Ambient Occlusion từ Blender',
    tags: [
      'blender-free',
      'vertex-color',
      'optimization',
      'shader',
      'free-tools',
    ],
    votes: 331,
    copies: 940,
    variables: [
      {
        key: 'scene_type_goal',
        label: 'Loại cảnh / asset muốn nâng độ sâu đồ họa',
        placeholder: 'VD: Tòa thành kiến trúc dùng Trim Sheet lặp đi lặp lại cần nhìn bẩn ở chân tường và góc tối',
        defaultValue: 'Tường thành & nội thất hầm ngục dùng Trim Sheet chung nhưng muốn có bóng góc tối và rêu chân tường khác nhau',
      },
      {
        key: 'vertex_channel_plan',
        label: 'Phân bổ 4 kênh màu đỉnh R-G-B-A',
        placeholder: 'VD: R=Rêu/Bùn ẩm, G=Nứt nẻ/Gỉ sét, B=Độ ám khói đen, A=Baked Ambient Occlusion',
        defaultValue: 'R=Rêu/Độ ẩm, G=Vết cháy/Khói, B=Gỉ sét/Vết nứt, A=Baked AO Góc Kẹt',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ hỏi "lam sao de map trim sheet khong bi lap va co chieu sau nhu game lon", hãy nêu giả định hợp lý và tự thiết lập kỹ thuật Multipurpose Vertex Color ({{vertex_channel_plan}}) bake trực tiếp trong Blender và nhân với Albedo trong Engine Shader , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'KỶ LUẬT MẬT ĐỘ LƯỚI CHO VERTEX PAINT: Vertex Color lưu trên đỉnh (Vertices), vì vậy tường phẳng quá thưa (chỉ 4 đỉnh ở 4 góc) sẽ không sơn được vết rêu chi tiết — cần chỉ rõ mức chia cạnh hợp lý (`Subdivide 1–2 lần` quanh góc tường/chân cột).',
      'BAKE AMBIENT OCCLUSION TRỰC TIẾP SANG VERTEX COLOR TRONG CYCLES: Trình bày đúng cấu hình `Cycles -> Bake Target: Active Color Attribute -> Ambient Occlusion` của Blender 3.4+/4.x (rất ít người biết, cực nhanh, không tốn thêm texture AO!).',
      'CHỐNG XÁM XỊT KHI NHÂN AO: Bắt buộc nhấn mạnh không nhân AO màu đen tuyền `0.0` vào màu Albedo; phải kẹp độ tối ở mức `0.35–1.0` hoặc dịch AO sang tông màu ấm/lạnh của môi trường.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Cách Bake Nhanh Ambient Occlusion Thẳng Vào `Color Attribute` (Không Cần Tạo Texture Map) Trong Blender Cycles.',
      'Quy Trình Sơn Rêu, Vết Nước Thấm Chân Tường & Độ Mài Mòn Qua Kênh {{vertex_channel_plan}} Cho {{scene_type_goal}}.',
      'Code Shader Ngắn (GLSL Godot / HLSL Unity) Đọc 4 Kênh RGBA Từ Vertex Color Để Pha Texture Thứ 2 + Nhân Tint Màu Tự Nhiên.',
      'Bảng Tổng Hợp Thông Số Dùng Ngay: Checklist So Sánh Dung Lượng VRAM Tiết Kiệm Được So Với Cách Tạo Texture Độc Lập Cho Từng Tòa Nhà.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng `Cycles Bake -> Target: Active Color Attribute` sử dụng đúng Color Space `Linear` (Byte/Float Color) để kết quả khi đưa sang Godot/Unity/UE5 không bị gắt tương phản Gamma.',
  },
  {
    id: 'free-blender-python-bpy-asset-validator-lod',
    title: 'Script Python `bpy` Kiểm Định Lỗi Asset Hàng Loạt, Tạo Auto-LOD0/1/2 & Xuất GLB/FBX Chuẩn Engine',
    summary:
      'Viết script Blender Python tự động quét 50 model trong scene: kiểm tra scale chưa Apply, đỉnh lủng non-manifold, UV chồng lấn, tự sinh LOD1/LOD2 và xuất đúng chuẩn tên engine.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Studio',
    framework: 'Automated Blender Asset QA & Multi-LOD Exporter',
    authorRole: 'Principal 3D Pipeline Automation Engineer',
    roleFocus:
      'viết công cụ Python bpy trong Blender tự động kiểm định lỗi hình học, tạo LOD nhiều cấp và xuất hàng loạt tài nguyên game chuẩn xác',
    tags: [
      'python-bpy',
      'blender-free',
      'lod',
      'qa',
      'glb',
    ],
    votes: 441,
    copies: 1380,
    featured: true,
    variables: [
      {
        key: 'qa_validation_rules',
        label: 'Các lỗi bắt buộc quét tự động',
        placeholder:
          'VD: Chưa Apply Scale/Rotation != 1, UV map trống, Non-manifold edges, mặt lộn Normal, hơn 2 materials',
        defaultValue:
          'Unapplied Scale/Rot, Thiếu UVMap, >2 Material Slots, Non-Manifold Edges, Origin lệch khỏi sàn Z=0',
      },
      {
        key: 'lod_export_spec',
        label: 'Tỷ lệ LOD & chuẩn xuất file',
        placeholder: 'VD: LOD0 (100%), LOD1 (50%), LOD2 (20%) xuất GLB cho Godot/Unity',
        defaultValue: 'LOD0 (100%), LOD1 (50%), LOD2 (25%) — xuất GLB (Tangent + Apply Modifiers) theo từng Collection',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc người dùng chỉ nói "viet tool blender check loi roi tu xut fbx glb", hãy nêu giả định hợp lý và tự chọn Blender 4.x API chuẩn, xử lý mọi rule kiểm tra phổ biến trong {{qa_validation_rules}} và viết trọn vẹn file Python chạy được ngay trong Scripting Workspace , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'CHỈ DÙNG API BLENDER 4.x HỢP LỆ: Không dùng API cũ đã bị xóa từ Blender 2.8/3.x; dùng `bmesh` cho quét Non-Manifold và `bpy.ops.export_scene.gltf` / `fbx` với đúng tham số export selected.',
      'KHÔNG ĐỂ SCRIPT SỬA HỦY HOẠI DỮ LIỆU GỐC MÀ KHÔNG CẢNH BÁO: Tách rõ chế độ `Report Only (QA Audit)` và `Auto-Fix + Export LODs`; mọi LOD tạo tạm phải dọn sạch hoặc đẩy vào thư mục/collection riêng có hậu tố `_LOD0`, `_LOD1`, `_LOD2`.',
      'IN BÁO CÁO RÕ RÀNG: Cuối script bắt buộc in bảng `[PASS / FAIL]` từng object kèm tên lỗi cụ thể ra System Console / Popup.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Full Script Python `bpy` Đầy Đủ (Không Bỏ Lửng `...`) Quét Đủ Bộ Rule {{qa_validation_rules}} Kèm Chế Độ Sửa Nhanh Transform/Origin.',
      'Hàm Tự Động Tạo Bộ {{lod_export_spec}} Với Decimate Preserve UV & Boundary.',
      'Hàm Xuất Batch Theo Từng Object/Collection Thành Tệp Riêng Biệt Kèm Hậu Tố Chuẩn Godot (`-lod0`, `-col`) Hoặc Unreal (`LOD0`, `UCX_`).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Hướng Dẫn Đóng Gói Thành Nút Bấm Ngay Thanh Sidebar (`N-Panel`) Để Artist Bấm 1 Click Không Cần Mở Script Editor.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): rà soát lại mọi lệnh `bpy.ops` trong `bmesh`/edit-mode đều đảm bảo chọn đúng `context.view_layer.objects.active` và trả về `OBJECT` mode sạch sẽ kể cả khi có lỗi.',
  },
  {
    id: 'free-audacity-vital-game-combat-sfx-layering',
    title: 'Làm Hiệu Ứng Âm Thanh Game (Chém Kiếm, Nổ Phép, Bước Chân) 100% Free Với Audacity + Vital Synth',
    summary:
      'Asset game không thể thiếu âm thanh: phối âm thanh thật miễn phí (Freesound CC0) + tổng hợp âm phép bằng Vital Synth miễn phí + nén và layering trong Audacity.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Starter',
    framework: '3-Layer Combat Audio Foley & Free Synth Workflow',
    authorRole: 'Senior Game Sound Designer',
    roleFocus:
      'thiết kế và hòa âm hiệu ứng âm thanh chiến đấu, phép thuật và bước chân game bằng phần mềm miễn phí Audacity và Vital Synth',
    tags: [
      'sfx',
      'audio',
      'audacity',
      'vital-synth',
      'free-tools',
    ],
    votes: 326,
    copies: 910,
    variables: [
      {
        key: 'sfx_action_target',
        label: 'Âm thanh chiêu thức hoặc tương tác cần làm',
        placeholder: 'VD: Kiếm chém rít gió + va giáp thép, hoặc cầu lửa bùng nổ hầm ngục, hoặc rương gỗ mở',
        defaultValue: 'Cú vung rìu nặng nện xuống đất kèm sóng lửa bùng nổ & tiếng hét quái vật',
      },
      {
        key: 'target_audio_spec',
        label: 'Định dạng xuất & số biến thể tránh nhàm tai',
        placeholder: 'VD: WAV/OGG 44.1kHz, 4 biến thể ngẫu nhiên cho mỗi đòn đánh',
        defaultValue: '4 biến thể pitch/timbre mỗi SFX, OGG/WAV 48kHz chuẩn hóa -14 LUFS',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "lam tieng danh nhau phep thuat mien phi", hãy nêu giả định hợp lý và tự áp dụng mô hình **3-Layer SFX Stacking** (`Transient Snap + Body Mid Punch + Sub-Bass Tail`), chỉ rõ nguồn tìm foley CC0 sạch bản quyền và xuất quy trình từng bước trong Audacity/Vital , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'CÔNG THỨC 3 TẦNG BẮT BUỘC: Không bao giờ dùng 1 file thu đơn lẻ làm tiếng chiêu thức; luôn ghép 3 lớp: `Whoosh/Transient` (tạo tốc độ), `Mid Body Crisp` (tạo chất liệu kim loại/lửa/xương), `Sub-Bass 40–90Hz` (tạo sức nặng đòn đánh).',
      'CHỐNG MỆT TAI & CẮT ĐỈNH (ANTI-FATIGUE & ANTI-CLIPPING): Bắt buộc cắt dải tần số chói tai (`EQ Notch 2–4kHz` khi spam nhiều hit), thêm `Limiter -1 dB` chống rè loa và tạo đủ {{target_audio_spec}} để người chơi nghe 1000 lần không bị chán.',
      'SẠCH BẢN QUYỀN 100%: Chỉ hướng dẫn dùng **CC0 Public Domain** (Sonniss GDC Free Archive, Freesound lọc CC0, tự thu bằng điện thoại + xử lý Audacity/Vital Synth miễn phí).',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Kịch Bản Tách 3 Lớp Âm Thanh (Transient / Body / Sub & Tail) Cho {{sfx_action_target}}.',
      'Công Thức Tạo Tiếng Sub-Bass Boom, Tiếng Rít Lửa / Ma Pháp Năng Lượng Trong **Vital Synth (Free)** Không Cần Thu Âm Ngoài.',
      'Chuỗi Xử Lý FX Trong **Audacity**: Time Shift Bù Pha, Pitch Shift Tạo Trọng Lượng, EQ Tách Dải & Limiter Xuất {{target_audio_spec}}.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Thiết Lập Random Pitch (`0.92–1.08`) & Volume Jitter Trong Engine Để 1 File Có Thể Đẻ Thêm Cảm Giác Đa Dạng Tức Thì.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm tra Peak âm lượng tổng không vượt `-1.0 dBFS` và kiểm chứng âm thanh vẫn nghe rõ lực đấm ngay cả trên loa laptop nhỏ (dải mid-low 150–300Hz).',
  },
  {
    id: 'free-godot-unity-asset-import-lookdev-scene',
    title: 'Xây Phòng Lookdev Hiệu Chuẩn Asset Game (Macbeth Chart, Chrome/Grey Ball, Scale Mannequin)',
    summary:
      'Tránh lỗi asset nhìn trong Blender rất đẹp nhưng vào Unity/Godot bị cháy sáng hay đen thui: tạo 1 Lookdev Calibration Scene chuẩn phim/AAA để kiểm mọi asset vừa xuất.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Engine Lookdev Calibration & Shader Parity QA',
    authorRole: 'Senior Lookdev & Lighting Technical Artist',
    roleFocus:
      'thiết kế Lookdev Calibration Scene trong Godot/Unity/Unreal để kiểm chuẩn vật liệu PBR, màu sắc và tỷ lệ kích thước của mọi asset game',
    tags: [
      'lookdev',
      'pbr',
      'godot',
      'unity',
      'free-tools',
    ],
    votes: 348,
    copies: 1030,
    variables: [
      {
        key: 'engine_choice',
        label: 'Game engine kiểm định asset',
        placeholder: 'VD: Godot 4 (Forward+), Unity 6 URP, hoặc Unreal Engine 5',
        defaultValue: 'Godot 4 Forward+ / Unity URP',
      },
      {
        key: 'game_biome_presets',
        label: '3 kịch bản ánh sáng biome của game bạn',
        placeholder: 'VD: Hầm ngục đuốc lửa tối, Rừng sương mù chiều, Ngoài trời nắng trưa',
        defaultValue: '3 ánh sáng: Hầm ngục đuốc ấm tối, Bầu trời sương mù âm u, Đêm trăng xanh',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "vào game vật liệu bị xỉn hay chói khác hẳn blender", hãy nêu giả định hợp lý và tự phân tích nguyên nhân Tonemapper (ACES/AgX) + sRGB Roughness Mistake và thiết kế trọn bộ Lookdev Scene cho {{engine_choice}} ngay không hỏi vòng vo.',
    constraints: [
      'BẮT BUỘC PHÁT HIỆN LỖI IMPORT KINH ĐIỂN: Kiểm tra Albedo dùng `sRGB`, còn Normal / Roughness / Metallic / ORM PHẢI tắt sRGB (`Linear`). Nếu Roughness nhầm sRGB, kim loại và đá sẽ bị bệt nhựa!',
      'ĐỒNG BỘ TONEMAPPER: Đối chiếu Blender **AgX / Filmic** với ACES / AgX trong {{engine_choice}} để không sai lệch màu sắc khi xuất sang game.',
      'KHÓA 3 ĐÈN & VẬT ĐỐI CHỨNG: BẮT BUỘC có quả cầu xám 18% (`Greyball 0.18`), quả cầu gương (`Chrome Metallic 1.0, Rough 0.05`) và hình nộm người cao `1.8m` đặt cạnh mọi asset.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Sơ Đồ Setup Lookdev Calibration Scene Trong {{engine_choice}} (HDRI Trung Tính + 3 Biến Thể {{game_biome_presets}}).',
      'Quy Chuẩn 4 Vật Đối Chứng Bắt Buộc (18% Grey Ball, Mirror Ball, Roughness Calibration Steps 0.1..0.9, Mannequin 1.8m).',
      'Bảng Xử Lý Nhanh 5 Bệnh Thường Gặp Khi Asset Từ Blender/AI Vào Engine (Roughness Bị Chói, Normal Lộn Ngược Y-/Y+, Kim Loại Bị Đen, Scale Lệch 100x, Sắp Xếp UV Mipmap Seam).',
      'Checklist Nghiệm Thu 60 Giây Trước Khi Đưa Asset Vào Sản Xuất Màn Chơi.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): đặt quả cầu Chrome bên cạnh asset dưới ánh sáng trung tính để xác nhận reflections bầu trời không cháy trắng bất thường.',
  },
  {
    id: 'free-ai-3d-prop-batch-sheet-environment-dressing',
    title: 'Đẻ Nhanh 20 Đạo Cụ Môi Trường (Đèn Lồng, Bia Mộ, Xương, Rương) Qua AI Sheet → Hunyuan3D → Atlas',
    summary:
      'Quy trình sản xuất nhanh cho solo dev: dùng AI sinh 1 sheet gồm 6–9 món đạo cụ đồng nhất style → cắt từng món chuyển sang 3D bằng Hunyuan3D/TRELLIS → gom chung 1 Texture Atlas.',
    category: 'Game & 3D Art',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Prop-Sheet-to-3D Atlas Batch Production',
    authorRole: 'Senior Indie Environment Pipeline Artist',
    roleFocus:
      'tăng tốc tạo hàng loạt đạo cụ trang trí màn chơi từ 1 concept sheet AI chuyển sang 3D và đóng gói chung Texture Atlas trong Blender',
    tags: [
      'free-tools',
      'hunyuan3d',
      'blender-free',
      'props',
      'texture-atlas',
    ],
    votes: 418,
    copies: 1330,
    variables: [
      {
        key: 'dressing_prop_pack',
        label: 'Chủ đề gói 15–20 đạo cụ cần làm',
        placeholder: 'VD: Quán trọ trung cổ (bàn, ghế, vại bia, đèn cầy, thùng), hoặc nghĩa địa u ám',
        defaultValue: 'Bộ 16 đạo cụ hầm ngục & nghĩa địa: Đèn lồng sắt, bia mộ vỡ, sọ nến, hòm gỗ, xích neo, lọ thuốc',
      },
      {
        key: 'atlas_budget',
        label: 'Ngân sách Atlas & số tam giác mỗi prop nhỏ',
        placeholder: 'VD: Gộp cả 16 prop vào chung 1 Texture Atlas 2048px, mỗi món < 800 tris',
        defaultValue: 'Gộp toàn bộ 16 prop vào 1 Texture Atlas 2048x2048 px, mỗi món <= 900 tris',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc bạn chỉ ghi "can lam nhieu do trang tri map cho nhanh va nhe", hãy nêu giả định hợp lý và tự chọn mô hình **Concept Sheet Grid -> Krita Split -> Hunyuan3D Batch -> Blender UV Transfer Pack into 1 Atlas** và xuất ngay hướng dẫn chi tiết , xuất kết quả ngay không hỏi vòng vo.',
    constraints: [
      'SINH THEO BẢNG (SHEET GENERATION) THAY VÌ ĐƠN LẺ: Sinh cùng lúc 6–9 đạo cụ trên 1 ảnh lưới để ép AI giữ đồng nhất 100% nét cọ, chất liệu và độ cũ giữa cái đèn lồng và cái hòm gỗ.',
      'KHỬ RỦI RO MẤT CHI TIẾT MỎNG TRƯỚC KHI VÀO HUNYUAN3D: Lưu ý không để tay cầm quá mảnh như sợi chỉ trong ảnh 2D vì AI 3D sẽ tạo lỗ thủng; tăng độ dày thanh/xích tối thiểu gấp 1.5x trong Krita trước khi chạy 3D.',
      'BẮT BUỘC GOM ATLAS: Sau khi xử lý sạch từng món ở mục tiêu <= 900 tris, tất cả phải dùng chung `UV Atlas Packing` để 16 món đồ khác nhau chỉ tốn đúng 1 bộ texture trong engine.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
      'KỶ LUẬT THỰC THI: Mọi bước kỹ thuật phải đi kèm thông số cụ thể và cảnh báo lỗi thường gặp, tuyệt đối không viết mơ hồ.',
    ],
    deliverables: [
      'Prompt Tạo Concept Prop Sheet Đồng Bộ 8–9 Món Nền Trắng Sạch Góc 3/4 Cho {{dressing_prop_pack}}.',
      'Quy Trình Cắt Từng Món + Đệm Nền Vuông + Mở Rộng Chi Tiết Mảnh Trong Krita Trước Khi Đẩy Vào Hunyuan3D 2.0 / TRELLIS.',
      'Cách Thu Gom & Repack Tất Cả UV Của 16 Món Vào Đúng 1 Tấm Atlas {{atlas_budget}} (Dùng `Multi-Object UV Editing` + `Cycles Bake Selected to Active`).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Bảng Tính Tỉ Lệ Thực Tế (`Meter Grid Lineup`) Trong Blender Để Cái Hòm Không To Bằng Ngôi Nhà Khi Thả Vào Map.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng bước `Bake Selected to Active` giữ lại từng món đối chiếu 1:1 với bản high-poly AI riêng trước khi gộp tất cả UV về một Material Atlas.',
  },
  {
    id: 'free-solo-dev-zero-budget-asset-production-roadmap',
    title: 'Lộ Trình & Bộ Tool Stack 0 Đồng (AI + Open Source) Cho Solo Dev / Team Indie Tự Làm Game Đẹp',
    summary:
      'Kế hoạch tác chiến thực tế cho 1–3 người không có tiền thuê studio hay mua tool: chọn đúng bộ phần mềm free 100%, phân bổ % dùng AI vs làm tay để game vẫn chỉn chu không "mùi AI".',
    category: 'Game & 3D Art',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'Zero-Budget Indie Asset Production Architecture',
    authorRole: 'Principal Indie Technical Director',
    roleFocus:
      'hoạch định bộ công cụ mã nguồn mở miễn phí 100%, workflow kết hợp AI thông minh và lịch trình sản xuất asset game hoàn chỉnh cho solo dev',
    tags: [
      'free-tools',
      'solo-dev',
      'roadmap',
      'blender-free',
      'hunyuan3d',
    ],
    votes: 512,
    copies: 1710,
    featured: true,
    variables: [
      {
        key: 'game_project_pitch',
        label: 'Ý tưởng game, góc nhìn & phong cách muốn làm',
        placeholder:
          'VD: ARPG góc nhìn trên cao giống Diablo IV/PoE2, hoặc game sinh tồn 2.5D kiểu Don\'t Starve Together',
        defaultValue: 'Game hành động ARPG Dark Fantasy / Survival sinh tồn góc nhìn trên cao, team 1–2 người',
      },
      {
        key: 'workstation_budget',
        label: 'Cấu hình máy hiện có & thời gian rảnh',
        placeholder: 'VD: Laptop RTX 3060 6GB-8GB VRAM, làm buổi tối 2h/ngày trong 4 tháng',
        defaultValue: 'PC/Laptop RTX 3060/4060 (8GB VRAM), làm 15h/tuần trong 16 tuần tới bản Demo',
      },
    ],
    messyInputRule:
      'Nếu bạn chỉ chia sẻ sơ sài ý tưởng game hoặc loay hoay không biết dùng tool gì cho đẹp mà miễn phí, hãy nêu giả định hợp lý và tự chọn tech-stack 100% Free/Open-Source phù hợp cấu hình {{workstation_budget}} và lập kế hoạch hành động chi tiết từng giai đoạn ngay không hỏi vòng vo.',
    constraints: [
      '100% MIỄN PHÍ KHÔNG TỐN PHÍ THUÊ BAO: Toàn bộ stack đề xuất PHẢI dùng được miễn phí lâu dài (Blender, Godot/Unity Personal, Krita, Inkscape, Material Maker, LibreSprite/Pixelorama, ComfyUI + Flux/Hunyuan3D/TRELLIS, Mixamo, Cascadeur Free, Audacity, Vital, PolyHaven/AmbientCG CC0).',
      'KỶ LUẬT CHỐNG GAME "MÙI AI RẺ TIỀN": Chỉ rõ ranh giới tuyệt đối: AI làm gì (Concept, Base Texture, Rough 3D Sculpt, Sprite Variations) và Con người/Shader/Blender bắt buộc làm gì (Khóa Lookdev, Retopo sạch, Đèn nhất quán, UI thủ công sắc nét, Gameplay Feel).',
      'ĐẶT PHẠM VI VỪA SỨC SOLO DEV: Ép cắt giảm số lượng asset dư thừa bằng cơ chế tái sử dụng Trim Sheet, Kitbash, Palette Swap và Lighting.',
      'CẤM tự bịa thông số hay tên chức năng công cụ không có thật; nếu thiếu dữ kiện hãy gắn nhãn [CẦN BỔ SUNG].',
    ],
    deliverables: [
      'Bản Đồ Bộ Tool Stack 0 Đồng Toàn Diện Cho {{game_project_pitch}} Chạy Tốt Trên {{workstation_budget}} (Theo Từng Khâu: Concept → 2D/UI → 3D/PBR → Rig/Anim → VFX → Audio → Engine).',
      'Quy Tắc Phối Hợp AI + Làm Tay (80% Tăng Tốc Nhờ AI, 20% Hoàn Thiện Thủ Công Tạo Đẳng Cấp Studio Không Bị Đơ Nhựa).',
      'Lộ Trình 4 Giai Đoạn (Greybox → Vertical Slice 1 Phòng Hoàn Chỉnh → Batch Production Kitbash → Polish Shader/SFX) Đến Bản Chơi Được.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng Ngay: Danh Sách Top 8 Kho Tài Nguyên CC0 Miễn Phí Hợp Pháp Đáng Tin Cậy Nhất Để Không Phải Tự Dựng Lại Từ Đầu Mọi Hòn Đá Ngọn Cỏ.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): rà soát lại mọi phần mềm đề xuất đều có giấy phép miễn phí cho dự án thương mại indie hoặc bản free tier hợp pháp, không gài công cụ trả phí ẩn.',
  },
];

export const GAME_ASSET_AI_FREE_PACK: PromptItem[] = buildDomainPack(
  GAME_ASSET_AI_FREE_SPECS
);
