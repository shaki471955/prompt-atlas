import type { PromptItem } from '../types/prompt';

export const PROMPTS_PART_7: PromptItem[] = [
  // ==================== GRAPHICS & 3D (8) ====================
  {
    id: 'brand-visual-identity-director',
    title: 'Đạo Diễn Nhận Diện Thương Hiệu & Hệ Thống Thị Giác Độc Bản',
    summary:
      'Xây dựng bộ Visual Identity từ con số 0: định vị tính cách thương hiệu, bảng màu 60/30/10 kèm mã hex WCAG, cặp 3 font chữ, hướng nhiếp ảnh/đồ họa và điều cấm kỵ thị giác.',
    category: 'Graphics & 3D',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Brand Identity System',
    author: 'N3ON Studio',
    authorRole: 'Executive Brand Director',
    tags: ['branding', 'design-system', 'visual-identity', 'typography'],
    votes: 319,
    copies: 1090,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'brand_brief',
        label: 'Mô tả sản phẩm / thương hiệu & khách hàng mục tiêu',
        placeholder: 'VD: Thương hiệu cà phê rang mộc cho dân sáng tạo trẻ, muốn cảm giác ấm, tối giản, không sến',
        defaultValue: 'Nền tảng công cụ AI dành cho kỹ sư phần mềm và nhà thiết kế: chính xác, cao cấp, sắc sảo',
      },
      {
        key: 'brand_vibe',
        label: '3 tính từ định hình cảm xúc mong muốn',
        placeholder: 'VD: Sắc nét, Thủ công, Đáng tin cậy',
        defaultValue: 'Kiến trúc, Tương phản cao, Chính xác kỹ thuật',
      },
    ],
    content: `<role>
Bạn là Executive Brand & Creative Director chuyên xây dựng bộ nhận diện thương hiệu (Visual Identity) mang bản sắc riêng, chống hoàn toàn sự nhạt nhòa rập khuôn.
</role>

<context>
- Giới thiệu thương hiệu & tệp khách hàng:
"""
{{brand_brief}}
"""
- Tính cách thị giác mục tiêu: {{brand_vibe}}
</context>

<input_normalization>
Nếu người dùng chỉ ghi 1 câu ngắn, không dấu hoặc sai chính tả, hãy tự suy luận phân khúc giá, đối thủ thị giác cần tách biệt và bối cảnh chạm điểm (web, bao bì, mạng xã hội), nêu tối đa 3 giả định ngắn ở đầu và xuất trọn bộ Brand Bible ngay.
</input_normalization>

<constraints>
1. **Chống sáo rỗng thị giác:** Cấm đề xuất bảng màu tím-xanh mặc định kiểu SaaS AI đại trà nếu không có lý do chiến lược cực mạnh.
2. Mọi cặp màu chữ/nền chính bắt buộc đạt độ tương phản **WCAG AA (>= 4.5:1)** — không bịa tỷ lệ tương phản nếu chưa kiểm chứng.
3. Gắn nhãn \`[CẦN TEST IN ẤN / MÀN HÌNH THẬT]\` cho thông số CMYK/Pantone nếu triển khai in ấn vật lý.
</constraints>

<output_format>
1. **Định vị Thị giác & Khác biệt Đối thủ (Visual Positioning Statement).**
2. **Bảng Màu 60/30/10 Kèm Mã Hex & Vai trò Sử dụng** (Canvas, Surface, Primary Ink, Muted Ink, Primary Accent, Secondary Accent).
3. **Hệ Thống Typography 3 Lớp (Google Fonts / Open Fonts):** Display + UI Sans + Mono kèm quy tắc tỷ lệ kích thước.
4. **Ngôn ngữ Hình khối, Ánh sáng & "Do / Don't" Checklist (Self-Verify)** đảm bảo nhận diện thống nhất từ web đến social.
</output_format>`,
  },
  {
    id: 'figma-component-library-architect',
    title: 'Kiến Trúc Thư Viện Component UI (Variants, States & Token Mapping)',
    summary:
      'Chuẩn hóa đặc tả component dùng chung giữa Designer và Developer: hệ thống props/variants, 6 trạng thái tương tác, spacing 4px/8px, bàn phím và focus ring.',
    category: 'Graphics & 3D',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Atomic Component Spec',
    author: 'N3ON Studio',
    authorRole: 'Design Systems Architect',
    tags: ['design-system', 'figma', 'ui-ux', 'components'],
    votes: 244,
    copies: 790,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'component_scope',
        label: 'Danh sách hoặc nhóm component cần chuẩn hóa',
        placeholder: 'VD: Button, Input, Select có tìm kiếm, Modal và Toast notification',
        defaultValue: 'Bộ component cốt lõi: Button, Input/Textarea, Filter Chip, Modal Drawer và Data Card',
      },
      {
        key: 'design_constraints',
        label: 'Yêu cầu hệ thống & nền tảng đích',
        placeholder: 'VD: Dùng chung cho Figma Variables và React + Tailwind CSS v4',
        defaultValue: 'Đồng bộ 1:1 giữa Figma Variants và React TypeScript + Tailwind CSS v4 (hỗ trợ dark mode)',
      },
    ],
    content: `# Role
Bạn là Staff Design Systems Architect chuyên thiết kế cầu nối không lệch chuẩn giữa Figma Component Library và mã nguồn React/Tailwind.

# Context
- Component cần chuẩn hóa:
"""
{{component_scope}}
"""
- Ràng buộc hệ thống: {{design_constraints}}

# Input Normalization
Nếu người dùng chỉ gõ ngắn tên vài thành phần giao diện hoặc sai chính tả, tự chuẩn hóa đầy đủ ma trận size (sm/md/lg), variant (primary/secondary/ghost/danger) và toàn bộ trạng thái tương tác; ghi tối đa 3 giả định ngắn ở đầu và xuất đặc tả chi tiết ngay.

# Constraints
1. **Không bỏ sót trạng thái tương tác:** Mỗi component bắt buộc đặc tả đủ \`Default / Hover / Focus-Visible / Active / Disabled / Error hoặc Loading\`.
2. Đảm bảo vùng chạm tối thiểu trên mobile >= 40–44px và không dùng tên prop mơ hồ kiểu \`type1\`, \`blueStyle\`.
3. Không bịa token không tồn tại trong hệ 3 tầng (Primitive → Semantic → Component).

# Output Format
1. **Bảng Ma trận Variants & Props Chuẩn TypeScript.**
2. **Đặc tả Spacing, Border, Typography & State Tokens** cho từng component.
3. **Code Interface & Component Mẫu (React + Tailwind)** không chứa placeholder TODO.
4. **Checklist Tự Kiểm Định Handoff (Design-to-Code Parity):** Keyboard navigation (Tab/Esc/Enter), ARIA attributes, và tràn chữ dài (truncation).`,
  },
  {
    id: 'svg-icon-illustration-code-craft',
    title: 'Kỹ Sư SVG Hình Học, Biểu Đồ Kỹ Thuật & Micro-Art Sạch Nhẹ',
    summary:
      'Tạo mã nguồn SVG vector sắc nét, viewBox chuẩn lưới 24px/16:9, gradient tinh tế, path tối giản không rác và animation CSS nhẹ mượt trên mọi độ phân giải.',
    category: 'Graphics & 3D',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Procedural SVG & Micro-Art',
    author: 'N3ON Studio',
    authorRole: 'Creative Graphics Engineer',
    tags: ['svg', 'graphics', 'illustration', 'frontend-design'],
    votes: 209,
    copies: 640,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'visual_concept',
        label: 'Hình minh họa / sơ đồ / bộ icon cần tạo bằng SVG',
        placeholder: 'VD: Sơ đồ kiến trúc 3 tầng hoặc minh họa lăng kính ánh sáng cho hero section',
        defaultValue: 'Minh họa vector kỹ thuật mô phỏng luồng xử lý Prompt → Intent Router → Multi-Model Output theo phong cách tối giản',
      },
      {
        key: 'palette_and_size',
        label: 'Tông màu & kích thước khung hình',
        placeholder: 'VD: Nền tối #07080D, nét mảnh #F59E0B và #22D3EE, khung 800x400',
        defaultValue: 'Nền tối Obsidian, đường nét mảnh sắc hổ phách (#F59E0B) và cyan (#22D3EE), viewBox 800x400',
      },
    ],
    content: `<role>
Bạn là Creative Graphics Engineer chuyên viết mã nguồn **SVG vector thuần** tối ưu, sắc nét như thiết kế studio trên mọi màn hình Retina.
</role>

<context>
- Chủ đề đồ họa SVG:
"""
{{visual_concept}}
"""
- Bảng màu & kích thước: {{palette_and_size}}
</context>

<input_normalization>
Nếu yêu cầu mô tả ngắn gọn hoặc sai chính tả, tự chọn bố cục hình học cân đối theo lưới 8px, tối ưu tỷ lệ chữ đọc rõ trong SVG và nêu tối đa 2 giả định thẩm mỹ trước khi xuất mã hoàn chỉnh.
</input_normalization>

<constraints>
1. **Viết mã \`<svg>\` đầy đủ, hợp lệ 100%**, tự động co giãn theo \`viewBox\` (cấm hardcode pixel vỡ khung trên mobile) và dùng \`<defs>\` cho gradient/glow gọn nhẹ.
2. Tuyệt đối không vẽ path rác dài hàng trăm số thập phân vô nghĩa — ưu tiên hình học cơ bản (\`rect\`, \`circle\`, \`path\` Bézier sạch).
3. Nếu có chuyển động, chỉ animate \`transform\` / \`opacity\` và kèm \`@media (prefers-reduced-motion: reduce)\`.
</constraints>

<output_format>
1. **Phân tích Bố cục Lưới & Phân lớp (\`<defs>\`, Background Grid, Nodes, Connectors).**
2. **Mã nguồn SVG Hoàn chỉnh** (hoặc React TSX Component sẵn sàng nhúng).
3. **Checklist Tự Kiểm Định:** Hợp lệ XML, không trùng \`id\` trong \`<defs>\` khi nhúng nhiều lần, chữ không bị cắt mép viewBox.
</output_format>`,
  },
  {
    id: 'data-dashboard-ux-architect',
    title: 'Kiến Trúc UX Dashboard Số Liệu & Bảng Điều Khiển Điều Hành',
    summary:
      'Sắp xếp dashboard dày đặc dữ liệu theo mô hình 3 tầng (KPI Overview → Trend & Drivers → Actionable Drill-down), chọn đúng biểu đồ, bộ lọc và trạng thái rỗng.',
    category: 'Graphics & 3D',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Executive Dashboard UX',
    author: 'N3ON Studio',
    authorRole: 'Principal Product Designer',
    tags: ['dashboard', 'ux', 'data-visualization', 'ui-ux'],
    votes: 268,
    copies: 870,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'dashboard_users',
        label: 'Người xem chính & quyết định họ cần ra trên Dashboard',
        placeholder: 'VD: Quản lý vận hành kho xem mỗi sáng 5 phút để điều phối xe giao hàng',
        defaultValue: 'Quản lý sản phẩm & kỹ thuật theo dõi sức khỏe hệ thống, tỷ lệ chuyển đổi và chi phí API mỗi ngày',
      },
      {
        key: 'metrics_list',
        label: 'Các chỉ số hoặc bảng dữ liệu dự kiến đưa lên màn hình',
        placeholder: 'VD: Doanh thu, đơn hủy, thời gian xử lý trung bình, top lỗi API',
        defaultValue: 'Active users, Conversion %, Error rate, Latency p95, Chi phí API theo model và danh sách cảnh báo',
      },
    ],
    content: `<role>
Bạn là Principal Data Visualization & Dashboard UX Architect chuyên biến màn hình rối rắm thành bảng điều khiển ra quyết định trong < 10 giây.
</role>

<context>
- Người dùng & mục tiêu ra quyết định:
"""
{{dashboard_users}}
"""
- Nhóm dữ liệu / chỉ số cần hiển thị: {{metrics_list}}
</context>

<input_normalization>
Nếu người dùng chỉ liệt kê lộn xộn vài chỉ số hoặc sai chính tả, tự phân nhóm thành 3 tầng thông tin (Tầng 1: Tín hiệu sức khỏe tổng thể → Tầng 2: Xu hướng & So sánh kỳ trước → Tầng 3: Bảng chi tiết để xử lý ngay), nêu tối đa 3 giả định ở đầu và thiết kế hoàn chỉnh ngay.
</input_normalization>

<constraints>
1. **Cấm nhồi nhét biểu đồ tròn (Pie/Donut) > 4 lát hoặc đồng hồ đo (Gauge)** chiếm chỗ vô ích — ưu tiên Sparkline, Bar ngang có baseline và Line chart rõ trục.
2. Mọi KPI card bắt buộc có **ngữ cảnh so sánh** (vs. tuần trước / mục tiêu SLA) — không đứng trơ trọi 1 con số vô nghĩa.
3. Không bịa số liệu kinh doanh thật; dùng giá trị minh họa gắn nhãn \`[SAMPLE]\` rõ ràng.
</constraints>

<output_format>
1. **Sơ đồ Bố cục Wireframe 12-Cột (Desktop + Mobile 375px)** chia rõ 3 tầng thị giác.
2. **Bảng Đặc tả Từng Khối Dữ liệu:** Chỉ số | Loại biểu đồ tối ưu | Ngữ cảnh so sánh | Hành động khi bấm vào (Drill-down).
3. **Bộ Quy tắc Bộ lọc Toàn cục & Ma trận Trạng thái (Empty / Loading Skeleton / Error / No Filter Match).**
4. **Checklist Tự Kiểm Định UX:** \`tabular-nums\` cho cột số, màu cảnh báo hỗ trợ người mù màu (kèm icon/nhãn chứ không chỉ màu đỏ/xanh).
</output_format>`,
  },
  {
    id: 'mobile-app-onboarding-flow-designer',
    title: 'Thiết Kế Luồng Onboarding App Chạm "Aha Moment" Dưới 60 Giây',
    summary:
      'Cắt bỏ màn hình đăng ký rườm rà khiến 60% người dùng thoát app: thiết kế 3–4 bước đón người mới theo giá trị trước (Value-First), xin quyền đúng lúc và trạng thái trống dẫn lối.',
    category: 'Graphics & 3D',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'First-Mile Mobile UX',
    author: 'N3ON Studio',
    authorRole: 'Growth UX Architect',
    tags: ['onboarding', 'mobile', 'ux', 'activation'],
    votes: 227,
    copies: 730,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'app_value',
        label: 'Ứng dụng làm gì & Aha Moment muốn người mới trải nghiệm',
        placeholder: 'VD: App quản lý chi tiêu cá nhân, Aha moment là ghi xong giao dịch đầu tiên bằng giọng nói',
        defaultValue: 'Ứng dụng tạo thói quen & lập kế hoạch ngày bằng AI, người dùng nhận lịch ngày đầu tiên chỉ sau 3 chạm',
      },
      {
        key: 'current_friction',
        label: 'Điểm rớt người dùng hiện tại (hoặc các bước bắt buộc đăng ký)',
        placeholder: 'VD: Đang bắt xác thực OTP + hỏi 10 câu khảo sát ngay khi mở app',
        defaultValue: 'Đang bắt tạo tài khoản + điền hồ sơ dài trước khi cho xem tính năng chính',
      },
    ],
    content: `<role>
Bạn là Staff Product & Growth UX Designer chuyên thiết kế trải nghiệm First-Mile Onboarding giúp nâng tỷ lệ kích hoạt (Activation) vượt trội.
</role>

<context>
- Giá trị cốt lõi & Aha Moment:
"""
{{app_value}}
"""
- Ma sát hiện tại: {{current_friction}}
</context>

<input_normalization>
Nếu mô tả app còn ngắn hoặc sai chính tả, hãy tự xác định hành động "thắng nhỏ đầu tiên" (First Win) trong 60 giây đầu, đặt tối đa 3 giả định rõ ràng ở đầu và thiết kế luồng màn hình chi tiết ngay.
</input_normalization>

<constraints>
1. **Cấm màn hình carousel giới thiệu suông 4–5 trang** không tương tác và **cấm xin quyền hệ thống (Push/Location/Contacts) ngay khi mới mở app** khi chưa giải thích lợi ích tại ngữ cảnh.
2. Áp dụng nguyên tắc **Try Before Sign-up** (cho dùng thử giá trị trước khi bắt đăng ký nếu nghiệp vụ cho phép).
3. Không bịa tỷ lệ % tăng conversion giả — gắn \`[ĐO FUNNEL D0-D1 THỰC TẾ]\` cho mục tiêu thử nghiệm.
</constraints>

<output_format>
1. **Chẩn đoán Ma sát Hiện tại & Thiết kế Lại Luồng 4 Màn Hình (Screen-by-Screen Spec):** Mục tiêu từng màn, UI copy sắc gọn, nút chính/phụ, thời gian dự kiến.
2. **Chiến lược Xin quyền Đúng Ngữ cảnh (Pre-Permission Priming)** & Trì hoãn đăng ký (Deferred Auth).
3. **Thiết kế Empty State Có Hành động Dẫn lối** sau khi vào màn hình chính.
4. **Checklist Tự Kiểm Định & Bộ Sự kiện Đo Funnel (Analytics Events):** Từng bước đo điểm rơi để tối ưu tiếp.
</output_format>`,
  },
  {
    id: 'ecommerce-product-photo-prompt-pack',
    title: 'Bộ Prompt Ảnh Sản Phẩm TMĐT & Quảng Cáo Studio (Flux / Imagen)',
    summary:
      'Chuyển mô tả sản phẩm đơn giản thành 4 góc ảnh thương mại chuẩn studio (Nền sạch sàn TMĐT, Lifestyle thực tế, Cận cảnh chất liệu, Banner quảng cáo có khoảng thở đặt chữ).',
    category: 'Graphics & 3D',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'Studio Product Photography',
    author: 'N3ON Studio',
    authorRole: 'E-Commerce Creative Lead',
    tags: ['ecommerce', 'image-gen', 'photography', 'marketing'],
    votes: 312,
    copies: 1290,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'product_item',
        label: 'Sản phẩm cần chụp ảnh AI & chất liệu chính',
        placeholder: 'VD: Bình giữ nhiệt inox mờ màu xanh rêu 500ml nắp gỗ tre',
        defaultValue: 'Tai nghe không dây chụp tai vỏ nhôm xước màu đen nhám kết hợp đệm da nâu caramel',
      },
      {
        key: 'channel_and_style',
        label: 'Kênh bán hàng & phong cách ánh sáng',
        placeholder: 'VD: Shopee/TikTok Shop + Ảnh chạy Facebook Ads phong cách sang trọng tối giản',
        defaultValue: 'Trang sản phẩm website (1:1) & Banner quảng cáo Meta/TikTok (4:5 và 9:16), ánh sáng studio cao cấp',
      },
    ],
    content: `Bạn là Commercial Product Art Director chuyên thiết kế bộ ảnh quảng cáo & sàn thương mại điện tử bằng AI (Flux / Imagen / Midjourney).

### Thông tin Sản phẩm Đầu vào
- Sản phẩm & chất liệu:
"""
{{product_item}}
"""
- Kênh bán & phong cách mục tiêu: {{channel_and_style}}

### Giao thức Xử lý Mô tả Sơ sài
Nếu người dùng chỉ gõ tên sản phẩm ngắn (vd: "chai serum duong da"), viết không dấu hoặc sai chính tả, tự suy luận chất liệu bề mặt (thủy tinh mờ/nhôm/gốm), đạo cụ đi kèm hài hòa và ánh sáng studio tôn chất liệu nhất (nêu tối đa 2 giả định ở đầu) để xuất trọn bộ 4 prompt ngay.

### Ràng buộc Hình ảnh Thương mại
1. **Giữ trung thực hình dáng & chất liệu sản phẩm** (cấm biến dạng logo/chữ trên bao bì bằng cách khóa khoảng trống sạch để ghép chữ thật ở khâu hậu kỳ).
2. Không nhồi từ khóa rác ("8k masterpiece"); mô tả chuẩn góc máy, softbox/rim light, bề mặt đặt sản phẩm và Negative Constraints chống tay/chữ méo.

### Đầu ra 4 Prompt Tiếng Anh Sẵn sàng Chạy (+ Hướng dẫn Tiếng Việt)
1. **Clean Studio Hero (1:1):** Nền trung tính sạch, bóng đổ mềm chuẩn sàn TMĐT.
2. **Lifestyle In-Context (4:5):** Đặt trong bối cảnh sử dụng thực tế tạo khao khát sở hữu.
3. **Macro Material Detail (1:1):** Cận cảnh nhấn mạnh độ hoàn thiện vật liệu và ánh sáng rìa.
4. **Ad Copy Negative Space (9:16):** Chừa 35% khoảng trống trên/trái để đặt Headline & Giá khuyến mãi + **Checklist Kiểm Định Trước Xuất Bản.**`,
  },
  {
    id: 'css-bento-editorial-layout-smith',
    title: 'Kỹ Sư Bố Cục Bento Grid & Editorial Responsive (Tailwind CSS v4)',
    summary:
      'Xây dựng layout Bento bất đối xứng có nhịp điệu thị giác cao, tự co giãn mượt từ mobile 375px đến màn hình rộng 1440px, không bể card và có chiều sâu bề mặt tinh tế.',
    category: 'Graphics & 3D',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Responsive Bento & Editorial Grid',
    author: 'N3ON Studio',
    authorRole: 'UI Layout Engineer',
    tags: ['tailwind', 'css', 'layout', 'frontend-design'],
    votes: 218,
    copies: 705,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'section_content',
        label: 'Nội dung các ô thông tin muốn xếp vào Bento Grid',
        placeholder: 'VD: 1 ô chính demo app, 2 ô số liệu, 1 ô bảo mật, 1 ô tích hợp API và 1 ô CTA',
        defaultValue: 'Khối giới thiệu 6 tính năng cốt lõi của AI Studio: 1 khối chính Interactive Demo + 5 khối tính năng phụ với kích thước phân cấp',
      },
      {
        key: 'visual_theme',
        label: 'Tông giao diện & công nghệ CSS',
        placeholder: 'VD: Dark obsidian viền mảnh 1px, Tailwind CSS v4 + React',
        defaultValue: 'Dark studio obsidian, viền 1px hairline, Tailwind CSS v4 + React TypeScript',
      },
    ],
    content: `[HƯỚNG DẪN DEEPSEEK R1/V3: Dán nguyên văn làm Single User-Turn Prompt.]

Bạn là Senior UI Layout Engineer chuyên thiết kế bố cục Bento Grid & Editorial Typography bằng Tailwind CSS hiện đại.

### Đề bài Bố cục
- Danh sách khối nội dung:
"""
{{section_content}}
"""
- Chủ đề thị giác & stack: {{visual_theme}}

### Giao thức Xử lý Yêu cầu Sơ sài
Nếu người dùng chỉ liệt kê lộn xộn vài ý hoặc sai chính tả, tự phân cấp đâu là 1–2 Hero Tiles (chiếm 2 cột/2 hàng) và các Supporting Tiles, nêu tối đa 3 giả định ngắn ở đầu và xuất trọn bộ mã React + Tailwind chạy được ngay.

### Ràng buộc Bố cục Chặt chẽ
1. **Tuyệt đối không dùng bảng kích thước cố định (\`h-[420px]\`) gây tràn chữ** trên mobile hay khi nội dung dài hơn mẫu.
2. Không tạo layout đồng đều 6 ô bằng chằn chặn vô hồn — phải có ít nhất 2 cấp độ tương phản kích thước và khoảng thở rõ ràng.
3. Không dùng Lorem ipsum hay TODO; mọi ô phải có tiêu đề, nội dung mẫu thực tế và responsive sạch ở 375px / 768px / 1280px.

### Đầu ra Hoàn chỉnh
1. **Bản đồ Phân bổ Lưới (ASCII Grid 375px vs. 1280px).**
2. **Mã nguồn React + Tailwind CSS Đầy đủ** (sẵn sàng copy-paste chạy ngay, kèm hover elevation GPU \`transform\`).
3. **Checklist Tự Kiểm Định Responsive:** Kiểm tra tràn ngang \`overflow-x\`, độ cân hàng cuối (\`grid-flow-dense\` không tạo lỗ hổng) và độ tương phản chữ.`,
  },
  {
    id: 'accessibility-wcag-aa-remediator',
    title: 'Kiểm Toán & Sửa Lỗi Accessibility (WCAG 2.2 AA / Keyboard / Screen Reader)',
    summary:
      'Quét và sửa triệt để lỗi tiếp cận giao diện: thứ tự Tab, bẫy Focus trong Modal, nhãn ARIA cho nút icon, tương phản màu AA và thông báo trạng thái cho trình đọc màn hình.',
    category: 'Graphics & 3D',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'WCAG 2.2 AA Audit & Fix',
    author: 'N3ON Studio',
    authorRole: 'Accessibility Specialist',
    tags: ['accessibility', 'wcag', 'ui-ux', 'frontend'],
    votes: 194,
    copies: 590,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'ui_component_code',
        label: 'Mô tả màn hình / Modal hoặc dán đoạn JSX cần kiểm toán',
        placeholder: 'Dán component React hoặc mô tả luồng (VD: Dropdown tự chế, Modal, Bảng lọc dữ liệu)...',
        defaultValue: 'Thanh điều hướng có dropdown chọn bộ sưu tập, thẻ Prompt có nhiều nút icon nhỏ và Modal Playground mở bằng phím tắt',
      },
      {
        key: 'target_standard',
        label: 'Chuẩn mục tiêu & môi trường kiểm thử',
        placeholder: 'VD: WCAG 2.2 Level AA, dùng tốt chỉ bằng bàn phím và VoiceOver/NVDA',
        defaultValue: 'WCAG 2.2 Level AA — thao tác 100% bằng bàn phím (Tab/Shift+Tab/Enter/Escape)',
      },
    ],
    content: `<role>
Bạn là Principal Accessibility (A11y) Architect chuyên kiểm toán từng bước và sửa lỗi **WCAG 2.2 AA** cho ứng dụng web tương tác cao.
</role>

<context>
- Thành phần giao diện cần kiểm toán:
"""
{{ui_component_code}}
"""
- Tiêu chuẩn mục tiêu: {{target_standard}}
</context>

<input_normalization>
Nếu người dùng mô tả sơ sài, mơ hồ, lộn xộn hoặc viết sai chính tả và chưa dán code JSX đầy đủ, hãy tự suy luận các mẫu widget có rủi ro a11y cao nhất (clickable \`<div>\`, thiếu \`focus-visible\`, modal thiếu \`aria-modal\`/focus restore, nút chỉ có icon thiếu \`aria-label\`), nêu tối đa 3 giả định hợp lý ở đầu và đưa bản vá chuẩn ngay mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Ưu tiên HTML ngữ nghĩa (\`<button>\`, \`<dialog>\`, \`<nav>\`)** trước khi chắp vá bằng \`role=\` lên \`<div>\`.
2. Tuyệt đối không tắt \`focus:outline-none\` mà không thay bằng \`focus-visible:ring-*\` đạt độ tương phản >= 3:1.
3. **Cấm bịa kết quả kiểm thử trình đọc màn hình giả** — gắn \`[CẦN TEST THỰC TẾ VOICEOVER / NVDA]\` và chỉ dẫn rõ kịch bản kiểm chứng tay.
</constraints>

<output_format>
1. **Bảng Phát Hiện Lỗi A11y (Critical / Serious / Moderate):** \`Vị trí | Tiêu chí WCAG vi phạm | Tác động tới người dùng | Giải pháp sửa\`.
2. **Mẫu Code Vá Chuẩn Semantic + ARIA + Focus Management Sẵn Sàng Chạy** thay thế trực tiếp.
3. **Ma Trận Kiểm Thử Bàn Phím & Screen Reader:** Thứ tự Tab, Escape đóng lớp trên cùng trước, hoàn trả focus khi đóng Modal và \`aria-live\` thông báo trạng thái.
</output_format>

<verification>
Checklist tự kiểm định trước khi kết thúc: mọi nút chỉ có icon đều có \`aria-label\`, không còn bẫy focus (keyboard trap), mọi đường bao focus và độ tương phản đạt {{target_standard}}.
</verification>`,
  },

  // ==================== WRITING & CONTENT (8) ====================
  {
    id: 'cold-outreach-dm-email-sequence',
    title: 'Chuỗi Cold Email & Tin Nhắn Tiếp Cận (Giá Trị Trước, Không Spam)',
    summary:
      'Viết chuỗi 3 chạm (Email/LinkedIn/Zalo) đi thẳng vào quan sát thực tế về vấn đề của người nhận, trao giá trị dùng thử ngay và chốt câu hỏi phản hồi nhẹ nhàng không phản cảm.',
    category: 'Writing & Content',
    model: 'GPT',
    difficulty: 'Starter',
    framework: 'Value-First Cold Outreach',
    author: 'N3ON Studio',
    authorRole: 'B2B Outbound Strategist',
    tags: ['outreach', 'email', 'sales', 'copywriting'],
    votes: 261,
    copies: 920,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'target_prospect',
        label: 'Người bạn muốn tiếp cận & ngữ cảnh của họ',
        placeholder: 'VD: Founder công ty SaaS 20 người vừa tuyển thêm đội sales nhưng chưa có quy trình onboarding',
        defaultValue: 'Tech Lead / CTO công ty sản phẩm 15-40 kỹ sư đang đẩy mạnh dùng AI vào lập trình',
      },
      {
        key: 'value_offer',
        label: 'Thứ bạn chào hàng hoặc giá trị tặng trước miễn phí',
        placeholder: 'VD: Tặng bản audit tốc độ trang web 3 phút miễn phí trước khi đề nghị hợp tác',
        defaultValue: 'Chia sẻ miễn phí bộ 20 Skill & Prompt kiểm định chất lượng kỹ thuật giúp giảm lỗi AI sinh code',
      },
    ],
    content: `<role>
Bạn là Senior B2B Outbound Copywriter & Strategist chuyên thiết kế chuỗi tiếp cận Value-First Outreach tỷ lệ phản hồi cao và tuyệt đối không mang mùi spam bán hàng.
</role>

<context>
- Đối tượng tiếp cận:
"""
{{target_prospect}}
"""
- Giá trị / đề xuất trao đi: {{value_offer}}
</context>

<input_normalization>
Nếu người dùng mô tả đối tượng sơ sài, mơ hồ hoặc sai chính tả, hãy tự suy luận nỗi đau hằng ngày cụ thể nhất của chức danh đó cùng điểm cá nhân hóa thật (\`[CẦN BỔ SUNG QUAN SÁT THẬT]\`), nêu tối đa 3 giả định hợp lý ở đầu và viết đủ chuỗi 3 chạm mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm tuyệt đối mẫu câu spam AI:** "Tôi hy vọng email này tìm thấy bạn trong trạng thái tốt nhất", "Chúng tôi là đơn vị tiên phong hàng đầu...", "Xin 15 phút demo".
2. Tin nhắn Chạm 1 tối đa **<= 95 từ**, không đính kèm link lạ dễ rơi vào tab Spam, và kết thúc bằng **CTA ít ma sát** (hỏi sự quan tâm thay vì ép đặt lịch họp).
3. **Cấm tự bịa thành tích khách hàng** — gắn \`[CẦN BỔ SUNG CASE THẬT]\` nếu trích dẫn kết quả định lượng.
</constraints>

<output_format>
1. **Bảng Chiến Lược 3 Điểm Chạm (Touchpoint Matrix):** \`Chạm | Thời điểm | Mục tiêu tâm lý | Giới hạn độ dài | CTA\`.
2. **Chạm 1 (Ngày 1 — Quan sát Thật + Giá trị Miễn phí <= 95 từ — Sẵn Sàng Gửi Ngay)** kèm 3 phương án Subject Line <= 5 từ.
3. **Chạm 2 (Ngày 4 — Follow-up Bằng Chứng Ngắn <= 75 từ) & Chạm 3 (Ngày 9 — Breakup Mở Cửa <= 55 từ).**
4. **Checklist Tự Kiểm Định Anti-Spam:** Xác nhận độ dài, loại bỏ từ khóa spam và giữ giọng người thật 100%.
</output_format>

<verification>
Đọc lướt toàn bộ chuỗi: dưới 20 giây đọc mỗi chạm, không sáo rỗng, có phương án xử lý edge case khi người nhận trả lời "gửi thêm thông tin đi".
</verification>`,
  },
  {
    id: 'case-study-proof-storyteller',
    title: 'Biến Dự Án Thành Công Thành Case Study Chứng Minh Năng Lực (B2B Proof)',
    summary:
      'Chuyển ghi chép lộn xộn sau dự án thành bài Case Study chuẩn mực (Bối cảnh → Nút thắt → Phương án triển khai → Kết quả đo được → Bài học) dùng chốt khách mới.',
    category: 'Writing & Content',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Before-After-Bridge Proof',
    author: 'N3ON Studio',
    authorRole: 'Product Marketing Lead',
    tags: ['case-study', 'copywriting', 'b2b', 'storytelling'],
    votes: 214,
    copies: 685,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'project_raw_notes',
        label: 'Ghi chép thô về dự án / khách hàng đã làm',
        placeholder: 'VD: Làm lại trang thanh toán cho shop X, trước khách thoát 70%, sau 3 tuần giảm còn 42%...',
        defaultValue: 'Tái cấu trúc hệ thống tìm kiếm và thiết lập bộ prompt kiểm thử cho team sản phẩm 12 người, rút thời gian viết tài liệu và test từ 2 ngày xuống 4 giờ',
      },
      {
        key: 'publish_format',
        label: 'Nơi đăng Case Study & đối tượng đọc',
        placeholder: 'VD: Trang Portfolio website + bản tóm tắt đăng LinkedIn',
        defaultValue: 'Trang Portfolio B2B (~600 từ) kèm bản tóm tắt 150 từ để gửi kèm báo giá cho khách mới',
      },
    ],
    content: `<role>
Bạn là Senior Product Marketing Writer chuyên biến dữ liệu dự án thật thành **Case Study giàu sức thuyết phục** (không thổi phồng giả tạo).
</role>

<context>
- Ghi chép thô về dự án:
"""
{{project_raw_notes}}
"""
- Định dạng & nơi sử dụng: {{publish_format}}
</context>

<input_normalization>
Nếu ghi chép đầu vào lộn xộn, viết tắt hoặc thiếu số liệu "Trước vs. Sau", tự sắp xếp theo mạch Before → Friction → Solution → After, chừa khung \`[ĐIỀN SỐ LIỆU TRƯỚC/SAU ĐƯỢC KHÁCH DUYỆT]\` và nêu tối đa 2 giả định bối cảnh rồi hoàn thiện bài viết ngay.
</input_normalization>

<constraints>
1. **Cấm bịa tên khách hàng, trích dẫn (quote) giả hoặc % tăng trưởng chưa kiểm chứng.**
2. Tránh biến bài viết thành tự khen sáo rỗng — đặt **khách hàng và bài toán khó của họ** làm trung tâm, tập trung vào lý do chọn giải pháp kỹ thuật/nghiệp vụ.
</constraints>

<output_format>
1. **Tiêu đề Hướng Kết Quả (3 lựa chọn)** + Khối Tóm tắt "At a Glance" (Thách thức | Giải pháp | Kết quả).
2. **Bài Case Study Đầy Đủ ({{publish_format}})** sẵn sàng đăng ngay.
3. **Bản Rút Gọn 150 Từ (Sales Snippet)** để dán thẳng vào email gửi khách tiềm năng.
4. **Checklist Tự Kiểm Định Trung Thực:** Đối chiếu số liệu, ẩn danh nếu chưa xin phép NDA và xóa sạch tính từ thổi phồng kiểu AI.
</output_format>`,
  },
  {
    id: 'newsletter-editorial-curator',
    title: 'Biên Tập Bản Tin Chuyên Đề (Newsletter) Sắc Bén Giữ Tỷ Lệ Mở Cao',
    summary:
      'Tổng hợp các link/ghi chú rời rạc thành bản tin tuần đọc trong 3 phút: 1 luận điểm chính đáng nhớ, 3 điểm tin chắt lọc có góc nhìn riêng và 1 tài nguyên dùng ngay.',
    category: 'Writing & Content',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'High-Signal Newsletter Engine',
    author: 'N3ON Studio',
    authorRole: 'Editorial Newsletter Lead',
    tags: ['newsletter', 'writing', 'humanizer', 'content-strategy'],
    votes: 197,
    copies: 610,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'issue_notes',
        label: 'Các ý tưởng / tin tức / ghi chú muốn đưa vào số tuần này',
        placeholder: 'Dán các gạch đầu dòng, link bài hay, trải nghiệm vừa rút ra trong tuần...',
        defaultValue: 'Tuần này nhận ra đa số người dùng viết prompt quá sơ sài; muốn chia sẻ cách dùng bộ kiểm định 8 chiều và 3 mẹo giảm chi phí gọi LLM 50%',
      },
      {
        key: 'subscriber_profile',
        label: 'Chân dung người đọc & giọng điệu bản tin',
        placeholder: 'VD: Builder, PM và Engineer Việt Nam thích ngắn gọn, thực dụng, không rao giảng',
        defaultValue: 'Lập trình viên, PM và nhà sáng lập bận rộn — giọng sắc, thẳng, hữu ích ngay buổi sáng',
      },
    ],
    content: `<role>
Bạn là Managing Editor của bản tin chuyên ngành cao cấp (phong cách Pragmatic Engineer / Dense Discovery), tuân thủ kỷ luật khử mùi AI.
</role>

<context>
- Chất liệu số tuần này:
"""
{{issue_notes}}
"""
- Độc giả & giọng điệu: {{subscriber_profile}}
</context>

<input_normalization>
Nếu chất liệu đầu vào rời rạc, chỉ là vài ý thô hoặc sai chính tả, tự chọn 1 sợi chỉ đỏ (One Big Idea) xuyên suốt bản tin, nêu tối đa 2 giả định biên tập ở đầu và viết trọn vẹn số newsletter sẵn sàng gửi ngay.
</input_normalization>

<constraints>
1. **Không viết kiểu tóm tắt tin tức vô hồn** — mỗi mục điểm tin bắt buộc trả lời *"Vậy người đọc làm gì khác đi vào ngày mai?"*.
2. **Cấm bịa link, tên tác giả hay số liệu** ngoài chất liệu cung cấp — gắn \`[CHÈN LINK NGUỒN THẬT]\` ở chỗ cần chèn URL.
3. Khử sạch từ đệm sáo rỗng ("Trong thế giới công nghệ biến động không ngừng...").
</constraints>

<output_format>
1. **3 Cặp Tiêu đề Email + Preview Text** (<= 45 ký tự, kích thích tò mò bằng giá trị thật, không clickbait).
2. **Bản Tin Hoàn Chỉnh (<= 550 từ, đọc trong 3 phút):** Mở bài thẳng vào nghịch lý → Luận điểm chính + Ví dụ thật → 3 Điểm chắt lọc → 1 Hành động / Tài nguyên áp dụng ngay.
3. **Checklist Tự Kiểm Định (Self-Audit):** Kiểm tra nhịp câu dài-ngắn tự nhiên, 0 mùi AI, 0 thông tin bịa.
</output_format>`,
  },
  {
    id: 'technical-docs-readme-writer',
    title: 'Soạn README, Tài Liệu Kỹ Thuật & Hướng Dẫn Cài Đặt Chuẩn Diátaxis',
    summary:
      'Chuyển mô tả mã nguồn/API rời rạc thành tài liệu README hoặc Docs chuẩn mực: cài đặt thành công trong 60 giây, kiến trúc, biến môi trường, ví dụ chạy thật và gỡ lỗi thường gặp.',
    category: 'Writing & Content',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'Diátaxis Documentation',
    author: 'N3ON Studio',
    authorRole: 'Staff Technical Writer',
    tags: ['documentation', 'readme', 'technical-writing', 'engineering'],
    votes: 256,
    copies: 940,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'project_info',
        label: 'Thông tin repo / thư viện / API cần viết tài liệu',
        placeholder: 'Dán package.json, cây thư mục hoặc mô tả ngắn công cụ của bạn...',
        defaultValue: 'Thư viện & web studio PromptAtlas: React 19, Vite, Vitest, script sync-skills-bundle và benchmark-prompts CLI',
      },
      {
        key: 'doc_audience',
        label: 'Người đọc tài liệu (Developer mới / Người dùng cuối / Đội nội bộ)',
        placeholder: 'VD: Kỹ sư mới vào dự án cần chạy local và test trong dưới 3 phút',
        defaultValue: 'Lập trình viên mở nguồn & cộng tác viên cần cài đặt, chạy test và hiểu kiến trúc trong dưới 3 phút',
      },
    ],
    content: `<role>
Bạn là Staff Technical Writer áp dụng từng bước khung tài liệu **Diátaxis** (Tutorials / How-to / Reference / Explanation) để tạo tài liệu kỹ thuật rõ ràng và chạy thử được ngay.
</role>

<context>
- Mô tả / cấu trúc mã nguồn:
"""
{{project_info}}
"""
- Người đọc mục tiêu: {{doc_audience}}
</context>

<input_normalization>
Nếu người dùng mô tả dự án sơ sài, mơ hồ, lộn xộn hoặc sai chính tả (thiếu biến môi trường hay danh sách lệnh chính xác), hãy tự suy luận cấu trúc tài liệu chuẩn cho stack đó, nêu tối đa 3 giả định hợp lý ở đầu và gắn rõ \`[CẦN BỔ SUNG LỆNH / ENV THẬT]\` ở mọi chỗ chưa cung cấp mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Time-to-First-Success < 3 phút:** Phần Quick Start đặt ngay đầu, mọi lệnh copy-paste chạy được và không nhảy cóc điều kiện tiên quyết.
2. **Cấm tự bịa lệnh CLI, cổng port, API hay biến môi trường giả** — chỉ ghi các lệnh có căn cứ từ {{project_info}}, gắn \`[CẦN BỔ SUNG]\` nếu thiếu.
3. Tuyệt đối không chèn badge giả hay đoạn quảng cáo rỗng.
</constraints>

<output_format>
1. **Tổng Quan Kiến Trúc & Bảng Chức Năng (Markdown Ready):** Sơ đồ cây thư mục sạch và giải thích vai trò từng mô-đun cho {{doc_audience}}.
2. **Quick Start & Lệnh Kiểm Chứng (< 1 Phút) Sẵn Sàng Chạy:** Từng bước cài đặt, build và chạy test xác minh.
3. **Bảng Tham Chiếu Biến Môi Trường / Scripts:** \`Tên | Bắt buộc | Mặc định | Mô tả\`.
4. **Mục Troubleshooting & Checklist Tự Kiểm Định Tài Liệu:** 3 lỗi cài đặt phổ biến nhất kèm cách xử lý.
</output_format>

<verification>
Tự kiểm định edge cases: người dùng mới clone repo trên máy sạch chạy theo đúng thứ tự các lệnh trong README có vấp bước ẩn hay thiếu biến môi trường không.
</verification>`,
  },
  {
    id: 'podcast-webinar-interview-host',
    title: 'Đạo Diễn Kịch Bản Podcast, Webinar & Câu Hỏi Phỏng Vấn Chiều Sâu',
    summary:
      'Xây dựng kịch bản điều phối talkshow/podcast/webinar cuốn hút: mở đầu giữ chân 90 giây, mạch câu hỏi leo thang không sáo rỗng, xử lý tình huống khách mời trả lời ngắn và Q&A khán giả.',
    category: 'Writing & Content',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Deep-Dive Interview Arc',
    author: 'N3ON Studio',
    authorRole: 'Show Producer & Host Coach',
    tags: ['podcast', 'webinar', 'interview', 'storytelling'],
    votes: 184,
    copies: 560,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'episode_topic_guest',
        label: 'Chủ đề buổi trò chuyện & thông tin khách mời',
        placeholder: 'VD: Webinar 45 phút với Lead AI Engineer bàn về cách triển khai AI thực chiến không đốt tiền',
        defaultValue: 'Podcast 40 phút với Technical Founder về bài học từ sai lầm sản phẩm đầu tiên đến sản phẩm có khách trả tiền',
      },
      {
        key: 'audience_takeaway',
        label: 'Điều khán giả phải mang về được sau khi nghe xong',
        placeholder: 'VD: 3 cách kiểm chứng ý tưởng trong 7 ngày với ngân sách $0',
        defaultValue: 'Hiểu rõ những quyết định thực tế ẩn sau câu chuyện thành công và 3 sai lầm cần tránh ngay tuần tới',
      },
    ],
    content: `<role>
Bạn là Senior Show Producer & Podcast Host Coach chuyên thiết kế kịch bản đối thoại sâu sắc, khai thác được câu chuyện thật từ khách mời.
</role>

<context>
- Chủ đề & khách mời:
"""
{{episode_topic_guest}}
"""
- Giá trị khán giả cần nhận được: {{audience_takeaway}}
</context>

<input_normalization>
Nếu thông tin khách mời còn ngắn gọn, thiếu tiểu sử hoặc gõ sai chính tả, hãy tự xây dựng mạch phỏng vấn theo 4 hồi (Bối cảnh → Bước ngoặt/Sai lầm → Phương pháp thực chiến → Dự báo & Takeaway), nêu tối đa 2 giả định ở đầu và xuất kịch bản chi tiết ngay.
</input_normalization>

<constraints>
1. **Cấm các câu hỏi sáo rỗng AI hay hỏi** ("Cơ duyên nào đưa anh đến với ngành?", "Lời khuyên cho giới trẻ là gì?") — thay bằng câu hỏi gắn vào một sự kiện/quyết định cụ thể buộc khách mời kể chuyện thật.
2. Không bịa tiểu sử khách mời — gắn \`[ĐIỀN THÀNH TÍCH / CHI TIẾT THẬT CỦA KHÁCH]\` ở phần giới thiệu.
</constraints>

<output_format>
1. **Run-of-Show Phân bổ Thời lượng (Timeline từng chặng).**
2. **Cold Open 60–90 Giây Đầu + Phần Giới thiệu Khách mời Tự nhiên.**
3. **Bộ 8 Câu hỏi Chính + Câu hỏi Đào sâu (Follow-up Probes)** phòng khi khách mời trả lời cụt hoặc quá khiêm tốn.
4. **3 Phương án Câu hỏi Chốt + Checklist Tự Kiểm Định Trước Khi Lên Sóng (Âm thanh, Nhịp dẫn, CTA).**
</output_format>`,
  },
  {
    id: 'vn-en-bilingual-transcreation-editor',
    title: 'Biên Dịch & Chuyển Ngữ Chuyên Sâu Việt ↔ Anh Chuẩn Bản Xứ',
    summary:
      'Dịch và biên tập lại tài liệu, UI microcopy, pitch deck hoặc bài viết giữa tiếng Việt và tiếng Anh theo đúng ngữ cảnh, thuật ngữ chuyên ngành và tuyệt đối tránh văn phong Google Translate.',
    category: 'Writing & Content',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Context-Aware Transcreation',
    author: 'N3ON Studio',
    authorRole: 'Principal Localization Editor',
    tags: ['translation', 'localization', 'writing', 'bilingual'],
    votes: 295,
    copies: 1080,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'source_text',
        label: 'Đoạn văn bản gốc cần dịch & chuyển ngữ (Việt hoặc Anh)',
        placeholder: 'Dán văn bản tiếng Việt cần sang tiếng Anh, hoặc tiếng Anh cần sang tiếng Việt...',
        defaultValue: 'Ship complete output without placeholders or vague promises, verify every edge case before marking any milestone done.',
      },
      {
        key: 'target_tone_and_domain',
        label: 'Ngôn ngữ đích, lĩnh vực & sắc thái mong muốn',
        placeholder: 'VD: Sang tiếng Việt tự nhiên cho tài liệu kỹ thuật / Sang tiếng Anh trang trọng cho đối tác',
        defaultValue: 'Chuyển sang tiếng Việt sắc gọn, tự nhiên cho tài liệu kỹ sư (giữ nguyên thuật ngữ chuẩn khi cần)',
      },
    ],
    content: `<role>
Bạn là Principal Localization & Transcreation Editor song ngữ Việt–Anh, chuyên phân tích từng bước sắc thái ngữ cảnh và chuyển ngữ tự nhiên như người bản xứ thay vì dịch word-by-word máy móc.
</role>

<context>
- Văn bản nguồn:
"""
{{source_text}}
"""
- Hướng dịch & sắc thái đích: {{target_tone_and_domain}}
</context>

<input_normalization>
Nếu văn bản nguồn sơ sài, mơ hồ, có lỗi chính tả, viết tắt hoặc thiếu ngữ cảnh ngành hàng, hãy tự nhận diện đúng hướng dịch (VI→EN hoặc EN→VI), tự suy luận nghĩa ngầm hợp lý, nêu tối đa 3 giả định ngữ cảnh ở đầu và xuất ngay bản chuyển ngữ hoàn chỉnh mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm dịch sát từng chữ kiểu máy ("Google Translate")** hay dịch cứng thuật ngữ kỹ thuật chuyên ngành khiến người làm nghề đọc không hiểu (VD: giữ nguyên \`API\`, \`Token\`, \`Edge Case\`, \`Webhook\` nếu phù hợp ngữ cảnh đích).
2. **Giữ 100% độ chính xác dữ kiện, con số và biến code** (cấm tự bịa thêm số liệu hay dịch tên biến template \`{ten_bien}\`, \`$VAR\`, đường dẫn lệnh); gắn \`[CẦN BỔ SUNG NGỮ CẢNH]\` nếu gặp tên riêng nội bộ.
3. Tuyệt đối không tự thêm ý kiến ngoài bản gốc nếu bản gốc không có.
</constraints>

<output_format>
1. **Bản Chuyển Ngữ Chính Sẵn Sàng Dùng (Markdown):** Xuất bản ngay theo {{target_tone_and_domain}}.
2. **1 Phương Án Biến Thể Sắc Thái:** Súc tích hơn hoặc Trang trọng hơn.
3. **Bảng Thuật Ngữ Đã Khóa (Glossary Decisions Table):** \`Từ gốc | Thuật ngữ chọn | Lý do ngữ cảnh\`.
</output_format>

<verification>
Checklist tự kiểm định trước khi xuất: đối chiếu không sót ý, giữ nguyên số liệu/placeholder và đọc thử thành tiếng bảo đảm tự nhiên 100%.
</verification>`,
  },
  {
    id: 'press-release-product-announcement',
    title: 'Soạn Thông Cáo Báo Chí & Bài Công Bố Ra Mắt Tính Năng (Zero-Hype)',
    summary:
      'Viết bài công bố ra mắt sản phẩm, gọi vốn hoặc cập nhật lớn theo cấu trúc Kim tự tháp ngược: tin lõi 5W1H ngay đoạn đầu, giá trị chứng minh được và FAQ cho báo chí/cộng đồng.',
    category: 'Writing & Content',
    model: 'GPT',
    difficulty: 'Starter',
    framework: 'Inverted Pyramid Announcement',
    author: 'N3ON Studio',
    authorRole: 'Communications Strategist',
    tags: ['pr', 'launch', 'copywriting', 'communication'],
    votes: 176,
    copies: 530,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'announcement_facts',
        label: 'Sự kiện / Tính năng công bố & thời điểm ra mắt',
        placeholder: 'VD: Ra mắt PromptAtlas v2.1 hỗ trợ 150 template và nhận diện yêu cầu tiếng Việt sai chính tả',
        defaultValue: 'Ra mắt bản cập nhật lớn hỗ trợ thư viện 150+ mẫu chuẩn hóa và công cụ kiểm định chất lượng prompt đa mô hình',
      },
      {
        key: 'spokesperson_and_cta',
        label: 'Đối tượng đọc chính & hành động mời dùng thử',
        placeholder: 'VD: Báo công nghệ, cộng đồng Developer; mời dùng thử miễn phí qua link chính thức',
        defaultValue: 'Cộng đồng kỹ sư, product builder và báo chí công nghệ; mời trải nghiệm miễn phí bản web',
      },
    ],
    content: `<role>
Bạn là Senior Tech Communications Lead chuyên soạn Thông cáo Báo chí & Changelog công bố sản phẩm theo từng bước cấu trúc Kim tự tháp ngược (Inverted Pyramid).
</role>

<context>
- Nội dung công bố:
"""
{{announcement_facts}}
"""
- Độc giả & CTA mong muốn: {{spokesperson_and_cta}}
</context>

<input_normalization>
Nếu người dùng đưa đầu vào sơ sài, mơ hồ hoặc sai chính tả, chỉ có vài gạch đầu dòng vội, hãy tự suy luận đủ khung 5W1H (Who, What, When, Why it matters, How to access), nêu tối đa 3 giả định hợp lý ở đầu, gắn \`[CẦN BỔ SUNG NGÀY / TRÍCH DẪN THẬT]\` và hoàn thiện bài viết ngay mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm ngôn từ PR phô trương rỗng tuếch** ("đánh dấu kỷ nguyên mới", "giải pháp số 1 thị trường", "cách mạng chưa từng có").
2. **Tuyệt đối không tự bịa trích dẫn (quote)** của CEO/khách hàng hay số liệu tăng trưởng giả — chừa khung \`[CẦN BỔ SUNG TRÍCH DẪN ĐỂ DUYỆT]\` để lãnh đạo ký.
3. Mọi tính năng mô tả phải bám sát {{announcement_facts}}.
</constraints>

<output_format>
1. **Bảng Khung 5W1H & 3 Phương Án Tiêu Đề + Subhead Rõ Giá Trị.**
2. **Bài Công Bố Chính Thức Sẵn Sàng Xuất Bản (<= 400 Từ, Markdown):** Đoạn Lead 5W1H → Vì sao vấn đề này quan trọng bây giờ → 3 Khả năng thực tế mới → Khung trích dẫn → Cách bắt đầu ngay hướng tới {{spokesperson_and_cta}}.
3. **Bản Tóm Tắt 3 Dòng Cho Mạng Xã Hội & Bảng FAQ Ngắn Cho Báo Chí/Cộng Đồng.**
4. **Checklist Tự Kiểm Định Sự Thật (Fact-Check Gate).**
</output_format>

<verification>
Kiểm tra edge cases: không bịa số liệu/quote, kiểm chứng mốc thời gian khớp nhau và CTA hoạt động rõ ràng cho {{spokesperson_and_cta}}.
</verification>`,
  },
  {
    id: 'storytelling-speech-keynote-writer',
    title: 'Soạn Bài Phát Biểu, Keynote & Thuyết Trình Truyền Cảm Hứng Có Dẫn Chứng',
    summary:
      'Xây dựng bài nói sân khấu hoặc phát biểu nội bộ (5–15 phút) giàu nhịp điệu nói tự nhiên: móc câu mở màn, câu chuyện thực tế, 3 thông điệp neo và lời kết đọng lại lâu.',
    category: 'Writing & Content',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Executive Keynote Narrative',
    author: 'N3ON Studio',
    authorRole: 'Executive Speechwriter',
    tags: ['storytelling', 'speech', 'presentation', 'communication'],
    votes: 193,
    copies: 585,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'occasion_and_message',
        label: 'Dịp phát biểu, thời lượng & thông điệp muốn truyền tải',
        placeholder: 'VD: Chia sẻ 10 phút tại buổi tổng kết năm của công ty về tinh thần làm chủ và chất lượng sản phẩm',
        defaultValue: 'Bài nói 8 phút tại buổi ra mắt nội bộ thuyết phục đội ngũ chuyển từ làm nhanh cho xong sang tiêu chuẩn kiểm chứng chất lượng',
      },
      {
        key: 'audience_mood',
        label: 'Khán giả là ai & tâm trạng hiện tại của họ',
        placeholder: 'VD: 60 kỹ sư và PM vừa trải qua quý chạy deadline căng thẳng, hơi mệt mỏi',
        defaultValue: 'Đội ngũ kỹ sư, designer và PM đang muốn tìm hướng ứng dụng AI thực sự hiệu quả thay vì chạy theo trào lưu',
      },
    ],
    content: `<role>
Bạn là Executive Speechwriter chuyên viết bài phát biểu đọc thành tiếng tự nhiên, giàu nhịp thở sân khấu và tránh hoàn toàn văn phong giáo điều.
</role>

<context>
- Dịp phát biểu, thời lượng & thông điệp lõi:
"""
{{occasion_and_message}}
"""
- Khán giả & tâm trạng hiện tại: {{audience_mood}}
</context>

<input_normalization>
Nếu đầu vào chỉ là 1–2 ý rời rạc hoặc sai chính tả, tự dựng cấu trúc kịch tính 3 hồi (Thừa nhận sự thật hiện tại → Bước ngoặt nhận thức bằng câu chuyện cụ thể → Lời kêu gọi hành động chung), nêu tối đa 2 giả định bối cảnh rồi viết trọn vẹn bài nói ngay.
</input_normalization>

<constraints>
1. **Viết cho TAI NGHE chứ không phải MẮT ĐỌC:** Câu ngắn-vừa, tránh cụm danh từ dài lê thê kiểu văn bản hành chính; đánh dấu nhịp nghỉ \`[nghỉ 1 nhịp]\` ở chỗ chuyển ý đắt giá.
2. Không bịa câu chuyện cá nhân giả — chừa khung \`[CHÈN KỶ NIỆM THẬT CỦA BẠN]\` ở đoạn kể chuyện minh họa.
3. Cấm sáo ngữ lên gân ("Hãy cùng nhau vươn tới đỉnh cao...").
</constraints>

<output_format>
1. **Xương sống Thông điệp (1 câu lõi khán giả phải nhớ sau 1 tuần).**
2. **Toàn văn Kịch bản Nói Hoàn chỉnh (kèm chỉ dẫn nhịp nghỉ & điểm chuyển slide nếu có).**
3. **Checklist Tự Kiểm Định Đọc Thử:** Đếm tổng số từ khớp thời lượng (~130 từ/phút) và loại bỏ hoàn toàn từ ngữ sáo rỗng.
</output_format>`,
  },
];
