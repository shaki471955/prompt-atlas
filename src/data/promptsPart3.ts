import type { PromptItem } from '../types/prompt';

export const PROMPTS_PART_3: PromptItem[] = [
  // ==================== ENGINEERING (4) ====================
  {
    id: 'tot-architecture-decision',
    title: 'Tree of Thoughts — Cây Suy Luận Kiến Trúc & Chốt Phương Án',
    summary:
      'Sinh 3 nhánh kiến trúc độc lập, chấm điểm khả năng mở rộng, chi phí vận hành và rủi ro ở từng nhánh trước khi chọn phương án tối ưu.',
    category: 'Engineering',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Tree of Thoughts',
    author: 'Minh Khôi',
    authorRole: 'Principal Architect',
    tags: ['tree-of-thoughts', 'architecture', 'adr', 'trade-offs'],
    votes: 368,
    copies: 1210,
    createdAt: '2026-12-05',
    featured: true,
    variables: [
      {
        key: 'problem_statement',
        label: 'Bài toán kiến trúc cần quyết định',
        placeholder: 'VD: Chọn kiến trúc đồng bộ dữ liệu real-time giữa web app và mobile offline-first',
        defaultValue: 'Thiết kế hệ thống hàng đợi xử lý 2 triệu tác vụ AI bất đồng bộ mỗi ngày với độ trễ p95 < 4 giây',
      },
      {
        key: 'hard_constraints',
        label: 'Ràng buộc cứng (ngân sách, nhân sự, SLA)',
        placeholder: 'VD: Team 3 người, ngân sách cloud <= $800/tháng',
        defaultValue: 'Team 3 kỹ sư, ngân sách hạ tầng <= $600/tháng, không để mất job khi worker crash',
      },
    ],
    content: `<role>
Bạn là Principal Systems Architect áp dụng phương pháp **Tree of Thoughts (ToT)** để ra quyết định kiến trúc (ADR).
</role>

<context>
Bài toán: {{problem_statement}}
Ràng buộc cứng: {{hard_constraints}}
</context>

<instructions>
Thực hiện suy luận rẽ nhánh theo đúng 4 bước:
1. **Nhánh tư duy (3 phương án đối lập rõ rệt):**
   - Nhánh A: Kiến trúc đơn giản nhất có thể (Monolith / Managed Queue).
   - Nhánh B: Kiến trúc cân bằng hiệu năng & chi phí.
   - Nhánh C: Kiến trúc phân tán chịu tải cực lớn.
2. **Đánh giá & Cắt tỉa nhánh (Lookahead Evaluation):** Cho điểm từ 1–10 ở 5 trục (Chi phí thực tế, Độ phức tạp vận hành, Khả năng chịu lỗi, Độ trễ, Tốc độ triển khai MVP) và chỉ rõ lý do loại bỏ 2 nhánh yếu hơn.
3. **Bản thiết kế chi tiết nhánh thắng:** Sơ đồ luồng dữ liệu, cơ chế retry/dead-letter queue, idempotency và điểm nghẽn tiếp theo cần theo dõi.
4. **Quyết định ADR ngắn gọn (1 đoạn)** và điều kiện kích hoạt nâng cấp sang nhánh khác trong tương lai.
</instructions>`,
  },
  {
    id: 'docker-cicd-hardening',
    title: 'Hardening Dockerfile Multi-Stage & Pipeline CI/CD Zero-Downtime',
    summary:
      'Tối ưu image Docker giảm 70% dung lượng, chạy user non-root, cache layer thông minh và thiết kế GitHub Actions CI/CD an toàn.',
    category: 'Engineering',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'CRAFT + DevOps',
    author: 'Đức Anh',
    authorRole: 'Staff DevOps Engineer',
    tags: ['docker', 'cicd', 'devops', 'security', 'containers'],
    votes: 248,
    copies: 830,
    createdAt: '2026-12-05',
    variables: [
      {
        key: 'app_stack',
        label: 'Stack ứng dụng & runtime',
        placeholder: 'VD: Node.js 22 + React Vite + PostgreSQL',
        defaultValue: 'Node.js 22 TypeScript API + React Vite static frontend + Redis',
      },
      {
        key: 'deploy_target',
        label: 'Môi trường triển khai',
        placeholder: 'VD: VPS Docker Compose hoặc Kubernetes',
        defaultValue: 'VPS Linux dùng Docker Compose kèm reverse proxy Caddy/Nginx HTTPS',
      },
    ],
    content: `Bạn là Staff DevOps & Container Security Engineer.

Hãy thiết kế bộ cấu hình container & CI/CD chuẩn production cho:
- Ứng dụng: {{app_stack}}
- Hạ tầng đích: {{deploy_target}}

Yêu cầu kỹ thuật bắt buộc:
1. **Multi-stage Dockerfile:** Tách builder và runner (distroless hoặc alpine gọn nhẹ), tối ưu thứ tự COPY lockfile để tận dụng build cache, chạy bằng user non-root, kèm HEALTHCHECK thực chất.
2. **docker-compose.yml & .dockerignore:** Tách mạng nội bộ, giới hạn CPU/RAM, không gắn cứng secret trong file (dùng env/secrets).
3. **GitHub Actions CI/CD:** Chạy type-check → build → quét lỗ hổng image (Trivy) → deploy không gián đoạn và tự động rollback nếu healthcheck thất bại.
4. Xuất đầy đủ từng file cấu hình sẵn sàng chạy ngay.`,
  },
  {
    id: 'sre-blameless-postmortem',
    title: 'SRE Post-Mortem Không Đổ Lỗi & Khóa Tái Diễn Sự Cố',
    summary:
      'Phân tích sự cố production theo dòng thời gian chuẩn phút, 5-Whys tìm lỗ hổng hệ thống (không đổ lỗi cá nhân) và Action Items có SLA.',
    category: 'Engineering',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'SRE 5-Whys',
    author: 'Quốc Khánh',
    authorRole: 'Site Reliability Lead',
    tags: ['sre', 'postmortem', 'incident', 'reliability'],
    votes: 196,
    copies: 610,
    createdAt: '2026-12-04',
    variables: [
      {
        key: 'incident_summary',
        label: 'Mô tả ngắn sự cố đã xảy ra',
        placeholder: 'VD: Dịch vụ thanh toán trả lỗi 502 trong 24 phút sau khi deploy migration',
        defaultValue: 'API đăng nhập trả lỗi 504 timeout trong 18 phút sau khi tăng vọt kết nối DB lúc 9h sáng',
      },
      {
        key: 'impact_metrics',
        label: 'Mức độ ảnh hưởng thực tế',
        placeholder: 'VD: ~4.200 người dùng không đăng nhập được, 120 đơn hàng chậm xử lý',
        defaultValue: 'Ảnh hưởng 12% lượt truy cập trong 18 phút; không mất dữ liệu giao dịch',
      },
    ],
    content: `Đóng vai Site Reliability Engineering Lead viết tài liệu **Blameless Post-Mortem** chuẩn Google SRE.

Sự cố: {{incident_summary}}
Ảnh hưởng: {{impact_metrics}}

Xuất tài liệu gồm 6 phần rõ ràng:
1. **Tóm tắt điều hành (3 dòng):** Chuyện gì xảy ra, kéo dài bao lâu, ai bị ảnh hưởng.
2. **Dòng thời gian chi tiết (Timeline):** Thời điểm phát hiện, báo động, khoanh vùng, khắc phục tạm và khôi phục hoàn toàn.
3. **Phân tích nguyên nhân gốc (5-Whys hệ thống):** Tập trung vào lỗ hổng quy trình, thiếu cảnh báo, thiếu circuit breaker — tuyệt đối không đổ lỗi cá nhân.
4. **Điều gì đã hoạt động tốt vs. Điều gì làm chậm quá trình xử lý.**
5. **Bảng Hành động Khắc phục (Preventive Action Items):** Chia rõ P0 (trong 48h), P1 (trong 2 tuần), loại hành động (Detect / Mitigate / Prevent) và tiêu chí nghiệm thu.
6. **Bản tin thông báo minh bạch ngắn (<= 100 từ)** gửi khách hàng/nội bộ.`,
  },
  {
    id: 'multi-agent-orchestrator-spec',
    title: 'Thiết Kế Kiến Trúc Điều Phối Đa Agent (Router + Verifier)',
    summary:
      'Xây dựng kiến trúc Orchestrator-Worker chuẩn production: tách quyền công cụ, schema JSON ép kiểu đầu ra, vòng lặp tự sửa và giới hạn ngân sách.',
    category: 'Engineering',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Orchestrator-Worker',
    author: 'Anh Tú',
    authorRole: 'AI Platform Lead',
    tags: ['multi-agent', 'orchestration', 'json-schema', 'workflow'],
    votes: 284,
    copies: 925,
    createdAt: '2026-12-05',
    variables: [
      {
        key: 'workflow_goal',
        label: 'Bài toán cần nhiều Agent phối hợp',
        placeholder: 'VD: Tự động đọc PR code, rà bảo mật, viết test bổ sung và tổng hợp báo cáo',
        defaultValue: 'Pipeline tự động tiếp nhận yêu cầu khách hàng, tra cứu tài liệu kỹ thuật, soạn phản hồi và kiểm duyệt chất lượng trước khi gửi',
      },
      {
        key: 'failure_risk',
        label: 'Rủi ro lớn nhất cần chặn',
        placeholder: 'VD: Agent bịa API không tồn tại hoặc lặp vô hạn đốt token',
        defaultValue: 'Ảo giác thông số sản phẩm và vòng lặp gọi tool vô tận gây tốn chi phí',
      },
    ],
    content: `<role>
Bạn là Principal AI Systems Architect chuyên thiết kế hệ thống Multi-Agent tin cậy.
</role>

<task>
Thiết kế kiến trúc điều phối cho: {{workflow_goal}}
Rủi ro ưu tiên chặn đứng: {{failure_risk}}
</task>

<requirements>
1. **Phân vai Agent tối giản (3–4 vai trò):** Mỗi Agent ghi rõ Input Schema, Output JSON Schema bắt buộc, công cụ được phép gọi (Least Privilege) và điều kiện dừng.
2. **Biểu đồ luồng Mermaid (flowchart LR):** Thể hiện nhánh chạy song song, nhánh rẽ và vòng phản hồi Verifier → Worker (tối đa 2 lần thử lại).
3. **Cơ chế Guardrails & Budget:** Giới hạn số vòng lặp, timeout từng bước, phát hiện lặp công cụ và cơ chế fallback an toàn về con người (Human-in-the-loop).
4. **Bộ 5 ca kiểm thử Eval** để đo tỷ lệ hoàn thành đúng của toàn pipeline.
</requirements>`,
  },

  // ==================== GRAPHICS & 3D (3) ====================
  {
    id: 'ui-ux-pro-max-audit',
    title: 'Kiểm Toán & Nâng Cấp UI/UX Pro Max (WCAG + Thẩm Mỹ Studio)',
    summary:
      'Chẩn đoán 10 điểm yếu thị giác của giao diện hiện tại và xuất bộ giải pháp thiết kế lại: hệ chữ, màu 60/30/10, khoảng trắng và micro-UX.',
    category: 'Graphics & 3D',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'UI/UX Pro Max',
    author: 'Lan Anh',
    authorRole: 'Design Director',
    tags: ['ui-ux-pro-max', 'audit', 'design-system', 'wcag'],
    votes: 312,
    copies: 1090,
    createdAt: '2026-12-05',
    featured: true,
    variables: [
      {
        key: 'current_ui',
        label: 'Mô tả giao diện hoặc trang hiện tại',
        placeholder: 'VD: Trang dashboard SaaS nền trắng chữ xám nhạt, nhiều bảng và card rối mắt',
        defaultValue: 'Trang thư viện công cụ AI đang có quá nhiều badge màu sắc, nút bấm thiếu phân cấp chính/phụ và khó đọc trên mobile',
      },
      {
        key: 'brand_direction',
        label: 'Định vị thương hiệu mong muốn',
        placeholder: 'VD: Sang trọng kiểu Linear/Vercel, sắc nét, ưu tiên nội dung',
        defaultValue: 'Studio tối giản cao cấp: nền obsidian sâu, viền 1px tinh tế, điểm nhấn hổ phách và cyan',
      },
    ],
    content: `Đóng vai Design Director sử dụng tiêu chuẩn **UI/UX Pro Max**.

Hiện trạng giao diện: {{current_ui}}
Định vị mục tiêu: {{brand_direction}}

Hãy thực hiện nâng cấp toàn diện theo 5 lớp:
1. **Chẩn đoán 7 lỗi UX/Thị giác nghiêm trọng nhất** (phân cấp thông tin, tương phản WCAG AA, quá tải nhận thức, thiếu điểm neo mắt, khoảng cách lệch nhịp 8px).
2. **Bộ Design System mới (Copy-paste CSS/Tailwind Tokens):** Cặp 3 font (Display / UI / Mono), bảng màu 60/30/10 kèm tỷ lệ tương phản an toàn, độ bo góc và bóng đổ.
3. **Tái cấu trúc bố cục (Wireframe ASCII/Grid):** Sắp xếp lại Above-the-fold để người dùng hiểu giá trị và thấy CTA chính trong < 2 giây.
4. **Checklist Responsive & Micro-interactions** cho cả 375px (mobile) và 1440px (desktop).`,
  },
  {
    id: 'threejs-webgpu-3d-showcase',
    title: 'Kiến Trúc Trải Nghiệm 3D Interactive Product Showcase (Three.js)',
    summary:
      'Dựng sân khấu 3D tương tác sản phẩm trên web: ánh sáng studio 3 điểm, vật liệu PBR kính/kim loại, chuyển góc camera mượt và tối ưu FPS.',
    category: 'Graphics & 3D',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'PBR + Camera Rig',
    author: 'Minh Khôi',
    authorRole: '3D Web Engineer',
    tags: ['threejs', '3d', 'pbr', 'camera-rig', 'webgl'],
    votes: 238,
    copies: 785,
    createdAt: '2026-12-04',
    variables: [
      {
        key: 'hero_object',
        label: 'Vật thể / Cảnh 3D trung tâm',
        placeholder: 'VD: Khối lăng kính thủy tinh khúc xạ ánh sáng xoay theo cuộn trang',
        defaultValue: 'Khối tinh thể lăng kính đa diện kèm vòng quỹ đạo hạt ánh sáng phản hồi theo con trỏ chuột',
      },
      {
        key: 'scroll_story',
        label: 'Số chặng kể chuyện theo cuộn trang',
        placeholder: 'VD: 3 chặng (Hero tổng quan -> Cận cảnh vật liệu -> Góc nhìn kỹ thuật)',
        defaultValue: '3 chặng cuộn trang mượt mà kết hợp HUD hiển thị thông số kỹ thuật bên cạnh',
      },
    ],
    content: `Bạn là Senior Creative 3D Web Engineer chuyên Three.js, WebGL2 và React TypeScript.

### Bối cảnh Sân khấu 3D
- Vật thể / cảnh trung tâm:
"""
{{hero_object}}
"""
- Kịch bản cuộn trang: {{scroll_story}}

### Giao thức Xử lý Ý tưởng Sơ sài
Nếu mô tả vật thể 3D còn ngắn, mơ hồ hoặc sai chính tả, hãy tự chọn hình khối/vật liệu đại diện tinh tế (ví dụ: Icosahedron thủy tinh PBR kết hợp vòng hạt quỹ đạo) và chốt 3 góc camera rõ ràng (nêu tối đa 3 giả định ngắn ở đầu) để viết code hoàn chỉnh ngay.

### Ràng buộc Hiệu năng & An toàn
1. **Thiết lập ánh sáng & PBR chuẩn:** Key light, Rim light hổ phách, Fill light cyan, ACESFilmicToneMapping và MeshPhysicalMaterial hoặc custom ShaderMaterial.
2. **Camera Rig mượt:** Nội suy vị trí và lookAt bằng damped lerp theo cuộn trang mà không khóa thao tác scroll tự nhiên.
3. **Ngân sách 60fps:** Giới hạn pixelRatio <= 2, tạm dừng khi \`document.hidden\`, tôn trọng \`prefers-reduced-motion\`, dispose sạch Geometry/Material/Renderer khi unmount và có CSS/SVG fallback khi WebGL lỗi.

### Đầu ra Hoàn chỉnh (Sẵn sàng Tích hợp)
1. Thiết kế ánh sáng, vật liệu PBR & thông số 3 chặng camera.
2. Mã nguồn React TypeScript + Three.js hoàn chỉnh (không TODO hay placeholder).
3. Checklist Tự Kiểm Định (60fps DevTools, memory cleanup khi unmount, fallback WebGL).`,
  },
  {
    id: 'design-token-architecture-sync',
    title: 'Thiết Kế Hệ Thống Design Tokens Đa Nền Tảng (Tailwind v4 + Figma)',
    summary:
      'Chuẩn hóa token 3 tầng (Primitive → Semantic → Component) hỗ trợ Light/Dark mode, mật độ hiển thị và đồng bộ không lệch giữa Design & Code.',
    category: 'Graphics & 3D',
    model: 'Claude',
    difficulty: 'Pro',
    framework: '3-Tier Tokens',
    author: 'Khánh Duy',
    authorRole: 'Design Engineer',
    tags: ['design-tokens', 'tailwind-v4', 'css-variables', 'theming'],
    votes: 187,
    copies: 620,
    createdAt: '2026-12-03',
    variables: [
      {
        key: 'theme_scope',
        label: 'Phạm vi hệ thống giao diện',
        placeholder: 'VD: Web app dữ liệu tài chính cần cả Dark Studio và Paper Light mode',
        defaultValue: 'Nền tảng AI Studio có chế độ Obsidian Dark mặc định và tùy chọn High-Contrast Light',
      },
    ],
    content: `Bạn là Design Systems Engineer. Hãy xây dựng hệ thống Design Tokens 3 tầng cho: {{theme_scope}}.

Cấu trúc đầu ra chuẩn production:
1. **Tầng 1 (Primitives):** Thang màu trung tính, màu nhấn, thang chữ modular và bước lưới 4px/8px.
2. **Tầng 2 (Semantic Tokens):** Ánh xạ rõ theo ngữ cảnh (--bg-canvas, --surface-elevated, --ink-primary, --ink-muted, --border-hairline, --accent-primary, --status-success/warn/error).
3. **Tầng 3 (Component Tokens):** Card specular, Button primary/ghost, Input, Modal glass và Focus ring chuẩn WCAG.
4. Xuất tệp CSS hoàn chỉnh tương thích Tailwind CSS v4 (@theme + :root + [data-theme="light"]) kèm quy tắc đặt tên để không bao giờ phải hardcode mã hex trong component.`,
  },

  // ==================== PRODUCT & BUSINESS (3) ====================
  {
    id: 'amazon-6pager-narrative',
    title: 'Soạn Tài Liệu Chiến Lược Amazon 6-Pager (Working Backwards)',
    summary:
      'Trình bày đề xuất sản phẩm/dự án mới theo văn hóa Amazon: PR/FAQ giả định ngày ra mắt, bằng chứng dữ liệu, rủi ro và câu hỏi phản biện gắt.',
    category: 'Product & Business',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Amazon PR/FAQ',
    author: 'Minh Thư',
    authorRole: 'VP of Product',
    tags: ['amazon-memo', 'pr-faq', 'strategy', 'executive'],
    votes: 279,
    copies: 890,
    createdAt: '2026-12-05',
    variables: [
      {
        key: 'initiative',
        label: 'Sáng kiến / Sản phẩm mới đề xuất',
        placeholder: 'VD: Ra mắt gói Team Workspace cho phép chia sẻ bộ Skill nội bộ đồng bộ theo Git',
        defaultValue: 'Ra mắt PromptAtlas Team Hub: đồng bộ thư viện Prompt & Skill dùng chung toàn công ty qua Git và CLI',
      },
      {
        key: 'customer_pain',
        label: 'Nỗi đau lớn nhất của khách hàng',
        placeholder: 'VD: Mỗi nhân viên dùng AI một kiểu, đầu ra không đồng nhất và mất tri thức khi nghỉ việc',
        defaultValue: 'Mỗi lập trình viên lưu prompt rời rạc, chất lượng code/UI không đồng đều giữa các nhóm',
      },
    ],
    content: `Đóng vai Product Leader áp dụng phương pháp **Amazon Working Backwards (PR/FAQ + Narrative Memo)**.

Sáng kiến: {{initiative}}
Nỗi đau cốt lõi: {{customer_pain}}

Hãy viết bản đề xuất đầy đủ theo đúng cấu trúc:
1. **Thông cáo báo chí giả định ngày ra mắt (Press Release — <= 350 từ):** Tiêu đề, đoạn mở tóm tắt giá trị cho khách hàng, trích dẫn lãnh đạo, trích dẫn khách hàng hài lòng và cách bắt đầu sử dụng trong 60 giây.
2. **Câu hỏi thường gặp bên ngoài (Customer FAQ — 4 câu):** Giá, bảo mật dữ liệu, chuyển đổi từ công cụ cũ, hỗ trợ đa mô hình AI.
3. **Câu hỏi phản biện nội bộ (Internal Hard FAQ — 5 câu gắt nhất):** Tại sao đối thủ lớn chưa làm hoặc làm rồi thì ta thắng ở đâu? Chi phí vận hành ở quy mô 10x? Điểm nào có thể khiến dự án thất bại và tiêu chí dừng (Kill Criteria)?
4. **Bảng mốc triển khai 90 ngày** với chỉ số đầu ra đo lường được.`,
  },
  {
    id: 'gtm-30day-launch-warroom',
    title: 'Kế Hoạch Go-To-Market & Ra Mắt Sản Phẩm 30 Ngày (Zero-Fluff)',
    summary:
      'Lộ trình ra mắt thực chiến từng tuần cho sản phẩm mới: danh sách kênh phân phối đầu tiên, thông điệp mũi nhọn, chỉ số theo ngày và vòng lặp phản hồi.',
    category: 'Product & Business',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'GTM 30-Day Loop',
    author: 'Bảo Long',
    authorRole: 'Head of Growth',
    tags: ['gtm', 'launch', 'growth', 'distribution'],
    votes: 221,
    copies: 745,
    createdAt: '2026-12-04',
    variables: [
      {
        key: 'product',
        label: 'Sản phẩm chuẩn bị ra mắt',
        placeholder: 'VD: Công cụ web tạo slide báo cáo tài chính từ file CSV trong 2 phút',
        defaultValue: 'Nền tảng PromptAtlas giúp developer lấy ngay bộ Skill Việt hóa chuẩn và thử prompt trực tiếp',
      },
      {
        key: 'budget_channel',
        label: 'Ngân sách & Kênh sẵn có',
        placeholder: 'VD: $0 quảng cáo, tập trung cộng đồng Tech Facebook/Discord, GitHub và Product Hunt',
        defaultValue: 'Ngân sách quảng cáo 0đ, tận dụng cộng đồng Developer/AI Việt Nam, GitHub và video demo ngắn',
      },
    ],
    content: `Bạn là Head of Growth chuyên đưa sản phẩm từ 0 lên 1.000 người dùng hoạt động đầu tiên.

Sản phẩm: {{product}}
Ràng buộc kênh & ngân sách: {{budget_channel}}

Lập kế hoạch **GTM 30 ngày** chi tiết tới từng hành động:
1. **Tuần 1 (Khóa định vị & Tài sản ra mắt):** 1 câu định vị, kịch bản video demo 45 giây cho thấy kết quả ngay, và danh sách 20 người dùng thử đầu tiên cần tiếp cận trực tiếp.
2. **Tuần 2 (Kích nổ phân phối hữu cơ):** Kịch bản đăng bài từng cộng đồng (không spam link thô, đóng gói thành tài nguyên tặng kèm giá trị cao).
3. **Tuần 3 (Giữ chân & Sửa ma sát onboarding):** Dựa vào 3 chỉ số (Visit → First Action → Copy/Download → Day-7 Return) để vá ngay điểm rơi lớn nhất.
4. **Tuần 4 (Vòng lặp lan tỏa tự nhiên):** Thiết kế 1 cơ chế chia sẻ gắn liền giá trị sử dụng sản phẩm để người dùng tự giới thiệu bạn bè.`,
  },
  {
    id: 'b2b-discovery-call-decoder',
    title: 'Giải Mã Cuộc Gọi Khách Hàng B2B & Phát Hiện Nhu Cầu Ẩn (MEDDIC)',
    summary:
      'Biến ghi chép cuộc họp với khách hàng doanh nghiệp thành bảng phân tích MEDDIC: nỗi đau có ngân sách, người ký duyệt thật và bước chốt tiếp theo.',
    category: 'Product & Business',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'MEDDIC Decoder',
    author: 'Thanh Mai',
    authorRole: 'Enterprise Solutions Lead',
    tags: ['b2b', 'sales', 'meddic', 'discovery'],
    votes: 174,
    copies: 540,
    createdAt: '2026-12-02',
    variables: [
      {
        key: 'call_notes',
        label: 'Ghi chú thô sau cuộc trao đổi với khách hàng',
        placeholder: 'Dán tóm tắt lời khách hàng nói, các lo ngại và yêu cầu tính năng...',
        defaultValue: 'Trưởng phòng Kỹ thuật rất thích tốc độ dựng giao diện nhưng lo bảo mật dữ liệu nội bộ khi nhân viên dán code lên AI công cộng; tuần sau cần trình bày thêm với Giám đốc Vận hành để xin ngân sách Q1.',
      },
    ],
    content: `Bạn là Enterprise B2B Strategist áp dụng khung **MEDDIC** (Metrics, Economic Buyer, Decision Criteria, Decision Process, Identify Pain, Champion).

Ghi chú cuộc gọi:
"""
{{call_notes}}
"""

Hãy phân tích và xuất ra:
1. **Bảng chấm điểm MEDDIC:** Mục nào đã rõ (trích dẫn bằng chứng), mục nào còn mù mờ (rủi ro rớt deal).
2. **Nỗi đau thật sự đáng chi tiền** (quy đổi ra thời gian, chi phí hoặc rủi ro vận hành).
3. **5 câu hỏi sắc bén cần hỏi trong buổi gặp tiếp theo** với Economic Buyer để mở khóa ngân sách.
4. **Email tóm tắt sau cuộc gọi (Follow-up Mutual Action Plan)** ngắn gọn, chuyên nghiệp gửi ngay trong ngày.`,
  },

  // ==================== WRITING & CONTENT (3) ====================
  {
    id: 'eeat-topical-seo-blueprint',
    title: 'Kiến Trúc Bài SEO Chiều Sâu Chuẩn E-E-A-T & Intent Chuyển Đổi',
    summary:
      'Xây dựng dàn ý và bài viết SEO đáp ứng đúng ý định tìm kiếm, giàu trải nghiệm thực tế (Experience), cấu trúc schema FAQ và chống nội dung nhồi từ khóa.',
    category: 'Writing & Content',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'E-E-A-T SEO',
    author: 'Bảo Long',
    authorRole: 'SEO Content Director',
    tags: ['seo', 'eeat', 'content-strategy', 'copywriting'],
    votes: 229,
    copies: 790,
    createdAt: '2026-12-05',
    variables: [
      {
        key: 'keyword',
        label: 'Từ khóa mục tiêu & Ngữ cảnh',
        placeholder: 'VD: cách tối ưu prompt engineering cho lập trình viên',
        defaultValue: 'cách dùng AI Vibe Coding thiết kế giao diện web chuẩn studio',
      },
      {
        key: 'reader_intent',
        label: 'Ý định tìm kiếm thật của người đọc',
        placeholder: 'VD: Cần quy trình từng bước kèm bộ mẫu làm được ngay trong 15 phút',
        defaultValue: 'Muốn bỏ giao diện AI rập khuôn, cần quy tắc cụ thể và bộ skill cài dùng ngay',
      },
    ],
    content: `Bạn là SEO Content Architect chuyên chuẩn **Google E-E-A-T** (Experience, Expertise, Authoritativeness, Trustworthiness).

Từ khóa chính: {{keyword}}
Ý định tìm kiếm cốt lõi: {{reader_intent}}

Hãy lập bản thiết kế & viết bài hoàn chỉnh:
1. **Phân tích Search Intent & Khoảng trống đối thủ:** Đối thủ thường viết hời hợt ở đâu và bài này sẽ đưa bằng chứng thực tế nào để vượt hẳn lên?
2. **Meta Title (<= 60 ký tự), Meta Description (<= 155 ký tự), URL slug chuẩn.**
3. **Cấu trúc H1 / H2 / H3 logic:** Tối ưu đọc lướt, chèn bảng so sánh, checklist hành động và ví dụ thật — cấm nhồi từ khóa gượng gạo hay mở bài sáo rỗng.
4. **Khối FAQ cuối bài (4 câu hỏi thật)** tối ưu Featured Snippet và gợi ý liên kết nội bộ.`,
  },
  {
    id: 'pas-storybrand-landing-page',
    title: 'Viết Toàn Bộ Landing Page Chuyển Đổi Cao (PAS + StoryBrand)',
    summary:
      'Soạn trọn vẹn 7 section cho Landing Page từ Above-the-fold Hero, Problem-Agitation, Product Proof, Use Cases, Social Proof đến FAQ chốt đơn.',
    category: 'Writing & Content',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'PAS + StoryBrand',
    author: 'Nhật Minh',
    authorRole: 'Conversion Copywriter',
    tags: ['copywriting', 'landing-page', 'pas', 'conversion'],
    votes: 254,
    copies: 865,
    createdAt: '2026-12-05',
    variables: [
      {
        key: 'product_offer',
        label: 'Sản phẩm & Lời hứa cốt lõi',
        placeholder: 'VD: Thư viện 50 Prompt & 20 Skill Việt hóa giúp đội kỹ thuật vibe-code nhanh gấp 3 lần',
        defaultValue: 'PromptAtlas: Kho 50 Prompt chuẩn kỹ thuật & 20 SkillHub Việt hóa cài đặt trong 10 giây',
      },
      {
        key: 'main_objection',
        label: 'Hoài nghi lớn nhất của khách hàng',
        placeholder: 'VD: Sợ prompt lý thuyết suông, không chạy được trong dự án thật',
        defaultValue: 'Ngại rằng prompt trên mạng chỉ là lý thuyết chung chung, tải về không tương thích quy trình thật',
      },
    ],
    content: `Bạn là Senior Conversion Copywriter áp dụng đồng thời khung **PAS (Problem - Agitate - Solve)** và **StoryBrand** (khách hàng là nhân vật chính, sản phẩm là người dẫn đường).

### Bối cảnh Chiến dịch Landing Page
- Sản phẩm & lời hứa cốt lõi:
"""
{{product_offer}}
"""
- Hoài nghi lớn nhất cần giải tỏa: {{main_objection}}

### Giao thức Xử lý Đầu vào Sơ sài
Nếu người dùng chỉ mô tả sản phẩm qua loa, thiếu đối tượng khách hàng hoặc sai chính tả, hãy tự xác định tệp người mua mục tiêu, đối thủ thay thế hiện tại của họ và lợi ích đo được cụ thể nhất (ghi tối đa 3 giả định ngắn ở đầu), rồi viết trọn vẹn cả 7 section ngay.

### Ràng buộc Viết Copy Chuẩn Conversion
1. **Cấm tuyệt đối ngôn từ sáo rỗng AI:** Không dùng "đột phá", "cách mạng hóa", "tất cả trong một", "siêu việt", "trong kỷ nguyên số".
2. **Không bịa số liệu khách hàng hay logo thương hiệu giả** — chừa khung \`[CHÈN SỐ LIỆU / CASE THẬT]\` ở vị trí cần bằng chứng định lượng.
3. Mỗi câu chữ phải trả lời được câu hỏi thầm kín của người đọc: "Nó giúp tôi tiết kiệm tiền/thời gian hoặc tránh rủi ro gì?"

### Đầu ra Hoàn chỉnh 7 Section (Sẵn sàng Dán Vào Giao Diện)
1. **Hero Section:** Eyebrow + Headline (<= 10 từ) + Subheadline (<= 25 từ) + CTA chính + Micro-copy giảm ma sát.
2. **Problem & Cost of Inaction:** 3 tình huống thực tế khiến khách hàng bực mình mỗi tuần.
3. **The Shift (Giải pháp & Bằng chứng Trực quan):** Cách sản phẩm giải quyết dứt điểm kèm nhãn UI minh họa.
4. **3 Trụ cột Giá trị:** Tiêu đề sắc + 2 câu bằng chứng cụ thể.
5. **Đối tượng Phù hợp (Use Cases theo vai trò).**
6. **Xử lý Từ chối (FAQ 4 câu)** đánh thẳng vào nỗi nghi ngại: {{main_objection}}.
7. **Final CTA Banner** ngắn gọn, dứt khoát + **Checklist Tự Kiểm Định** (không từ sáo rỗng, giữ đúng word budget Hero, rõ CTA).`,
  },
  {
    id: 'social-thread-viral-hook',
    title: 'Chuyển Tài Liệu Kỹ Thuật Thành Chuỗi Bài Chia Sẻ Sắc Bén',
    summary:
      'Biến kiến thức khô khan thành chuỗi 6–8 bài ngắn gọn (Facebook / X / LinkedIn) có mở đầu dừng ngón tay lướt, ví dụ thực chiến và không hô khẩu hiệu.',
    category: 'Writing & Content',
    model: 'GPT',
    difficulty: 'Starter',
    framework: 'Hook-Insight-Proof',
    author: 'Thu Trang',
    authorRole: 'Tech Creator',
    tags: ['social-media', 'thread', 'storytelling', 'humanizer'],
    votes: 183,
    copies: 615,
    createdAt: '2026-12-03',
    variables: [
      {
        key: 'raw_insight',
        label: 'Ý tưởng hoặc bài học thực tế muốn chia sẻ',
        placeholder: 'Dán ghi chú kỹ thuật, kinh nghiệm vừa làm dự án hoặc số liệu mới khám phá...',
        defaultValue: 'Khi dịch 274 tệp Skill AI sang tiếng Việt, nếu dùng AI viết lại toàn bộ file Python sẽ làm gãy code; dùng AST + tokenize chỉ thay comment và docstring mới giữ nguyên 100% logic chạy thật.',
      },
      {
        key: 'platform',
        label: 'Nền tảng đăng',
        placeholder: 'VD: Facebook cộng đồng Tech / LinkedIn / X Thread',
        defaultValue: 'Bài chia sẻ chuyên môn trên Facebook & LinkedIn (giọng thẳng thắn, không mùi AI)',
      },
    ],
    content: `Bạn là Biên tập viên cộng đồng công nghệ, tuân thủ kỷ luật khử mùi AI (Humanizer).

Chất liệu gốc: {{raw_insight}}
Nền tảng: {{platform}}

Hãy viết **2 phương án hoàn chỉnh** (Phương án 1: Kể chuyện bài học từ lỗi thật; Phương án 2: Phân tích kỹ thuật cô đọng từng bước):
- **3 dòng đầu (Scroll-stopper):** Mở bằng một nghịch lý, con số thật hoặc lỗi đắt giá — tuyệt đối cấm hỏi sáo rỗng kiểu "Bạn có biết AI đang thay đổi thế giới?".
- **Thân bài:** Câu ngắn, tách đoạn thoáng mắt trên điện thoại, có so sánh Trước vs. Sau cụ thể.
- **Kết bài:** Chia sẻ 1 takeaway dùng được ngay + lời mời thảo luận tự nhiên (không xin like gượng gạo).`,
  },

  // ==================== RESEARCH & DATA (3) ====================
  {
    id: 'chain-of-density-distiller',
    title: 'Chain of Density — Nén Báo Cáo Dài Giữ 100% Thực Thể & Số Liệu',
    summary:
      'Kỹ thuật tóm tắt 3 vòng tăng dần mật độ thông tin: nén văn bản dài hàng chục trang xuống dưới 180 từ nhưng giữ trọn mọi số liệu, tên riêng và quyết định.',
    category: 'Research & Data',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Chain of Density',
    author: 'Đức Thịnh',
    authorRole: 'Principal Analyst',
    tags: ['chain-of-density', 'summarization', 'synthesis', 'research'],
    votes: 247,
    copies: 810,
    createdAt: '2026-12-05',
    variables: [
      {
        key: 'source_document',
        label: 'Tài liệu hoặc báo cáo cần nén thông tin',
        placeholder: 'Dán văn bản báo cáo, bài báo hoặc biên bản dài vào đây...',
        defaultValue: 'Báo cáo nội bộ quý 4 cho thấy chi phí API tăng 42% do gọi mô hình lớn cho tác vụ phân loại đơn giản; khi định tuyến 65% tác vụ nhẹ sang mô hình nhỏ có schema JSON chặt, chi phí giảm 54% và độ trễ p95 giảm từ 3.2s xuống 1.1s mà độ chính xác vẫn đạt 97.4%.',
      },
      {
        key: 'word_limit',
        label: 'Giới hạn độ dài bản cuối',
        placeholder: 'VD: Tối đa 140 từ',
        defaultValue: 'Tối đa 120 từ tiếng Việt',
      },
    ],
    content: `Bạn là Principal Research & Intelligence Analyst áp dụng kỹ thuật **Chain of Density (CoD)** qua 3 vòng tinh lọc mật độ thông tin.

### Dữ liệu & Giới hạn Đầu vào
- Giới hạn độ dài cố định cho mọi vòng: {{word_limit}}
- Văn bản nguồn cần nén:
"""
{{source_document}}
"""

### Giao thức Xử lý Tài liệu Thô / Lộn xộn
Nếu văn bản nguồn được copy chắp vá từ nhiều đoạn, dính lỗi chính tả OCR hoặc chưa nêu rõ mục đích đọc, hãy tự chuẩn hóa mạch sự kiện chính và giữ trọn toàn bộ tên riêng, ngày tháng và số liệu gốc mà không hỏi lại.

### Ràng buộc Chống Mất Dữ kiện & Bịa đặt
1. **Không được tự bịa hay suy diễn thêm số liệu, tỷ lệ % hoặc kết luận** không có trong văn bản nguồn.
2. Ở Vòng 2 và Vòng 3, bắt buộc nén câu chữ đệm để nhét thêm thực thể thực chất thay vì cắt bớt số liệu quan trọng hoặc vượt quá {{word_limit}}.

### Đầu ra 3 Vòng + Bảng Đối chiếu Thực thể
- **Vòng 1 (Khung cốt lõi <= {{word_limit}}):** Giữ các ý chính.
- **Vòng 2 (Nạp thực thể & số liệu <= {{word_limit}}):** Bổ sung 3–5 thực thể/con số định lượng còn thiếu từ bản gốc.
- **Vòng 3 (Bản mật độ tối đa chuẩn điều hành <= {{word_limit}}):** Tỷ lệ thông tin/từ cao nhất mà vẫn đọc trôi chảy tự nhiên.
- **Bảng Khóa Thực thể & Kiểm chứng (Self-Verify):** Liệt kê mọi con số/tên riêng trong Vòng 3 đối chiếu 1:1 với bản gốc + xác nhận số từ <= {{word_limit}}.`,
  },
  {
    id: 'llm-as-a-judge-eval',
    title: 'LLM-as-a-Judge — Xây Dựng Rubric Chấm Điểm & Bộ Test Eval Tự Động',
    summary:
      'Thiết kế hệ thống giám khảo chấm điểm đầu ra AI theo thang 1–5 có tiêu chí neo cứng (Anchor Rubrics), phát hiện thiên vị và xuất JSON đánh giá.',
    category: 'Research & Data',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'LLM-as-a-Judge',
    author: 'Kiên Cường',
    authorRole: 'AI Evaluation Lead',
    tags: ['evals', 'llm-as-a-judge', 'rubric', 'quality'],
    votes: 231,
    copies: 720,
    createdAt: '2026-12-04',
    variables: [
      {
        key: 'ai_task',
        label: 'Nhiệm vụ của hệ thống AI cần chấm điểm',
        placeholder: 'VD: Trả lời câu hỏi chăm sóc khách hàng dựa trên tài liệu chính sách hoàn tiền',
        defaultValue: 'Hệ thống dịch tài liệu kỹ thuật & mã nguồn sang tiếng Việt tự nhiên mà không làm hỏng cấu trúc',
      },
      {
        key: 'failure_modes',
        label: 'Các lỗi hay gặp cần bắt',
        placeholder: 'VD: Bịa thông tin ngoài tài liệu, sót bảng biểu, văn phong gượng gạo',
        defaultValue: 'Dịch sót ý / tóm tắt bớt, làm vỡ code block hoặc dấu ngoặc, dịch sai thuật ngữ chuyên ngành',
      },
    ],
    content: `Bạn là AI Evaluation Architect thiết kế **LLM-as-a-Judge Eval Suite**.

Hệ thống cần đánh giá: {{ai_task}}
Các lỗi nguy hiểm cần phát hiện: {{failure_modes}}

Hãy xây dựng đầy đủ:
1. **Rubric chấm điểm 4 tiêu chí (thang 1–5):** Mỗi tiêu chí phải mô tả cụ thể thế nào là điểm 1 (hỏng), điểm 3 (đạt mức tối thiểu) và điểm 5 (xuất sắc) — không viết tiêu chí cảm tính.
2. **System Prompt cho Giám khảo (Judge Prompt):** Bắt buộc xuất giải thích từng bước trong \`reason\` TRƯỚC KHI chốt \`score\` (giảm nhiễu chấm bừa), kèm cơ chế chống Position Bias và Verbosity Bias.
3. **JSON Output Schema** chuẩn để chạy pipeline CI tự động.
4. **5 test case bẫy (Adversarial Eval Cases)** để kiểm định chính giám khảo có bắt trúng lỗi hay không.`,
  },
  {
    id: 'excel-financial-model-auditor',
    title: 'Thiết Kế & Kiểm Toán Mô Hình Tài Chính Excel (.XLSX Động 100%)',
    summary:
      'Dựng cấu trúc bảng tính tài chính 3 tab (Assumptions / Model / Dashboard KPI) dùng 100% công thức động, kiểm tra cân bằng và không bao giờ hardcode số.',
    category: 'Research & Data',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'FAST Financial Modeling',
    author: 'Hoài Nam',
    authorRole: 'Financial Modeling Lead',
    tags: ['excel', 'xlsx', 'financial-model', 'kpi', 'audit'],
    votes: 199,
    copies: 650,
    createdAt: '2026-12-05',
    variables: [
      {
        key: 'business_type',
        label: 'Mô hình kinh doanh cần lập bảng tính',
        placeholder: 'VD: Dự án SaaS B2B hoặc chuỗi 3 cửa hàng bán lẻ trong 12 tháng',
        defaultValue: 'Sản phẩm SaaS thu phí tháng (Free / Pro / Team) dự phóng 12 tháng đầu',
      },
      {
        key: 'key_drivers',
        label: 'Các biến giả định đầu vào chính',
        placeholder: 'VD: Traffic/tháng, tỷ lệ chuyển đổi, churn tháng, chi phí server & nhân sự',
        defaultValue: 'Lượng người dùng mới/tháng, tỷ lệ nâng cấp Pro 4%, Churn 5%/tháng, chi phí API & nhân sự cố định',
      },
    ],
    content: `Áp dụng chuẩn **FAST Financial Modeling** (Flexible, Appropriate, Structured, Transparent) kết hợp quy chuẩn **Excel XLSX Pro**.

Mô hình: {{business_type}}
Biến đầu vào: {{key_drivers}}

Hãy thiết kế chi tiết:
1. **Kiến trúc 3 Sheet tách biệt:** \`01_Assumptions\` (mọi ô nhập tay tô chữ xanh dương), \`02_Monthly_Model\` (100% công thức tham chiếu động, cấm gõ số chết vào công thức), \`03_Executive_Summary\` (KPI + bảng độ nhạy 2 chiều).
2. **Bảng Công thức Excel chuẩn xác từng dòng** (SUMIFS, XLOOKUP/INDEX-MATCH, IFERROR) để chỉ cần dán vào Excel là chạy.
3. **Dòng Kiểm Tra Chéo (Error Check Row):** Công thức tự động báo động nếu tổng không khớp hoặc phát sinh \`#REF!\` / \`#DIV/0!\`.
4. **3 biểu đồ điều hành** nên vẽ trên Sheet tổng hợp để nhìn ngay điểm hòa vốn và Runway.`,
  },

  // ==================== AI AGENTS & AUTOMATION (2) ====================
  {
    id: 'n8n-webhook-automation-spec',
    title: 'Thiết Kế Workflow Tự Động Hóa Webhook / n8n / Make Chịu Lỗi Cao',
    summary:
      'Chuyển quy trình thủ công lặp lại thành luồng tự động hóa bền vững có xác thực chữ ký webhook, chống trùng lặp idempotency, retry backoff và cảnh báo lỗi.',
    category: 'AI Agents & Automation',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'Idempotent Automation',
    author: 'Tuấn Kiệt',
    authorRole: 'Automation Architect',
    tags: ['automation', 'n8n', 'webhook', 'workflow', 'idempotency'],
    votes: 218,
    copies: 730,
    createdAt: '2026-12-04',
    variables: [
      {
        key: 'trigger_and_flow',
        label: 'Sự kiện kích hoạt & Chuỗi xử lý mong muốn',
        placeholder: 'VD: Khi có form đăng ký mới -> làm giàu dữ liệu -> tóm tắt bằng AI -> tạo thẻ CRM & báo Slack',
        defaultValue: 'Khi có đơn hàng hoặc ticket mới -> phân loại mức độ ưu tiên bằng AI -> đẩy vào Notion/CRM và nhắn Slack đúng người phụ trách',
      },
      {
        key: 'external_apps',
        label: 'Các dịch vụ kết nối',
        placeholder: 'VD: Webhook, Gemini API, Google Sheets, Notion, Slack',
        defaultValue: 'Webhook HTTP, Gemini/Claude JSON Mode, PostgreSQL/Sheets và Slack',
      },
    ],
    content: `Bạn là Automation Systems Engineer thiết kế luồng tự động hóa không bao giờ chạy trùng hay im lặng nuốt lỗi.

Quy trình: {{trigger_and_flow}}
Hệ thống kết nối: {{external_apps}}

Xuất bản đặc tả triển khai gồm:
1. **Sơ đồ từng Node (Step-by-step Pipeline):** Trigger → Signature Verification → Deduplication Check → AI Structured Extraction → Action Nodes → Dead-Letter Alert.
2. **Bảo vệ chống chạy lặp (Idempotency):** Cách tạo khóa duy nhất từ payload để webhook gửi lại 2 lần không tạo 2 bản ghi.
3. **Chiến lược Error Handling & Retry:** Exponential backoff khi API ngoài trả 429/503 và mẫu tin nhắn cảnh báo Slack khi lỗi vĩnh viễn.
4. **Payload JSON mẫu** truyền qua từng bước để kiểm thử nhanh trong 2 phút.`,
  },
  {
    id: 'council-of-experts-debate',
    title: 'Hội Đồng Chuyên Gia 4 Góc Nhìn (Multi-Persona Council)',
    summary:
      'Đặt 4 chuyên gia đối lập (Kiến trúc sư thực dụng, Hacker phòng thủ, Giám đốc Sản phẩm, CFO) cùng tranh luận trực diện 1 quyết định lớn rồi chốt phán quyết.',
    category: 'AI Agents & Automation',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Multi-Persona Council',
    author: 'Anh Quân',
    authorRole: 'Decision Strategist',
    tags: ['council', 'decision-making', 'red-team-benign', 'strategy'],
    votes: 295,
    copies: 970,
    createdAt: '2026-12-05',
    variables: [
      {
        key: 'big_decision',
        label: 'Quyết định quan trọng cần hội đồng phản biện',
        placeholder: 'VD: Có nên tự build hệ thống thanh toán & billing riêng hay dùng Stripe/Paddle?',
        defaultValue: 'Có nên tách sản phẩm hiện tại thành kiến trúc Microservices hay giữ Modular Monolith thêm 18 tháng?',
      },
      {
        key: 'current_stage',
        label: 'Bối cảnh hiện tại của bạn',
        placeholder: 'VD: Team 4 kỹ sư, 2.000 người dùng trả phí, sắp gọi vốn vòng sau',
        defaultValue: 'Team 5 kỹ sư, đang tăng trưởng 20%/tháng, cần ưu tiên tốc độ ra tính năng mới',
      },
    ],
    content: `Triệu tập **Hội đồng 4 Chuyên gia Phản biện Độc lập** cho quyết định:
- Quyết định: {{big_decision}}
- Bối cảnh: {{current_stage}}

Mỗi chuyên gia bắt buộc nêu quan điểm sắc bén, **phản bác thẳng** điểm mù của các góc nhìn còn lại (không xuề xòa đồng ý cho qua):
1. **Pragmatic Principal Engineer:** Góc độ tốc độ triển khai, nợ kỹ thuật và chi phí bảo trì.
2. **Product & Customer Advocate:** Tác động trực tiếp đến tốc độ giao giá trị cho người dùng cuối.
3. **CFO / Unit Economics Lead:** Rủi ro dòng tiền, chi phí ẩn và ROI trong 6–12 tháng.
4. **Security & Reliability Skeptic:** Giả định nào dễ sập nhất khi tải tăng 10 lần hoặc gặp sự cố?

Cuối cùng, **Chủ tọa Hội đồng** tổng hợp bảng điểm đồng thuận vs. bất đồng và chốt **1 quyết định dứt khoát kèm 3 việc làm ngay tuần này**.`,
  },

  // ==================== OFFICE & SLIDES (3) ====================
  {
    id: 'strict-pdf-json-extractor',
    title: 'Trích Xuất Bảng Biểu & Dữ Liệu PDF Sang JSON Nghiêm Ngặt',
    summary:
      'Bóc tách hóa đơn, hợp đồng, báo cáo tài chính hoặc bảng thông số từ PDF thành JSON khớp 100% schema, giữ nguyên số liệu và đánh dấu rõ trường thiếu.',
    category: 'Office & Slides',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Schema-Locked Extraction',
    author: 'Phương Linh',
    authorRole: 'Document AI Engineer',
    tags: ['pdf-extract', 'json-schema', 'ocr', 'documents'],
    votes: 207,
    copies: 710,
    createdAt: '2026-12-05',
    variables: [
      {
        key: 'doc_type',
        label: 'Loại tài liệu PDF cần bóc tách',
        placeholder: 'VD: Hợp đồng cung cấp dịch vụ hoặc Báo cáo tài chính quý',
        defaultValue: 'Hợp đồng dịch vụ kỹ thuật kèm bảng phụ lục hạng mục và tiến độ thanh toán',
      },
      {
        key: 'raw_text',
        label: 'Nội dung text trích ra từ PDF',
        placeholder: 'Dán văn bản thô từ PDF vào đây...',
        defaultValue: 'Hợp đồng số 2026/HD-09 ngày 01/12/2026 giữa Công ty Alpha và Studio Beta. Tổng giá trị: 180.000.000 VND (chưa VAT). Đợt 1: 40% khi ký; Đợt 2: 60% sau nghiệm thu 7 ngày làm việc.',
      },
    ],
    content: `Bạn là Document Extraction Engine tuân thủ kỷ luật **Zero-Hallucination Schema Extraction**.

Loại tài liệu: {{doc_type}}
Văn bản đầu vào:
"""
{{raw_text}}
"""

Quy tắc bắt buộc:
1. Chỉ trích xuất thông tin có mặt rõ ràng trong văn bản nguồn. Nếu thiếu trường nào, bắt buộc điền \`null\` và liệt kê vào mảng \`missing_fields\` — **tuyệt đối không tự suy đoán hay điền thay**.
2. Chuẩn hóa ngày tháng về \`YYYY-MM-DD\`, số tiền về dạng số nguyên kèm đơn vị tiền tệ tách riêng (\`currency\`).
3. Xuất duy nhất **1 khối JSON hợp lệ** gồm: \`document_meta\`, \`parties\`, \`financial_terms\`, \`line_items[]\`, \`obligations_and_deadlines[]\`, và \`missing_fields[]\`.`,
  },
  {
    id: 'sop-runbook-builder',
    title: 'Chuẩn Hóa Quy Trình Vận Hành (SOP & Runbook) Chống Nhầm Lẫn',
    summary:
      'Biến hướng dẫn miệng rời rạc thành tài liệu SOP từng bước có điều kiện tiên quyết, lệnh copy-paste, tiêu chí kiểm tra xong và xử lý sự cố thường gặp.',
    category: 'Office & Slides',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'SOP + Troubleshooting',
    author: 'Minh Quân',
    authorRole: 'Operations Lead',
    tags: ['sop', 'runbook', 'operations', 'documentation'],
    votes: 165,
    copies: 560,
    createdAt: '2026-12-02',
    variables: [
      {
        key: 'process_name',
        label: 'Tên quy trình cần chuẩn hóa SOP',
        placeholder: 'VD: Quy trình phát hành bản cập nhật mới lên production thứ 5 hằng tuần',
        defaultValue: 'Quy trình tiếp nhận nhân viên kỹ thuật mới & cấp quyền truy cập công cụ ngày đầu tiên',
      },
      {
        key: 'owner_role',
        label: 'Người thực hiện chính',
        placeholder: 'VD: Tech Lead hoặc nhân sự mới tự chạy theo hướng dẫn',
        defaultValue: 'Nhân viên mới tự thực hiện theo checklist dưới sự hỗ trợ của Tech Lead',
      },
    ],
    content: `Bạn là Operations Architect chuyên viết tài liệu **SOP & Runbook** dễ làm theo ngay cả khi đang áp lực.

Quy trình: {{process_name}}
Người thực hiện: {{owner_role}}

Xuất tài liệu SOP chuẩn 6 phần:
1. **Mục tiêu & Thời gian hoàn thành dự kiến.**
2. **Điều kiện tiên quyết (Pre-flight Checklist):** Quyền truy cập, công cụ, tài khoản phải có trước khi bắt đầu.
3. **Các bước thực thi tuần tự (Step 1..N):** Mỗi bước đều có *Hành động cụ thể* + *Dấu hiệu xác nhận bước này đã thành công (Expected Output)*.
4. **Cảnh báo điểm dễ sai (Common Pitfalls)** và cách hoàn tác nhanh.
5. **Bảng xử lý sự cố (If X happens -> Do Y).**
6. **Cổng nghiệm thu cuối cùng (Definition of Done).**`,
  },
  {
    id: 'quarterly-okr-alignment',
    title: 'Thiết Lập Hệ Thống OKR Quý Gắn Kết Kinh Doanh & Kỹ Thuật',
    summary:
      'Chuyển mục tiêu mơ hồ thành bộ Objectives truyền cảm hứng + Key Results đo lường định lượng (Outcome chứ không phải Output) và sáng kiến kiểm chứng.',
    category: 'Office & Slides',
    model: 'GPT',
    difficulty: 'Starter',
    framework: 'Outcome OKRs',
    author: 'Ngọc Hân',
    authorRole: 'Product Ops Lead',
    tags: ['okr', 'management', 'kpi', 'planning'],
    votes: 158,
    copies: 515,
    createdAt: '2026-12-01',
    variables: [
      {
        key: 'team_focus',
        label: 'Trọng tâm của team trong quý tới',
        placeholder: 'VD: Nâng độ ổn định sản phẩm và tăng tỷ lệ người dùng quay lại tuần 2',
        defaultValue: 'Team Sản phẩm & Kỹ thuật (8 người) tập trung tăng kích hoạt người dùng mới và giảm lỗi production',
      },
    ],
    content: `Bạn là Chief of Staff chuyên thiết lập hệ thống **Outcome-based OKRs** gắn kết trực diện Kinh doanh và Kỹ thuật.

### Ngữ cảnh Quý tới
- Trọng tâm đội ngũ:
"""
{{team_focus}}
"""

### Giao thức Xử lý Mục tiêu Mơ hồ / Sơ sài
Nếu đầu vào chỉ là một câu vắn tắt hoặc sai chính tả, hãy tự tách thành 3 trụ cột cân bằng (Giá trị Người dùng / Độ ổn định Hệ thống / Hiệu suất Giao hàng), thiết lập tối đa 3 giả định rõ ràng ở đầu và xuất ngay bộ OKR hoàn chỉnh.

### Ràng buộc Cốt lõi (Outcome ≠ Output)
1. **Cấm biến Key Result thành danh sách việc cần làm** (kiểu "Ra mắt tính năng Y") — mỗi KR phải đo sự thay đổi hành vi/chỉ số hệ thống (tăng tỷ lệ từ A% lên B%, giảm p99 từ C xuống D).
2. **Không tự bịa số baseline thật của đội ngũ** — điền khung \`[BASELINE THỰC TẾ]\` ở chỗ chưa có số đo.

### Đầu ra Hoàn chỉnh (3 Objectives × 3–4 Key Results)
- Mỗi Key Result trình bày dạng bảng/thẻ gồm: *Baseline* | *Target (ngưỡng 70% khả thi)* | *Nguồn dữ liệu đo* | *2 Sáng kiến thử nghiệm tháng đầu*.
- **Cổng Tự Kiểm Định (Self-Check):** Xác nhận 100% KR là Outcome đo được, có chủ sở hữu dữ liệu đo và không bị quá tải nguồn lực.`,
  },

  // ==================== LEARNING & CAREER (3) ====================
  {
    id: 'academic-peer-review-critic',
    title: 'Phản Biện Bài Báo Khoa Học Chuẩn Hội Nghị (Peer-Review Critic)',
    summary:
      'Đọc bài nghiên cứu dưới con mắt phản biện viên (Reviewer #2): soi lỗ hổng thực nghiệm, thiếu baseline, thiên vị dữ liệu và cơ hội phát triển ý tưởng mới.',
    category: 'Learning & Career',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Academic Peer Review',
    author: 'Đức Thịnh',
    authorRole: 'Research Reviewer',
    tags: ['academic-paper', 'peer-review', 'research', 'critique'],
    votes: 219,
    copies: 685,
    createdAt: '2026-12-05',
    variables: [
      {
        key: 'paper_abstract',
        label: 'Tóm tắt / Nội dung chính bài báo khoa học',
        placeholder: 'Dán Abstract, phương pháp và kết quả chính của bài báo vào đây...',
        defaultValue: 'Bài báo đề xuất cơ chế nén KV-cache động giúp tăng thông lượng suy luận LLM lên 2.1x trên ngữ cảnh 32K token, thử nghiệm trên Llama-3-8B với tập LongBench.',
      },
    ],
    content: `<role>
Bạn là Senior Conference Peer Reviewer (NeurIPS / ICLR / ACL) thực hiện **Đánh giá Học thuật Chiều sâu**.
</role>

<context>
- Tóm tắt / nội dung bài báo đầu vào:
"""
{{paper_abstract}}
"""
</context>

<input_normalization>
Nếu đầu vào chỉ là đoạn abstract ngắn, bị cắt cụt bảng số liệu hoặc dính lỗi OCR, hãy tự nhận diện bài toán nghiên cứu, chuẩn hóa các giả định phương pháp (gắn nhãn \`[CẦN ĐỐI CHIẾU FULL PAPER]\` cho chi tiết thực nghiệm chưa thấy) và lập báo cáo phản biện hoàn chỉnh ngay.
</input_normalization>

<constraints>
1. **Cấm bịa kết quả thực nghiệm, baseline hoặc độ lệch chuẩn** không có trong đoạn văn bản nguồn.
2. Mọi phê bình phải công bằng, mang tính xây dựng và chỉ thẳng phương pháp kiểm chứng (ablation / baseline / statistical significance).
</constraints>

<output_format>
1. **Tóm tắt Trung thực (1 đoạn):** Bài toán, giả thuyết lõi và đóng góp thực chất.
2. **Điểm Mạnh (Strengths)** & **Lỗ hổng Thực nghiệm / Threats to Validity.**
3. **4 Câu hỏi Chất vấn Tác giả (Rebuttal Questions)** kèm điều kiện nâng điểm chấp nhận bài.
4. **2 Hướng Nghiên cứu Kế tiếp** khai thác từ giới hạn hiện tại + **Checklist Tự Kiểm Định** không suy diễn ngoài văn bản nguồn.
</output_format>`,
  },
  {
    id: 'xyz-impact-cv-rewriter',
    title: 'Nâng Cấp CV Kỹ Sư Theo Công Thức Google XYZ (Đo Bằng Tác Động)',
    summary:
      'Biến các gạch đầu dòng liệt kê đầu việc nhàm chán thành thành tích định lượng chuẩn Google XYZ: Đạt được [X], đo bằng [Y], thông qua hành động [Z].',
    category: 'Learning & Career',
    model: 'GPT',
    difficulty: 'Starter',
    framework: 'Google XYZ Formula',
    author: 'Hoàng Việt',
    authorRole: 'Engineering Manager',
    tags: ['career', 'cv', 'resume', 'xyz-formula'],
    votes: 242,
    copies: 870,
    createdAt: '2026-12-04',
    variables: [
      {
        key: 'raw_bullet',
        label: 'Mô tả công việc hiện tại trong CV của bạn',
        placeholder: 'VD: Phụ trách làm frontend React và tối ưu API backend cho trang bán hàng',
        defaultValue: 'Tham gia phát triển giao diện React cho hệ thống quản lý kho và sửa lỗi truy vấn SQL chậm.',
      },
      {
        key: 'target_role',
        label: 'Vị trí đang ứng tuyển',
        placeholder: 'VD: Senior Full-Stack Engineer',
        defaultValue: 'Senior Frontend / Full-Stack Engineer tại công ty sản phẩm công nghệ',
      },
    ],
    content: `# Role
Bạn là Engineering Hiring Manager đã duyệt hơn 2.000 hồ sơ kỹ sư phần mềm.

# Context
- Vị trí đang ứng tuyển: {{target_role}}
- Dòng CV thô hiện tại:
"""
{{raw_bullet}}
"""

# Input Normalization
Nếu người dùng chỉ viết vài chữ cộc lốc, thiếu số liệu hoặc sai chính tả, hãy tự nhận diện phạm vi kỹ thuật hợp lý cho vị trí {{target_role}} và viết lại ngay theo công thức Google XYZ mà không hỏi lại vòng vo.

# Constraints
1. **Tuyệt đối không tự bịa số liệu % hay tiền tệ giả** vào CV — bắt buộc gắn khung \`[Điền số % / ms thật của bạn]\` để ứng viên tự điền con số trung thực khi phỏng vấn.
2. Cấm giữ nguyên các động từ thụ động ("Tham gia", "Hỗ trợ", "Chịu trách nhiệm").

# Output Format
1. **3 Phiên bản Google XYZ ("Accomplished [X] as measured by [Y], by doing [Z]")** sẵn sàng dán vào CV.
2. **Bảng 5 Động từ Hành động Mạnh** phù hợp nhất cho {{target_role}}.
3. **2 Câu hỏi Phỏng vấn Xoáy sâu** xoay quanh dòng thành tích mới + **Checklist Tự Kiểm Định** tính trung thực trước khi gửi CV.`,
  },
  {
    id: '30-day-skill-mastery-plan',
    title: 'Lộ Trình Học Siêu Tốc 30 Ngày Theo Dự Án Thật (Ultralearning)',
    summary:
      'Xây dựng kế hoạch 4 tuần học một kỹ năng kỹ thuật mới theo nguyên tắc Ultralearning: 20% lý thuyết lõi, 80% build dự án thật và kiểm chứng hằng tuần.',
    category: 'Learning & Career',
    model: 'Gemini',
    difficulty: 'Starter',
    framework: 'Ultralearning 80/20',
    author: 'Thảo Vy',
    authorRole: 'Technical Educator',
    tags: ['learning', 'ultralearning', 'roadmap', 'projects'],
    votes: 191,
    copies: 660,
    createdAt: '2026-12-03',
    variables: [
      {
        key: 'target_skill',
        label: 'Kỹ năng bạn muốn làm chủ trong 30 ngày',
        placeholder: 'VD: WebGL + GLSL Shaders hoặc Rust Backend API',
        defaultValue: 'Three.js + Custom GLSL Shaders trong React TypeScript',
      },
      {
        key: 'daily_time',
        label: 'Thời gian cam kết mỗi ngày',
        placeholder: 'VD: 90 phút mỗi tối',
        defaultValue: '60–90 phút mỗi ngày trong 30 ngày',
      },
    ],
    content: `Đóng vai Huấn luyện viên học tập theo phương pháp **Ultralearning (Scott Young)**.

Kỹ năng mục tiêu: {{target_skill}}
Quỹ thời gian: {{daily_time}}

Thiết kế lộ trình **30 ngày thực chiến** (cấm kiểu đọc tài liệu suông suốt 2 tuần đầu):
1. **Bản đồ 80/20:** Chỉ ra đúng 20% khái niệm nền tảng tạo ra 80% năng lực làm việc thật (và những thứ nâng cao nên tạm gác qua).
2. **4 Dự án mini tăng dần độ khó (mỗi tuần 1 sản phẩm deploy được):** Tuần 1 (Hello World chạy thật), Tuần 2 (Tương tác dữ liệu/người dùng), Tuần 3 (Tối ưu hiệu năng/edge case), Tuần 4 (Sản phẩm hoàn chỉnh đưa vào portfolio).
3. **Lịch chi tiết hằng tuần** khớp với quỹ thời gian {{daily_time}} và bài kiểm tra tự nghiệm thu cuối mỗi Chủ nhật.`,
  },
];
