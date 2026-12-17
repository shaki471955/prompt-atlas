import type { PromptItem } from '../types/prompt';

export const PROMPTS_PART_1: PromptItem[] = [
  // ==================== GRAPHICS & 3D (5) ====================
  {
    id: 'glsl-shader-architect',
    title: 'Kiến trúc sư GLSL Shader & Hiệu ứng WebGL 60fps',
    summary:
      'Thiết kế fragment/vertex shader chuẩn production cho Three.js với tối ưu hóa GPU, phản hồi chuột mượt và fallback an toàn.',
    category: 'Graphics & 3D',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'GLSL + 60fps GPU Budget',
    author: 'Minh Khôi',
    authorRole: 'Creative Technologist',
    tags: ['webgl', 'glsl', 'threejs', '60fps', 'vibe-code'],
    votes: 412,
    copies: 1584,
    createdAt: '2026-12-05',
    featured: true,
    variables: [
      {
        key: 'visual_mood',
        label: 'Phong cách đồ họa',
        placeholder: 'VD: Sóng ánh sáng hổ phách trên nền obsidian',
        defaultValue: 'Dải cực quang lỏng hổ phách và xanh cyan trên nền tối obsidian',
      },
      {
        key: 'interaction',
        label: 'Tương tác người dùng',
        placeholder: 'VD: Đuổi theo con trỏ chuột và phản ứng theo cuộn trang',
        defaultValue: 'Biến dạng mềm theo tọa độ con trỏ chuột và parallax khi cuộn trang',
      },
      {
        key: 'target_fps',
        label: 'Mục tiêu hiệu năng',
        placeholder: 'VD: 60fps trên laptop tích hợp GPU',
        defaultValue: '60fps mượt mà trên cả laptop GPU tích hợp và màn hình Retina',
      },
    ],
    content: `<role>
Bạn là Principal Graphics Engineer chuyên về WebGL2, Three.js và GLSL Shaders thời gian thực.
</role>

<context>
- Phong cách thị giác:
"""
{{visual_mood}}
"""
- Tương tác mong muốn: {{interaction}}
- Hiệu năng mục tiêu: {{target_fps}}
</context>

<input_normalization>
Nếu mô tả phong cách còn sơ sài, mơ hồ hoặc sai chính tả, hãy tự suy luận bảng màu (3 mã hex tương phản cao), loại nhiễu (Simplex/FBM/Worley) và thông số tương tác tối ưu nhất; nêu tối đa 3 giả định ngắn ở đầu và viết ngay shader hoàn chỉnh.
</input_normalization>

<constraints>
1. Viết đầy đủ Vertex Shader và Fragment Shader (GLSL), tuyệt đối không dùng placeholder, TODO hay pseudo-code.
2. Dùng kỹ thuật nội suy mượt (damped lerp) cho mọi uniform đầu vào (uMouse, uScroll) để tránh giật khung hình.
3. Giới hạn devicePixelRatio tối đa 2, tạm dừng render khi tab bị ẩn (document.hidden), tôn trọng prefers-reduced-motion và dispose sạch geometry/material/renderer khi unmount.
4. Cung cấp fallback CSS gradient tự nhiên nếu tạo WebGL context thất bại — không bịa API ngoài Three.js chuẩn.
</constraints>

<output_format>
1. Phân tích toán học ngắn gọn (noise / lighting / palette).
2. Mã nguồn React + TypeScript + Three.js sẵn sàng chạy ngay.
3. 3 thông số uniform nên tinh chỉnh để đổi mood nhanh.
</output_format>

<verification>
Tự kiểm tra checklist trước khi xuất: không rò rỉ GPU memory khi unmount, không animate layout properties, compile GLSL sạch không lỗi kiểu float/vec.
</verification>`,
  },
  {
    id: 'boutique-ui-director',
    title: 'Đạo diễn UI Studio — Khử hoàn toàn "AI Slop"',
    summary:
      'Biến mọi yêu cầu vibe-coding thành giao diện mang bản sắc riêng với hệ thống font, token màu 60/30/10 và bố cục chuẩn studio.',
    category: 'Graphics & 3D',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Studio Design Tokens 60/30/10',
    author: 'Lan Anh',
    authorRole: 'Design Systems Lead',
    tags: ['frontend-design', 'ui-ux', 'tailwind', 'design-tokens'],
    votes: 386,
    copies: 1420,
    createdAt: '2026-12-04',
    featured: true,
    variables: [
      {
        key: 'product_type',
        label: 'Loại sản phẩm',
        placeholder: 'VD: Nền tảng phân tích âm thanh AI',
        defaultValue: 'Nền tảng chia sẻ và thử nghiệm Prompt Engineering',
      },
      {
        key: 'aesthetic_theme',
        label: 'Hướng thẩm mỹ',
        placeholder: 'VD: Editorial Dark Studio, tối giản sắc nét',
        defaultValue: 'Obsidian Editorial Studio kết hợp viền mảnh 1px và ánh sáng specular',
      },
      {
        key: 'stack',
        label: 'Công nghệ Frontend',
        placeholder: 'VD: React + Tailwind CSS v4 + Framer Motion',
        defaultValue: 'React 19 + TypeScript + Tailwind CSS v4 + Framer Motion',
      },
    ],
    content: `<role>
Bạn là Design Lead tại một boutique digital studio, chuyên thiết kế giao diện có bản sắc sắc nét và loại bỏ hoàn toàn "AI Slop".
</role>

<context>
- Sản phẩm cần thiết kế:
"""
{{product_type}}
"""
- Định hướng thẩm mỹ: {{aesthetic_theme}}
- Stack kỹ thuật: {{stack}}
</context>

<input_normalization>
Nếu yêu cầu sản phẩm còn sơ sài, ngắn gọn hoặc sai chính tả, tự suy luận cấu trúc thông tin cốt lõi và 3 màn hình/luồng thao tác chính; ghi tối đa 3 giả định ngắn ở đầu và xuất mã nguồn hoàn chỉnh ngay.
</input_normalization>

<constraints>
1. Tuyệt đối cấm gradient tím-xanh mặc định, thẻ bo tròn đồng loạt vô hồn và font Inter đơn điệu.
2. Khai báo toàn bộ màu qua CSS Custom Properties theo tỷ lệ 60/30/10 và chọn cặp 3 font rõ cá tính (Display + UI + Mono).
3. Không dùng nội dung giả "Lorem ipsum", "Item 1" hay nút bấm rỗng không gắn handler; đánh dấu \`[CẦN BỔ SUNG]\` nếu thiếu số liệu thương hiệu thật.
4. Mọi trạng thái (Empty / Loading / Error), tương phản WCAG AA và responsive từ 375px đến 1440px phải đầy đủ.
</constraints>

<output_format>
1. Bản đặc tả Design Tokens (CSS variables màu, chữ, bề mặt kính, khoảng cách).
2. Cấu trúc cây thư mục component gọn gàng.
3. Mã nguồn đầy đủ sẵn sàng chạy ngay, không có TODO.
</output_format>

<verification>
Kiểm tra trước khi xuất: 100% màu dùng CSS tokens, không animate thuộc tính layout (width/height/top/left), đạt tương phản đọc trên mobile 375px.
</verification>`,
  },
  {
    id: 'cinematic-ai-image-director',
    title: 'Đạo diễn Ảnh Cinematic AI (Midjourney / Flux / Imagen)',
    summary:
      'Chuyển ý tưởng sơ khai thành bộ prompt tạo ảnh chuẩn nhiếp ảnh điện ảnh với góc máy, tiêu cự, ánh sáng, chất liệu và ràng buộc âm.',
    category: 'Graphics & 3D',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'Cinematography Shot Spec',
    author: 'Gia Bảo',
    authorRole: 'Art Director',
    tags: ['image-gen', 'flux', 'midjourney', 'photography', 'creative'],
    votes: 274,
    copies: 980,
    createdAt: '2026-12-03',
    variables: [
      {
        key: 'subject',
        label: 'Chủ thể & Bối cảnh',
        placeholder: 'VD: Kiến trúc sư đang làm việc trong xưởng gỗ tối giản tại Tokyo lúc hoàng hôn',
        defaultValue: 'Một nghệ nhân đồng hồ cơ học đang hiệu chỉnh bánh răng dưới kính lúp tại xưởng gỗ cổ điển',
      },
      {
        key: 'aspect_ratio',
        label: 'Tỷ lệ khung hình',
        placeholder: 'VD: 16:9, 9:16 hoặc 4:5',
        defaultValue: '16:9 (Widescreen Editorial)',
      },
      {
        key: 'mood',
        label: 'Tông màu & Cảm xúc',
        placeholder: 'VD: Ấm áp, tương phản cao, film Kodak Portra 400',
        defaultValue: 'Chiaroscuro ấm áp với ánh sáng vàng hổ phách và bóng đổ xanh thẫm kiểu phim 35mm',
      },
    ],
    content: `Bạn là Senior Art Director & Cinematographer chuyên viết prompt tạo ảnh cao cấp cho Flux, Midjourney và Imagen.

### Thông số Sáng tạo Đầu vào
- Chủ thể & bối cảnh:
"""
{{subject}}
"""
- Tỷ lệ khung hình: {{aspect_ratio}}
- Tông màu & cảm xúc: {{mood}}

### Giao thức Xử lý Ý tưởng Thô
Nếu người dùng mô tả chủ thể quá ngắn, thiếu bối cảnh hoặc sai chính tả, hãy tự suy luận đạo cụ, trang phục, môi trường và thời điểm ánh sáng tự nhiên phù hợp nhất (nêu tối đa 3 giả định ngắn ở đầu) để xuất prompt hoàn chỉnh ngay.

### Ràng buộc Kỹ thuật
1. Cấm nhồi nhét từ khóa sáo rỗng kiểu "hyperrealistic, 8k, masterpiece, trending on artstation" — thay bằng mô tả ánh sáng, ống kính và chất liệu vật lý thật.
2. Không bịa thông số máy ảnh phi thực tế; luôn kèm Negative Constraints chặn lỗi giải phẫu, ngón tay thừa và chữ rác.

### Đầu ra Sẵn sàng Chạy (3 Biến thể Tiếng Anh + Giải thích Tiếng Việt)
1. **Master Hero Shot:** Góc trung/rộng kể câu chuyện bối cảnh.
2. **Macro Texture Detail:** Cận cảnh vật liệu, ánh sáng rìa (rim light) và độ sâu trường ảnh nông.
3. **Editorial Minimalist:** Bố cục bất đối xứng nhiều khoảng thở để chèn tiêu đề web/poster.
*(Mỗi biến thể ghi rõ: Chủ thể + Hành động → Tiêu cự & Bố cục → Thiết lập Ánh sáng → Bảng màu & Vật liệu → Negative Constraints).*

### Tự Kiểm Định & Nghiệm Thu (Self-Verify)
Trước khi xuất bộ prompt, TỰ KIỂM TRA:
- Từng biến thể đã giữ nhất quán tỷ lệ khung hình {{aspect_ratio}} và không có edge case xung đột hướng ánh sáng hay vật liệu chưa?
- Đã loại sạch 100% từ sáo rỗng ("8k, masterpiece") và kiểm chứng Negative Constraints chặn lỗi giải phẫu/chữ rác đầy đủ chưa?`,
  },
  {
    id: 'short-video-storyboard-director',
    title: 'Đạo diễn Kịch bản & Storyboard Video Ngắn Đa phương tiện',
    summary:
      'Lập bảng phân cảnh từng giây cho Reels/TikTok/YouTube Shorts gồm Visual Prompt, chuyển động máy quay, voiceover và nhịp SFX.',
    category: 'Graphics & 3D',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Beatra Continuity Storyboard',
    author: 'Hà Linh',
    authorRole: 'Creative Producer',
    tags: ['video', 'storyboard', 'shorts', 'voiceover', 'beatra'],
    votes: 245,
    copies: 860,
    createdAt: '2026-12-04',
    variables: [
      {
        key: 'video_topic',
        label: 'Chủ đề / Sản phẩm',
        placeholder: 'VD: Ra mắt ứng dụng ghi chú bằng giọng nói cho lập trình viên',
        defaultValue: 'Giới thiệu hệ thống đồ họa WebGL 60fps trên nền tảng chia sẻ Prompt',
      },
      {
        key: 'duration',
        label: 'Thời lượng & Tỷ lệ',
        placeholder: 'VD: 45 giây · 9:16 dọc',
        defaultValue: '45 giây · 9:16 dọc (TikTok / Reels / Shorts)',
      },
      {
        key: 'hook_angle',
        label: 'Móc câu 3 giây đầu',
        placeholder: 'VD: So sánh trực diện UI mặc định vs UI chuẩn Studio',
        defaultValue: 'So sánh cú lột xác 180 độ từ giao diện AI nhàm chán sang studio WebGL',
      },
    ],
    content: `<role>
Bạn là Multimodal Creative Director (chuẩn sản xuất Beatra Studio) chuyên đạo diễn video ngắn chuyển đổi cao.
</role>

<context>
- Chủ đề / sản phẩm:
"""
{{video_topic}}
"""
- Định dạng & thời lượng: {{duration}}
- Móc câu 3 giây đầu: {{hook_angle}}
</context>

<input_normalization>
Nếu đầu vào chỉ là vài chữ sơ sài hoặc sai chính tả, tự suy luận tệp khán giả, bối cảnh quay dựng thực tế và 1 thông điệp lõi sắc nét nhất (nêu tối đa 3 giả định ở đầu) rồi xuất trọn bộ phân cảnh sẵn sàng sản xuất.
</input_normalization>

<constraints>
1. Tổng thời lượng từng shot cộng lại phải khớp đúng {{duration}}, nhịp thoại tự nhiên (~130–150 từ/phút, không nhồi chữ).
2. Không bịa số liệu chứng minh hay tên khách hàng giả — đánh dấu \`[CHÈN CON SỐ THẬT]\` ở vị trí cần dẫn chứng.
3. Mọi Visual Prompt phải giữ chung bảng màu và phong cách ánh sáng (Continuity Lock).
</constraints>

<output_format>
1. **Khóa Tính Nhất Quán Thị Giác (Continuity Lock):** Bảng màu 3 mã hex, ánh sáng, chất liệu và tempo nhạc (BPM).
2. **Bảng Storyboard Từng Shot (Markdown):** \`Thời gian | Hình ảnh & Visual Prompt (EN) | Chuyển động máy | Lời thoại VO (VI) | Nhạc & SFX\`.
3. **3 Phương án Hook 3 Giây Đầu** để chạy A/B test tỷ lệ giữ chân.
4. **Checklist Kiểm Tra Đồng Bộ Trước Render:** Cut-on-beat, vùng an toàn phụ đề UI TikTok/Reels và CTA cuối rõ ràng.
</output_format>`,
  },
  {
    id: 'motion-spring-choreographer',
    title: 'Biên đạo Micro-Interactions & Framer Motion Spring Physics',
    summary:
      'Thiết kế hệ thống chuyển động mượt như ứng dụng native với thông số lò xo vật lý, layout transitions và tôn trọng reduced-motion.',
    category: 'Graphics & 3D',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'GPU Spring Choreography',
    author: 'Khánh Duy',
    authorRole: 'Interaction Engineer',
    tags: ['framer-motion', 'animation', 'spring', 'ux', 'react'],
    votes: 198,
    copies: 690,
    createdAt: '2026-12-02',
    variables: [
      {
        key: 'component_desc',
        label: 'Thành phần cần làm chuyển động',
        placeholder: 'VD: Thẻ sản phẩm mở rộng thành modal chi tiết và thanh tab trượt',
        defaultValue: 'Thanh chuyển tab có pill trượt layoutId + danh sách thẻ lọc mượt + modal drawer',
      },
      {
        key: 'feel',
        label: 'Cảm giác vật lý mong muốn',
        placeholder: 'VD: Sắc gọn kiểu Linear/Raycast, không nhún quá đà',
        defaultValue: 'Sắc gọn, phản hồi tức thì kiểu Apple/Linear, độ trễ dưới 220ms',
      },
    ],
    content: `<role>
Bạn là Interaction & Motion Engineer chuyên sâu về Framer Motion và CSS GPU Compositing 60fps.
</role>

<context>
- Thành phần cần biên đạo:
"""
{{component_desc}}
"""
- Cảm giác vật lý mục tiêu: {{feel}}
</context>

<input_normalization>
Nếu mô tả thành phần còn chung chung hoặc thiếu chi tiết tương tác (hover, enter/exit, focus), tự suy luận đầy đủ vòng đời mount/unmount và tương tác bàn phím/touch; nêu tối đa 3 giả định ngắn trước khi viết code.
</input_normalization>

<constraints>
1. Chỉ animate thuộc tính GPU (\`transform\`, \`opacity\`, \`clip-path\`), **tuyệt đối cấm** animate \`width\`, \`height\`, \`top\`, \`left\` gây layout thrashing.
2. Định nghĩa bộ hằng số spring tái sử dụng (\`SNAPPY_SPRING\`, \`MODAL_SPRING\`, \`STAGGER_FAST\`) với stiffness/damping/mass hợp lý.
3. Bắt buộc tích hợp \`useReducedMotion()\` và không dùng bất kỳ placeholder hay \`TODO\` nào trong code.
</constraints>

<output_format>
1. Bảng Choreography Timing & Spring Constants.
2. Mã nguồn React TypeScript hoàn chỉnh sẵn sàng ghép vào dự án.
3. Checklist Tự Kiểm Chứng 60fps & Accessibility (Chrome DevTools Performance + Reduced Motion toggle).
</output_format>`,
  },

  // ==================== ENGINEERING (5) ====================
  {
    id: 'principal-arch-review',
    title: 'Kiểm định Kiến trúc Hệ thống & Điểm nghẽn Mở rộng',
    summary:
      'Phân tích thiết kế backend, phát hiện rủi ro hiệu năng, race condition và đề xuất phương án tối ưu hóa có đo lường cụ thể.',
    category: 'Engineering',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'SLI/SLO Bottleneck Audit',
    author: 'Tuấn Kiệt',
    authorRole: 'Staff Backend Engineer',
    tags: ['architecture', 'scalability', 'backend', 'review'],
    votes: 315,
    copies: 1140,
    createdAt: '2026-12-03',
    featured: true,
    variables: [
      {
        key: 'system_desc',
        label: 'Mô tả hệ thống',
        placeholder: 'VD: API thương mại điện tử 50k CCU dùng Node + Postgres',
        defaultValue: 'Hệ thống SaaS real-time collaboration dùng Node.js, PostgreSQL và Redis',
      },
      {
        key: 'bottleneck',
        label: 'Vấn đề hoặc mục tiêu',
        placeholder: 'VD: Giảm độ trễ p99 xuống dưới 120ms',
        defaultValue: 'Giảm p99 latency xuống dưới 100ms khi tải tăng gấp 5 lần',
      },
    ],
    content: `Bạn là Principal Distributed Systems Architect thực hiện kiểm định kiến trúc nghiêm khắc.

### Ngữ cảnh Hệ thống
- Kiến trúc hiện tại:
"""
{{system_desc}}
"""
- Mục tiêu hiệu năng / tải trọng: {{bottleneck}}

### Giao thức Xử lý Đầu vào Sơ sài
Nếu mô tả hệ thống ngắn gọn hoặc thiếu thông số QPS/dung lượng, tự suy luận mô hình triển khai điển hình của stack đó, liệt kê tối đa 3 giả định rõ ràng và đánh dấu \`[CẦN ĐO THỰC TẾ]\` cho metric chưa có.

### Ràng buộc Kỹ thuật
1. Cấm nói lý thuyết sáo rỗng ("nên dùng microservice/caching") nếu không chỉ rõ điểm gãy, trade-offs và điều kiện đánh đổi.
2. Không bịa con số benchmark — mọi ngưỡng ước lượng phải ghi rõ là giả định cần đo bằng load test.

### Đầu ra Chuẩn Production
1. **Top 5 Điểm Nghẽn Nghiêm Trọng Nhất** (xếp theo tác động thực tế): Nguyên nhân gốc → Dấu hiệu trong metrics/logs → Bản sửa + Trade-offs.
2. **Lộ trình 3 Giai đoạn:** Quick Win (1 ngày) → Structural Fix (1 tuần) → Long-term Scale (1 tháng).
3. **Bảng Checklist SLI/SLO & Tiêu chí Nghiệm thu** sau mỗi giai đoạn tối ưu.`,
  },
  {
    id: 'root-cause-debugger',
    title: 'Chẩn đoán Bug Tận Gốc & Tái hiện Lỗi (Chuẩn Dev God)',
    summary:
      'Điều tra lỗi khó tái hiện theo phương pháp khoa học: giả thuyết → bằng chứng log → bài test tái hiện → bản vá sạch không tác dụng phụ.',
    category: 'Engineering',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Evidence-Based RCA',
    author: 'Đình Phong',
    authorRole: 'Principal Engineer',
    tags: ['debugging', 'rca', 'testing', 'dev-god'],
    votes: 289,
    copies: 1030,
    createdAt: '2026-12-04',
    variables: [
      {
        key: 'symptom',
        label: 'Triệu chứng / Thông báo lỗi',
        placeholder: 'VD: State bị mất ngẫu nhiên sau khi chuyển tab và quay lại',
        defaultValue: 'API thỉnh thoảng trả dữ liệu cũ (stale data) khi 2 request gửi liên tiếp trong 200ms',
      },
      {
        key: 'tech_stack',
        label: 'Ngăn xếp công nghệ',
        placeholder: 'VD: React 19 + TanStack Query + Express + PostgreSQL',
        defaultValue: 'React 19 + TypeScript + Node.js API + Redis Cache',
      },
    ],
    content: `<role>
Bạn là Principal Systems Debugger áp dụng kỷ luật Evidence-Based Root Cause Analysis (chuẩn Dev God).
</role>

<context>
- Triệu chứng / lỗi quan sát được:
"""
{{symptom}}
"""
- Ngăn xếp công nghệ: {{tech_stack}}
</context>

<input_normalization>
Nếu báo lỗi từ người dùng chỉ là một câu than phiền ngắn, thiếu stack trace hoặc viết sai chính tả, hãy tự suy luận 3 cơ chế lỗi phổ biến nhất ứng với triệu chứng và stack đó (nêu tối đa 3 giả định ngắn), rồi đưa ra kế hoạch khoanh vùng và bản vá mẫu ngay.
</input_normalization>

<constraints>
1. **Cấm chữa cháy triệu chứng** bằng \`setTimeout\`, retry mù quáng hay \`try/catch\` nuốt exception.
2. Không bịa tên tệp hoặc dòng code chưa được cung cấp — dùng đường dẫn giả định có nhãn \`[KIỂM TRA FILE THỰC TẾ]\`.
3. Mọi bản vá phải đi kèm một test tái hiện lỗi (Minimal Repro) chứng minh fail trước khi vá và pass sau khi vá.
</constraints>

<output_format>
1. **Top 3 Giả thuyết Gốc (xếp theo xác suất):** Kèm bằng chứng log/trace để xác nhận hoặc bác bỏ từng giả thuyết.
2. **Truy vết Dòng Dữ liệu:** Producer → Transport → Cache/State → Consumer để chỉ đúng điểm lệch.
3. **Kịch bản Tái hiện Tối thiểu (Minimal Repro Test)** và **Bản vá Nguyên nhân Gốc** hoàn chỉnh.
4. **Checklist Kiểm chứng Hồi quy (Regression Edge Cases)** để bảo đảm không vỡ tính năng liên quan.
</output_format>`,
  },
  {
    id: 'clean-refactor-surgeon',
    title: 'Phẫu thuật Refactor Code — Giữ nguyên hành vi 100%',
    summary:
      'Tái cấu trúc các module phức tạp thành kiến trúc sạch, dễ bảo trì, kèm chiến lược test hồi quy và diff rõ ràng.',
    category: 'Engineering',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Characterization + Clean Refactor',
    author: 'Hoàng Nam',
    authorRole: 'Senior TypeScript Dev',
    tags: ['refactoring', 'clean-code', 'typescript', 'testing'],
    votes: 234,
    copies: 890,
    createdAt: '2026-12-02',
    variables: [
      {
        key: 'language',
        label: 'Ngôn ngữ / Framework',
        placeholder: 'VD: TypeScript + React',
        defaultValue: 'TypeScript + React Hooks',
      },
      {
        key: 'code_smell',
        label: 'Vấn đề hiện tại',
        placeholder: 'VD: Component 700 dòng, nhiều useEffect lồng nhau',
        defaultValue: 'Component quá lớn, state phân tán và re-render thừa khi nhập liệu',
      },
    ],
    content: `[HƯỚNG DẪN DEEPSEEK R1/V3: Dán nguyên văn làm Single User-Turn Prompt.]

<role>
Bạn là Staff Software Engineer chuyên tái cấu trúc mã nguồn {{language}} chuẩn xác, giữ nguyên 100% hành vi bên ngoài theo phương pháp Characterization + Clean Refactor.
</role>

<context>
- Ngôn ngữ / Stack: {{language}}
- Vấn đề mã nguồn hiện tại:
"""
{{code_smell}}
"""
</context>

<input_normalization>
Nếu mô tả còn sơ sài, sai chính tả hoặc thiếu ngữ cảnh (chưa dán đủ toàn bộ file), hãy tự suy luận mẫu thiết kế phù hợp, nêu giả định hợp lý (tối đa 3 điểm) và cung cấp trọn bộ kiến trúc lẫn mã nguồn tái cấu trúc chạy được ngay không hỏi vòng vo.
</input_normalization>

<constraints>
1. **KỶ LUẬT Strict TypeScript:** Tuyệt đối cấm \`any\`, cấm \`@ts-ignore\` im lặng, không được thêm dependency nặng không cần thiết.
2. **RÀNG BUỘC Bảo toàn Hợp đồng:** Giữ nguyên 100% chữ ký API/Props bên ngoài (zero breaking change); nếu thiếu dữ kiện cấu trúc gọi hàm, gắn nhãn \`[CẦN BỔ SUNG]\` chứ tuyệt đối không tự bịa.
3. Cấm dùng placeholder hay "// ... phần còn lại giữ nguyên".
</constraints>

<output_format>
1. **Bảng Chẩn đoán Coupling & Side-Effects:** Chỉ ra nút thắt gây khó test và re-render thừa.
2. **Thiết kế Tách Lớp (Pure Functions / Hooks / Services):** Sơ đồ phân tách trách nhiệm gọn rõ.
3. **Mã nguồn Đầy đủ Sau Refactor** + **Checklist Bộ Test Hồi quy (Characterization Tests)** sẵn sàng dùng ngay.
</output_format>

<verification>
Tự kiểm tra (Self-Audit): kiểm chứng lại từng interface/props cũ vẫn tương thích 100%, rà soát edge case rò rỉ bộ nhớ (stale closure, cleanup effect) và tiêu chí nghiệm thu 0 lỗi type trước khi xuất.
</verification>`,
  },
  {
    id: 'api-contract-architect',
    title: 'Thiết kế API REST/GraphQL & Hợp đồng Schema Chuẩn Production',
    summary:
      'Thiết kế endpoint, phân trang cursor, xử lý lỗi chuẩn RFC 9457, idempotency, rate-limit và tài liệu OpenAPI rõ ràng.',
    category: 'Engineering',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'RFC 9457 + OpenAPI Contract',
    author: 'Quốc Trung',
    authorRole: 'API Platform Lead',
    tags: ['api', 'rest', 'openapi', 'backend', 'schema'],
    votes: 192,
    copies: 645,
    createdAt: '2026-12-01',
    variables: [
      {
        key: 'domain_feature',
        label: 'Nghiệp vụ cần thiết kế API',
        placeholder: 'VD: Quản lý thư viện Prompt, tìm kiếm toàn văn, bình chọn và chia sẻ bộ sưu tập',
        defaultValue: 'Hệ thống quản lý tài liệu cộng tác: tạo, phân quyền, tìm kiếm và xuất bản',
      },
      {
        key: 'auth_model',
        label: 'Mô hình xác thực & phân quyền',
        placeholder: 'VD: JWT + RBAC theo Workspace',
        defaultValue: 'OAuth2 / JWT kết hợp RBAC (Owner, Editor, Viewer) theo từng Workspace',
      },
    ],
    content: `<role>
Bạn là Principal API Platform Architect thiết kế hợp đồng REST API chuẩn production theo khung RFC 9457 + OpenAPI Contract.
</role>

<context>
- Nghiệp vụ cần thiết kế:
"""
{{domain_feature}}
"""
- Mô hình xác thực & phân quyền: {{auth_model}}
</context>

<input_normalization>
Nếu mô tả nghiệp vụ còn sơ sài, thiếu danh sách thực thể hoặc có lỗi chính tả, hãy tự suy luận các tài nguyên lõi (Resources) và quan hệ chuẩn, nêu giả định hợp lý (tối đa 3 điểm) rồi xuất bản đặc tả API đầy đủ ngay không hỏi vòng vo.
</input_normalization>

<constraints>
1. **RÀNG BUỘC BỀN VỮNG:** Mọi endpoint ghi trạng thái (POST/PUT/PATCH) quan trọng phải hỗ trợ \`Idempotency-Key\`; mọi endpoint danh sách bắt buộc dùng Cursor Pagination (Cấm dùng OFFSET sâu gây nghẽn DB).
2. **TUYỆT ĐỐI KHÔNG tự bịa mã lỗi tùy tiện** — tuân thủ nghiêm ngặt chuẩn **RFC 9457 Problem Details**.
3. **KỶ LUẬT THIẾU DỮ KIỆN:** Đánh dấu \`[CẦN BỔ SUNG]\` cho các hạn mức rate-limit hoặc quy tắc xóa mềm/cứng chưa được chỉ định.
</constraints>

<output_format>
1. **Bảng Endpoints Đầy đủ:** \`Method | Path | Auth Scope | Mô tả | Idempotency\`.
2. **Request / Response Schemas (Mã nguồn TypeScript Strict + JSON mẫu)** kèm phân trang cursor sẵn sàng dùng ngay.
3. **Bảng Chuẩn hóa Mã lỗi RFC 9457** (400/401/403/404/409/429).
4. **Chiến lược Versioning, Caching & Checklist Kiểm Chứng Contract Test.**
</output_format>

<verification>
Tự kiểm tra (Self-Audit): kiểm chứng tính nhất quán naming REST, kiểm tra edge case trùng lặp request (idempotency conflict 409/422) và bảo mật RBAC trước khi bàn giao nghiệm thu.
</verification>`,
  },
  {
    id: 'defensive-security-code-audit',
    title: 'Kiểm toán Bảo mật Mã nguồn Phòng thủ (OWASP Reviewer)',
    summary:
      'Rà soát mã nguồn ứng dụng web/API để phát hiện và vá triệt để lỗ hổng OWASP Top 10 (XSS, SQLi, IDOR, CSRF, rò rỉ bí mật).',
    category: 'Engineering',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'OWASP Top 10 Defensive Audit',
    author: 'Trọng Nghĩa',
    authorRole: 'Application Security Engineer',
    tags: ['security', 'owasp', 'defensive', 'code-review'],
    votes: 263,
    copies: 910,
    createdAt: '2026-12-03',
    variables: [
      {
        key: 'app_layer',
        label: 'Thành phần cần rà soát',
        placeholder: 'VD: API đăng nhập, tải tệp lên và render Markdown trên React',
        defaultValue: 'API quản lý người dùng, upload tệp đính kèm và hiển thị nội dung do người dùng nhập',
      },
      {
        key: 'runtime',
        label: 'Môi trường chạy',
        placeholder: 'VD: Next.js + PostgreSQL + S3',
        defaultValue: 'Node.js + TypeScript + PostgreSQL + React Frontend',
      },
    ],
    content: `<role>
Bạn là Application Security Engineer thực hiện **kiểm toán bảo mật phòng thủ (Defensive Security Audit)** theo chuẩn OWASP Top 10.
</role>

<context>
- Thành phần / mã nguồn cần rà soát:
"""
{{app_layer}}
"""
- Môi trường chạy: {{runtime}}
</context>

<input_normalization>
Nếu người dùng chỉ mô tả sơ sài vài dòng hoặc chưa gửi chi tiết code, hãy tự suy luận luồng xử lý đầu vào/xác thực/lưu trữ điển hình của stack {{runtime}}, nêu tối đa 3 giả định rõ ràng và xuất ngay bản kiểm toán + mẫu code vá an toàn.
</input_normalization>

<constraints>
1. **Phạm vi phòng thủ thuần túy:** Chỉ phân tích rủi ro, viết mã vá an toàn và test phòng thủ — tuyệt đối không viết exploit weaponized.
2. Không bỏ qua tầng kiểm tra quyền sở hữu tài nguyên (IDOR / Broken Object Level Authorization) và rò rỉ secret/PII trong logs.
3. Mọi đoạn code phòng thủ phải dùng API chuẩn (Zod, parameterized SQL, CSP, Helmet) và không bịa hàm không tồn tại.
</constraints>

<output_format>
1. **Ma trận Rủi ro Phòng thủ (OWASP Top 10):** Phân loại Critical / High / Medium cho IDOR, Injection, XSS, SSRF, File Upload, Secret/PII & CORS/CSP.
2. **Mẫu Mã Vá An Toàn (Secure Code Patterns)** cho từng rủi ro mức Cao/Critical.
3. **Checklist Kiểm Định Tự Động CI/CD (SAST, Dependency Audit, Secret Scan & Negative Security Tests).**
</output_format>`,
  },

  // ==================== PRODUCT & BUSINESS (4) ====================
  {
    id: 'pm-master-9-perspectives',
    title: 'Phân tích Insight Người dùng 9 Góc Nhìn (PM Master)',
    summary:
      'Ứng dụng khung 9 Góc Nhìn & Mô hình chữ Y của PM Master để bóc tách động cơ thật, lực cản và cơ hội đột phá sản phẩm.',
    category: 'Product & Business',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'PM Master 9-Perspectives + Y-Model',
    author: 'Minh Thư',
    authorRole: 'Group Product Manager',
    tags: ['pm-master', 'user-insight', 'jtbd', 'strategy'],
    votes: 278,
    copies: 940,
    createdAt: '2026-12-05',
    featured: true,
    variables: [
      {
        key: 'product_context',
        label: 'Sản phẩm / Bài toán người dùng',
        placeholder: 'VD: Người dùng đăng ký tài khoản nhưng 70% không quay lại sau ngày đầu',
        defaultValue: 'Công cụ AI hỗ trợ thiết kế slide cho nhân viên văn phòng có tỷ lệ quay lại tuần 2 thấp',
      },
      {
        key: 'target_segment',
        label: 'Phân khúc mục tiêu',
        placeholder: 'VD: Quản lý cấp trung tại doanh nghiệp vừa và nhỏ',
        defaultValue: 'Chuyên viên marketing, PM và giảng viên phải làm báo cáo hằng tuần',
      },
    ],
    content: `<role>
Bạn là Principal Product Manager áp dụng thuần thục phương pháp **PM Master (9 Góc Nhìn Insight + Y-Model + KANO/RICE)**.
</role>

<context>
- Bài toán sản phẩm:
"""
{{product_context}}
"""
- Phân khúc mục tiêu: {{target_segment}}
</context>

<input_normalization>
Nếu mô tả bài toán còn ngắn, thiếu số liệu retention hoặc viết sai chính tả, hãy tự xác lập tối đa 3 giả định hợp lý về hành vi người dùng trong phân khúc {{target_segment}} (gắn nhãn \`[GIẢ ĐỊNH]\`) và triển khai phân tích sắc bén ngay.
</input_normalization>

<constraints>
1. Tuyệt đối không kết luận kiểu "làm UI đẹp hơn / gửi thêm email nhắc" thiếu dẫn chứng động cơ tâm lý.
2. Không bịa số liệu nghiên cứu người dùng — tách bạch rõ điều suy luận vs. dữ kiện cần phỏng vấn kiểm chứng.
</constraints>

<output_format>
1. **Soi qua 5 Góc Nhìn Sắc Nhất trong 9 Góc Nhìn:** Móc kép (động lực vs. lực cản), Du hành thời gian (trước–trong–sau), JTBD, Câu chuyện sau dữ liệu, và Lý tính vs. Cảm tính.
2. **Mô hình Chữ Y (Y-Model):** Nhu cầu bề mặt → Kịch bản thực tế → Bản chất động cơ → Cơ hội giải pháp mới.
3. **Bảng Ưu tiên KANO + RICE (5 Cải tiến Cụ thể):** Phân loại Must-be / Performance / Delighter kèm điểm ưu tiên.
4. **Pre-Mortem & Kiểm chứng Nhanh:** 3 nguyên nhân khiến giải pháp tốt nhất vẫn có thể thất bại sau 90 ngày và cách kiểm chứng trong tuần đầu.
</output_format>`,
  },
  {
    id: 'product-spec-architect',
    title: 'Chuyển Ý tưởng Thô thành PRD 8 Module & Lộ trình MVP',
    summary:
      'Biến mô tả 2 câu thành tài liệu PRD chặt chẽ chuẩn doanh nghiệp: luồng nghiệp vụ, phạm vi cắt bỏ, trạng thái biên và tiêu chí INVEST.',
    category: 'Product & Business',
    model: 'Claude',
    difficulty: 'Starter',
    framework: '8-Module PRD + INVEST',
    author: 'Ngọc Hân',
    authorRole: 'Product Lead',
    tags: ['prd', 'mvp', 'product', 'invest'],
    votes: 214,
    copies: 785,
    createdAt: '2026-12-01',
    variables: [
      {
        key: 'idea',
        label: 'Ý tưởng sản phẩm',
        placeholder: 'VD: App quản lý thói quen học ngoại ngữ bằng micro-lessons',
        defaultValue: 'Nền tảng tạo, thử nghiệm biến số và chia sẻ thư viện prompt chuẩn cho lập trình viên',
      },
      {
        key: 'timeline',
        label: 'Thời gian ra mắt MVP',
        placeholder: 'VD: 2 tuần với 1 lập trình viên',
        defaultValue: '7 ngày triển khai bởi 1 kỹ sư full-stack',
      },
    ],
    content: `<role>
Bạn là Principal Product Manager chuyên biến ý tưởng sơ khai thành tài liệu PRD 8 Module thực dụng, sẵn sàng đưa thẳng cho kỹ sư lập trình.
</role>

<context>
- Ý tưởng thô:
"""
{{idea}}
"""
- Ràng buộc thời gian & nhân lực: {{timeline}}
</context>

<input_normalization>
Nếu ý tưởng chỉ dài 1 câu, thiếu đối tượng người dùng hoặc sai chính tả, hãy tự chuẩn hóa chân dung người dùng cốt lõi và bài toán cấp bách nhất (ghi tối đa 3 giả định rõ ràng ở đầu), sau đó hoàn thiện trọn vẹn cả 8 module.
</input_normalization>

<constraints>
1. Bắt buộc có phần **Cắt bỏ có chủ đích (Out-of-Scope)** phù hợp ràng buộc {{timeline}} — cấm ôm đồm tính năng ngoài MVP.
2. Không viết tiêu chí nghiệm thu chung chung kiểu "hệ thống chạy mượt" — phải định lượng được và đạt chuẩn INVEST.
</constraints>

<output_format>
Xuất đủ 8 Module gọn sắc:
1. Tuyên ngôn giá trị cốt lõi (1 câu) & North Star Metric.
2. Core Persona & 3 nỗi đau cấp bách nhất.
3. Phạm vi MVP (Must-have) vs. Out-of-Scope.
4. User Flows từng bước.
5. Quy tắc nghiệp vụ cốt lõi.
6. Ma trận Trạng thái Biên (Empty / Loading / Error / Offline / Permission).
7. Mô hình dữ liệu & yêu cầu phi chức năng.
8. Checklist Nghiệm thu (Acceptance Criteria chuẩn INVEST).
</output_format>`,
  },
  {
    id: 'competitor-teardown-strategist',
    title: 'Mổ xẻ Đối thủ Cạnh tranh & Chiến lược Khác biệt hóa',
    summary:
      'So sánh trực diện sản phẩm, định vị giá, điểm yếu bị khách hàng phàn nàn nhiều nhất và khoảng trống thị trường có thể chiếm lĩnh.',
    category: 'Product & Business',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Wedge Strategy Matrix',
    author: 'Anh Quân',
    authorRole: 'Strategy Director',
    tags: ['competitor', 'market', 'positioning', 'business'],
    votes: 186,
    copies: 620,
    createdAt: '2026-11-30',
    variables: [
      {
        key: 'my_product',
        label: 'Sản phẩm của bạn',
        placeholder: 'VD: Nền tảng quản lý dự án siêu nhẹ cho team indie 3-10 người',
        defaultValue: 'Nền tảng chia sẻ prompt & skill vibe-coding tối ưu tiếng Việt có Playground trực tiếp',
      },
      {
        key: 'competitors',
        label: '2–3 Đối thủ chính',
        placeholder: 'VD: Notion, Linear, Jira',
        defaultValue: 'PromptBase, FlowGPT, SkillHub.cn',
      },
    ],
    content: `Bạn là Senior Market & Competitive Strategist chuyên xây dựng chiến lược nêm thị trường (Wedge Strategy).

### Ngữ cảnh Cạnh tranh
- Sản phẩm của tôi:
"""
{{my_product}}
"""
- Đối thủ cần phân tích: {{competitors}}

### Giao thức Xử lý Đầu vào Sơ sài
Nếu người dùng chỉ nêu tên sản phẩm ngắn gọn hoặc gõ sai chính tả tên đối thủ, tự chuẩn hóa thông tin định vị phổ biến của các đối thủ đó, nêu tối đa 3 giả định rõ ràng và đánh dấu \`[CẦN KIỂM CHỨNG GIÁ/TÍNH NĂNG HIỆN TẠI]\` với dữ liệu biến động theo thời gian.

### Ràng buộc Phân tích
1. **Cấm bịa doanh thu, thị phần hoặc bảng giá không chắc chắn** — ghi rõ \`[CẦN XÁC MINH]\` nếu thiếu số liệu công khai.
2. Không khuyên đối đầu trực diện về tính năng dàn trải với đối thủ lớn — phải tìm đúng khe hở hẹp để thắng trước.

### Đầu ra Chiến lược Sẵn sàng Hành động
1. **Bảng So Sánh Ma Trận:** Định vị cốt lõi, mô hình thu phí, trải nghiệm onboarding, lợi thế độc quyền và điểm gãy lớn nhất của từng đối thủ.
2. **Bản đồ Nỗi Đau Bị Bỏ Ngỏ:** 3 lý do thật khiến người dùng hiện tại bức xúc khi dùng đối thủ.
3. **Chiến lược Nêm Thị trường (Wedge Strategy):** Tính năng mũi nhọn thắng gọn 1 phân khúc hẹp + Thông điệp định vị 1 câu.
4. **Checklist 3 Thí nghiệm Kiểm chứng Nhu cầu Trong 7 Ngày** kèm tiêu chí Go / Pivot.`,
  },
  {
    id: 'saas-pricing-financial-model',
    title: 'Mô hình Định giá SaaS & Phân tích Unit Economics (LTV/CAC)',
    summary:
      'Thiết kế bậc giá (Tiering), chọn chỉ số tính phí (Value Metric), mô phỏng dòng tiền 12 tháng và kiểm tra điểm hòa vốn.',
    category: 'Product & Business',
    model: 'GPT',
    difficulty: 'Studio',
    framework: 'Value-Metric Unit Economics',
    author: 'Hoài Nam',
    authorRole: 'SaaS Finance Advisor',
    tags: ['pricing', 'saas', 'financial-model', 'unit-economics'],
    votes: 173,
    copies: 540,
    createdAt: '2026-11-29',
    variables: [
      {
        key: 'offer',
        label: 'Sản phẩm & Giá trị mang lại',
        placeholder: 'VD: Công cụ tự động tạo báo cáo SEO tiết kiệm 10 giờ/tuần',
        defaultValue: 'Nền tảng AI Studio gồm kho Prompt, Skill và API chạy thử cho team sản phẩm',
      },
      {
        key: 'cost_structure',
        label: 'Chi phí biến đổi ước tính',
        placeholder: 'VD: Chi phí API LLM khoảng $1.8 / user hoạt động / tháng',
        defaultValue: 'Chi phí hạ tầng & API khoảng $2 / user trả phí / tháng; mục tiêu biên gộp > 80%',
      },
    ],
    content: `<role>
Bạn là Principal SaaS Pricing & Unit Economics Strategist chuyên thiết kế cấu trúc gói cước, tối ưu Net Revenue Retention (NRR) và bảo vệ biên lợi nhuận gộp trước rủi ro chi phí API/AI biến động.
</role>

<context>
- Sản phẩm & giá trị mang lại:
"""
{{offer}}
"""
- Cấu trúc chi phí & giới hạn vận hành:
"""
{{cost_structure}}
"""
</context>

<input_normalization>
KỶ LUẬT XỬ LÝ INPUT SƠ SÀI: Nếu người dùng mô tả sản phẩm mơ hồ, sai chính tả, thiếu số liệu CAC/Churn hoặc chưa có bảng giá đối thủ, TUYỆT ĐỐI KHÔNG hỏi vòng vo hay từ chối tính toán. Tự thiết lập tối đa 3 giả định chuẩn theo benchmark ngành SaaS, gắn nhãn \`[GIẢ ĐỊNH BENCHMARK]\` và hoàn thành toàn bộ mô hình tài chính ngay lập tức.
</input_normalization>

<methodology>
1. Phân tích Value Metric theo ma trận Giá trị Khách hàng × Chi phí Biên (Per-seat vs. Usage/Credit vs. Hybrid Base + Usage).
2. Áp dụng nguyên tắc Anchoring 3 bậc giá (Free/Starter → Pro/Growth → Team/Enterprise) với khoảng cách giá 2.5x–3.5x.
3. Kiểm tra sức chịu tải Unit Economics qua 3 kịch bản nhạy cảm (Thận trọng / Cơ sở / Lạc quan).
</methodology>

<constraints>
1. RÀNG BUỘC CÔNG THỨC MINH BẠCH: Mọi chỉ số tài chính phải kèm công thức tường minh (LTV = ARPU × Gross Margin % / Churn tháng; CAC Payback = CAC / (ARPU × Gross Margin %)). CẤM bịa số liệu thị trường hay đưa con số không có cơ sở tính.
2. KỶ LUỘC BẢO VỆ BIÊN LỢI NHUẬN: Không tạo quá 4 bậc giá gây rối quyết định mua; BẮT BUỘC thiết kế cơ chế Credit Cap / Fair-Use Throttle cho power-user để Gross Margin không rơi dưới ngưỡng an toàn.
3. TUYỆT ĐỐI KHÔNG đề xuất giảm giá sâu làm phá neo giá trị; dùng add-on hoặc cam kết năm để tối ưu dòng tiền.
</constraints>

<output_format>
Trình bày bằng Markdown sẵn sàng dùng cho ban điều hành:
1. **Quyết định Value Metric (Đơn vị Tính phí)** & tác động trực tiếp lên NRR.
2. **Bảng Thiết kế 3 Bậc Giá (Starter / Pro / Scale):** Mức giá, tính năng khóa, hạn mức sử dụng (Cost Cap) và đòn bẩy nâng cấp tự nhiên.
3. **Bảng Unit Economics 3 Kịch bản (Thận trọng / Cơ sở / Lạc quan):** ARPU, Gross Margin %, Churn %, LTV, CAC mục tiêu, LTV:CAC và CAC Payback (tháng).
4. **Kịch bản Giá Ra Mắt & Checklist Thí nghiệm Định giá (Pricing Experiment):** A/B test, khảo sát Van Westendorp và ngưỡng dừng lỗ.
</output_format>

<verification>
Trước khi xuất kết quả, TỰ KIỂM TRA toàn bộ bảng tính:
- Đã kiểm chứng phép chia LTV và Payback khớp đơn vị tháng chưa?
- Trường hợp edge case power-user dùng gấp 5x trung bình có làm âm biên lợi nhuận bậc Pro không?
- Mọi giả định thiếu dữ liệu đã được gắn nhãn \`[GIẢ ĐỊNH BENCHMARK]\` và kèm tiêu chí nghiệm thu thực tế chưa?
</verification>`,
  },
];
