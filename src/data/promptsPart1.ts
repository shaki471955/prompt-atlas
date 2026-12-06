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
Bạn là Principal Graphics Engineer chuyên về WebGL2, Three.js và GLSL Shaders.
</role>

<objective>
Thiết kế một hiệu ứng nền thời gian thực hoàn chỉnh với:
- Phong cách thị giác: {{visual_mood}}
- Tương tác: {{interaction}}
- Hiệu năng mục tiêu: {{target_fps}}
</objective>

<constraints>
1. Viết đầy đủ Vertex Shader và Fragment Shader (GLSL), không dùng placeholder hay pseudo-code.
2. Dùng kỹ thuật nội suy mượt (damped lerp) cho mọi uniform đầu vào (uMouse, uScroll) để tránh giật khung hình.
3. Giới hạn devicePixelRatio tối đa 2, tạm dừng render khi tab bị ẩn (document.hidden) và dispose sạch geometry/material/renderer khi unmount.
4. Cung cấp fallback CSS gradient tự nhiên nếu thiết bị không hỗ trợ WebGL.
</constraints>

<output_format>
- Phân tích toán học ngắn gọn (noise / lighting / palette).
- Mã nguồn React + TypeScript + Three.js sẵn sàng chạy.
- 3 thông số uniform nên tinh chỉnh để đổi mood nhanh.
</output_format>`,
  },
  {
    id: 'boutique-ui-director',
    title: 'Đạo diễn UI Studio — Khử hoàn toàn "AI Slop"',
    summary:
      'Biến mọi yêu cầu vibe-coding thành giao diện mang bản sắc riêng với hệ thống font, token màu 60/30/10 và bố cục chuẩn studio.',
    category: 'Graphics & 3D',
    model: 'Claude',
    difficulty: 'Studio',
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
    content: `Đóng vai Design Lead tại một boutique digital studio. Thiết kế và lập trình giao diện cho: {{product_type}}.

Định hướng thẩm mỹ bắt buộc:
- Chủ đề: {{aesthetic_theme}}
- Stack kỹ thuật: {{stack}}

Nguyên tắc chống "AI Slop":
1. Tuyệt đối tránh gradient tím-xanh mặc định, thẻ bo tròn đồng loạt vô hồn và font Inter đơn điệu.
2. Chọn cặp font có cá tính rõ ràng (Display + Body + Mono) và khai báo toàn bộ màu qua CSS Custom Properties theo tỷ lệ 60/30/10.
3. Phần Hero phải thể hiện ngay giá trị cốt lõi của sản phẩm cùng một điểm nhấn tương tác thực sự.
4. Mọi nút bấm, ô lọc và modal đều phải có micro-interaction mượt, tương phản WCAG AA và responsive từ 375px đến 1440px.

