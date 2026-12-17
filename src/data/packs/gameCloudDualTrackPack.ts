import type { PromptItem } from '../../types/prompt';
import { buildDomainPack, type DomainPromptSpec } from './packBuilder';

const GAME_CLOUD_DUAL_TRACK_SPECS: readonly DomainPromptSpec[] = [
  // =========================================================================
  // TRƯỜNG PHÁI 1: AI ĐIỀU KHIỂN CÔNG CỤ FREE & CLOUD CODE (10 Prompts)
  // =========================================================================
  {
    id: 'cloud-bpy-colab-headless-blender-runner',
    title:
      '[Trường phái 1] Blender Cloud & Google Colab Headless: Script Tự Render Sprite, Mesh & GLB Không Cần GPU Máy Cá Nhân',
    summary:
      'Chạy Blender 4.2+ dạng headless trên Google Colab, GitHub Actions hoặc server cloud miễn phí để AI sinh script bpy dựng mesh, bake texture và render sprite/GLB không cần AI local.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Studio',
    framework: 'Headless Cloud Blender CLI Automation',
    authorRole: 'Principal Technical Pipeline Architect',
    roleFocus:
      'thiết kế workflow chạy Blender headless trên hạ tầng cloud miễn phí (Colab / Docker CLI / Render Queue) để tự động hóa build asset game từ script Python',
    tags: ['blender-cloud', 'free-cloud-code', 'headless-bpy', 'colab', 'zero-local-ai'],
    votes: 512,
    copies: 1840,
    featured: true,
    variables: [
      {
        key: 'cloud_platform',
        label: 'Môi trường chạy cloud miễn phí',
        placeholder: 'VD: Google Colab CPU/T4 Free, Kaggle Notebook, hoặc GitHub Actions Linux',
        defaultValue: 'Google Colab Free (Ubuntu Linux headless với Blender 4.2 portable + Eevee/Workbench)',
      },
      {
        key: 'render_job_target',
        label: 'Đầu ra asset cần render tự động',
        placeholder: 'VD: Render turntable 8 hướng 512x512 PNG + xuất model.glb đã nén Draco',
        defaultValue: 'Render sprite sheet 8 hướng PNG nền trong suốt + xuất file asset_game_ready.glb',
      },
    ],
    messyInputRule:
      'Nếu đầu vào còn sơ sài, sai chính tả hoặc mơ hồ kiểu "chỉ cách chạy blender trên mạng ko cần máy mạnh render sprite glb", hãy nêu rõ [GIẢ ĐỊNH] về phiên bản Blender 4.2 Linux và xuất ngay notebook/bash script + CLI chạy được luôn không hỏi vòng vo.',
    constraints: [
      'CẤM YÊU CẦU AI LOCAL HAY GPU RTX TẠI MÁY USER: Mọi bước cài đặt, tải tarball Blender portable, giải nén và chạy `--background --python` phải hoạt động hoàn toàn trên cloud VM CPU/Free Tier hoặc Colab.',
      'TUYỆT ĐỐI KHÔNG DÙNG DISPLAY X11 BẮT BUỘC KHI KHÔNG CẦN THIẾT: Bắt buộc truyền `--background` (hoặc cấu hình Eevee/Workbench headless qua `xvfb-run -a` khi engine render yêu cầu OpenGL context) để không crash `Unable to open a display`.',
      'RÀNG BUỘC CẤU TRÚC THƯ MỤC & ĐẦU RA DETERMINISTIC: Mọi script `bpy` phải đọc biến truyền sau `--` bằng `sys.argv`, xóa sạch scene mặc định (Cube/Light/Camera), ghi log tiến độ từng asset và đóng gói `.zip` kết quả tải về.',
      'KỶ LUẬT CODE HOÀN CHỈNH: Mọi lệnh bash và script Python phải đầy đủ từ đầu đến cuối, có xử lý lỗi đường dẫn và exit code rõ ràng.',
    ],
    deliverables: [
      'Bảng Lệnh Cài Đặt & Chạy Nhanh Trên {{cloud_platform}} (Download Blender Portable → Verify Version → Chạy Batch Render Cho {{render_job_target}}).',
      'Script Python `run_cloud_blender.py` Đầy Đủ Nhận Tham Số CLI (`--input`, `--output`, `--angles`), Xóa Scene Cũ, Setup Đèn + Camera Ortho Và Export PNG/GLB.',
      'Script Colab/Shell Wrapper Bọc `xvfb-run` Để Render Eevee/Cycles Không Bị Lỗi Mất Màn Hình.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Log Render, Thời Gian Chạy Mỗi Asset & Cách Đóng Gói Tải Về Máy.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): rà soát lại mọi lệnh Linux shell xem có chạy sai trên môi trường non-GUI hoặc edge case thiếu `libGL`/`xvfb` hay không để đảm bảo script nghiệm thu chạy mượt ngay lần đầu.',
  },
  {
    id: 'cloud-bpy-dst-handdrawn-3d-billboard-generator',
    title:
      '[Trường phái 1 · DST] Blender Python (bpy): Sinh Props & Cây Cối 2.5D Phong Cách Don\'t Starve Kèm Mép Nét Chì',
    summary:
      'AI sinh script bpy dựng khối cây xoắn, bia mộ, bụi gai, lều trại bất đối xứng kiểu Don\'t Starve Together rồi áp Freestyle ink outline & render ra billboard 2.5D.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'DST Asymmetric 2.5D Procedural Prop Synthesis',
    authorRole: 'Senior Stylized Game Technical Artist',
    roleFocus:
      'viết script Blender Python dựng đạo cụ và thực vật 2.5D mang thẩm mỹ vẽ tay run rẩy đặc trưng của Don\'t Starve Together',
    tags: ['dst', 'blender-cloud', 'bpy-script', 'billboard-25d', 'free-cloud-code'],
    votes: 486,
    copies: 1590,
    featured: true,
    variables: [
      {
        key: 'dst_prop_subject',
        label: 'Loại prop / cây / công trình DST cần tạo',
        placeholder: 'VD: Cây Evergreens khô cong queo, bia mộ rêu phong, hoặc đống lửa trại đá',
        defaultValue: 'Cây cổ thụ xoắn vặn phong cách Don\'t Starve kèm rễ chằng chịt và tán lá rủ bất đối xứng',
      },
      {
        key: 'output_format_spec',
        label: 'Định dạng xuất cho game engine',
        placeholder: 'VD: Sprite PNG nền trong suốt 1024x1024 (front + shadow bake) hoặc GLB low-poly',
        defaultValue: 'PNG 1024x1024 nền trong suốt cho billboard 2.5D + bản backup .glb gán pivot đáy gốc',
      },
    ],
    messyInputRule:
      'Nếu đầu vào sơ sài, sai chính tả hoặc mơ hồ kiểu "code blender tao cay voi mo da kieu dont starve", hãy tự chọn [GIẢ ĐỊNH] thông số bất đối xứng, màu mực than `#18181A`, nền parchment `#D9C7A3` và xuất đủ script chạy ngay không hỏi vòng vo.',
    constraints: [
      'CẤM HÌNH KHỐI ĐỐI XỨNG CỨNG NHẮC: Toàn bộ thân, cành, đá và mái che DST phải được bẻ cong (Taper + Shear + Displace noise thô) để tạo độ nghiêng kịch tính như nét bút mực vẽ tay.',
      'BẮT BUỘC VIỀN MỰC ĐẬM KHÔNG ĐỀU: Script phải bật `bpy.context.scene.render.use_freestyle = True` (hoặc Solidify hull outline vật liệu Emission đen `#18181A` với noise thickness) để viền nét đậm ở gốc và mảnh ở ngọn.',
      'RÀNG BUỘC KHÔNG DÙNG MODEL AI NẶNG: Hình học, shader cel-hatch và bản đồ nét mực phải được sinh 100% bằng `bpy` + Procedural Shader Nodes, không gọi model khuếch tán local.',
      'KỶ LUẬT THÔNG SỐ ENGINE: Pivot của toàn bộ prop bắt buộc đưa về đáy gốc (`z = 0`) trước khi xuất PNG/GLB để đặt lên nền đất 2.5D không bị lơ lửng.',
    ],
    deliverables: [
      'Bảng Thông Số Hình Khối & Bảng Màu Chuẩn DST Cho {{dst_prop_subject}} (Mã Hex Mực Than, Highlight Giấy Dó, Shadow Hatch).',
      'Script Python `generate_dst_prop.py` Đầy Đủ (Tạo Mesh Bất Đối Xứng + Modifier Bevel/Displace + Solidify/Freestyle Viền Mực + Material Cel Crosshatch).',
      'Cấu Hình Camera Orthographic Góc Nghiêng Chuẩn 2.5D & Lệnh Xuất {{output_format_spec}}.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Tỉ Lệ Độ Dày Nét Khi Thu Nhỏ Trên Màn Hình Game & Test Pivot Tại `z = 0`.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case viền Freestyle bị gãy tại góc nhọn hoặc bóng đổ lẹm khỏi biên ảnh sprite để đảm bảo asset cắt nền sạch đẹp.',
  },
  {
    id: 'cloud-bpy-diablo-gothic-crypt-kitbash-script',
    title:
      '[Trường phái 1 · Diablo IV] Blender Python (bpy): Tạo Modular Cổng Đá Gothic, Cột Vỡ & Hầm Ngục Chuẩn Grid 4m',
    summary:
      'Sinh module kiến trúc hầm ngục Diablo IV bằng Python trong Blender: cột vòm nhọn, vết mẻ cạnh đá, bậc thềm ngập nước và UV snap chuẩn grid 4x4m.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Studio',
    framework: 'Gothic Modular Kitbash Parametric Generation',
    authorRole: 'Lead Environment Pipeline Engineer',
    roleFocus:
      'tự động hóa sản xuất bộ module hầm ngục phong cách Diablo IV theo chuẩn grid kiến trúc bằng Blender Python',
    tags: ['diablo-4', 'blender-cloud', 'bpy-script', 'modular-kit', 'free-cloud-code'],
    votes: 495,
    copies: 1620,
    featured: true,
    variables: [
      {
        key: 'diablo_module_type',
        label: 'Module kiến trúc hầm ngục cần dựng',
        placeholder: 'VD: Cổng vòm Gothic sứt mẻ + 2 cột trụ nứt và đèn treo sắt rỉ',
        defaultValue: 'Cổng vòm Gothic nhọn (4x4m) kèm cột đỡ nứt vỡ, gờ phào khắc họa tiết và bệ bậc đá',
      },
      {
        key: 'grid_snap_spec',
        label: 'Kích thước grid & tiêu chuẩn export',
        placeholder: 'VD: Grid 4.0m x 4.0m, height 4.5m, GLB cho Godot 4 / Unreal 5',
        defaultValue: 'Grid 4.0m x 4.0m (height 4.5m), pivot góc dưới-trái, export GLB kèm collision UCX_',
      },
    ],
    messyInputRule:
      'Nếu người dùng gõ sơ sài, sai chính tả hoặc mơ hồ kiểu "code blender tao cua ham nguc kieu diablo 4 gan nhau duoc", hãy tự chốt [GIẢ ĐỊNH] grid `4.0m`, vật liệu đá bazan lạnh + sắt rỉ và viết trọn bộ script bpy ngay không hỏi vòng vo.',
    constraints: [
      'CẤM LỆCH KÍCH THƯỚC KHỚP NỐI: Mọi module tường, cổng và cột bắt buộc bám đúng tọa độ grid {{grid_snap_spec}} và đặt Origin ở góc/tâm chuẩn để snap không bị hở khe sáng (light leak).',
      'BẮT BUỘC SỨT MẺ THỰC TẾ: Áp dụng Bevel bất đối xứng + Voronoi edge chipping ở các góc đá hướng ra ngoài; tuyệt đối tránh khối hộp phẳng vô hồn.',
      'TUYỆT ĐỐI KHÔNG PHỤ THUỘC ASSET BÊN NGOÀI HAY AI LOCAL: Vật liệu đá ẩm, rêu mốc khe hở và sắt đen phải dựng bằng Procedural Shader Nodes + Vertex Color Cavity Mask để bake ra texture 1024px gọn nhẹ.',
      'KỶ LUẬT TỐI ƯU GAME: Kèm theo lưới va chạm đơn giản hóa (`UCX_` hoặc `-colonly` cho Godot) ngay trong script xuất file.',
    ],
    deliverables: [
      'Bảng Spec Kích Thước Modular & Checklist Khớp Nối Grid Cho {{diablo_module_type}}.',
      'Script Python `build_diablo_crypt_module.py` Dựng Vòm Nhọn Gothic, Tạo Sứt Mẻ Cạnh Đá, Trải Smart UV & Gán Collision.',
      'Shader Node Graph Đá Bazan Ẩm & Rêu Khe Kèm Hàm Bake Albedo/Roughness/Normal Về Atlas.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Face Orientation (Normal), Seam Light Leak & Tỉ Lệ Nhân Vật Cao 1.8m Đứng Cạnh Cổng.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng trường hợp ghép 4 module nối tiếp nhau xem pivot, UV texel density và normals có xảy ra lỗi z-fighting hoặc đảo mặt hay không.',
  },
  {
    id: 'cloud-bpy-poe2-baroque-altar-pillar-generator',
    title:
      '[Trường phái 1 · PoE 2] Blender Python (bpy): Sinh Bệ Thờ Vaal / Đèn Bão Bạc Khắc Rune & Gold Trim Cho ARPG',
    summary:
      'Script bpy tạo đạo cụ chạm khắc dày đặc chuẩn Path of Exile 2: bệ thờ bậc thang Vaal, viền đồng vàng xỉn oxy hóa, phù điêu phát sáng yếu & bản LOD tối ưu.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Baroque ARPG Hero Prop Procedural Pipeline',
    authorRole: 'Principal 3D Prop & Hard-Surface TA',
    roleFocus:
      'viết script Blender Python dựng hero prop đậm chất Vaal / Oriath của Path of Exile 2 với chi tiết chạm khắc sắc sảo và tối ưu texel density',
    tags: ['poe-2', 'blender-cloud', 'bpy-script', 'dark-fantasy', 'free-cloud-code'],
    votes: 472,
    copies: 1410,
    featured: false,
    variables: [
      {
        key: 'poe2_prop_concept',
        label: 'Hero prop phong cách PoE 2 cần dựng',
        placeholder: 'VD: Bệ thờ đá obsidian Vaal khảm đồng đỏ và lõi năng lượng huyết ngọc',
        defaultValue: 'Bệ thờ bậc thang Vaal obsidian viền vàng đồng xỉn kèm trụ rune nổi và lõi năng lượng âm ỉ',
      },
      {
        key: 'rune_detail_level',
        label: 'Mức chi tiết & giới hạn tam giác',
        placeholder: 'VD: Hero prop tầm 6,000 tris + bản Normal Bake 2048px',
        defaultValue: 'Game-ready 4,500–6,500 tris + trim vàng xỉn + normal map 2K hoặc vertexAO',
      },
    ],
    messyInputRule:
      'Nếu đầu vào sơ sài, sai chính tả hoặc mơ hồ kiểu "viet script blender lam be tho poe2 co vang dong voi rune", hãy tự đặt [GIẢ ĐỊNH] thẩm mỹ Vaal obsidian + oxidized bronze (`#8C6D3F`) và trả đủ script chạy ngay không hỏi vòng vo.',
    constraints: [
      'CẤM MẤT ĐỘ ĐỌC TỪ CAMERA ĐẲNG CỰ (ISOMETRIC 45°): Toàn bộ phào bậc thang, đường gân vàng xỉn và phù điêu rune phải có độ dày và độ vát >= 3–4cm để bắt specular highlight rõ dưới góc nhìn ARPG từ trên xuống.',
      'BẮT BUỘC PHÂN TÁCH CHẤT LIỆU RÕ RÀNG: Tách ít nhất 3 material slot có Roughness tương phản gắt (Obsidian nhám 0.72, Đồng vàng oxy hóa metallic 0.88/roughness 0.38, Emissive rune đỏ sẫm cường độ vừa).',
      'TUYỆT ĐỐI KHÔNG DÙNG TEXTURE NGOÀI HAY AI LOCAL: Họa tiết khắc Vaal và gỉ đồng verdigris phải được tính bằng Procedural Brick/Wave/Noise + Geometry Pointiness trong Blender.',
      'KỶ LUẬT TỐI ƯU: Tự động sinh thêm bản LOD1 giảm 50% poly trong cùng script để sẵn sàng cho map nhiều quái.',
    ],
    deliverables: [
      'Bảng Phân Bổ Tỉ Lệ Khối & Contrast Material Chuẩn PoE 2 Cho {{poe2_prop_concept}}.',
      'Script Python `build_poe2_vaal_altar.py` Tạo Đế Bậc Thang, Trụ Chạm Khắc, Trim Đồng Xỉn & Sinh LOD0/LOD1.',
      'Cấu Trúc Shader Nodes Tạo Viền Gỉ Đồng (Curvature Mask) + Kênh Emissive Nhấp Nháy Nhẹ.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Poly Budget {{rune_detail_level}}, Light Specular Góc Camera 45° & Export GLB.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case ngọn emissive quá chói lấn chi tiết đồng chạm hoặc đỉnh non-manifold sau boolean cut để bản bake/export không bị rách lưới.',
  },
  {
    id: 'cloud-python-dst-charcoal-spritesheet-pack',
    title:
      '[Trường phái 1 · DST] Python Pillow + Ink Shader: Biến Ảnh Concept Thành Sprite Sheet 8-Hướng Nét Mực Chạy Tay',
    summary:
      'Dùng Python thuần (Pillow + NumPy) trên cloud hoặc Colab xử lý hàng loạt ảnh thô thành sprite chuẩn Don\'t Starve: ép viền mực than, tạo wobble nét bút & đóng gói JSON atlas.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Pure-Python Stylized Ink & Atlas Batcher',
    authorRole: 'Senior 2D Graphics & Tooling Engineer',
    roleFocus:
      'viết công cụ Python thuần xử lý hậu kỳ hàng loạt ảnh 2D thành sprite nét mực chuẩn Don\'t Starve và đóng gói texture atlas',
    tags: ['dst', 'python-pillow', 'spritesheet', 'free-cloud-code', 'atlas'],
    votes: 441,
    copies: 1290,
    featured: false,
    variables: [
      {
        key: 'sprite_source_subject',
        label: 'Bộ frame / nhân vật cần xử lý sang style DST',
        placeholder: 'VD: 16 frame animation nhân vật cầm cuốc và đuốc (idle, walk, chop)',
        defaultValue: 'Bộ frame animation nhân vật sinh tồn cầm đuốc (idle 4f, walk 6f, attack 6f)',
      },
      {
        key: 'frame_grid_layout',
        label: 'Kích thước mỗi frame & định dạng Atlas JSON',
        placeholder: 'VD: 256x256 mỗi ô, đóng gói Atlas JSON tương thích Godot 4 / Phaser',
        defaultValue: '256x256 px mỗi frame, tự trim viền thừa và xuất sprite_atlas.png + atlas.json cho Godot/Unity',
      },
    ],
    messyInputRule:
      'Nếu đầu vào sơ sài, sai chính tả hoặc mơ hồ kiểu "viet script python bien hinh thuong thanh sprite giong dont starve roi ghep sheet", hãy đặt [GIẢ ĐỊNH] thư viện Pillow + NumPy tiêu chuẩn và viết full code chạy ngay không hỏi vòng vo.',
    constraints: [
      'CẤM DÙNG MÔ HÌNH AI NẶNG HAY GPU ĐỂ STYLE TRANSFER: Mọi bước xử lý nét mực, posterize màu giấy parchment và wobble viền phải dùng 100% phép toán ma trận ảnh NumPy/Pillow chạy dưới 2 giây/sheet trên CPU.',
      'BẮT BUỘC GIỮ KÊNH ALPHA SẠCH KHÔNG VIỀN TRẮNG (HALO): Phải dùng alpha pre-erosion/dilation màu mực tối `#18181A` trước khi ghi ra sprite sheet để không lộ viền trắng răng cưa trên nền tối.',
      'RÀNG BUỘC TỌA ĐỘ ATLAS ĐỒNG NHẤT: Mọi frame khi cắt và xếp lưới phải lưu đúng `pivot_x`, `pivot_y` dưới chân nhân vật vào file JSON để animation không bị giật nhảy.',
      'KỶ LUẬT TEST NHANH: Kèm luôn hàm tạo ảnh mẫu test nội bộ trong script nếu người dùng chưa có folder ảnh sẵn.',
    ],
    deliverables: [
      'Bảng Pipeline Xử Lý Từng Bước Cho {{sprite_source_subject}} (Alpha Clean → Ink Edge Wobble → Sepia Palette Quantize → Atlas Pack).',
      'Script Python `dst_sprite_batcher.py` Đầy Đủ Chỉ Phụ Thuộc `pillow` & `numpy`, Tự Sinh {{frame_grid_layout}}.',
      'Cấu Trúc File `atlas.json` Kèm Đoạn Code Loader Mẫu Vào Godot 4 / Unity.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Alpha Bleed, Jitter Step & Độ Nhất Quán Pivot Giữa Các Animation.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case ảnh đầu vào khác kích thước hoặc thiếu kênh alpha để script tự resize/pad an toàn mà không crash batch.',
  },
  {
    id: 'cloud-shader-arpg-mana-life-orb-blood-liquid',
    title:
      '[Trường phái 1 · Diablo IV / PoE 2] Code Shader Thuần: Bình Máu & Mana Sóng Sánh 3D Kèm Vết Nứt Phản Quang HUD',
    summary:
      'Sinh trọn bộ shader HUD kinh điển của Diablo IV & PoE 2: chất lỏng cuộn xoáy bên trong quả cầu thủy tinh, bọt khí, mặt sóng sin nghiêng & viền Fresnel không cần texture phức tạp.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Procedural ARPG Liquid Globe Shader Architecture',
    authorRole: 'Principal Shader & UI Graphics Engineer',
    roleFocus:
      'viết shader chất lượng AAA cho bình Máu/Mana HUD chuẩn Diablo IV và PoE 2 chạy mượt 60fps bằng toán học thuần',
    tags: ['diablo-4', 'poe-2', 'shader-code', 'hud-orb', 'free-cloud-code'],
    votes: 528,
    copies: 1930,
    featured: true,
    variables: [
      {
        key: 'orb_shader_engine',
        label: 'Game Engine & Ngôn ngữ shader đích',
        placeholder: 'VD: Godot 4 CanvasItem (.gdshader) hoặc Unity URP HLSL',
        defaultValue: 'Godot 4 CanvasItem (.gdshader) kèm bản quy đổi HLSL cho Unity UI',
      },
      {
        key: 'liquid_fx_features',
        label: 'Hiệu ứng cần có trong bình HUD',
        placeholder: 'VD: Dual wave meniscus, xoáy fBm máu/mana, flash lúc tụt HP nhanh, thủy tinh nứt Fresnel',
        defaultValue: 'Sóng mặt thoáng kép + dòng chảy fBm + viền phản quang kính dày + cảnh báo low-HP nhấp nháy',
      },
    ],
    messyInputRule:
      'Nếu người dùng nhập sơ sài, sai chính tả hoặc mơ hồ kiểu "viet shader binh mau mana xoai song giong diablo poe2 cho godot", hãy nêu [GIẢ ĐỊNH] thông số `fill_amount` `0.0–1.0` và viết full code shader + hướng dẫn gắn vào HUD ngay không hỏi vòng vo.',
    constraints: [
      'CẤM YÊU CẦU TEXTURE ASSET ĐẮT TIỀN HOẶC AI GENERATOR: Toàn bộ noise fBm, sóng chất lỏng, men thủy tinh và ánh sáng vành phải được tính hoàn toàn bằng hàm toán học procedural trong fragment shader.',
      'BẮT BUỘC CHỈNH ĐƯỢC TRỰC TIẾP QUA UNIFORM ENGINE: Cung cấp đầy đủ `fill_level`, `slosh_tilt`, `core_color`, `rim_color`, `low_hp_pulse`, `glass_highlight` để game logic cập nhật real-time khi nhân vật nhận sát thương.',
      'TUYỆT ĐỐI KHÔNG BỊ MẤT ĐỘ TRONG SUỐT Ở MÉP CẦU: Tính chính xác mặt cắt đường tròn SDF (`smoothstep`) và khúc xạ giả (fake refraction) để viền ngoài quả cầu nổi khối 3D trên nền HUD tối.',
      'KỶ LUẬT HIỆU NĂNG UI: Giữ tổng số vòng lặp noise thấp (`<= 3 octaves`) để đạt 60–120fps trên mọi GPU tích hợp.',
    ],
    deliverables: [
      'Bảng Thiết Kế Lớp Shader 4 Tầng (Lớp Chất Lỏng Nền → Sóng Meniscus Sáng → Vệt Xoáy fBm → Mặt Kính Specular & Vành Fresnel) Cho {{liquid_fx_features}}.',
      'File Shader Hoàn Chỉnh Cho {{orb_shader_engine}} Có Đủ Comment Giải Thích Từng Uniform.',
      'Đoạn Script Điều Khiển Độ Nghiêng Sóng (`slosh_tilt`) Khi Máu Tụt Đột Ngột Hoặc Hồi Mana.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Test Tại Các Mốc `fill_level = 0.0 / 0.15 / 0.5 / 1.0` Để Kiểm Tra Sóng Không Tràn Khỏi Kính.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case `fill_level` gần `0.0` và `1.0` xem mặt sóng sin có bị lộ vượt ra ngoài bán kính hình tròn của quả cầu hay không.',
  },
  {
    id: 'cloud-shader-dst-wobbly-ink-outline-paper-grain',
    title:
      '[Trường phái 1 · DST] Code Shader Thuần: Đường Viền Mực Run 6fps & Hạt Giấy Cổ Trên Nhân Vật 2.5D',
    summary:
      'Tạo hiệu ứng "line boil" vẽ tay nhảy nhịp 6fps và lớp vân giấy sáp phủ lên sprite/billboard 2.5D kiểu Don\'t Starve bằng shader nhẹ cho Godot/Unity.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Stepped Time Line-Boil & Paper Grain Shader',
    authorRole: 'Senior Stylized Shader Developer',
    roleFocus:
      'lập trình shader đường viền mực run stepped-time và lớp grain giấy cổ cho game sinh tồn 2.5D phong cách Don\'t Starve Together',
    tags: ['dst', 'shader-code', 'line-boil', 'billboard-25d', 'free-cloud-code'],
    votes: 438,
    copies: 1180,
    featured: false,
    variables: [
      {
        key: 'target_engine_25d',
        label: 'Game engine mục tiêu',
        placeholder: 'VD: Godot 4 Sprite3D / Spatial Shader hoặc Unity URP 2D/3D Sprite Shader',
        defaultValue: 'Godot 4 Spatial/Sprite3D `.gdshader` (kèm bản tương đương Unity URP ShaderLab)',
      },
      {
        key: 'wobble_intensity_spec',
        label: 'Tốc độ rung nét & cường độ vân giấy',
        placeholder: 'VD: Nhịp 6fps, biên độ lệch UV 1.5px, phủ giấy parchment 18%',
        defaultValue: 'Nhịp 6.0 fps stepped, lệch UV nét 1.2–1.8 px, hạt giấy cổ hòa trộn multiply 16%',
      },
    ],
    messyInputRule:
      'Nếu người dùng gõ sơ sài, sai chính tả hoặc mơ hồ kiểu "shader vien net muc rung kieu dont starve cho 2.5d", hãy nêu [GIẢ ĐỊNH] thông số bước thời gian `floor(TIME * 6.0)` và xuất trọn code shader kèm giải thích ngay không hỏi vòng vo.',
    constraints: [
      'CẤM RUNG NÉT MƯỢT KIỂU SINE 60FPS: Hiệu ứng vẽ tay kiểu Don\'t Starve bắt buộc dùng thời gian lượng tử hóa (`floor(TIME * boil_fps)`) để các nét mực nhảy dứt khoát từng nhịp như lật trang phim giấy.',
      'BẮT BUỘC GIỮ NỘI DUNG MẮT/CHI TIẾT NHỎ ĐỌC ĐƯỢC: Phải cho phép điều chỉnh `wobble_amplitude` cực nhỏ và chỉ biến dạng mạnh ở vùng rìa/alpha gradient để mặt nhân vật không bị méo biến dạng.',
      'TUYỆT ĐỐI KHÔNG PHỤ THUỘC ASSET BÊN NGOÀI HAY AI LOCAL: Hạt giấy cổ (paper grain) phải tính được từ procedural hash UV hoặc tileable world-position để tránh trượt theo camera.',
      'KỶ LUẬT DEPTH & SHADOW: Trong chế độ 2.5D billboard, shader bắt buộc xử lý đúng `ALPHA_SCISSOR_THRESHOLD` để bóng đổ (cast shadows) ăn đúng hình nhân vật.',
    ],
    deliverables: [
      'Bảng Cơ Chế Toán Học Stepped Line-Boil & Paper Grain Blend Cho {{wobble_intensity_spec}}.',
      'Full Shader Code Cho {{target_engine_25d}} Bao Gồm Alpha Cutout Shadow Casting Và Viền Mực Run.',
      'Hướng Dẫn Chỉnh 3 Preset Nhanh (Nhân Vật Tĩnh, Quái Đang Gào Thét Rung Mạnh, Cây Cối Rung Nhẹ).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Độ Rõ Nét Khi Camera Zoom Xa Gần & Độ Tương Phản Nền Ban Đêm.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case UV bị tràn biên texture atlas (`clamp` / sub-region padding) khi lệch UV để không kéo dính pixel của frame hàng xóm.',
  },
  {
    id: 'cloud-bpy-auto-lod-pbr-bake-cloud-pipeline',
    title:
      '[Trường phái 1] Blender Python (bpy): Auto Decimate LOD0–LOD2, Shrinkwrap Retopo & Bake Normal/AO Texture Trên Cloud',
    summary:
      'Script Python dọn dẹp mesh nặng (từ sculpt hoặc AI web tạo ra), tự sinh 3 cấp LOD, trải UV sạch và bake Normal/AO/Color từ High-Poly xuống Low-Poly tự động hoàn toàn.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Studio',
    framework: 'Automated Cloud Mesh Optimization & Bake',
    authorRole: 'Principal 3D Optimization & Baking Engineer',
    roleFocus:
      'viết script Blender Python tự động hóa retopology/decimate, tạo chuỗi LOD0-LOD2 và bake PBR Normal/AO maps chuẩn game production',
    tags: ['blender-cloud', 'bpy-script', 'auto-lod', 'pbr-bake', 'free-cloud-code'],
    votes: 504,
    copies: 1710,
    featured: true,
    variables: [
      {
        key: 'highpoly_mesh_source',
        label: 'Nguồn mesh đầu vào & loại asset',
        placeholder: 'VD: Quái/Boss 250k tris từ Meshy/Tripo/Hunyuan hoặc sculpt Blender',
        defaultValue: 'Mesh thô 150k–300k tris (từ Meshy/Tripo/Hunyuan3D Space) cần dọn sang game-ready',
      },
      {
        key: 'lod_triangle_budgets',
        label: 'Ngân sách tam giác từng LOD & cỡ texture',
        placeholder: 'VD: LOD0 12k, LOD1 5k, LOD2 1.8k tris; Texture Bake 2048x2048 PNG',
        defaultValue: 'LOD0 <= 12,000 tris, LOD1 <= 5,000 tris, LOD2 <= 1,800 tris; Texture 2048x2048',
      },
    ],
    messyInputRule:
      'Nếu đầu vào sơ sài, sai chính tả hoặc mơ hồ kiểu "code blender giam poly tao lod voi bake normal tu model nang", hãy đặt [GIẢ ĐỊNH] tỷ lệ decimate chuẩn từ 200k tris xuống 12k/5k/1.8k và viết full script chạy headless ngay không hỏi vòng vo.',
    constraints: [
      'CẤM XÓA MẤT UVs HOẶC GÂY RÁCH BÓNG KHI DECIMATE: Script phải giữ vertex group bảo toàn vùng khớp/khuôn mặt (weighted decimate) và luôn tính `auto_smooth` / sharp edges đúng cách.',
      'BẮT BUỘC DÙNG CAGE / RAY DISTANCE HỢP LÝ KHI BAKE NORMAL: Tự động tính `cage_extrusion` tỷ lệ theo kích thước Bounding Box của vật thể để không bị lỗi tia xuyên mặt (ray miss artifacts) màu vàng/xanh gắt.',
      'TUYỆT ĐỐI KHÔNG CẦN BẤM TAY HOẶC DÙNG PHẦN MỀM TÍNH PHÍ: Toàn bộ quá trình nhập `.glb`/`.fbx` → sinh LOD → pack UV → bake Cycles/Workbench → xuất `.glb` phải chạy qua 1 lệnh CLI.',
      'KỶ LUẬT TỔ CHỨC FILE: Xuất kèm báo cáo JSON thống kê số tam giác, số draw calls và vật liệu trước/sau tối ưu.',
    ],
    deliverables: [
      'Bảng Pipeline Tối Ưu Hóa Cho {{highpoly_mesh_source}} Đạt Ngưỡng {{lod_triangle_budgets}}.',
      'Script Python `auto_lod_and_bake.py` Đầy Đủ (Normalize Scale → Clean Manifold → Smart UV Pack → Bake Albedo/Normal/AO → Export LOD0/1/2).',
      'Lệnh Chạy CLI Blender Cloud/Headless Kèm Ví Dụ Batch Folder 20 Assets.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: So Sánh Silhouette Ở Camera Xa, Kiểm Tra Normal Map Tangent Space & Memory Footprint.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case mesh đầu vào chứa nhiều object rời rạc hoặc vật liệu vertex color chưa có UV map để script tự join/convert trước khi bake.',
  },
  {
    id: 'cloud-python-arpg-loot-icon-composite-pipeline',
    title:
      '[Trường phái 1 · Diablo IV / PoE 2] Python Pillow Batcher: Ép Viền Hiếm, Khung Ô Túi Đồ & Ánh Sáng Vũ Khí Hàng Loạt',
    summary:
      'Script Python tự động đóng khung icon trang bị/vũ khí theo lưới slot Diablo IV & PoE 2 (`1x1`, `1x2`, `2x3`), gắn glow theo 5 cấp hiếm và xuất bảng metadata.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'Pure-Python Inventory Grid & Rarity Compositor',
    authorRole: 'Lead Game UI Tooling Engineer',
    roleFocus:
      'viết tool Python xử lý hàng loạt icon vũ khí, giáp, ngọc socket theo chuẩn lưới ô túi đồ ARPG của Diablo IV và Path of Exile 2',
    tags: ['diablo-4', 'poe-2', 'python-pillow', 'loot-icons', 'free-cloud-code'],
    votes: 458,
    copies: 1370,
    featured: false,
    variables: [
      {
        key: 'loot_rarity_tiers',
        label: 'Danh sách độ hiếm & bảng màu phát sáng',
        placeholder: 'VD: Common (Xám), Magic (Lam), Rare (Vàng), Unique (Nâu cam), Mythic (Tím)',
        defaultValue: 'Common (#9CA3AF), Magic (#3B82F6), Rare (#FACC15), Unique (#EA580C), Mythic (#A855F7)',
      },
      {
        key: 'inventory_tile_size',
        label: 'Kích thước 1 ô chuẩn & quy tắc slot lưới',
        placeholder: 'VD: 64x64 px/ô; Hỗ trợ 1x1 (nhẫn/ngọc), 1x2 (dao găm), 2x3 (giáp/kiếm dài)',
        defaultValue: '72x72 px/ô chuẩn Retina; hỗ trợ tự co giãn căn giữa vào khung 1x1, 1x2, 2x3, 2x4',
      },
    ],
    messyInputRule:
      'Nếu đầu vào sơ sài, sai chính tả hoặc mơ hồ kiểu "code python ghep khung mau do hiem cho icon vu khi giong poe2 diablo", hãy tự chốt [GIẢ ĐỊNH] hệ 5 cấp hiếm và viết đầy đủ script Pillow chạy được ngay không hỏi vòng vo.',
    constraints: [
      'CẤM BÓP MÉO TỶ LỆ HÌNH VŨ KHÍ KHI NHÉT VÀO SLOT: Bắt buộc giữ nguyên aspect ratio bằng thuật toán fit-inside kèm margin an toàn `8%` rồi căn tâm hình học trong ô lưới.',
      'BẮT BUỘC CÓ 3 LỚP ĐỘ SÂU CHUẨN ARPG: Nền khe đá/da tối (`#121015`) có inner shadow → Hào quang tỏa mờ (`GaussianBlur` radial glow theo màu rarity) → Icon vật phẩm sắc nét có đổ bóng chéo + góc dấu hiệu tier cho người mù màu.',
      'TUYỆT ĐỐI KHÔNG CẦN PHOTOSHOP HAY AI LOCAL: Tool chỉ dùng Python + Pillow, xử lý 100 icon trong vài giây.',
      'KỶ LUẬT DỮ LIỆU GAME: Xuất kèm `loot_icons_manifest.json` ghi rõ `id`, `rarity`, `grid_w`, `grid_h`, `pixel_size` để code inventory đọc trực tiếp.',
    ],
    deliverables: [
      'Bảng Hệ Màu Rarity & Cấu Trúc Khung Ô Túi Đồ Cho {{loot_rarity_tiers}}.',
      'Script Python `compose_arpg_loot_icons.py` Đầy Đủ (Auto Fit, Radial Rarity Glow, Inner Border Bevel, Multi-Size {{inventory_tile_size}}).',
      'File Mẫu `loot_icons_manifest.json` & Đoạn Code Đọc Manifest Cho Godot / Unity.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Đọc Rõ Độ Hiếm Trên Màn Hình Nhỏ & Khả Năng Phân Biệt Cho Người Mù Màu.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case ảnh icon gốc bị sát mép khiến glow bị cắt cụt bằng cách thêm padding hợp lệ trước khi blur.',
  },
  {
    id: 'cloud-svg-canvas-arpg-skill-tree-node-atlas',
    title:
      '[Trường phái 1 · PoE 2 / Diablo IV] Pure SVG / Canvas Generator: Dựng Node Kỹ Năng, Khung Ngọc & Cổng Socket Sắc Nét',
    summary:
      'AI sinh bộ SVG vector + script rasterize ra UI Atlas cho Cây Kỹ Năng khổng lồ kiểu PoE 2 và Bảng Paragon Diablo IV: khung tròn/thoi/lục giác, trạng thái Locked/Active/Hover.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Vector-First Procedural ARPG Skill UI Atlas',
    authorRole: 'Senior UI Vector & Canvas Graphics Engineer',
    roleFocus:
      'thiết kế và lập trình bộ tạo SVG vector & sprite atlas cho nút kỹ năng, cổng socket ngọc và đường nối nhánh cây kỹ năng ARPG',
    tags: ['poe-2', 'diablo-4', 'svg-generator', 'ui-atlas', 'free-cloud-code'],
    votes: 467,
    copies: 1480,
    featured: false,
    variables: [
      {
        key: 'skill_tree_archetype',
        label: 'Loại cây kỹ năng / hệ thống node cần tạo',
        placeholder: 'VD: Passive Skill Tree kiểu PoE 2 (Small / Notable / Keystone + Socket Ngọc)',
        defaultValue: 'Passive Tree 3 cấp kiểu PoE 2 (Small Circle, Notable Hex/Gold, Keystone Ornate) + Link Sockets',
      },
      {
        key: 'socket_icon_states',
        label: 'Các trạng thái nút & kích thước xuất',
        placeholder: 'VD: Locked (Đen xỉn), Available (Sáng viền), Allocated (Rực vàng/đỏ), SVG + PNG 2x',
        defaultValue: '4 trạng thái (Locked / Available / Allocated / Hover) xuất file SVG gốc + PNG Atlas 128/256px',
      },
    ],
    messyInputRule:
      'Nếu đầu vào sơ sài, sai chính tả hoặc mơ hồ kiểu "tao bộ khung nut cay ky nang poe2 bang code svg ko can vẽ tay", hãy chọn [GIẢ ĐỊNH] 3 cấp độ node + 4 trạng thái chuẩn ARPG và xuất script sinh trọn bộ SVG/PNG ngay không hỏi vòng vo.',
    constraints: [
      'CẤM XUẤT RASTER MỜ KHI ZOOM CÂY KỸ NĂNG: Toàn bộ khung viền kim loại, ngàm giữ ngọc và đường nét Gothic phải sinh từ hình học SVG chuẩn xác (viewBox vuông) trước khi rasterize.',
      'BẮT BUỘC PHÂN BIỆT HÌNH DẠNG NGOÀI MÀU SẮC: Small, Notable và Keystone bắt buộc khác nhau rõ rệt cả về kích thước, đường kính gai góc lẫn độ phức tạp khung viền để đọc nhanh khi thu nhỏ toàn bản đồ cây.',
      'TUYỆT ĐỐI KHÔNG CẦN TOOL TRẢ PHÍ: Script chạy hoàn toàn bằng Python/Node.js thuần trên trình duyệt hoặc terminal nhẹ.',
      'KỶ LUẬT TÍCH HỢP ENGINE: Xuất luôn bảng tọa độ tâm (anchor points) để vẽ đường nối Bezier phát sáng giữa các node khi nhân vật nâng điểm.',
    ],
    deliverables: [
      'Bảng Hệ Thống Hình Học & Quy Ước Màu Trạng Thái Cho {{skill_tree_archetype}}.',
      'Script Tạo SVG + Bộ Code `build_skill_tree_frames.py` (hoặc Node.js) Sinh Đủ {{socket_icon_states}}.',
      'Bộ Gradient SVG Kim Loại Vàng Cũ, Sắt Rỉ & Hào Quang Phát Sáng Sẵn Sàng Chỉnh Màu Theme.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Test Ghép Đường Nối Giữa Hai Node Khi Zoom Out 25% Và Zoom In 200%.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case stroke SVG bị lệch tâm khi mở rộng viền dày (stroke-alignment inside/center) khiến kích thước hộp va chạm UI bị sai lệch.',
  },

  // =========================================================================
  // TRƯỜNG PHÁI 2: AI + PLUGIN & NỀN TẢNG WEB NGOÀI (10 Prompts)
  // =========================================================================
  {
    id: 'plugin-leonardo-web-diablo4-poe2-dark-concept',
    title:
      '[Trường phái 2 · Diablo IV / PoE 2] Leonardo.ai Web: Prompt & Preset Tạo Concept Giáp, Quái & Vũ Khí Chuẩn Ortho',
    summary:
      'Quy trình thực chiến trên Leonardo.ai Web miễn phí hàng ngày: chọn model/preset chuẩn dark fantasy, khóa seed, tạo ảnh concept tách nền sạch để đưa thẳng sang Meshy/Tripo.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Studio',
    framework: 'Leonardo Web Cloud Concept-to-3D Prep',
    authorRole: 'Lead Concept Art & External AI Tool Director',
    roleFocus:
      'điều phối công cụ web Leonardo.ai tạo ảnh concept dark fantasy Diablo IV & PoE 2 sạch nền, đúng tỷ lệ giải phẫu để dựng asset 3D',
    tags: ['leonardo-web', 'diablo-4', 'poe-2', 'concept-art', 'external-plugins'],
    votes: 534,
    copies: 1980,
    featured: true,
    variables: [
      {
        key: 'arpg_concept_subject',
        label: 'Nhân vật / Quái / Vũ khí cần tạo trên Leonardo.ai',
        placeholder: 'VD: Hiệp sĩ Necromancer mặc giáp xương bạc và áo choàng rách kiểu Diablo IV',
        defaultValue: 'Hiệp sĩ Blood Knight mặc giáp thép khắc cổ ngữ đẫm tro tàn kiểu Diablo IV / PoE 2',
      },
      {
        key: 'leonardo_preset_mode',
        label: 'Chế độ & Mục đích ảnh đầu ra',
        placeholder: 'VD: Leonardo Phoenix / Concept Art Preset, nền xám phẳng để đưa vào Meshy/Tripo',
        defaultValue: 'Leonardo Phoenix / Concept Art mode, full-body front A-pose nền xám trung tính không bóng đổ sàn',
      },
    ],
    messyInputRule:
      'Nếu người dùng gõ sơ sài, sai chính tả hoặc mơ hồ kiểu "viet prompt leonardo ai lam quai giap kieu diablo4 poe2 chuan de lam 3d", hãy nêu [GIẢ ĐỊNH] góc chụp A-pose tách nền và xuất đủ thông số + prompt tiếng Anh copy-paste vào Leonardo ngay không hỏi vòng vo.',
    constraints: [
      'CẤM TẠO CẢNH RỐI MÙ MỊT KHI MỤC ĐÍCH LÀ LÀM 3D: Khi tạo ảnh làm input cho Meshy/Tripo/Hunyuan, bắt buộc ép nền phẳng màu đồng nhất (`neutral flat studio grey background, no floor cast shadow, even soft rim lighting`) để AI 3D không đúc cả khói bụi thành cục lưới thừa.',
      'BẮT BUỘC GHI RÕ THÔNG SỐ TRÊN GIAO DIỆN WEB LEONARDO: Nêu chính xác chọn Preset/Model nào, Alchemy/PhotoReal bật hay tắt, Guidance Scale (`7–9`), Seed Lock và Negative Prompt chống thừa ngón/vũ khí dính giáp.',
      'RÀNG BUỘC THẨM MỸ DARK FANTASY CHUẨN: Ép chất liệu thực tế (weathered steel, tarnished silver, dried blood patina, dark gothic engraving), cấm màu neon anime sặc sỡ.',
      'KỶ LUẬT TỐI ƯU TOKEN FREE HÀNG NGÀY: Luôn đề xuất batch 2 ảnh trước để chốt Seed rồi mới dùng Background Remover / Canvas Editor.',
    ],
    deliverables: [
      'Bảng Thiết Lập Giao Diện Leonardo.ai Web (Model/Preset, Guidance Scale, Dimensions, Negative Prompt) Cho {{arpg_concept_subject}}.',
      '3 Prompt Tiếng Anh Copy-Paste Hoàn Chỉnh (Bản 1: Front A-Pose 3D-Ready, Bản 2: 3/4 Key Mood, Bản 3: Weapon Sheet) Kèm {{leonardo_preset_mode}}.',
      'Quy Trình Sửa Lỗi Nhanh Bằng Leonardo Canvas Inpaint Nếu Tay/Vũ Khí Dính Nhau.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Độ Đối Xứng Khớp Vai, Mép Tách Nền & Ánh Sáng Trước Khi Tải Sang Meshy/Tripo.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case prompt thiếu ràng buộc `full body head to boots visible in frame` khiến Leonardo cắt mất chân giày nhân vật.',
  },
  {
    id: 'plugin-leonardo-web-dst-sketchbook-scml-parts',
    title:
      '[Trường phái 2 · DST] Leonardo.ai / Recraft Web: Xuất Bộ Rời Nhân Vật & Quái Nét Chì Để Ghép Xương 2D',
    summary:
      'Tối ưu Recraft V3 Illustration/Vector & Leonardo Web xuất nhân vật Don\'t Starve dạng bộ phận tách rời (đầu, biểu cảm, thân, tay, vũ khí) sẵn sàng cắt ghép xương 2D.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Web AI Modular 2D Puppet Parts Pipeline',
    authorRole: 'Senior 2D Art Pipeline & Web AI Specialist',
    roleFocus:
      'sử dụng Leonardo.ai và Recraft Web tạo bộ rời (cutout parts) nhân vật và sinh vật phong cách Don\'t Starve sẵn sàng gắn xương 2D',
    tags: ['leonardo-web', 'recraft-web', 'dst', 'puppet-parts', 'external-plugins'],
    votes: 478,
    copies: 1510,
    featured: true,
    variables: [
      {
        key: 'dst_entity_concept',
        label: 'Nhân vật / Sinh vật DST cần làm bộ rời',
        placeholder: 'VD: Thợ đồng hồ lập dị tóc dựng kiểu DST kèm búa máy và ba biểu cảm mặt',
        defaultValue: 'Nữ giả kim thuật sĩ tóc xù mặc áo choàng rách kiểu Don\'t Starve + lọ độc phát sáng',
      },
      {
        key: 'parts_breakdown_list',
        label: 'Danh sách mảnh bộ phận cần tách trên 1 sheet',
        placeholder: 'VD: Head (neutral/hurt), Torso, 2 Arms, 2 Legs, Held Tool trên nền trắng/be phẳng',
        defaultValue: 'Head + 3 mặt biểu cảm, Torso, Tay trái/phải tách rời, Chân, Đạo cụ cầm tay tách khoảng cách rõ',
      },
    ],
    messyInputRule:
      'Nếu đầu vào sơ sài, sai chính tả hoặc mơ hồ kiểu "tao nhan vat dst tach tay chan tren web ai de lam animation", hãy chốt [GIẢ ĐỊNH] chuẩn cutout sheet nền trơn `#F5EFE0` nét mực run `#18181A` và viết trọn quy trình + prompt copy ngay không hỏi vòng vo.',
    constraints: [
      'CẤM CÁC BỘ PHẬN CHỒNG CHÉO LÊN NHAU: Prompt phải ép layout `knolling / sprite sheet parts laid out separately with generous white space gaps` để tay/vũ khí không dính vào áo thân.',
      'BẮT BUỘC NÉT MỰC KHÔNG ĐỔ BÓNG 3D MỀM: Ép phong cách `Edward Gorey charcoal ink crosshatching, dry dip pen wobble lines, flat sepia parchment fill, NO 3D gradient, NO realistic shadows`.',
      'RÀNG BUỘC KẾT HỢP RECRAFT/LEONARDO ĐÚNG THẾ MẠNH: Hướng dẫn rõ dùng Recraft V3 (`Style: Line Art / Vector Illustration` hoặc Custom Style Reference) để khóa nét đồng nhất toàn bộ game.',
      'KỶ LUẬT CHUẨN BỊ GHÉP XƯƠNG: Mọi đầu khớp (vai, khuỷu, cổ) phải chừa phần bo tròn đủ lấp khe khi xoay góc trong Spriter/Godot Skeleton2D.',
    ],
    deliverables: [
      'Bảng Cấu Hình Recraft V3 & Leonardo.ai Web (Style Selection, Color Palette Hex Lock, Aspect Ratio) Cho {{dst_entity_concept}}.',
      'Bộ Prompt Tiếng Anh Chuyên Biệt Xuất {{parts_breakdown_list}} Không Dính Khớp.',
      'Hướng Dẫn Dùng Feature "Create Style / Lock Palette" Trên Web Để Sinh Thêm Quái & NPC Đồng Nhất Style.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Độ Dày Viền Mực Ở Kích Thước Trong Game & Phần Bo Tròn Tại Khớp Xoay.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case AI web vẽ thiếu một bộ phận hoặc vẽ khung ô chia bảng cắt ngang nhân vật bằng negative prompt `grid lines, panel borders, comic boxes`.',
  },
  {
    id: 'plugin-meshy-tripo-web-arpg-boss-sculpt-to-rig',
    title:
      '[Trường phái 2 · Diablo IV / PoE 2] Meshy.ai & Tripo3D Web: Biến Concept Quái Boss Thành Mesh 3D Kèm Auto-Rig',
    summary:
      'Kỹ thuật chuẩn để đưa ảnh quái vật/tướng ARPG vào Meshy.ai & Tripo3D Web cho ra mesh 3D sạch khớp, quad remesh gọn, không bết thịt giữa áo choàng và vũ khí.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Studio',
    framework: 'Meshy / Tripo3D Cloud Image-to-3D Mastery',
    authorRole: 'Principal External 3D AI Workflow Director',
    roleFocus:
      'chuyển đổi concept 2D thành nhân vật và quái boss 3D game-ready trên Meshy.ai và Tripo3D Web với lưới sạch và auto-rig chính xác',
    tags: ['meshy-web', 'tripo3d-web', 'diablo-4', 'poe-2', 'external-plugins'],
    votes: 549,
    copies: 2110,
    featured: true,
    variables: [
      {
        key: 'boss_reference_concept',
        label: 'Quái boss hoặc nhân vật ARPG muốn dựng 3D',
        placeholder: 'VD: Ác quỷ sừng cong cầm rìu lớn, giáp gai sẫm kiểu Diablo IV',
        defaultValue: 'Thủ lĩnh Undead Butcher khổng lồ với giáp xương sườn hở và phay thịt nứt lửa kiểu Diablo IV',
      },
      {
        key: 'target_poly_platform',
        label: 'Thiết lập Remesh & Auto-Rig mong muốn',
        placeholder: 'VD: Quad Remesh 15k tris, PBR 2K, Auto-Rig chuẩn Humanoid cho Unity/Godot',
        defaultValue: 'Meshy Remesh Quad 12k–15k tris (hoặc Tripo P3D Smart Low Poly) + Auto-Rig Humanoid xuất GLB',
      },
    ],
    messyInputRule:
      'Nếu người dùng nhập sơ sài, sai chính tả hoặc mơ hồ kiểu "chup anh quai diablo bo vao meshy hay tripo sao cho khong bi dinh luoi", hãy chốt [GIẢ ĐỊNH] quy trình tiền xử lý ảnh + thiết lập remesh tối ưu và trả checklist thực chiến ngay không hỏi vòng vo.',
    constraints: [
      'CẤM ĐƯA ẢNH CẦM VŨ KHÍ BẮT CHÉO TRƯỚC NGỰC VÀO IMAGE-TO-3D: Bắt buộc tách vũ khí ra ảnh riêng hoặc duỗi tay rộng A-pose/T-pose; nếu không, Meshy/Tripo sẽ hàn chết vũ khí vào ngực không thể animate.',
      'BẮT BUỘC SO SÁNH RÕ KHI NÀO DÙNG MESHY VS TRIPO3D: Chỉ định rõ Tripo nổi trội về cấu trúc form & tách chi tiết sắc ở bản thô, còn Meshy có workflow AI Texture/Quad Remesh & Rigging tiện cho indie.',
      'RÀNG BUỘC HẬU KỲ TRÁNH NHƯA BÓNG (PLASTIC LOOK): Hướng dẫn tắt/giảm độ bóng Roughness giả do AI sinh ra và khóa độ tương phản PBR dark fantasy trước khi tải GLB.',
      'KỶ LUẬT TỐI ƯU FREE CREDIT: Luôn chạy Preview draft kiểm tra lưng/đít model trước khi bấm nút Refine/High-Res Texture tốn credit.',
    ],
    deliverables: [
      'Bảng Tiền Xử Lý Ảnh Đầu Vào Để Khử Lỗi Dính Áo Choàng & Kẹt Nách Cho {{boss_reference_concept}}.',
      'Hướng Dẫn Từng Nút Thiết Lập Trên Meshy.ai & Tripo3D Web Đạt Chuẩn {{target_poly_platform}}.',
      'Kịch Bản Tách Vũ Khí Riêng Rồi Gắn Socket Tay Trong Engine (Godot `BoneAttachment3D` / Unity Transform).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Soi Góc Lưng & Gầm Cằm Model, Test Độ Gấp Khớp Vai Khi Auto-Rig Và Kiểm Tra Dung Lượng GLB.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case AI đoán sai mặt lưng nhân vật hoặc tạo chân dính bệt vào sàn bằng bước inspect turntable `360°` trước khi export.',
  },
  {
    id: 'plugin-hunyuan3d-cloud-space-prop-cleanup',
    title:
      '[Trường phái 2 · Diablo IV / PoE 2] Hunyuan3D Cloud Space + Blender Cloud: Tạo Prop 3D Miễn Phí & Rút Gọn Mesh',
    summary:
      'Khai thác HuggingFace Hunyuan3D Cloud Space hoàn toàn miễn phí để biến ảnh/prompt đạo cụ thành mesh 3D sắc nét, rồi đẩy qua Blender script hạ lưới dưới 5k tris.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Zero-Cost Cloud 3D Generation + Auto-Cleanup',
    authorRole: 'Senior Cloud 3D Asset Integrator',
    roleFocus:
      'phối hợp HuggingFace Hunyuan3D Cloud Space miễn phí với pipeline Blender tối ưu để sản xuất đạo cụ 3D PoE 2 và Diablo IV',
    tags: ['hunyuan3d-cloud', 'blender-cloud', 'poe-2', 'diablo-4', 'external-plugins'],
    votes: 492,
    copies: 1640,
    featured: false,
    variables: [
      {
        key: 'prop_3d_subject',
        label: 'Đạo cụ / Tượng / Rương báu cần tạo 3D',
        placeholder: 'VD: Rương báu xương sắt PoE 2 hoặc Tượng thiên thần gãy cánh Diablo IV',
        defaultValue: 'Tượng thiên thần đá gãy cánh và rương kho báu khóa xích sắt phong cách Diablo IV / PoE 2',
      },
      {
        key: 'cleanup_target_spec',
        label: 'Thông số sau khi dọn qua Blender Cloud',
        placeholder: 'VD: Giảm xuống dưới 4,000 tris, pivot đáy, bake Albedo/Normal 1024px',
        defaultValue: 'Decimate xuống < 4,000 tris, dời Origin về tâm đáy (0,0,0), xuất GLB kèm collision',
      },
    ],
    messyInputRule:
      'Nếu đầu vào sơ sài, sai chính tả hoặc mơ hồ kiểu "dung hunyuan3d tren huggingface tao tuong roi cho vao game ko lag", hãy nêu [GIẢ ĐỊNH] ngưỡng mesh đầu ra mặc định và xuất cả hướng dẫn Space lẫn script Python dọn lưới ngay không hỏi vòng vo.',
    constraints: [
      'CẤM CHẠY HUNYUAN3D LOCAL TRÊN MÁY CÁ NHÂN: Chỉ định rõ cách dùng các HuggingFace Space / web cloud endpoint chính thức miễn phí (ZeroGPU queue) với bước chuẩn bị ảnh vuông 1024px nền trắng sạch.',
      'BẮT BUỘC DỌN MESH TRƯỚC KHI VÀO GAME ENGINE: Mesh gốc từ Hunyuan3D thường nặng `80k–200k tris` và không thẳng trục; bắt buộc chạy script `bpy` xoay trục `-Z/+Y`, dời Origin về đáy và giảm poly.',
      'TUYỆT ĐỐI KHÔNG QUÊN LỌC BỎ VÙNG THỪA/ĐẾ BẨN: Bao gồm thao tác xóa các mảnh lưới rời nhỏ (`loose parts < 2% volume`) do cloud generator sinh nhầm.',
      'KỶ LUẬT TEXTURE GAME: Gộp mọi texture thành 1 file `.glb` tự chứa ảnh WebP/PNG kích thước lũy thừa bậc 2 (`1024x1024`).',
    ],
    deliverables: [
      'Bảng Thiết Lập Ảnh Input & Tham Số Hunyuan3D Cloud Space (Steps, Guidance, Octree Resolution) Cho {{prop_3d_subject}}.',
      'Script Python Blender `clean_hunyuan_prop.py` Tự Động Xóa Mảnh Vụn, Xoay Trục, Đặt Pivot & Đạt {{cleanup_target_spec}}.',
      'Quy Trình Vượt Hàng Đợi / Reset Quota An Toàn Khi Dùng Cloud Space Miễn Phí.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Đáy Phẳng Đứng Vững Trên Sàn Game & Shadow Map Dưới Ánh Đèn Điểm.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case mesh Hunyuan3D có texture bị lật trục UV `V` hoặc vật liệu phát sáng nhầm khiến đá trông như phát quang trong engine tối.',
  },
  {
    id: 'plugin-midjourney-web-arpg-isometric-biome-cards',
    title:
      '[Trường phái 2 · Diablo IV / PoE 2] Midjourney Web: Tạo Moody Tileset, Cổng Hầm Ngục & Key Art Ánh Sáng Kịch Tính',
    summary:
      'Bộ prompt Midjourney Web (`--ar`, `--sref`, `--stylize`, `--no`) tạo map biome isometric, màn hình loading, thẻ bài kỹ năng và moodboard hầm ngục chuẩn dark gothic.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'Midjourney Web Aesthetic Lock & Biome Deck',
    authorRole: 'Principal Art Direction & Midjourney Strategist',
    roleFocus:
      'xây dựng bộ prompt Midjourney Web khóa chặt ánh sáng chiaroscuro, tông màu tro tàn và góc nhìn đẳng cự cho Diablo IV và Path of Exile 2',
    tags: ['midjourney-web', 'diablo-4', 'poe-2', 'environment-art', 'external-plugins'],
    votes: 463,
    copies: 1390,
    featured: false,
    variables: [
      {
        key: 'biome_key_subject',
        label: 'Bối cảnh / Biome / Màn hình UI cần tạo',
        placeholder: 'VD: Nghĩa địa sương lưu huỳnh ngoài thành Fractured Peaks hoặc đền rừng Vaal ngập lụt',
        defaultValue: 'Thánh đường đổ nát giữa bão tuyết tro tàn kiểu Diablo IV và khu rừng Vaal cổ đại PoE 2',
      },
      {
        key: 'mj_aspect_stylize',
        label: 'Tỷ lệ khung hình & Bộ tham số Midjourney Web',
        placeholder: 'VD: --ar 16:9 --stylize 250 --v 6.1 (hoặc --tile cho mặt sàn đá ướt)',
        defaultValue: 'Bản Moodboard --ar 16:9 --stylize 220 + Bản Mặt Sàn Lặp --tile --ar 1:1',
      },
    ],
    messyInputRule:
      'Nếu người dùng nhập sơ sài, sai chính tả hoặc mơ hồ kiểu "viet prompt midjourney web tao canh ham nguc voi san da uot kieu diablo4 poe2", hãy chốt [GIẢ ĐỊNH] góc camera orthographic 45° + ánh sáng lạnh `#1B2330` đối lập lửa hổ phách `#FF7B2E` và xuất prompt copy ngay không hỏi vòng vo.',
    constraints: [
      'CẤM THAM SỐ LỖI THỜI HOẶC BỊA CÚ PHÁP: Chỉ dùng đúng tham số hợp lệ của Midjourney Web (`--ar`, `--stylize`, `--chaos`, `--sref`, `--cref`, `--tile`, `--no`).',
      'BẮT BUỘC CÓ BẢN `--tile` TÁCH RIÊNG KHI LÀM MẶT SÀN/TƯỜNG: Nếu tạo ground texture (bùn máu, đá bazan ướt, gạch hầm ngục), phải ép `top-down orthographic flat view --tile` để tránh phối cảnh nghiêng gây méo lưới lặp.',
      'RÀNG BUỘC CẤM YẾU TỐ HIỆN ĐẠI: Negative prompt `--no` luôn loại `neon lights, sci-fi, glossy plastic, anime, oversaturated, text, UI watermark`.',
      'KỶ LUẬT TỔNG HỢP STYLE BIBLE: Đính kèm quy tắc lấy URL ảnh đẹp nhất làm `--sref` khóa toàn bộ 10 tấm tiếp theo cùng một ánh sáng.',
    ],
    deliverables: [
      'Bảng Cấu Hình Tham Số Midjourney Web & Chiến Lược Khóa `--sref` Cho {{biome_key_subject}}.',
      '3 Prompt Đầy Đủ Sẵn Sàng Paste ({{mj_aspect_stylize}}): Key Art Loading Screen, Isometric Dungeon Diorama & Seamless Tile Floor Texture.',
      'Hướng Dẫn Dùng Editor Web (Vary Region / Pan / Zoom Out) Để Mở Rộng Cổng Thành Hoặc Biến Thể Sàn Vỡ.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Độ Mượt Đường Nối Seamless Tile & Tương Phản Nền Để Nhân Vật Nổi Bật.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case prompt ảnh sàn `--tile` bị sinh thêm hố sâu đổ bóng gắt một bên khiến lúc lát nền game lộ rõ ô vuông lặp.',
  },
  {
    id: 'plugin-ideogram-recraft-arpg-loot-glyph-atlas',
    title:
      '[Trường phái 2 · PoE 2 / Diablo IV] Ideogram & Recraft Web: Sinh Rune Khắc, Icon Chiêu Thức & Biểu Tượng Gia Huy Chuẩn Khung',
    summary:
      'Dùng Ideogram 3.0 & Recraft V3 Web xuất biểu tượng chiêu thức, cổ ngữ rune và huy hiệu class nhân vật sắc nét, dễ tách SVG hoặc lên lưới icon skill bar.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Ideogram / Recraft Crisp Icon & Emblem Workflow',
    authorRole: 'Senior Game Iconography & UI Art Lead',
    roleFocus:
      'khai thác Ideogram và Recraft Web để sinh bộ icon chiêu thức, cổ ngữ rune và gia huy phe phái sắc nét chuẩn ARPG',
    tags: ['ideogram-web', 'recraft-web', 'poe-2', 'skill-icons', 'external-plugins'],
    votes: 446,
    copies: 1320,
    featured: false,
    variables: [
      {
        key: 'icon_or_rune_set',
        label: 'Bộ icon kỹ năng hoặc cổ ngữ rune cần tạo',
        placeholder: 'VD: 6 icon kỹ năng hệ Máu/Lửa (Blood Nova, Meteor, Bone Spear, Dash...)',
        defaultValue: 'Bộ 6 icon kỹ năng ARPG (Huyết Trảm, Thiên Thạch, Xích Sét, Khiên Gai, Bóng Ma, Hồi Huyết)',
      },
      {
        key: 'canvas_aspect_ratio',
        label: 'Tỷ lệ ô & định dạng đầu ra web tool',
        placeholder: 'VD: Vuông 1:1, nền đen tuyền #050507, Recraft Vector SVG + PNG trong suốt',
        defaultValue: 'Vuông 1:1, tương phản cao trên nền đen #050507, xuất Recraft Icon Set + SVG Vector Rune',
      },
    ],
    messyInputRule:
      'Nếu đầu vào sơ sài, sai chính tả hoặc mơ hồ kiểu "tao may cai icon skill voi hinh xam rune tren recraft hay ideogram cho game giong poe2", hãy chốt [GIẢ ĐỊNH] kiểu khắc phù điêu + viền năng lượng tối giản và viết đủ prompt cho cả bộ icon ngay không hỏi vòng vo.',
    constraints: [
      'CẤM VẼ CHI TIẾT VỤN VẶT MẤT DÁNG Ở CỠ `64x64 PX`: Mọi icon kỹ năng và glyph phải có silhouette đọc rõ ngay ở kích thước ngón tay (`<= 48px`), tối đa 1 tâm điểm sáng + 1 màu nguyên tố.',
      'BẮT BUỘC PHÂN VAI ĐÚNG TOOL WEB: Dùng **Recraft Vector / Icon Set** cho rune, khung huy hiệu sạch nét có thể xuất `.svg`; dùng **Ideogram / Recraft V3 Illustrated** cho icon chiêu thức có hiệu ứng rực lửa/băng/sét.',
      'TUYỆT ĐỐI KHÔNG ĐỂ CHỮ RÁC HOẶC KHUNG VIỀN ĐÈ MẤT TÂM: Ép nằm gọn trong safe-margin `82%` chính giữa ô vuông để khi bỏ vào khung ô vuông/tròn của game không bị cắt chóp.',
      'KỶ LUẬT ĐỒNG BỘ MỘT BỘ: Phải sử dụng tính năng `Style Consistency` / `Image Prompt Reference` để toàn bộ 6–12 icon cùng góc chiếu và độ dày nét.',
    ],
    deliverables: [
      'Bảng Định Hướng Hình Khối & Mã Màu Nguyên Tố (Lửa / Băng / Sét / Độc / Huyết) Cho {{icon_or_rune_set}}.',
      'Bộ Prompt Recraft V3 & Ideogram Web Sẵn Sàng Paste Theo Chuẩn {{canvas_aspect_ratio}}.',
      'Hướng Dẫn Khóa Style Set Để Sinh Tiếp 20+ Icon Không Lệch Nét Tay Vẽ.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Khả Năng Phân Biệt Khi Thu Nhỏ 48x48px & Đóng Khung Trên Skill Bar Tối.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case AI tự vẽ thêm khung đồng hồ hay chữ số đè lên icon gây trùng với UI cooldown của game.',
  },
  {
    id: 'plugin-mixamo-web-arpg-character-anim-pipeline',
    title:
      '[Trường phái 2 · Diablo IV / PoE 2] Mixamo Web + Blender MCP/Cloud: Auto-Rig Nhân Vật 3D & Xuất Combo Đánh, Né, Chết',
    summary:
      'Workflow nối mượt nhân vật 3D từ Meshy/Tripo sang Mixamo Web để auto-rig miễn phí, tải bộ anim chạy/chém/né/chết về Blender gộp thành một file GLB nhiều Animation Clips.',
    category: 'Game & 3D Art',
    model: 'Universal',
    difficulty: 'Studio',
    framework: 'Mixamo Web Auto-Rig & NLA Multi-Clip Consolidation',
    authorRole: 'Principal Rigging & Combat Animation Integrator',
    roleFocus:
      'kết nối Mixamo Web với Blender headless/MCP để gắn xương, chỉnh weight tránh gãy vai và đóng gói đa animation clip vào game engine',
    tags: ['mixamo-web', 'blender-cloud', 'diablo-4', 'poe-2', 'external-plugins'],
    votes: 518,
    copies: 1760,
    featured: true,
    variables: [
      {
        key: 'character_archetype_3d',
        label: 'Nhân vật 3D & nguồn mesh đầu vào',
        placeholder: 'VD: Pháp sư cầm trượng hoặc Chiến binh T-pose từ Meshy/Tripo GLB',
        defaultValue: 'Chiến binh nặng giáp A-pose từ Meshy/Tripo Web chuẩn bị gắn xương Mixamo',
      },
      {
        key: 'animation_clip_list',
        label: 'Danh sách animation clips cần đóng gói',
        placeholder: 'VD: Idle, Run_InPlace, Melee_Slash_3Hit, Dodge_Roll, Hit_React, Death',
        defaultValue: 'Idle, Run_InPlace, Attack_Combo_1, Attack_Heavy, Dodge_Roll, Death xuất 1 file GLB NLA',
      },
    ],
    messyInputRule:
      'Nếu đầu vào sơ sài, sai chính tả hoặc mơ hồ kiểu "dua model tu tripo len mixamo lay anim chem kiem xong bo vao godot bi xoắn tay", hãy chốt [GIẢ ĐỊNH] xử lý lỗi đặt 6 khớp T/A-pose + retarget NLA Tracks và viết full bước + script Blender ngay không hỏi vòng vo.',
    constraints: [
      'CẤM UPLOAD FILE MESH CÓ VŨ KHÍ DÍNH TAY HOẶC MẤT ĐỐI XỨNG LÊN MIXAMO: Bắt buộc tháo vũ khí, canh nhân vật nhìn về `+Y/-Z` chuẩn trục và bàn chân chạm đúng mặt sàn `z = 0` trước khi xuất `.fbx`/`.obj`.',
      'BẮT BUỘC XỬ LÝ ĐÚNG CHECKBOX `IN PLACE` TRÊN MIXAMO: Phân biệt rõ clip nào bật `In Place` (Run, Walk, Roll để engine điều khiển vận tốc) và clip nào giữ Root Motion.',
      'TUYỆT ĐỐI KHÔNG ĐỂ 6 FILE GLB RỜI RẠC LÀM LỖI ENGINE: Kèm script Blender Python tự đọc 5–6 file FBX tải từ Mixamo, gộp chung vào 1 Armature bằng NLA Tracks và xóa các armature thừa.',
      'KỶ LUẬT CHỐNG XẸP VAI & LỖI TỶ LỆ `0.01X`: Kèm bước Apply Transform Scale trước khi upload và chỉnh lại Weight Paint giáp vai giáp ngực nếu bị lẹm.',
    ],
    deliverables: [
      'Bảng Chuẩn Hóa Mesh Trước Khi Upload Lên Mixamo.com Cho {{character_archetype_3d}}.',
      'Quy Trình Đặt 6 Điểm Khớp Mixamo Chính Xác (Chin, Wrists, Elbows, Knees, Groin) & Tùy Chọn Export Tải {{animation_clip_list}}.',
      'Script Python Blender `merge_mixamo_clips_to_glb.py` Tự Gộp Nhiều Animation FBX Thành 1 GLB Sạch Cho Godot/Unity.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Xoắn Cổ Tay, Khóa Gót Chân Không Trượt Sàn & Test Chuyển Trạng Thái Idle ↔ Attack.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case Blender nhập FBX Mixamo bị ngược rotation X `90°` hoặc tên xương `mixamorig:` làm sai map khi tái sử dụng giữa nhiều nhân vật.',
  },
  {
    id: 'plugin-polyhaven-ambientcg-cloud-pbr-remix',
    title:
      '[Trường phái 2 · Diablo IV / PoE 2] PolyHaven + AmbientCG Web + Material Maker: Mix Vật Liệu Đá Ướt, Máu Khô & Vàng Xỉn',
    summary:
      'Kết hợp thư viện CC0 miễn phí PolyHaven & AmbientCG với Material Maker / Blender để trộn vật liệu PBR dark fantasy siêu thực mà không tốn đồng nào mua Substance.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'CC0 PBR Library Remix & Weathering Layering',
    authorRole: 'Senior Lookdev & PBR Material Specialist',
    roleFocus:
      'phối hợp tài nguyên PBR CC0 từ PolyHaven, AmbientCG và Material Maker để tạo vật liệu đá ướt, kim loại xỉn và máu khô chuẩn AAA không mất phí bản quyền',
    tags: ['polyhaven-cc0', 'pbr-material', 'diablo-4', 'poe-2', 'external-plugins'],
    votes: 452,
    copies: 1340,
    featured: false,
    variables: [
      {
        key: 'pbr_material_target',
        label: 'Bộ vật liệu bề mặt cần phối',
        placeholder: 'VD: Sàn đá bazan hầm ngục có vũng nước đọng & vết máu khô thẫm',
        defaultValue: 'Sàn đá hầm ngục Gothic ẩm ướt loang rêu xỉn + vệt tro cháy & đồng vàng oxy hóa',
      },
      {
        key: 'weathering_story',
        label: 'Bối cảnh hao mòn & kênh PBR xuất ra',
        placeholder: 'VD: Mưa hầm ngục 100 năm, xuất ORM packed (AO/Roughness/Metallic) + Normal 2K',
        defaultValue: 'Hầm ngục bị bỏ hoang lâu năm: nước đọng ở hõm thấp (`Roughness 0.08`), xuất Albedo/Normal/ORM 2K',
      },
    ],
    messyInputRule:
      'Nếu người dùng nhập sơ sài, sai chính tả hoặc mơ hồ kiểu "tai texture free o dau roi tron ra da uot riu vang giong diablo4 poe2", hãy đặt [GIẢ ĐỊNH] nguồn PolyHaven/AmbientCG CC0 + Blender ORM Packer và trả công thức pha PBR ngay không hỏi vòng vo.',
    constraints: [
      'CẤM DÙNG TÀI NGUYÊN KHÔNG RÕ BẢN QUYỀN HOẶC PHẢI TRẢ PHÍ: Chỉ sử dụng 100% map CC0 từ PolyHaven, AmbientCG, TextureCan hoặc tự sinh từ Material Maker.',
      'BẮT BUỘC SỬA LẠI ROUGHNESS ĐỂ ÁNH ĐÈN LỬA ĐỌC ĐƯỢC: Mặt sàn Diablo IV / PoE 2 đẹp nhờ độ tương phản Roughness cực gắt giữa vùng đá khô (`0.78–0.90`) và vũng ẩm hắt sáng ngọn đuốc (`0.05–0.15`).',
      'RÀNG BUỘC ĐÓNG GÓI KÊNH TIẾT KIỆM VRAM (ORM PACKING): Bắt buộc hướng dẫn/cung cấp công thức gộp R=AO, G=Roughness, B=Metallic vào 1 ảnh duy nhất thay vì load 3 texture rời.',
      'KỶ LUẬT CHUẨN NORMAL MAP: Cảnh báo và xử lý chuẩn xác OpenGL (Blender/Godot) vs DirectX (Unreal/Unity mặc định cần đảo kênh Y-Green).',
    ],
    deliverables: [
      'Bảng Khớp Từ Khóa Tìm Kiếm Nhanh Trên PolyHaven & AmbientCG Cho {{pbr_material_target}}.',
      'Sơ Đồ Trộn 3 Lớp (Base Stone → Height-Driven Puddle Mask → Cavity Moss/Blood Stain) Thực Hiện Với {{weathering_story}}.',
      'Script Python Gộp Ảnh `pack_orm_and_flip_normal.py` Đóng Gói Texture Siêu Nhẹ Cho Engine.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Kiểm Tra Độ Phản Chiếu Dưới Đèn Điểm Cam Nóng & Lặp Tiling Không Lộ Vết Ghép.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case kênh Roughness bị đọc ở không gian màu sRGB thay vì Linear/Non-Color làm bề mặt sàn bị bệt sáng mất khối.',
  },
  {
    id: 'plugin-photopea-web-dst-sprite-cut-cleanup',
    title:
      '[Trường phái 2 · DST] Photopea Web (Photoshop Miễn Phí): Tách Layer Tay Chân, Vá Nét Mực & Chỉnh Pivot Chuẩn Klei',
    summary:
      'Quy trình hậu kỳ ngay trên trình duyệt bằng Photopea Web miễn phí: bóc tách nhân vật DST từ ảnh AI sinh ra thành layer sạch, vá khớp nét chì & định chuẩn pivot ghép xương.',
    category: 'Game & 3D Art',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Browser Photopea Cutout & Pivot Mastery',
    authorRole: 'Senior 2D Cutout Rig & Retouch Artist',
    roleFocus:
      'chỉnh sửa, tách layer và vá nét mực cho sprite 2D Don\'t Starve ngay trên Photopea Web mà không cần cài phần mềm nặng',
    tags: ['photopea-web', 'dst', 'sprite-cleanup', 'puppet-parts', 'external-plugins'],
    votes: 432,
    copies: 1190,
    featured: false,
    variables: [
      {
        key: 'dst_sprite_cleanup_target',
        label: 'Ảnh nhân vật / quái DST cần tách & sửa trên Photopea',
        placeholder: 'VD: Sheet nhân vật từ Leonardo/Recraft bị dính cánh tay vào áo và viền giấy xám',
        defaultValue: 'Sheet nhân vật & công cụ sinh từ Recraft/Leonardo cần bóc nền giấy và cắt 10 layer chuyển động',
      },
      {
        key: 'export_layer_rules',
        label: 'Cấu trúc xuất file từ Photopea',
        placeholder: 'VD: Đặt tên layer `head`, `torso`, `arm_L`... dùng `Export Layers` ra PNG hàng loạt',
        defaultValue: 'Đặt tên layer chuẩn (`_e_` auto-export), kích thước đồng nhất, xuất ZIP PNG trong suốt',
      },
    ],
    messyInputRule:
      'Nếu người dùng gõ sơ sài, sai chính tả hoặc mơ hồ kiểu "tach anh nhan vat dont starve bang web photopea de bo vao game ko bi loi vien", hãy chốt [GIẢ ĐỊNH] thao tác Magic Wand/Pen/Multiply Mask + Export Layers và xuất hướng dẫn từng phím tắt ngay không hỏi vòng vo.',
    constraints: [
      'CẤM XÓA NỀN BẰNG MAGIC WAND ĐƠN THUẦN GÂY LỘ VIỀN RĂNG CƯA: Bắt buộc hướng dẫn kỹ thuật `Select -> Modify -> Contract 1px` hoặc `Color Range + Matte De-fringe` để sạch viền trắng/xám quanh nét mực `#18181A`.',
      'BẮT BUỘC VÁ TRÒN KHỚP CẮT (JOINT BALL OVERLAP): Khi cắt rời tay khỏi vai hoặc chân khỏi hông, phải nhân bản và tô tròn phần đầu khớp bị thiếu để khi xoay `-45° đến +45°` trong game không bị lòi lỗ hở.',
      'RÀNG BUỘC 100% TRÊN TRÌNH DUYỆT: Toàn bộ thao tác dùng tính năng có sẵn của Photopea.com (`_e_` prefix auto Export Layers, Smart Objects), không yêu cầu Photoshop bản quyền.',
      'KỶ LUẬT ĐỒNG BỘ MÀU GIẤY: Dùng Adjustment Layer `Selective Color / Curves` khóa cùng một sắc độ ấm sepia cho tất cả nhân vật trong dự án.',
    ],
    deliverables: [
      'Bảng Quy Ước Đặt Tên Layer `_e_` & Khớp Xoay Chuẩn Puppet Cho {{dst_sprite_cleanup_target}}.',
      'Quy Trình 6 Bước Tách Layer, Vá Đầu Khớp & Khử Viền Sáng Trên Photopea Web.',
      'Hướng Dẫn Dùng Tính Năng `File -> Export Layers` Xuất Trọn Bộ {{export_layer_rules}} Trong 1 Click.',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Test Xoay Thử Cánh Tay & Cổ Trong Trình Duyệt Để Đảm Bảo Không Lộ Khe Trống.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case layer ẩn/khóa hoặc canvas bị cắt mất phần rìa bóng đổ lúc bấm Export Layers trên Photopea.',
  },
  {
    id: 'plugin-blender-mcp-bridge-external-ai-qc',
    title:
      '[Trường phái 2] Blender MCP + Web Assets QC: Kiểm Định Scale, Pivot, Material & Auto-Pack GLB Từ Meshy/Tripo/Hunyuan',
    summary:
      'Kết nối Blender MCP (hoặc chạy batch CLI) để AI agent tự kiểm tra, sửa lỗi scale, đảo normals, chỉnh PBR và gộp 1 material sạch cho mọi model tải về từ Meshy/Tripo/Hunyuan.',
    category: 'Game & 3D Art',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Blender MCP Automated External-Asset QC Gate',
    authorRole: 'Principal Technical Art & MCP Automation Lead',
    roleFocus:
      'xây dựng cổng kiểm định tự động trong Blender (qua Blender MCP hoặc Python script) cho mọi asset tải về từ Meshy, Tripo3D và Hunyuan3D Cloud',
    tags: ['blender-mcp', 'meshy-web', 'hunyuan3d-cloud', 'qa-pipeline', 'external-plugins'],
    votes: 521,
    copies: 1810,
    featured: true,
    variables: [
      {
        key: 'external_3d_asset_source',
        label: 'Nguồn asset web ngoài cần QC trước khi vào game',
        placeholder: 'VD: Thư mục 15 prop/quái GLB/FBX vừa tải từ Meshy.ai, Tripo3D & Hunyuan3D Space',
        defaultValue: 'Bộ asset 3D hỗn hợp (.glb/.fbx) vừa tải từ Meshy, Tripo3D & Hunyuan3D Cloud Space',
      },
      {
        key: 'engine_qa_target',
        label: 'Tiêu chuẩn QA của game engine đích',
        placeholder: 'VD: Godot 4 / Unity URP: `1 unit = 1m`, mặt nhìn `+Y`, <= 15k tris, <= 2 draw calls',
        defaultValue: 'Godot 4 & Unity URP: 1 unit = 1m, chiều cao 1.8m (nhân vật) / bottom-pivot, <= 2 material slots',
      },
    ],
    messyInputRule:
      'Nếu người dùng nhập sơ sài, sai chính tả hoặc mơ hồ kiểu "kiem tra va sua model tai tu meshy tripo truoc khi bo vao godot qua blender mcp", hãy chốt [GIẢ ĐỊNH] chuẩn đơn vị mét + PBR metallic/roughness và xuất ngay bộ lệnh MCP + script QC chạy được luôn không hỏi vòng vo.',
    constraints: [
      'CẤM CHỈ LIỆT KÊ LÝ THUYẾT MÀ KHÔNG CÓ HÀNH ĐỘNG SỬA TỰ ĐỘNG: Mọi lỗi phát hiện (Scale chưa Apply, Normal lật ngược, Pivot bay trên không, Roughness quá bóng) đều phải kèm lệnh Blender Python / MCP sửa tự động ngay.',
      'BẮT BUỘC GẮN RÀNG BUỘC AN TOÀN KHI AI DÙNG BLENDER MCP: Trước khi chạy thao tác phá hủy lưới (`Decimate`, `Join`, `Merge by Distance`), script MCP bắt buộc sao lưu collection gốc hoặc file `.blend` snapshot.',
      'TUYỆT ĐỐI KHÔNG PHỤ THUỘC AI LOCAL GPU: Mọi bước kiểm tra và tối ưu hóa sử dụng CPU Blender thuần + JSON báo cáo đối chiếu.',
      'KỶ LUẬT CHUẨN HÓA ĐỂ SHIP NGAY: Báo cáo cuối cùng phải in bảng Pass/Fail rõ ràng cho từng asset trước khi cho phép import vào repo game.',
    ],
    deliverables: [
      'Bảng 8 Tiêu Chí QC Bắt Buộc Cho {{external_3d_asset_source}} Hướng Tới {{engine_qa_target}}.',
      'Chuỗi Lệnh & Prompt Giao Việc Cho Blender MCP Kiểm Tra Toàn Bộ Scene Trong 1 Lần Quét.',
      'Script Python `qc_and_fix_external_glb.py` Chạy Được Cả Trong MCP Lẫn CLI Độc Lập (Auto Pivot Bottom, Recalculate Normals, Apply Transform, Limit Roughness Floor `>= 0.25`, Export Clean GLB).',
      'Checklist Nghiệm Thu Sẵn Sàng Dùng: Đối Chiếu Báo Cáo JSON Pass/Fail & So Sánh Số Draw Calls Trước/Sau QC.',
    ],
    verificationRule:
      'Tự kiểm tra (Self-Audit): kiểm chứng edge case file GLB nhập vào có Armature/Rig đi kèm khiến thao tác `Object Origin to Bottom` làm lệch xương gốc thay vì chỉ chỉnh mesh container.',
  },
];

export const GAME_CLOUD_DUAL_TRACK_PACK: PromptItem[] = buildDomainPack(
  GAME_CLOUD_DUAL_TRACK_SPECS
);
