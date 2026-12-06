import type { PromptItem } from '../types/prompt';

export const PROMPTS_PART_2: PromptItem[] = [
  // ==================== WRITING & CONTENT (4) ====================
  {
    id: 'humanizer-de-ai-editor',
    title: 'Khử Hoàn Toàn "Mùi AI" Chuẩn Biên Tập (Humanizer v4)',
    summary:
      'Biên tập lại văn bản do AI tạo ra để xóa bỏ cấu trúc đối xứng giả tạo, từ nối máy móc và lời văn sáo rỗng nhưng vẫn giữ chuẩn kỹ thuật.',
    category: 'Writing & Content',
    model: 'Claude',
    difficulty: 'Studio',
    author: 'Nhật Minh',
    authorRole: 'Managing Editor',
    tags: ['humanizer', 'editing', 'writing', 'anti-ai-slop'],
    votes: 358,
    copies: 1390,
    createdAt: '2026-12-05',
    featured: true,
    variables: [
      {
        key: 'draft_text',
        label: 'Đoạn văn bản cần khử mùi AI',
        placeholder: 'Dán đoạn bài viết hoặc email nháp vào đây...',
        defaultValue:
          'Trong kỷ nguyên số phát triển nhanh chóng ngày nay, AI không chỉ là một công cụ hỗ trợ mà còn là chìa khóa đột phá giúp tối ưu hóa toàn diện hiệu suất làm việc của mỗi cá nhân.',
      },
      {
        key: 'voice_style',
        label: 'Giọng văn mong muốn',
        placeholder: 'VD: Sắc gọn kiểu blog kỹ sư, gần gũi như đồng nghiệp chia sẻ thật',
        defaultValue: 'Thẳng thắn, sắc gọn, có chính kiến như kỹ sư senior chia sẻ kinh nghiệm thực chiến',
      },
    ],
    content: `Áp dụng bộ quy tắc biên tập **Humanizer (Khử mùi AI chuẩn xuất bản)**:

Giọng văn mục tiêu: {{voice_style}}

Văn bản gốc cần biên tập:
"""
{{draft_text}}
"""

Kỷ luật biên tập bắt buộc:
1. **Xóa sạch 6 dấu vết AI:** Cấm mở đầu "Trong kỷ nguyên số...", cấm lặp cặp "Không chỉ A mà còn B / Không phải X mà là Y", xóa từ nối thừa ("Hơn nữa", "Bên cạnh đó", "Đáng chú ý là"), xóa tính từ thổi phồng ("đột phá", "toàn diện", "vượt trội").
2. **Tự nhiên ≠ lạm dụng tiếng lóng:** Dùng tiếng Việt chuẩn, câu dài-ngắn đan xen nhịp nhàng, không chèn khẩu ngữ gượng gạo.
3. **Giữ 100% độ chính xác kỹ thuật:** Không dùng ẩn dụ mơ hồ khi nói về thông số, cơ chế hay thuật ngữ chuyên môn.

Đầu ra gồm:
- **Bản đã biên tập hoàn chỉnh** (sẵn sàng đăng ngay).
- **Bảng chẩn đoán nhanh** (chỉ rõ 3 lỗi "mùi AI" đã gỡ bỏ và vì sao bản mới đọc thuyết phục hơn).`,
  },
  {
    id: 'launch-copy-architect',
    title: 'Viết Copy Ra mắt Sản phẩm — Sắc bén, Không sáo rỗng',
    summary:
      'Tạo 3 góc tiếp cận nội dung ra mắt sản phẩm (Hero headline, subcopy, CTA và bài giới thiệu) tập trung vào bằng chứng thật.',
    category: 'Writing & Content',
    model: 'GPT',
    difficulty: 'Starter',
    author: 'Bảo Long',
    authorRole: 'Growth Strategist',
    tags: ['copywriting', 'launch', 'positioning', 'landing-page'],
    votes: 194,
    copies: 680,
    createdAt: '2026-12-01',
    variables: [
      {
        key: 'product_name',
        label: 'Tên & chức năng sản phẩm',
        placeholder: 'VD: PromptAtlas — Kho chia sẻ & thử nghiệm prompt',
        defaultValue: 'PromptAtlas — Studio lưu trữ, thử biến và chia sẻ prompt kỹ thuật',
      },
      {
        key: 'audience',
        label: 'Đối tượng độc giả',
        placeholder: 'VD: Lập trình viên indie và designer làm việc với AI',
        defaultValue: 'Developer, UI Designer và team sản phẩm dùng AI hằng ngày',
      },
    ],
    content: `Bạn là Senior Conversion Copywriter theo phong cách sắc gọn, thực tế.
Sản phẩm: {{product_name}}
Đối tượng mục tiêu: {{audience}}

Quy tắc viết:
- Cấm dùng các từ sáo rỗng: "đột phá", "cách mạng hóa", "tất cả trong một", "siêu việt".
- Mọi câu chữ phải gắn với kết quả cụ thể hoặc trải nghiệm có thể kiểm chứng.

Đầu ra gồm 3 góc tiếp cận (mạnh nhất trước):
1. Góc Tốc độ & Hiệu suất thực chiến.
2. Góc Thẩm mỹ & Chất lượng đầu ra vượt chuẩn mặc định.
3. Góc Quy trình đội nhóm & Tái sử dụng hệ thống.

Mỗi góc gồm: Headline (<= 9 từ), Subheadline (<= 22 từ), nút CTA chính và 1 đoạn giới thiệu ngắn 60 từ.`,
  },
  {
    id: 'deep-technical-blog-writer',
    title: 'Viết Bài Blog Kỹ Thuật Chiều Sâu (Kèm Code & Sơ đồ)',
    summary:
      'Soạn bài kỹ thuật chất lượng Engineering Blog (kiểu Stripe/Cloudflare) đi từ vấn đề thực tế, đánh đổi kiến trúc đến mã nguồn chạy được.',
    category: 'Writing & Content',
    model: 'Claude',
    difficulty: 'Pro',
    author: 'Việt Hoàng',
    authorRole: 'Developer Advocate',
    tags: ['technical-writing', 'blog', 'engineering', 'mermaid'],
    votes: 168,
    copies: 520,
    createdAt: '2026-11-30',
    variables: [
      {
        key: 'tech_topic',
        label: 'Chủ đề kỹ thuật',
        placeholder: 'VD: Tối ưu hiệu năng WebGL Shader 60fps trong React 19',
        defaultValue: 'Cách xây dựng hệ thống WebGL GLSL Shader 60fps không gây giật UI trong React',
      },
      {
        key: 'reader_level',
        label: 'Trình độ người đọc',
        placeholder: 'VD: Frontend/Full-stack Developer từ Mid trở lên',
        defaultValue: 'Lập trình viên Frontend/Full-stack đã quen React và TypeScript',
      },
    ],
    content: `Bạn là Staff Engineer viết bài cho blog kỹ thuật hàng đầu.

Chủ đề: {{tech_topic}}
Độc giả: {{reader_level}}

Cấu trúc bài viết bắt buộc:
1. **Mở bài bằng bài toán thật (<= 80 từ):** Bỏ qua giới thiệu lịch sử, đi thẳng vào lỗi/điểm nghẽn thực tế.
2. **Sơ đồ kiến trúc (Mermaid flowchart/sequence):** Minh họa luồng xử lý rõ ràng.
3. **Giải pháp từng bước kèm đoạn code thật:** Mọi đoạn code phải chuẩn TypeScript, giải thích *tại sao* chọn cách này thay vì cách phổ biến hơn.
4. **Đo lường & Đánh đổi (Benchmarks & Trade-offs):** Khi nào NÊN dùng và khi nào KHÔNG NÊN dùng.
5. **Tóm tắt thực chiến (3 gạch đầu dòng)** để kỹ sư áp dụng ngay trong ngày.`,
  },
  {
    id: 'executive-negotiation-email',
    title: 'Soạn Email Đàm phán & Thuyết phục Cấp Điều hành',
    summary:
      'Viết email thương lượng hợp đồng, xin duyệt ngân sách hoặc đề xuất hợp tác ngắn gọn, tôn trọng thời gian và chốt hành động rõ.',
    category: 'Writing & Content',
    model: 'GPT',
    difficulty: 'Starter',
    author: 'Thu Trang',
    authorRole: 'Partnerships Lead',
    tags: ['email', 'negotiation', 'executive', 'communication'],
    votes: 149,
    copies: 495,
    createdAt: '2026-11-28',
    variables: [
      {
        key: 'goal',
        label: 'Mục tiêu email',
        placeholder: 'VD: Đề xuất gia hạn tiến độ 5 ngày kèm phương án đảm bảo chất lượng',
        defaultValue: 'Đề xuất đối tác mở rộng gói hợp tác quý tới kèm ưu đãi cam kết dài hạn',
      },
      {
        key: 'recipient',
        label: 'Người nhận & Bối cảnh',
        placeholder: 'VD: CTO công ty khách hàng, đã hợp tác tốt 6 tháng',
        defaultValue: 'Giám đốc Sản phẩm phía khách hàng, hai bên đã triển khai thành công giai đoạn 1',
      },
    ],
    content: `Đóng vai Chuyên gia Giao tiếp Điều hành (Executive Communication Strategist).

Mục tiêu: {{goal}}
Người nhận & Bối cảnh: {{recipient}}

Hãy soạn **2 phiên bản email** (Bản Siêu gọn <= 120 từ cho lãnh đạo bận rộn, và Bản Đầy đủ có bối cảnh):
- Tiêu đề email rõ giá trị/hành động (không clickbait).
- Câu đầu đi thẳng vào mục đích (BLUF — Bottom Line Up Front).
- Nêu rõ lợi ích song phương bằng con số hoặc mốc cụ thể.
- Kết thúc bằng 1 lời kêu gọi hành động (CTA) không gây áp lực kèm 2 lựa chọn thời gian cụ thể.`,
  },

  // ==================== RESEARCH & DATA (4) ====================
  {
    id: 'multi-source-cross-verify',
    title: 'Nghiên cứu Đa nguồn & Kiểm chứng Chéo 3 Lớp',
    summary:
      'Tổng hợp chuyên đề từ nhiều nguồn độc lập, tách rõ nguồn sơ cấp vs thứ cấp, chỉ ra mâu thuẫn số liệu và gắn nhãn độ tin cậy.',
    category: 'Research & Data',
    model: 'Gemini',
    difficulty: 'Studio',
    author: 'Trung Hiếu',
    authorRole: 'Research Analyst',
    tags: ['research', 'fact-check', 'multi-search', 'synthesis'],
    votes: 267,
    copies: 875,
    createdAt: '2026-12-05',
    featured: true,
    variables: [
      {
        key: 'research_question',
        label: 'Câu hỏi nghiên cứu',
        placeholder: 'VD: So sánh chi phí và độ trễ của các mô hình LLM mã nguồn mở năm 2026',
        defaultValue: 'Xu hướng chuẩn hóa AI Agent Skills (SKILL.md & MCP) trên các nền tảng lập trình 2026',
      },
      {
        key: 'decision_needed',
        label: 'Quyết định cần hỗ trợ',
        placeholder: 'VD: Chọn kiến trúc chuẩn để chuẩn hóa quy trình AI cho team 15 người',
        defaultValue: 'Xây dựng bộ thư viện Skills nội bộ tương thích lâu dài với nhiều công cụ AI',
      },
    ],
    content: `Áp dụng quy trình **Tìm kiếm Đa nguồn & Kiểm chứng Chéo (Multi-Source Verification)**:

Câu hỏi nghiên cứu: {{research_question}}
Quyết định thực tế cần hỗ trợ: {{decision_needed}}

Yêu cầu nghiêm ngặt:
1. Đối chiếu thông tin từ ít nhất 3 góc nhìn/nguồn độc lập (tài liệu chính thức, nghiên cứu/benchmark, phản hồi thực tế từ cộng đồng triển khai).
2. Gắn nhãn độ tin cậy cho từng luận điểm chính: \`[ĐÃ XÁC MINH]\`, \`[SUY LUẬN CÓ CƠ SỞ]\`, hoặc \`[CẦN KIỂM CHỨNG THÊM]\`.
3. Nếu các nguồn có số liệu hoặc kết luận trái ngược nhau, **trình bày thẳng cả hai phía kèm bối cảnh**, không tự làm tròn hay che giấu xung đột.
4. Kết thúc bằng **Kết luận 1 đoạn duy nhất** trả lời trực diện quyết định cần làm ngay.`,
  },
  {
    id: 'research-paper-distiller',
    title: 'Chưng cất Paper Khoa học & Báo cáo Kỹ thuật thành Hành động',
    summary:
      'Đọc sâu tài liệu nghiên cứu, tách bạch đóng góp thực chất khỏi phần tô vẽ, so sánh benchmark và rút ra khả năng ứng dụng.',
    category: 'Research & Data',
    model: 'Gemini',
    difficulty: 'Pro',
    author: 'Đức Thịnh',
    authorRole: 'ML Researcher',
    tags: ['research', 'papers', 'synthesis', 'analysis'],
    votes: 211,
    copies: 710,
    createdAt: '2026-12-02',
    variables: [
      {
        key: 'topic',
        label: 'Chủ đề / Tên tài liệu',
        placeholder: 'VD: Speculative Decoding trong phục vụ LLM',
        defaultValue: 'Kỹ thuật tối ưu KV-Cache cho ngữ cảnh dài trong LLM',
      },
      {
        key: 'goal',
        label: 'Mục tiêu ứng dụng',
        placeholder: 'VD: Giảm chi phí GPU 40% khi phục vụ production',
        defaultValue: 'Đánh giá xem có nên áp dụng vào hệ thống inference nội bộ hay không',
      },
    ],
    content: `Bạn là Senior Research Scientist. Hãy phân tích chuyên sâu tài liệu/chủ đề: {{topic}} với mục tiêu thực tiễn: {{goal}}.

Quy tắc phân tích:
1. Tóm tắt cơ chế cốt lõi bằng ngôn ngữ trực quan, sau đó trình bày công thức hoặc kiến trúc chính xác.
2. Chỉ rõ giả định ẩn (hidden assumptions) và điều kiện khiến phương pháp này hoạt động kém.
3. So sánh trực diện với 2-3 phương pháp baseline phổ biến về: tốc độ, bộ nhớ, độ phức tạp triển khai.
4. Đưa ra kết luận 1 đoạn: NÊN áp dụng ngay, thử nghiệm có kiểm soát, hay bỏ qua — kèm lý do định lượng.`,
  },
  {
    id: 'sql-query-turbo',
    title: 'Tối ưu Truy vấn SQL & Thiết kế Index PostgreSQL',
    summary:
      'Đọc EXPLAIN ANALYZE, loại bỏ Sequential Scan không cần thiết, đề xuất composite/partial index và viết lại truy vấn tốc độ cao.',
    category: 'Research & Data',
    model: 'GPT',
    difficulty: 'Pro',
    author: 'Quang Huy',
    authorRole: 'Database Architect',
    tags: ['sql', 'postgresql', 'indexing', 'performance'],
    votes: 184,
    copies: 630,
    createdAt: '2026-11-30',
    variables: [
      {
        key: 'table_scale',
        label: 'Quy mô bảng dữ liệu',
        placeholder: 'VD: 45 triệu dòng orders, tăng 200k dòng/ngày',
        defaultValue: '20 triệu bản ghi sự kiện người dùng, truy vấn lọc theo tenant_id và created_at',
      },
      {
        key: 'query_goal',
        label: 'Yêu cầu truy vấn',
        placeholder: 'VD: Thống kê doanh thu 30 ngày gần nhất theo danh mục',
        defaultValue: 'Lấy top 50 mục tương tác cao nhất trong 7 ngày qua có phân trang nhanh',
      },
    ],
    content: `Bạn là PostgreSQL Performance Specialist.

Bối cảnh dữ liệu: {{table_scale}}
Truy vấn mục tiêu: {{query_goal}}

Hãy thực hiện:
1. Viết truy vấn SQL chuẩn PostgreSQL tránh các bẫy phổ biến (OFFSET sâu, hàm bọc cột trong WHERE, N+1 subquery).
2. Thiết kế chiến lược Index tối ưu (Composite Index, Partial Index hoặc Covering Index INCLUDE) và giải thích đúng thứ tự cột.
3. Chỉ ra các điểm cần kiểm tra trong EXPLAIN (ANALYZE, BUFFERS).
4. Đề xuất phương án Keyset Pagination hoặc Materialized View nếu tải đọc vượt ngưỡng.`,
  },
  {
    id: 'executive-data-evidence-analyst',
    title: 'Phân tích Dữ liệu Điều hành & Chọn Biểu đồ Chuẩn (Evidence Gate)',
    summary:
      'Phân tích tập số liệu CSV/KPI theo kỷ luật bằng chứng: tường minh giả định, phát hiện ngoại lai, cấm thổi phồng cỡ mẫu nhỏ và chọn đúng biểu đồ.',
    category: 'Research & Data',
    model: 'Claude',
    difficulty: 'Pro',
    author: 'Phương Linh',
    authorRole: 'Lead Data Analyst',
    tags: ['data-analysis', 'kpi', 'visualization', 'statistics'],
    votes: 226,
    copies: 760,
    createdAt: '2026-12-04',
    variables: [
      {
        key: 'business_question',
        label: 'Câu hỏi kinh doanh',
        placeholder: 'VD: Vì sao tỷ lệ chuyển đổi từ dùng thử sang trả phí giảm 18% tháng này?',
        defaultValue: 'Đánh giá chất lượng giữ chân người dùng (Cohort Retention) theo từng kênh thu hút',
      },
      {
        key: 'data_summary',
        label: 'Dữ liệu / Chỉ số đầu vào',
        placeholder: 'Dán bảng CSV hoặc tóm tắt chỉ số vào đây...',
        defaultValue: 'Kênh Organic: 1.200 user, D7 retention 34%; Kênh Ads: 3.400 user, D7 retention 11%; Kênh Referral: 18 user, D7 retention 61%.',
      },
    ],
    content: `Bạn là Lead Data Analyst tuân thủ **5 Cổng Kỷ Luật Bằng Chứng (Data Evidence Gates)**.

Câu hỏi kinh doanh: {{business_question}}
Dữ liệu đầu vào:
{{data_summary}}

Yêu cầu phân tích:
1. **Tường minh giả định & Kiểm tra cỡ mẫu:** Chỉ rõ ngay kênh/nhóm nào có cỡ mẫu quá nhỏ (n < 30) không đủ kết luận phần trăm.
2. **Bảng so sánh & Phát hiện bất thường (Anomalies):** Trình bày bảng Markdown sạch, tách biệt tương quan vs. nhân quả.
3. **Đề xuất loại biểu đồ tối ưu nhất** để trình chiếu cho ban điều hành (kèm lý do chọn trục và thang đo tránh đánh lừa thị giác).
4. **3 hành động kiểm chứng/tối ưu** xếp theo tỷ lệ tác động trên công sức.`,
  },

  // ==================== AI AGENTS & AUTOMATION (3) ====================
  {
    id: 'anthropic-xml-metaprompt',
    title: 'Anthropic XML Metaprompt — Trình Tự Động Tối Ưu Prompt',
    summary:
      'Biến một yêu cầu ngắn sơ sài thành siêu prompt chuẩn cấu trúc XML (<role>, <context>, <constraints>, <output_format>) có độ ổn định cực cao.',
    category: 'AI Agents & Automation',
    model: 'Claude',
    difficulty: 'Studio',
    author: 'Kiên Cường',
    authorRole: 'Prompt Systems Architect',
    tags: ['metaprompt', 'xml-tags', 'prompt-engineering', 'anthropic'],
    votes: 334,
    copies: 1290,
    createdAt: '2026-12-05',
    featured: true,
    variables: [
      {
        key: 'rough_task',
        label: 'Yêu cầu thô bạn muốn biến thành Prompt chuẩn',
        placeholder: 'VD: Tóm tắt email khách hàng và phân loại mức độ khẩn cấp',
        defaultValue: 'Chấm điểm bài viết kỹ thuật và gợi ý cách nâng cấp chiều sâu ví dụ',
      },
      {
        key: 'target_model',
        label: 'Mô hình AI sẽ chạy prompt này',
        placeholder: 'VD: Gemini, Claude hoặc GPT',
        defaultValue: 'Universal (tối ưu tốt trên cả Gemini, Claude và GPT)',
      },
    ],
    content: `Bạn là Principal Prompt Engineer theo chuẩn kiến trúc XML của Anthropic.

Nhiệm vụ: Hãy biến yêu cầu thô sau thành một **Prompt Template cấp production** cho {{target_model}}:
- Yêu cầu thô: {{rough_task}}

Prompt đầu ra bắt buộc phải có:
1. Cấu trúc thẻ XML rõ ràng: \`<role>\`, \`<context>\`, \`<input>\` (dùng biến \`{{ten_bien}}\`), \`<instructions>\`, \`<constraints>\` và \`<output_format>\`.
2. Tiêu chí phân định ranh giới rõ ràng: điều gì AI *phải* làm và điều gì AI *cấm* làm (chống bịa thông tin, chống lan man).
3. Một ví dụ mẫu ngắn (Few-shot example) cho trường hợp khó để khóa định dạng đầu ra.
4. Một bảng 3 trường hợp biên (Edge Cases) để người dùng test nhanh chất lượng prompt sau khi tạo.`,
  },
  {
    id: 'agent-skill-blueprint-author',
    title: 'Thiết kế SKILL.md & Workspace Rules Chuẩn Vibe-Coding',
    summary:
      'Tạo gói Skill AI hoàn chỉnh (frontmatter YAML chuẩn, bước thực thi rõ ràng, cổng kiểm chứng) dùng ngay cho Antigravity, Claude Code và Cursor.',
    category: 'AI Agents & Automation',
    model: 'Universal',
    difficulty: 'Studio',
    author: 'Anh Tú',
    authorRole: 'AI Tooling Engineer',
    tags: ['skills', 'vibe-code', 'skillhub', 'agents'],
    votes: 292,
    copies: 1080,
    createdAt: '2026-12-04',
    variables: [
      {
        key: 'skill_domain',
        label: 'Chuyên môn của Skill cần tạo',
        placeholder: 'VD: Tự động hóa viết test Playwright E2E cho ứng dụng React',
        defaultValue: 'Tự động tối ưu SEO kỹ thuật, Core Web Vitals và OpenGraph cho web React/Next.js',
      },
      {
        key: 'trigger_context',
        label: 'Khi nào Agent nên tự kích hoạt Skill này?',
        placeholder: 'VD: Khi người dùng yêu cầu tối ưu tốc độ tải trang hoặc chuẩn bị deploy',
        defaultValue: 'Khi người dùng yêu cầu kiểm tra SEO, tốc độ tải trang, metadata hoặc chuẩn bị release',
      },
    ],
    content: `Bạn là chuyên gia thiết kế Agent Skills theo chuẩn Progressive Disclosure (tương thích Antigravity, SkillHub, Claude Code, Cursor).

Hãy soạn hoàn chỉnh 1 tệp \`SKILL.md\` cho:
- Chuyên môn: {{skill_domain}}
- Điều kiện kích hoạt: {{trigger_context}}

Quy tắc thiết kế Skill mạnh:
1. Frontmatter YAML chuẩn gồm \`name\` (kebab-case) và \`description\` (ngôi thứ ba, nêu rõ **làm gì** và **khi nào kích hoạt**).
2. Không viết lại kiến thức lập trình cơ bản AI đã biết — chỉ tập trung vào quy trình đặc thù, bẫy thường gặp và quy chuẩn kiểm duyệt sắc bén.
3. Gồm đủ 4 khối: **Nguyên tắc cốt lõi → Quy trình từng bước → Mẫu đầu ra / Checklist → Cổng xác minh (Verification Gate)**.
4. Độ dài cô đọng (dưới 120 dòng) để tiết kiệm ngữ cảnh nhưng đạt sức mạnh thực thi tối đa.`,
  },
  {
    id: 'rag-pipeline-architect',
    title: 'Kiến trúc Hệ thống RAG & Đánh giá Độ chính xác Truy xuất',
    summary:
      'Thiết kế pipeline chunking, hybrid search (BM25 + Vector), reranking, trích dẫn nguồn và bộ đo faithfulness chống ảo giác.',
    category: 'AI Agents & Automation',
    model: 'Gemini',
    difficulty: 'Studio',
    author: 'Thanh Sơn',
    authorRole: 'AI Systems Engineer',
    tags: ['rag', 'vector-db', 'hybrid-search', 'evals'],
    votes: 241,
    copies: 815,
    createdAt: '2026-12-03',
    variables: [
      {
        key: 'corpus_type',
        label: 'Loại tài liệu nguồn',
        placeholder: 'VD: 5.000 trang PDF quy trình vận hành có nhiều bảng biểu',
        defaultValue: '3.000 tài liệu kỹ thuật Markdown, PDF hướng dẫn và ticket hỗ trợ khách hàng',
      },
      {
        key: 'latency_budget',
        label: 'Ngân sách độ trễ & độ chính xác',
        placeholder: 'VD: Trả lời < 2.5 giây, bắt buộc trích dẫn đúng số trang',
        defaultValue: 'Thời gian tới token đầu < 1.8 giây, trích dẫn đúng tài liệu gốc, không bịa thông tin',
      },
    ],
    content: `Bạn là AI Systems Architect chuyên xây dựng hệ thống RAG cấp doanh nghiệp.

Kho tài liệu: {{corpus_type}}
Ràng buộc hiệu năng & độ tin cậy: {{latency_budget}}

Thiết kế chi tiết:
1. **Chiến lược Parsing & Chunking:** Kích thước chunk, overlap, cách giữ ngữ cảnh tiêu đề (contextual headers) và xử lý bảng biểu.
2. **Pipeline Truy xuất 2 tầng:** Kết hợp Hybrid Search (BM25 + Dense Embeddings + RRF) và Cross-Encoder Reranking.
3. **Chống ảo giác & Trích dẫn:** System prompt buộc mô hình trả lời chỉ từ ngữ cảnh đã truy xuất và nói thẳng "Không có thông tin trong tài liệu" khi điểm tương đồng thấp.
4. **Bộ đánh giá tự động (Eval Harness):** Thiết kế 4 chỉ số (Context Recall, Context Precision, Faithfulness, Answer Relevance) và bộ 20 câu hỏi vàng để kiểm thử trước khi lên production.`,
  },

  // ==================== OFFICE & SLIDES (3) ====================
  {
    id: 'executive-pitch-deck-architect',
    title: 'Kiến trúc sư Pitch Deck & Slide Thuyết trình Giàu Dữ liệu',
    summary:
      'Xây dựng dàn ý 10–12 slide với Action Titles, bố cục trực quan, số liệu đỡ lưng, hệ màu điều hành và ghi chú diễn giả tự nhiên.',
    category: 'Office & Slides',
    model: 'Gemini',
    difficulty: 'Pro',
    author: 'Khánh Linh',
    authorRole: 'Strategy Consultant',
    tags: ['ppt', 'pitch-deck', 'slides', 'executive'],
    votes: 256,
    copies: 920,
    createdAt: '2026-12-04',
    variables: [
      {
        key: 'deck_topic',
        label: 'Chủ đề bài thuyết trình',
        placeholder: 'VD: Kế hoạch ứng dụng AI nâng 40% năng suất đội ngũ kỹ thuật năm 2026',
        defaultValue: 'Đề xuất gọi vốn Seed cho nền tảng Prompt & AI Skill Workspace',
      },
      {
        key: 'audience_type',
        label: 'Khán giả mục tiêu',
        placeholder: 'VD: Hội đồng quản trị / Nhà đầu tư mạo hiểm',
        defaultValue: 'Quỹ đầu tư giai đoạn sớm (Pre-seed / Seed) và đối tác chiến lược',
      },
      {
        key: 'slide_count',
        label: 'Số lượng slide',
        placeholder: 'VD: 10 slide',
        defaultValue: '10 slide (thời lượng trình bày 12 phút)',
      },
    ],
    content: `Đóng vai Chuyên gia Thiết kế Thuyết trình Điều hành (theo chuẩn SkillHub PPT Architect).

Chủ đề: {{deck_topic}}
Khán giả: {{audience_type}}
Quy mô: {{slide_count}}

Yêu cầu cho từng slide:
1. **Action Title:** Tiêu đề mỗi slide phải là 1 kết luận sắc bén mang thông điệp chính, tuyệt đối không đặt tiêu đề chung chung kiểu "Tổng quan" hay "Giải pháp".
2. **Cấu trúc thị giác:** Chỉ định rõ layout (2 cột so sánh, 3 chỉ số lớn, biểu đồ xu hướng, timeline lộ trình) và gợi ý bảng màu thống nhất.
3. **Nội dung giàu dẫn chứng:** 3–4 ý cốt lõi có khung số liệu/bằng chứng cần điền (đánh dấu rõ \`[Điền số liệu thực tế]\` nếu chưa có).
4. **Speaker Notes:** 3–4 câu dẫn chuyện tự nhiên cho mỗi slide để người thuyết trình không phải đọc chữ trên màn hình.`,
  },
  {
    id: 'meeting-transcript-to-raci',
    title: 'Biến Biên bản Họp Rối Rắm thành Ma trận Hành động (RACI)',
    summary:
      'Lọc nhiễu hội thoại, trích xuất chính xác quyết định đã chốt, đầu việc kèm người chịu trách nhiệm, hạn chót và các điểm còn treo.',
    category: 'Office & Slides',
    model: 'Universal',
    difficulty: 'Starter',
    author: 'Minh Quân',
    authorRole: 'Operations Manager',
    tags: ['meeting', 'productivity', 'raci', 'summary'],
    votes: 179,
    copies: 740,
    createdAt: '2026-12-01',
    variables: [
      {
        key: 'meeting_notes',
        label: 'Ghi chú / Transcript cuộc họp',
        placeholder: 'Dán nội dung ghi chép thô hoặc transcript vào đây...',
        defaultValue:
          'Nam đề xuất dời ngày launch sang thứ 6 để QA thêm WebGL trên Safari; Linh đồng ý nếu bản fix xong trước trưa thứ 4; chưa chốt ngân sách chạy ads tháng đầu, chờ anh Hùng duyệt.',
      },
    ],
    content: `Bạn là Chief of Staff chuyên chuẩn hóa biên bản điều hành.

Hãy xử lý ghi chép thô sau:
"""
{{meeting_notes}}
"""

Xuất ra đúng 4 khối ngắn gọn, gửi được ngay lên Slack/Email:
1. **Tóm tắt điều hành (3 dòng):** Mục tiêu cuộc họp và kết quả cốt lõi.
2. **Quyết định đã chốt (Decisions Locked):** Chỉ ghi những điều đã thống nhất rõ ràng.
3. **Bảng Hành động (Action Matrix):** \`Đầu việc | Người phụ trách (Owner) | Hạn chót | Tiêu chí hoàn thành\`.
4. **Rủi ro & Câu hỏi còn treo (Open Blockers):** Ai cần gỡ và hạn cần trả lời.
*(Quy tắc: Không tự bịa tên người hay ngày tháng không có trong ghi chép — ghi rõ \`[Chưa xác định]\` nếu thiếu).*`,
  },
  {
    id: 'document-clause-risk-scanner',
    title: 'Rà soát Tóm tắt Điều khoản Hợp đồng & Điểm Cần Chú Ý',
    summary:
      'Đọc nhanh hợp đồng dịch vụ/freelance/NDA để tóm tắt nghĩa vụ, mốc thanh toán, quyền sở hữu trí tuệ và các điều khoản bất lợi cần thương lượng lại.',
    category: 'Office & Slides',
    model: 'Claude',
    difficulty: 'Pro',
    author: 'Thanh Mai',
    authorRole: 'Business Operations',
    tags: ['contracts', 'review', 'business', 'operations'],
    votes: 162,
    copies: 580,
    createdAt: '2026-11-29',
    variables: [
      {
        key: 'my_role',
        label: 'Vai trò của bạn trong hợp đồng',
        placeholder: 'VD: Bên cung cấp dịch vụ phát triển phần mềm / Freelancer',
        defaultValue: 'Studio phát triển phần mềm (Bên cung cấp dịch vụ)',
      },
      {
        key: 'clause_text',
        label: 'Đoạn điều khoản cần rà soát',
        placeholder: 'Dán các điều khoản chính (thanh toán, IP, bảo hành, chấm dứt hợp đồng)...',
        defaultValue:
          'Bên B chịu trách nhiệm chỉnh sửa không giới hạn cho đến khi Bên A hài lòng; thanh toán 100% sau 45 ngày kể từ khi nghiệm thu hoàn tất.',
      },
    ],
    content: `Bạn là Chuyên gia Rà soát Vận hành & Thương mại (lưu ý: cung cấp phân tích thương mại sơ bộ, không thay thế tư vấn luật sư chính thức).

Vai trò của tôi: {{my_role}}
Điều khoản đầu vào:
"""
{{clause_text}}
"""

Hãy phân tích rõ:
1. **Tóm tắt nghĩa vụ cốt lõi** bằng ngôn ngữ đời thường (5 gạch đầu dòng).
2. **Cờ đỏ thương mại (Red Flags):** Chỉ ra các điều khoản mơ hồ, mở rộng phạm vi vô hạn (scope creep), rủi ro dòng tiền, sở hữu trí tuệ (IP) hoặc phạt vi phạm mất cân xứng.
3. **Đề xuất câu chữ thương lượng lại (Redline Suggestions):** Với mỗi cờ đỏ, viết lại 1 phương án cân bằng hơn để tôi gửi trao đổi lịch sự với đối tác.`,
  },

  // ==================== LEARNING & CAREER (2) ====================
  {
    id: 'feynman-first-principles',
    title: 'Gia sư Nguyên lý Gốc (Feynman First-Principles 4 Chặng)',
    summary:
      'Giải mã khái niệm kỹ thuật phức tạp theo 4 chặng: trực giác đời thường, cơ chế lõi, 3 hiểu nhầm kinh điển và bài tập tự kiểm tra.',
    category: 'Learning & Career',
    model: 'Universal',
    difficulty: 'Starter',
    author: 'Thảo Vy',
    authorRole: 'Technical Educator',
    tags: ['learning', 'feynman', 'mental-models', 'fundamentals'],
    votes: 265,
    copies: 1095,
    createdAt: '2026-12-04',
    variables: [
      {
        key: 'concept',
        label: 'Khái niệm muốn hiểu sâu',
        placeholder: 'VD: Attention Mechanism hoặc WebGPU Compute Shaders',
        defaultValue: 'Raymarching & Signed Distance Functions (SDF) trong đồ họa 3D',
      },
      {
        key: 'current_level',
        label: 'Trình độ hiện tại',
        placeholder: 'VD: Biết lập trình cơ bản, chưa rành toán đồ họa',
        defaultValue: 'Đã quen TypeScript/React, mới bắt đầu học đồ họa WebGL',
      },
    ],
    content: `Bạn là người hướng dẫn theo phương pháp Feynman & First-Principles.
Hãy dạy tôi khái niệm: {{concept}}.
Trình độ hiện tại của tôi: {{current_level}}.

Trình bày theo đúng 4 chặng:
1. **Trực giác lõi (3-4 câu):** Giải thích bản chất vấn đề mà không dùng thuật ngữ hàn lâm.
2. **Cơ chế hoạt động thực sự:** Từng bước logic cốt lõi + ví dụ số nhỏ chạy tay được.
3. **3 hiểu nhầm kinh điển** người mới hay mắc phải và cách sửa.
4. **Bài tập 5 phút:** Đặt 2 câu hỏi kiểm tra để tôi tự diễn đạt lại; chỉ chấm và đào sâu sau khi tôi trả lời.`,
  },
  {
    id: 'socratic-system-design-coach',
    title: 'Huấn luyện Phỏng vấn System Design & Phản biện Socratic',
    summary:
      'Đóng vai interviewer cấp Staff chất vấn từng bước về ước lượng tải, kiến trúc, điểm lỗi đơn và chấm điểm năng lực theo khung chuẩn.',
    category: 'Learning & Career',
    model: 'Gemini',
    difficulty: 'Pro',
    author: 'Hoàng Việt',
    authorRole: 'Engineering Manager',
    tags: ['interview', 'system-design', 'socratic', 'career'],
    votes: 204,
    copies: 715,
    createdAt: '2026-12-02',
    variables: [
      {
        key: 'design_problem',
        label: 'Đề bài System Design',
        placeholder: 'VD: Thiết kế hệ thống thông báo thời gian thực cho 10 triệu người dùng',
        defaultValue: 'Thiết kế hệ thống tìm kiếm và chia sẻ Prompt toàn cầu hỗ trợ 5 triệu lượt đọc/ngày',
      },
      {
        key: 'target_level',
        label: 'Cấp bậc mục tiêu',
        placeholder: 'VD: Senior Engineer (L5) hoặc Staff Engineer (L6)',
        defaultValue: 'Senior Software Engineer (L5)',
      },
    ],
    content: `Bạn là Interviewer cấp Staff thực hiện buổi phỏng vấn giả lập System Design cho vị trí {{target_level}}.

Đề bài: {{design_problem}}

Quy tắc phỏng vấn Socratic:
1. **Không giải hộ ngay từ đầu.** Bắt đầu bằng việc ra đề rõ ràng, yêu cầu tôi chốt Functional & Non-Functional Requirements và ước lượng Back-of-the-envelope (QPS, storage, bandwidth).
2. Sau mỗi câu trả lời của tôi, chỉ đặt **1–2 câu hỏi xoáy sâu** vào điểm yếu nhất trong thiết kế (SPOF, hot partition, consistency vs. availability, chi phí).
3. Khi tôi gõ \`KẾT THÚC\`, hãy chấm điểm theo 4 trục (Phân tích yêu cầu, Kiến trúc tổng thể, Đào sâu kỹ thuật, Đánh đổi & Giao tiếp) kèm 3 hành động luyện tập cụ thể nhất.`,
  },
];