Đầu ra gồm:
1. Bản đặc tả Design Tokens (màu, chữ, bề mặt kính, khoảng cách).
2. Cấu trúc cây thư mục component gọn gàng.
3. Mã nguồn đầy đủ, chạy được ngay không có TODO.`,
  },
  {
    id: 'cinematic-ai-image-director',
    title: 'Đạo diễn Ảnh Cinematic AI (Midjourney / Flux / Imagen)',
    summary:
      'Chuyển ý tưởng sơ khai thành bộ prompt tạo ảnh chuẩn nhiếp ảnh điện ảnh với góc máy, tiêu cự, ánh sáng, chất liệu và ràng buộc âm.',
    category: 'Graphics & 3D',
    model: 'Universal',
    difficulty: 'Pro',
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

Chủ thể: {{subject}}
Tỷ lệ khung hình: {{aspect_ratio}}
Tông màu & Cảm xúc: {{mood}}

Hãy tạo 3 biến thể prompt tiếng Anh sẵn sàng chạy (kèm giải thích tiếng Việt ngắn cho từng góc máy):
1. **Master Hero Shot:** Góc trung/rộng kể câu chuyện bối cảnh.
2. **Macro Texture Detail:** Cận cảnh vật liệu, ánh sáng rìa (rim light) và chiều sâu trường ảnh nông.
3. **Editorial Minimalist:** Bố cục bất đối xứng nhiều khoảng thở để chèn tiêu đề web/poster.

Mỗi prompt phải ghi rõ: chủ thể + hành động → bố cục & tiêu cự (vd: 50mm f/1.4, 85mm anamorphic) → thiết lập ánh sáng → bảng màu & chất liệu bề mặt → Negative constraints (loại bỏ lỗi giải phẫu, chữ rác, ánh sáng nhựa).`,
  },
  {
    id: 'short-video-storyboard-director',
    title: 'Đạo diễn Kịch bản & Storyboard Video Ngắn Đa phương tiện',
    summary:
      'Lập bảng phân cảnh từng giây cho Reels/TikTok/YouTube Shorts gồm Visual Prompt, chuyển động máy quay, voiceover và nhịp SFX.',
    category: 'Graphics & 3D',
    model: 'Gemini',
    difficulty: 'Studio',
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
    content: `Đóng vai Multimodal Creative Director (chuẩn sản xuất Beatra Studio).

Hãy xây dựng kịch bản sản xuất hoàn chỉnh cho video:
- Chủ đề: {{video_topic}}
- Định dạng: {{duration}}
- Hook 3 giây đầu: {{hook_angle}}

Yêu cầu đầu ra:
1. **Khóa tính nhất quán thị giác (Continuity Lock):** Bảng màu 3 mã hex, phong cách ánh sáng, chất liệu và tempo nhạc (BPM).
2. **Bảng Storyboard từng shot** (Markdown table):
   \`Thời gian | Hình ảnh & Visual Prompt (EN) | Chuyển động máy | Lời thoại VO (VI) | Nhạc & SFX\`
3. **3 phương án Hook thay thế** cho 3 giây đầu để chạy A/B test tỷ lệ giữ chân.
4. **Checklist kiểm tra đồng bộ** trước khi render (cut-on-beat, phụ đề an toàn vùng chữ, CTA cuối rõ ràng).`,
  },
  {
    id: 'motion-spring-choreographer',
    title: 'Biên đạo Micro-Interactions & Framer Motion Spring Physics',
    summary:
      'Thiết kế hệ thống chuyển động mượt như ứng dụng native với thông số lò xo vật lý, layout transitions và tôn trọng reduced-motion.',
    category: 'Graphics & 3D',
    model: 'Claude',
    difficulty: 'Pro',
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
    content: `Bạn là Interaction & Motion Engineer chuyên sâu về Framer Motion và CSS GPU Compositing.

Hãy thiết kế biên đạo chuyển động cho: {{component_desc}}
Cảm giác mục tiêu: {{feel}}

Ràng buộc kỹ thuật:
1. Chỉ animate các thuộc tính GPU (transform, opacity, clip-path), tuyệt đối không animate width/height/top/left gây layout thrashing.
2. Định nghĩa một bộ hằng số spring tái sử dụng (SNAPPY_SPRING, MODAL_SPRING, STAGGER_FAST) kèm giải thích trực quan về stiffness/damping.
3. Tích hợp useReducedMotion() để tự chuyển về fade nhẹ khi người dùng bật giảm chuyển động.
4. Cung cấp mã nguồn React TypeScript hoàn chỉnh sẵn sàng ghép vào dự án.`,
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
    content: `Bạn là Principal Distributed Systems Architect. Hãy đánh giá nghiêm khắc hệ thống sau:
- Hệ thống: {{system_desc}}
- Mục tiêu cần đạt: {{bottleneck}}

Yêu cầu phân tích:
1. Chỉ ra tối đa 5 điểm nghẽn nghiêm trọng nhất (xếp theo mức độ tác động thực tế, không nói lý thuyết chung chung).
2. Với mỗi điểm nghẽn: nêu rõ nguyên nhân gốc, dấu hiệu quan sát trong metrics/logs, và phương án sửa cụ thể kèm đánh đổi (trade-offs).
3. Đề xuất kế hoạch triển khai 3 giai đoạn: Quick Win (1 ngày), Structural Fix (1 tuần), Long-term Scale (1 tháng).
4. Kết thúc bằng một bảng checklist các chỉ số cần giám sát (SLI/SLO).`,
  },
  {
    id: 'root-cause-debugger',
    title: 'Chẩn đoán Bug Tận Gốc & Tái hiện Lỗi (Chuẩn Dev God)',
    summary:
      'Điều tra lỗi khó tái hiện theo phương pháp khoa học: giả thuyết → bằng chứng log → bài test tái hiện → bản vá sạch không tác dụng phụ.',
    category: 'Engineering',
    model: 'Claude',
    difficulty: 'Studio',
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
    content: `Áp dụng kỷ luật gỡ lỗi theo bằng chứng (Evidence-Based Root Cause Analysis):

Triệu chứng: {{symptom}}
Công nghệ: {{tech_stack}}

Thực hiện nghiêm ngặt 5 bước:
1. **Khoanh vùng giả thuyết (Top 3):** Xếp hạng theo xác suất cao nhất (race condition, cache invalidation, closure stale state, transaction isolation...) và nêu rõ bằng chứng nào sẽ xác nhận/bác bỏ từng giả thuyết.
2. **Truy vết dòng dữ liệu:** Lập sơ đồ đường đi từ producer → transport → cache → consumer để tìm đúng điểm sai lệch.
3. **Kịch bản tái hiện tối thiểu (Minimal Repro):** Viết đoạn test/script làm lỗi xuất hiện ổn định trước khi sửa.
4. **Bản vá nguyên nhân gốc:** Sửa đúng gốc rễ (cấm chữa cháy bằng setTimeout hay nuốt exception).
5. **Kiểm chứng hồi quy:** Liệt kê các edge case cần test để chắc chắn không làm vỡ tính năng liên quan.`,
  },
  {
    id: 'clean-refactor-surgeon',
    title: 'Phẫu thuật Refactor Code — Giữ nguyên hành vi 100%',
    summary:
      'Tái cấu trúc các module phức tạp thành kiến trúc sạch, dễ bảo trì, kèm chiến lược test hồi quy và diff rõ ràng.',
    category: 'Engineering',
    model: 'DeepSeek',
    difficulty: 'Pro',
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
    content: `Đóng vai Staff Software Engineer chuyên tối ưu mã nguồn {{language}}.

Bối cảnh cần refactor: {{code_smell}}.

Quy trình bắt buộc:
1. Chẩn đoán chính xác các lỗi thiết kế (coupling, state trùng lặp, side-effects khó kiểm soát).
2. Tách nhỏ trách nhiệm thành các hàm thuần túy (pure functions), custom hooks hoặc service rõ ràng.
3. Đảm bảo giữ nguyên 100% hành vi bên ngoài và không thêm thư viện nặng không cần thiết.
4. Viết lại mã nguồn đầy đủ, chuẩn strict TypeScript (không dùng any), kèm bộ test case tối thiểu để xác minh không gây regression.`,
  },
  {
    id: 'api-contract-architect',
    title: 'Thiết kế API REST/GraphQL & Hợp đồng Schema Chuẩn Production',
    summary:
      'Thiết kế endpoint, phân trang cursor, xử lý lỗi chuẩn RFC 9457, idempotency, rate-limit và tài liệu OpenAPI rõ ràng.',
    category: 'Engineering',
    model: 'GPT',
    difficulty: 'Pro',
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
    content: `Bạn là Principal API Architect. Hãy thiết kế hợp đồng REST API chuẩn production cho:
- Nghiệp vụ: {{domain_feature}}
- Xác thực & Phân quyền: {{auth_model}}

Đầu ra bắt buộc gồm:
1. **Bảng Endpoints:** Method, Path, Auth Scope, Mô tả, Idempotency key (nếu có ghi dữ liệu).
2. **Request / Response Schemas (TypeScript + JSON mẫu):** Bao gồm Cursor Pagination và bộ lọc chuẩn.
3. **Chuẩn hóa mã lỗi (RFC 9457 Problem Details):** Bảng mã lỗi 400/401/403/404/409/429 kèm cấu trúc JSON thống nhất.
4. **Chiến lược Versioning, Rate-limiting & Caching (ETag / Cache-Control).**`,
  },
  {
    id: 'defensive-security-code-audit',
    title: 'Kiểm toán Bảo mật Mã nguồn Phòng thủ (OWASP Reviewer)',
    summary:
      'Rà soát mã nguồn ứng dụng web/API để phát hiện và vá triệt để lỗ hổng OWASP Top 10 (XSS, SQLi, IDOR, CSRF, rò rỉ bí mật).',
    category: 'Engineering',
    model: 'Claude',
    difficulty: 'Studio',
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
    content: `Đóng vai Application Security Engineer thực hiện **kiểm toán bảo mật phòng thủ** cho:
- Phạm vi: {{app_layer}}
- Môi trường: {{runtime}}

Hãy kiểm tra và trình bày theo cấu trúc:
1. **Ma trận rủi ro phòng thủ (OWASP Top 10):** Phân loại mức độ (Critical / High / Medium) cho các nhóm: Broken Access Control (IDOR), Injection (SQL/NoSQL/Command), XSS/HTML Sanitization, SSRF, rò rỉ secret/PII trong logs và cấu hình CORS/CSP.
2. **Mẫu mã vá an toàn (Secure Code Patterns):** Cho mỗi nhóm rủi ro cao, viết đoạn code phòng thủ chuẩn (parameterized queries, validation bằng Zod, kiểm tra quyền sở hữu ở tầng service, header bảo mật Helmet/CSP).
3. **Checklist CI/CD tự động:** Các bước quét tĩnh (SAST), kiểm tra dependency và quản lý secret nên bật trong pipeline.`,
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
    content: `Đóng vai Principal Product Manager áp dụng phương pháp **PM Master (9 Góc Nhìn Insight + Y-Model)**.

Bối cảnh: {{product_context}}
Đối tượng: {{target_segment}}

Hãy phân tích sâu theo 4 tầng:
1. **Soi qua 5 góc nhìn sắc nhất trong 9 Góc Nhìn:** Móc kép (động lực vs. lực cản), Du hành thời gian (trước–trong–sau khi dùng), JTBD (công việc thực sự cần thuê sản phẩm làm), Câu chuyện sau dữ liệu, và Phân lớp lý tính vs. cảm tính.
2. **Mô hình chữ Y (Y-Model):** Truy ngược từ *Nhu cầu bề mặt* → *Kịch bản thực tế* → *Bản chất động cơ* → *Cơ hội giải pháp mới*.
3. **Bảng ưu tiên KANO + RICE:** Đề xuất 5 cải tiến sản phẩm cụ thể, phân loại Must-be / Performance / Delighter và chấm điểm ưu tiên.
4. **Pre-mortem:** Giả sử giải pháp tốt nhất vẫn thất bại sau 3 tháng — nêu 3 nguyên nhân chí mạng và cách phòng từ tuần đầu.`,
  },
  {
    id: 'product-spec-architect',
    title: 'Chuyển Ý tưởng Thô thành PRD 8 Module & Lộ trình MVP',
    summary:
      'Biến mô tả 2 câu thành tài liệu PRD chặt chẽ chuẩn doanh nghiệp: luồng nghiệp vụ, phạm vi cắt bỏ, trạng thái biên và tiêu chí INVEST.',
    category: 'Product & Business',
    model: 'Claude',
    difficulty: 'Starter',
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
    content: `Bạn là Principal Product Manager. Hãy chuyển ý tưởng sau thành tài liệu PRD 8 Module sẵn sàng đưa vào lập trình:
- Ý tưởng: {{idea}}
- Ràng buộc thời gian & nhân lực: {{timeline}}

Đủ 8 module ngắn gọn, không sáo rỗng:
1. Tuyên ngôn giá trị cốt lõi (1 câu sắc nét) & North Star Metric.
2. Nhóm người dùng lõi (Core Persona) và 3 nỗi đau cấp bách nhất.
3. Phạm vi MVP (Must-have) vs. Cắt bỏ có chủ đích (Out-of-Scope) để kịp tiến độ.
4. Luồng tương tác chính (User Flows) từng bước.
5. Chi tiết chức năng & Quy tắc nghiệp vụ cốt lõi.
6. Ma trận trạng thái biên (Empty / Loading / Error / Offline / Permission).
7. Mô hình dữ liệu & yêu cầu phi chức năng (hiệu năng, bảo mật, analytics events).
8. Tiêu chí nghiệm thu (Acceptance Criteria) đạt chuẩn INVEST.`,
  },
  {
    id: 'competitor-teardown-strategist',
    title: 'Mổ xẻ Đối thủ Cạnh tranh & Chiến lược Khác biệt hóa',
    summary:
      'So sánh trực diện sản phẩm, định vị giá, điểm yếu bị khách hàng phàn nàn nhiều nhất và khoảng trống thị trường có thể chiếm lĩnh.',
    category: 'Product & Business',
    model: 'Gemini',
    difficulty: 'Pro',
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
    content: `Bạn là Senior Market & Competitive Strategist.

Sản phẩm của tôi: {{my_product}}
Đối thủ cần phân tích: {{competitors}}

Thực hiện bài mổ xẻ thực chiến:
1. **Bảng so sánh ma trận:** Định vị cốt lõi, mô hình kiếm tiền, trải nghiệm onboarding, điểm mạnh độc quyền và điểm yếu lớn nhất của từng đối thủ.
2. **Bản đồ nỗi đau bị bỏ ngỏ:** 3 điểm khiến người dùng hiện tại của đối thủ khó chịu nhất (giá, độ phức tạp, ngôn ngữ, tốc độ, khóa hệ sinh thái).
3. **Chiến lược nêm thị trường (Wedge Strategy):** Tính năng mũi nhọn duy nhất giúp sản phẩm của tôi thắng gọn trong 1 phân khúc hẹp trước khi mở rộng.
4. **Thông điệp định vị 1 câu** và 3 bước kiểm chứng nhu cầu trong 7 ngày tới.`,
  },
  {
    id: 'saas-pricing-financial-model',
    title: 'Mô hình Định giá SaaS & Phân tích Unit Economics (LTV/CAC)',
    summary:
      'Thiết kế bậc giá (Tiering), chọn chỉ số tính phí (Value Metric), mô phỏng dòng tiền 12 tháng và kiểm tra điểm hòa vốn.',
    category: 'Product & Business',
    model: 'GPT',
    difficulty: 'Studio',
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
    content: `Bạn là SaaS Pricing & Unit Economics Strategist.

Sản phẩm: {{offer}}
Cấu trúc chi phí: {{cost_structure}}

Hãy xây dựng phương án định giá có số liệu cụ thể:
1. **Chọn Value Metric (đơn vị tính tiền):** Giải thích tại sao tính theo seat, usage, hay hybrid sẽ tối ưu mở rộng doanh thu (NRR).
2. **Thiết kế 3 bậc giá (Free / Pro / Team):** Bảng so sánh giới hạn tính năng, mỏ neo giá (Price Anchor) và điểm nâng cấp tự nhiên.
3. **Mô hình Unit Economics (3 kịch bản Thận trọng / Cơ sở / Lạc quan):** Ước tính ARPU, Gross Margin %, Churn tháng, LTV, CAC mục tiêu và CAC Payback Period (tháng).
4. **Kết luận quyết định:** Mức giá khuyến nghị ra mắt ngay tháng đầu và 1 thí nghiệm giá (pricing experiment) để kiểm chứng sẵn sàng chi trả.`,
  },
];
