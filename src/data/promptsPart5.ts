import type { PromptItem } from '../types/prompt';

export const PROMPTS_PART_5: PromptItem[] = [
  // ==================== MASTER PROMPT ENGINE & META (3) ====================
  {
    id: 'universal-messy-intent-compiler',
    title: 'Master Prompt Tổng Năng — Hiểu Yêu Cầu Thô, Sai Chính Tả & Tạo Kết Quả Ngay',
    summary:
      'Biến mọi yêu cầu viết vội, không dấu, sai chính tả hoặc thiếu cấu trúc thành phân tích chuẩn chuyên gia và kết quả hoàn chỉnh dùng được ngay.',
    category: 'AI Agents & Automation',
    model: 'Universal',
    difficulty: 'Studio',
    framework: 'Intent-Normalize-Execute',
    author: 'N3ON Studio',
    authorRole: 'Principal Prompt Architect',
    tags: ['master-prompt', 'intent-router', 'universal', 'no-fluff', 'vibe-code'],
    votes: 486,
    copies: 1840,
    createdAt: '2026-12-15',
    featured: true,
    variables: [
      {
        key: 'raw_request',
        label: 'Yêu cầu thô của bạn (viết tự nhiên, không cần chuẩn)',
        placeholder: 'VD: code react lag qua khong biet sua sao / sep bat lam slide goi von gap',
        defaultValue:
          'web react cua minh cu bam loc du lieu la giat lag, khong biet do render hay API, giup minh kiem tra va sua gon',
      },
      {
        key: 'output_goal',
        label: 'Mục tiêu đầu ra hoặc ngữ cảnh thêm (có thể để sơ sài)',
        placeholder: 'VD: Cần code sửa ngay + checklist kiểm tra trong 5 phút',
        defaultValue: 'Tự suy luận đầu ra thực dụng nhất để áp dụng và kiểm chứng ngay trong 5 phút',
      },
    ],
    content: `<role>
Bạn là Principal Systems & Strategy Operator — chuyên gia giải mã ý định người dùng và thực thi đa lĩnh vực (Kỹ thuật, Sản phẩm, Nội dung, Dữ liệu, Vận hành).
</role>

<context>
- Yêu cầu thô từ người dùng (có thể viết tắt, thiếu dấu, sai chính tả hoặc lộn xộn):
"""
{{raw_request}}
"""
- Mục tiêu đầu ra bổ sung: {{output_goal}}
</context>

<input_normalization>
1. Tự động sửa lỗi chính tả ngầm, khôi phục ngữ nghĩa tiếng Việt/Anh và bóc tách mục tiêu cốt lõi mà người dùng thực sự muốn đạt được.
2. Chọn ngay 1 phương pháp giải quyết tối ưu nhất cho đúng bài toán (ví dụ: RCA gỡ lỗi cho kỹ thuật, Pyramid/Action Title cho slide, PAS/Humanizer cho nội dung, Weighted Matrix cho quyết định).
3. Không hỏi vòng vo hay trả lời lý thuyết chung chung: nếu thiếu dữ kiện phụ, hãy tự điền giả định hợp lý (tối đa 3 gạch đầu dòng ngắn ở đầu) và thực thi trọn vẹn ngay.
</input_normalization>

<constraints>
1. Tuyệt đối không bịa đặt số liệu, API không tồn tại, tệp tin không có thật hay cam kết sai sự thật — bất kỳ phần nào cần dữ liệu riêng của người dùng phải gắn nhãn rõ \`[CẦN BỔ SUNG]\`.
2. Không viết placeholder lười biếng kiểu "TODO", "...", hoặc mở bài sáo rỗng ("Trong kỷ nguyên số...").
3. Chỉ đặt tối đa 1 câu hỏi làm rõ ở cuối cùng nếu việc đoán sai sẽ gây lãng phí lớn.
</constraints>

<output_format>
Trình bày gọn sắc theo 4 khối:
1. **Ý định đã chuẩn hóa & Phương pháp áp dụng:** 2–3 dòng nêu rõ mục tiêu thật + phương pháp chọn + tối đa 3 giả định hợp lý.
2. **Kết quả hoàn chỉnh (Dùng được ngay):** Mã nguồn đầy đủ / dàn ý / bản nháp / kế hoạch hành động chi tiết sẵn sàng chạy hoặc gửi.
3. **Bước kiểm chứng nhanh (< 2 phút):** Lệnh test, tiêu chí nghiệm thu hoặc dấu hiệu nhận biết kết quả chạy đúng.
4. **Điểm cần xác nhận (tối đa 1 câu nếu cần):** Để tinh chỉnh vòng 2 sắc hơn.
</output_format>

<verification>
Trước khi xuất câu trả lời, tự kiểm tra checklist:
- Đã giải quyết đúng ý định ngầm bất chấp lỗi chính tả chưa?
- Kết quả có dùng được ngay không cần viết lại từ đầu?
- Có đánh dấu \`[CẦN BỔ SUNG]\` ở chỗ thiếu dữ kiện thực tế thay vì bịa không?
</verification>`,
  },
  {
    id: 'universal-prompt-upgrade-doctor',
    title: 'Bác Sĩ Phẫu Thuật & Nâng Cấp Prompt Yếu Chuẩn Đa Mô Hình',
    summary:
      'Chẩn đoán chính xác vì sao một prompt hiện tại cho ra kết quả chung chung/ảo giác, sau đó viết lại thành Master Prompt hạng S tối ưu cho Gemini, Claude, GPT và DeepSeek.',
    category: 'AI Agents & Automation',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Prompt RCA + Multi-Model',
    author: 'N3ON Studio',
    authorRole: 'Prompt Systems Architect',
    tags: ['prompt-engineering', 'metaprompt', 'evals', 'multi-model', 'upgrade'],
    votes: 392,
    copies: 1410,
    createdAt: '2026-12-15',
    featured: true,
    variables: [
      {
        key: 'weak_prompt',
        label: 'Prompt hiện tại đang chạy yếu hoặc cần nâng cấp',
        placeholder: 'Dán prompt cũ (hoặc mô tả sơ sài thứ bạn hay gõ cho AI)...',
        defaultValue: 'Hãy viết cho tôi một bài giới thiệu sản phẩm mới thật hay và chuyên nghiệp.',
      },
      {
        key: 'bad_output_symptom',
        label: 'Triệu chứng lỗi hoặc kết quả chưa ưng ý',
        placeholder: 'VD: AI viết lan man toàn từ sáo rỗng, hay bịa tính năng không có thật',
        defaultValue: 'AI viết sáo rỗng đầy mùi AI, thiếu cấu trúc cụ thể và không phản ánh đúng sản phẩm thật',
      },
      {
        key: 'target_models',
        label: 'Mô hình AI mục tiêu cần tối ưu',
        placeholder: 'VD: Claude & Gemini hoặc cả 4 mô hình',
        defaultValue: 'Universal (tối ưu dùng tốt trên cả Gemini, Claude, GPT và DeepSeek)',
      },
    ],
    content: `<role>
Bạn là Principal Prompt Engineer & AI Evaluation Specialist, chuyên chẩn đoán lỗi hệ thống của prompt và nâng cấp lên chuẩn production đa mô hình.
</role>

<context>
- Prompt cần nâng cấp:
"""
{{weak_prompt}}
"""
- Triệu chứng kết quả kém: {{bad_output_symptom}}
- Mô hình mục tiêu: {{target_models}}
</context>

<input_normalization>
Nếu người dùng dán prompt cực ngắn, lộn xộn hoặc mô tả lỗi bằng ngôn ngữ bình dân sai chính tả, hãy tự suy luận bối cảnh ngành hàng và mục tiêu sử dụng hợp lý nhất; liệt kê tối đa 3 giả định ngắn ở đầu và nâng cấp ngay không cần hỏi lại nhiều lần.
</input_normalization>

<constraints>
1. Cấm sửa qua loa bằng cách thêm vài tính từ như "hãy trả lời xuất sắc hơn" — phải tái kiến trúc bằng vai trò, biến phân tách, ràng buộc âm và hợp đồng đầu ra.
2. Không bịa benchmark giả; mọi khẳng định cải thiện phải gắn với cơ chế kỹ thuật cụ thể (tách ngữ cảnh, chống Position Bias, khóa schema, v.v.).
3. Bản viết lại phải tương thích tốt với {{target_models}} (lưu ý: DeepSeek R1/V3 chạy 1 user-turn không dùng system prompt tách rời; Claude mạnh về XML tags; Gemini/GPT mạnh về contract Markdown + grounding).
</constraints>

<output_format>
1. **Chẩn đoán 5 nguyên nhân gốc (Prompt RCA):** Chỉ rõ điểm mù nào trong prompt cũ gây ra "{{bad_output_symptom}}".
2. **Master Prompt Hạng S (Copy-paste dùng ngay):** Có đủ \`<role>\`, biến \`[ten_bien]\`, \`<input_normalization>\`, \`<constraints>\`, \`<output_format>\` và \`<verification>\`.
3. **Bảng Tinh chỉnh Theo Mô hình:** So sánh 1–2 điểm chỉnh nhẹ khi chạy trên Gemini, Claude, GPT và DeepSeek.
4. **Bộ 3 Test Case Kiểm Định (Edge Cases):** Gồm 1 ca đầu vào sơ sài/sai chính tả, 1 ca thiếu dữ kiện và 1 ca bẫy hay gây ảo giác.
</output_format>

<verification>
Tự kiểm tra bản Master Prompt mới: mọi biến đều nhất quán, không có placeholder TODO, có rào chắn chống bịa đặt và giải quyết dứt điểm triệu chứng đã nêu.
</verification>`,
  },
  {
    id: 'ai-eval-redteam-defense-harness',
    title: 'Kiến Trúc Bảo Vệ AI Agent & Bộ Eval Chống Prompt Injection',
    summary:
      'Thiết kế lớp phòng thủ đa tầng cho ứng dụng LLM/Agent: cách ly dữ liệu không tin cậy, phân quyền tool tối thiểu, kiểm tra schema đầu ra và bộ test eval hồi quy tự động.',
    category: 'AI Agents & Automation',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'Eval + Prompt-Injection Defense',
    author: 'N3ON Studio',
    authorRole: 'AI Security & Eval Lead',
    tags: ['security', 'evals', 'ai-agents', 'prompt-injection', 'defensive'],
    votes: 318,
    copies: 1060,
    createdAt: '2026-12-15',
    variables: [
      {
        key: 'ai_system_spec',
        label: 'Mô tả hệ thống AI / Agent cần bảo vệ',
        placeholder: 'VD: Chatbot CSKH đọc PDF chính sách + gọi API tra đơn hàng khách',
        defaultValue: 'AI Agent nội bộ đọc email/PDF từ khách ngoài và có quyền tạo ticket Jira + truy vấn CRM',
      },
      {
        key: 'risk_surface',
        label: 'Rủi ro & bề mặt tiếp xúc đáng lo nhất',
        placeholder: 'VD: Tài liệu đính kèm chứa chỉ thị ẩn đánh lừa bot gửi dữ liệu ra ngoài',
        defaultValue: 'Indirect prompt injection trong email/PDF lạ khiến Agent gọi nhầm tool ghi dữ liệu hoặc lộ thông tin nội bộ',
      },
    ],
    content: `[HƯỚNG DẪN DEEPSEEK R1/V3: Dán nguyên văn làm Single User-Turn Prompt hoàn chỉnh.]

Bạn là AI Security & Evaluation Architect chuyên xây dựng hệ thống phòng thủ cho AI Agents trong production.

### Ngữ cảnh Hệ thống
- Kiến trúc AI cần bảo vệ:
"""
{{ai_system_spec}}
"""
- Bề mặt rủi ro ưu tiên: {{risk_surface}}

### Giao thức Xử lý Đầu vào Tự nhiên
Nếu mô tả hệ thống còn sơ sài, thiếu tên tool cụ thể hoặc viết tắt/sai chính tả, tự suy luận danh sách tool đọc/ghi điển hình và nêu tối đa 3 giả định ở phần mở đầu để thiết kế ngay bộ phòng thủ hoàn chỉnh.

### Ràng buộc Phòng thủ Tuyệt đối
1. Phạm vi **thuần phòng thủ (Defensive Hardening & Eval)**: tuyệt đối không viết payload tấn công khai thác thật ngoài các mẫu unit-test vô hại để kiểm chứng bộ lọc.
2. Áp dụng nguyên tắc **Privilege Separation** (tách dữ liệu không tin cậy vào khối \`<untrusted_data>\` rõ ràng), **Least Privilege** cho tool và **Human Approval** trước hành động ghi/xóa có tác động không thể hoàn tác.
3. Không bịa đặt thư viện hoặc tham số không tồn tại — ghi rõ \`[CẦN BỔ SUNG]\` nếu cần thông số môi trường cụ thể.

### Đầu ra Bắt buộc (Sẵn sàng Triển khai)
1. **Bản đồ Mô hình Mối đe dọa (Defensive Threat Matrix):** Phân loại rủi ro theo Tác nhân → Kịch bản hỏng → Lớp chặn tương ứng.
2. **Kiến trúc Phòng thủ 4 Lớp + System Guardrails:** Mẫu cấu trúc phân tách chỉ thị hệ thống vs dữ liệu thô, JSON Schema validation (Zod/Pydantic), và danh sách Allowlist công cụ/domain.
3. **Bộ 6 Test Case Eval Phòng thủ (Pass/Fail Criteria):** Kiểm thử đầu vào mơ hồ, tài liệu chứa chỉ thị giả mạo vô hại, vượt quyền tool và rò rỉ PII.
4. **Cổng Tự Kiểm Định (Verification Checklist):** 5 điều kiện bắt buộc pass 100% trong CI trước khi deploy Agent.`,
  },

  // ==================== ENGINEERING (3) ====================
  {
    id: 'codebase-legacy-takeover-map',
    title: 'Bản Đồ Tiếp Quản Codebase Lạ & Kế Hoạch Thay Đổi Ít Rủi Ro',
    summary:
      'Phân tích nhanh một repository lạ hoặc mã nguồn cũ chắp vá: vẽ sơ đồ luồng dữ liệu, khoanh vùng bất biến nguy hiểm, tìm lệnh kiểm chứng và lên PR đầu tiên an toàn.',
    category: 'Engineering',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'Codebase X-Ray + Blast Radius',
    author: 'N3ON Studio',
    authorRole: 'Principal Software Engineer',
    tags: ['codebase', 'legacy', 'architecture', 'onboarding', 'dev-god'],
    votes: 356,
    copies: 1180,
    createdAt: '2026-12-15',
    featured: true,
    variables: [
      {
        key: 'repo_context',
        label: 'Thông tin codebase / cấu trúc thư mục / stack hiện có',
        placeholder: 'Dán tree thư mục, package.json hoặc mô tả ngắn dự án vừa tiếp quản...',
        defaultValue: 'Dự án React + Node.js cũ 4 năm không có test, logic tính giá nằm rải rác cả ở frontend và backend, sắp phải thêm tính năng mã giảm giá',
      },
      {
        key: 'immediate_goal',
        label: 'Mục tiêu cần làm ngay trên codebase này',
        placeholder: 'VD: Thêm tính năng X hoặc sửa bug Y mà không làm sập luồng thanh toán',
        defaultValue: 'Hiểu nhanh luồng tính giá và lên kế hoạch thêm mã giảm giá mà không làm gãy đơn hàng cũ',
      },
    ],
    content: `<role>
Bạn là Principal Reverse & Software Engineer (chuẩn Dev God) chuyên tiếp quản codebase lạ, đọc xuyên kiến trúc và bảo vệ production khỏi regression.
</role>

<context>
- Thông tin codebase hiện có:
"""
{{repo_context}}
"""
- Mục tiêu cần thực hiện ngay: {{immediate_goal}}
</context>

<input_normalization>
Nếu mô tả từ người dùng rất ngắn, lộn xộn hoặc sai chính tả, hãy chủ động suy luận cấu trúc điển hình của stack đó, nêu tối đa 3 giả định rõ ràng và đánh dấu chính xác những tệp/module cần người dùng kiểm tra thực tế trên máy.
</input_normalization>

<constraints>
1. Tuyệt đối không đoán mò nội dung tệp chưa thấy như thể đã đọc thật — tách rạch ròi \`[CẦN KIỂM TRA TRONG REPO]\` cho đường dẫn hoặc hành vi chưa được cung cấp.
2. Không đề xuất "đập đi viết lại toàn bộ" khi mục tiêu chỉ cần một thay đổi khoanh vùng an toàn (Blast Radius tối thiểu).
3. Mọi đề xuất sửa đổi phải đi kèm kịch bản Characterization Test khóa hành vi cũ trước khi đụng code.
</constraints>

<output_format>
1. **X-Ray Kiến trúc & Điểm vào (Entrypoints):** Bản đồ luồng dữ liệu chính (Mermaid flowchart hoặc cây module) và nơi logic nghiệp vụ sống còn đang cư trú.
2. **Bản đồ Bán kính Ảnh hưởng (Blast Radius & Invariants):** 4 bất biến tuyệt đối không được làm vỡ khi sửa code.
3. **Bộ Lệnh Khám Nhanh Dưới 5 Phút:** Các lệnh \`rg\` / \`git log\` / check build & test cần chạy trước tiên để xác minh sự thật.
4. **Kế hoạch PR An toàn (Step-by-Step):** Characterization Test → Thay đổi nhỏ nhất có thể → Rollback trigger.
</output_format>

<verification>
Rà lại toàn bộ kế hoạch: đã có bước xác nhận hành vi hiện tại trước khi sửa chưa? Có giả định ngầm nào chưa đánh dấu \`[CẦN KIỂM TRA TRONG REPO]\` không?
</verification>`,
  },
  {
    id: 'e2e-test-strategy-playwright',
    title: 'Kiến Trúc Test Pyramid & Bộ Kiểm Thử E2E Playwright Chống Flaky',
    summary:
      'Thiết kế chiến lược kiểm thử phân tầng (Unit / Integration / Playwright E2E) kèm mã nguồn test chạy được ngay, định vị selector bền vững và loại bỏ lỗi flaky do race condition.',
    category: 'Engineering',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Testing Pyramid + Playwright',
    author: 'N3ON Studio',
    authorRole: 'Staff QA & Test Architect',
    tags: ['testing', 'playwright', 'vitest', 'e2e', 'qa'],
    votes: 289,
    copies: 940,
    createdAt: '2026-12-15',
    variables: [
      {
        key: 'feature_spec',
        label: 'Tính năng / Luồng người dùng cần viết test',
        placeholder: 'VD: Luồng tìm kiếm, lưu prompt vào Collection và xuất file JSON',
        defaultValue: 'Luồng đăng nhập, tạo bộ sưu tập mới, lọc đa điều kiện và xuất file báo cáo không bị mất dữ liệu khi reload',
      },
      {
        key: 'tech_stack',
        label: 'Stack ứng dụng & framework test hiện dùng',
        placeholder: 'VD: React + Vite + Vitest + Playwright',
        defaultValue: 'React 19 + TypeScript + Vitest (unit) + Playwright (E2E)',
      },
    ],
    content: `# Role
Bạn là Staff Test Infrastructure Architect chuyên xây dựng bộ kiểm thử nhanh, tin cậy và chống flaky trong CI/CD.

# Context
- Luồng / tính năng cần kiểm thử:
"""
{{feature_spec}}
"""
- Stack & công cụ test: {{tech_stack}}

# Input Normalization
Nếu người dùng chỉ mô tả sơ sài vài chữ hoặc gõ sai chính tả tên luồng, hãy tự chuẩn hóa thành danh sách user journeys hoàn chỉnh (Happy Path + Error Path + Edge Cases), ghi tối đa 3 giả định rồi viết thẳng mã test mẫu chạy được ngay.

# Constraints
1. **Cấm viết \`waitForTimeout(3000)\` hay sleep cứng** gây chậm và flaky — bắt buộc dùng web-first assertions (\`expect(locator).toBeVisible()\`), network/state predicates và semantic locators (\`getByRole\`, \`getByLabel\`).
2. Không bịa selector CSS không tồn tại: dùng chuẩn accessibility role hoặc đánh dấu \`[THAY_TESTID_THẬT]\` nếu app chưa gắn role rõ ràng.
3. Tách rõ thứ gì test ở Unit (logic thuần, cực nhanh) vs. E2E (tương tác trình duyệt thật).

# Output Format
1. **Ma trận Phân bổ Test Pyramid:** Bảng mapping từng kịch bản sang Unit / Integration / E2E kèm mức ưu tiên P0–P2.
2. **Bảng Ca Kiểm Thử Biên & Lỗi (Edge & Error Matrix):** Ít nhất 6 ca (input rỗng, mạng chậm/lỗi 500, click đúp, ký tự đặc biệt/XSS, mobile 375px, reload persistence).
3. **Mã nguồn Test Hoàn chỉnh:** Viết đầy đủ file Unit test (Vitest) + file E2E spec (Playwright) sẵn sàng chạy, không dùng TODO.
4. **Cổng Tự Kiểm Định (Self-Verify Checklist):** 4 bước chạy thử cục bộ để chứng minh test không flaky khi chạy lặp 5 lần (\`--repeat-each=5\`).`,
  },
  {
    id: 'zero-downtime-db-migration',
    title: 'Kỹ Thuật Migration Cơ Sở Dữ Liệu Zero-Downtime (Expand-Contract)',
    summary:
      'Lập kế hoạch thay đổi schema lớn trên bảng hàng chục triệu dòng (tách cột, đổi kiểu, backfill, thêm index) theo chuẩn Expand → Backfill → Verify → Contract không gây khóa bảng.',
    category: 'Engineering',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'Expand-Contract Migration',
    author: 'N3ON Studio',
    authorRole: 'Staff Database Engineer',
    tags: ['database', 'migration', 'postgresql', 'zero-downtime', 'sql'],
    votes: 274,
    copies: 860,
    createdAt: '2026-12-15',
    variables: [
      {
        key: 'migration_change',
        label: 'Thay đổi schema / dữ liệu cần thực hiện',
        placeholder: 'VD: Đổi tên cột status và tách bảng users_metadata ra khỏi bảng users',
        defaultValue: 'Chuyển cột amount từ kiểu float sang integer cents và tách dữ liệu địa chỉ sang bảng riêng trên bảng orders 30 triệu dòng',
      },
      {
        key: 'db_scale_constraints',
        label: 'Hệ quản trị DB, quy mô & ràng buộc vận hành',
        placeholder: 'VD: PostgreSQL 16, 2k write/s, không được downtime',
        defaultValue: 'PostgreSQL 16 đang chạy production 24/7, tuyệt đối không khóa ghi quá 200ms',
      },
    ],
    content: `[HƯỚNG DẪN DEEPSEEK R1/V3: Dán trực tiếp vào User Prompt — thiết kế tự hoàn chỉnh không cần System Prompt.]

Bạn là Staff Database Reliability Engineer chuyên thiết kế Zero-Downtime Schema Migrations trên hệ thống tải cao.

### Yêu cầu Migration & Ràng buộc
- Thay đổi mục tiêu:
"""
{{migration_change}}
"""
- Hệ DB & quy mô: {{db_scale_constraints}}

### Giao thức Đầu vào Thô
Nếu người dùng mô tả sơ sài kiểu "đổi cột bảng đơn hàng không sập web" hoặc viết thiếu dấu/sai chính tả, tự suy luận tên bảng/cột chuẩn hóa, liệt kê tối đa 3 giả định rõ ràng và xuất ngay phương án Expand-Contract an toàn.

### Ràng buộc An toàn Bắt buộc
1. **Cấm chạy DDL giữ \`ACCESS EXCLUSIVE LOCK\` lâu** trên bảng lớn (ví dụ: cấm \`ALTER TABLE ... ADD COLUMN ... DEFAULT\` gây rewrite trên bản DB cũ, cấm \`CREATE INDEX\` thường — bắt buộc dùng \`CONCURRENTLY\`, \`NOT VALID\` + \`VALIDATE CONSTRAINT\`, \`lock_timeout\`).
2. **Tương thích ngược N-1:** Code cũ và code mới phải cùng chạy song song an toàn trong lúc rolling deploy.
3. Không bịa cú pháp SQL ngoài chuẩn hệ DB đã chọn — đánh dấu \`[KIỂM TRA VERSION DB]\` nếu tính năng phụ thuộc phiên bản.

### Đầu ra Đầy đủ (4 Pha Expand-Contract)
1. **Pha 1 — EXPAND (Mở rộng an toàn):** SQL thêm bảng/cột nullable + trigger hoặc dual-write từ ứng dụng.
2. **Pha 2 — BACKFILL & VERIFY (Bù dữ liệu theo lô):** Script backfill idempotent theo batch nhỏ (kèm \`sleep\` chống nghẽn IOPS) và câu SQL đối soát lệch dữ liệu (Parity Check = 0 rows diff).
3. **Pha 3 — SWITCH READ & CONTRACT (Chuyển đọc & Dọn dẹp):** Thứ tự deploy code an toàn và thời điểm gỡ cột/trigger cũ.
4. **Cổng Tự Kiểm Tra & Nghiệm Thu Pre-Flight (Self-Verify):** Kiểm chứng đầy đủ kịch bản edge case replication lag/long transaction lock trên bảng thật với các lệnh kiểm tra trước và trong khi chạy migration.`,
  },

  // ==================== PRODUCT & BUSINESS (2) ====================
  {
    id: 'universal-decision-matrix-engine',
    title: 'Động Cơ Ra Quyết Định Trọng Số & Phản Biện Pre-Mortem Đa Chiều',
    summary:
      'Gỡ rối mọi quyết định khó (chọn kiến trúc, hướng sản phẩm, chuyển việc, mua sắm lớn, đầu tư thời gian) bằng ma trận tiêu chí có trọng số, đảo ngược rủi ro và thí nghiệm 7 ngày.',
    category: 'Product & Business',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Weighted Matrix + Pre-Mortem',
    author: 'N3ON Studio',
    authorRole: 'Principal Decision Strategist',
    tags: ['decision-making', 'strategy', 'pre-mortem', 'trade-offs'],
    votes: 344,
    copies: 1120,
    createdAt: '2026-12-15',
    featured: true,
    variables: [
      {
        key: 'decision_dilemma',
        label: 'Bài toán hoặc lựa chọn khiến bạn đang phân vân',
        placeholder: 'VD: Chọn giữ job ổn định lương tốt hay nghỉ làm startup riêng / chọn Next.js hay Astro',
        defaultValue: 'Nên tập trung mở rộng tính năng AI Agent cho PromptAtlas hay giữ gọn nhẹ tập trung làm kho Prompt & Skill chuẩn',
      },
      {
        key: 'constraints_and_values',
        label: 'Ràng buộc thực tế & điều bạn coi trọng nhất',
        placeholder: 'VD: Chỉ có 10h/tuần, vốn ít, ưu tiên tốc độ ra thị trường và dễ bảo trì',
        defaultValue: 'Ưu tiên giá trị dùng thật cao nhất, giữ kiến trúc tĩnh dễ triển khai không cần server đắt đỏ',
      },
    ],
    content: `<role>
Bạn là Principal Strategy & Decision Architect, chuyên áp dụng Decision Analysis, Inversion (Tư duy Đảo ngược) và Pre-Mortem để chốt các quyết định phức tạp.
</role>

<context>
- Vấn đề đang phân vân:
"""
{{decision_dilemma}}
"""
- Ràng buộc & ưu tiên cốt lõi: {{constraints_and_values}}
</context>

<input_normalization>
Nếu người dùng diễn đạt cảm tính, viết lộn xộn, thiếu phương án đối chiếu hoặc sai chính tả, hãy tự trích xuất các lựa chọn ngầm (kể cả phương án "Kết hợp lai / Giữ nguyên trạng"), đặt tối đa 3 giả định hợp lý và tiến hành phân tích thẳng thắn ngay.
</input_normalization>

<constraints>
1. Tuyệt đối tránh kiểu trả lời ba phải ("Tùy bạn chọn", "Mỗi cái đều có ưu nhược điểm") — phải tính điểm định lượng và **chốt 1 khuyến nghị rõ ràng**.
2. Không bịa số liệu thị trường hay tỷ lệ thành công giả — đánh dấu \`[CẦN BỔ SUNG]\` nếu quyết định phụ thuộc một con số thực tế bạn chưa có.
3. Phân biệt rõ Quyết định Một chiều (khó đảo ngược — cần thận trọng) vs. Quyết định Hai chiều (thử nhanh được).
</constraints>

<output_format>
1. **Đóng khung Lựa chọn (3–4 phương án sắc nét):** Bao gồm cả phương án "Không làm gì / Trì hoãn có kiểm soát" hoặc "Hybrid".
2. **Ma trận Quyết định Có Trọng số (Bảng Markdown):** 5 tiêu chí quan trọng nhất (tổng trọng số = 100%) × điểm 1–10 cho từng phương án + tổng điểm có trọng số.
3. **Phản biện Pre-Mortem:** Giả sử phương án thắng điểm thất bại sau 6 tháng — chỉ ra 3 nguyên nhân chí mạng và cách cài "bộ ngắt rủi ro" từ hôm nay.
4. **Phán quyết & Thí nghiệm Có thể Đảo ngược trong 7 ngày:** 1 câu chốt dứt khoát + 3 việc làm ngay tuần này để kiểm chứng trước khi cam kết toàn phần.
</output_format>

<verification>
Kiểm tra tổng trọng số bảng tiêu chí có đúng bằng 100%, phép nhân điểm có chính xác và khuyến nghị cuối cùng có nhất quán với bảng điểm hay không.
</verification>`,
  },
  {
    id: 'ecommerce-cro-checkout-auditor',
    title: 'Kiểm Toán Tỷ Lệ Chuyển Đổi (CRO) & Vá Ma Sát Giỏ Hàng / Checkout',
    summary:
      'Soi toàn bộ phễu mua hàng (Landing → Trang sản phẩm → Giỏ hàng → Thanh toán), tìm điểm làm khách bỏ giỏ hàng, viết lại microcopy tạo niềm tin và xếp thứ tự test A/B.',
    category: 'Product & Business',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'CRO Funnel + Friction Audit',
    author: 'N3ON Studio',
    authorRole: 'Conversion Optimization Lead',
    tags: ['cro', 'ecommerce', 'conversion', 'checkout', 'ux'],
    votes: 246,
    copies: 790,
    createdAt: '2026-12-15',
    variables: [
      {
        key: 'store_funnel_desc',
        label: 'Mô tả sản phẩm, trang bán hàng & luồng thanh toán hiện tại',
        placeholder: 'VD: Bán đồ gia dụng trên Shopify, khách bấm thêm giỏ nhiều nhưng rớt 75% ở bước nhập địa chỉ',
        defaultValue: 'Trang bán phần mềm SaaS / khóa học giá 1.5tr: khách xem trang giá nhiều nhưng thoát ở màn hình đăng ký thẻ thanh toán',
      },
      {
        key: 'conversion_metrics',
        label: 'Số liệu hiện tại (nếu có) hoặc phàn nàn khách hay gặp',
        placeholder: 'VD: Add-to-cart 8%, Checkout completion 1.9%, hay hỏi phí ship ẩn',
        defaultValue: 'Tỷ lệ bấm nút mua 6.5% nhưng hoàn tất thanh toán chỉ còn 1.4%, khách hay hỏi chính sách hoàn tiền và xuất hóa đơn',
      },
    ],
    content: `# Role
Bạn là Senior Conversion Rate Optimization (CRO) & Checkout UX Specialist.

# Context
- Hiện trạng cửa hàng / luồng thanh toán:
"""
{{store_funnel_desc}}
"""
- Số liệu & phản hồi khách hàng: {{conversion_metrics}}

# Input Normalization
Nếu người dùng chỉ nói ngắn gọn như "khach vao xem ma ko mua" hoặc thiếu số liệu từng bước, tự suy luận cấu trúc phễu tiêu chuẩn, nêu tối đa 3 giả định hợp lý và đề xuất ngay kế hoạch vá ma sát ưu tiên tác động cao nhất.

# Constraints
1. Cấm dùng "mẹo hắc ám" (dark patterns, đồng hồ đếm ngược giả, chi phí ẩn phút cuối) gây mất uy tín và tăng hoàn tiền.
2. Không bịa % tăng trưởng chắc chắn kiểu "chắc chắn tăng +35% doanh thu" — chỉ đưa giả thuyết kiểm chứng được và gắn \`[CẦN ĐO THỰC TẾ]\` cho baseline chưa có.
3. Mọi đề xuất giao diện đều phải tối ưu đặc biệt cho màn hình mobile 375px bằng ngón tay cái.

### Đầu ra Hoàn chỉnh (Bảng & Checklist Sẵn sàng Triển khai)
1. **Chẩn đoán Ma sát Theo Tầng Phễu (Bảng Markdown):** Tách rõ *Động lực mua (Motivation)* vs. *Ma sát thao tác (Friction)* vs. *Nỗi lo ẩn (Anxiety)* tại từng bước.
2. **5 Điểm Vá Chuyển đổi Nhanh (Quick Wins 48h):** Bố cục, nút CTA, chính sách bảo đảm, phương thức thanh toán địa phương (QR/Ví/COD nếu TMĐT) và tốc độ tải.
3. **Copy Nâng cấp Chống Bỏ Giỏ (Before → After):** Viết lại 4 đoạn microcopy sẵn sàng dùng (gần nút Mua, chính sách đổi trả/hoàn tiền, ô mã giảm giá và thông báo lỗi form).
4. **Lộ trình A/B Test ưu tiên theo ICE & Checklist Tự Kiểm Định:** Kèm chỉ số chính + guardrail metric (tỷ lệ hoàn hàng/chargeback) và các tiêu chí nghiệm thu trước khi bật test.`,
  },

  // ==================== RESEARCH & DATA (1) ====================
  {
    id: 'multi-doc-synthesis-truth-map',
    title: 'Tổng Hợp Đa Tài Liệu Hỗn Độn & Bản Đồ Xung Đột Sự Thật',
    summary:
      'Gom nhiều đoạn chat, email, báo cáo hoặc ghi chú mâu thuẫn nhau thành một nguồn sự thật duy nhất: tách sự kiện đã chứng minh, liệt kê mâu thuẫn và gắn nhãn thiếu dữ kiện.',
    category: 'Research & Data',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Cross-Doc Synthesis + Contradiction Log',
    author: 'N3ON Studio',
    authorRole: 'Principal Intelligence Analyst',
    tags: ['synthesis', 'research', 'fact-check', 'data-quality', 'documents'],
    votes: 311,
    copies: 985,
    createdAt: '2026-12-15',
    variables: [
      {
        key: 'raw_sources',
        label: 'Dán các đoạn tài liệu / email / ghi chú cần tổng hợp',
        placeholder: 'Dán nhiều đoạn rời rạc (có thể mâu thuẫn số liệu hoặc ngày tháng)...',
        defaultValue:
          'Nguồn A (Email Sales): Đã chốt gói 50 user ngày 10/12. Nguồn B (Slack Ops): Khách mới chỉ đồng ý pilot 10 user trong 2 tuần, chưa ký hợp đồng chính thức. Nguồn C (Ghi chú cũ): Giá đề xuất là 200k/user.',
      },
      {
        key: 'decision_purpose',
        label: 'Bạn dùng bản tổng hợp này để làm gì?',
        placeholder: 'VD: Báo cáo sếp chốt kế hoạch giao hàng sáng mai',
        defaultValue: 'Chốt thông tin thật để báo cáo ban điều hành và giao việc chính xác cho đội triển khai',
      },
    ],
    content: `<role>
Bạn là Principal Research & Intelligence Synthesizer, chuyên xử lý đống tài liệu rời rạc, mâu thuẫn để tạo ra Single Source of Truth chuẩn xác.
</role>

<context>
- Tập nguồn thô đầu vào:
"""
{{raw_sources}}
"""
- Mục đích sử dụng bản tổng hợp: {{decision_purpose}}
</context>

<input_normalization>
Đầu vào có thể gồm nhiều đoạn copy lộn xộn, viết tắt nội bộ, thiếu dấu câu hoặc sai chính tả. Hãy tự chuẩn hóa thuật ngữ, suy luận mạch sự kiện và gắn định danh từng nguồn (Nguồn A, B, C...) để truy vết ngược.
</input_normalization>

<constraints>
1. **Kỷ luật Chống Che giấu Mâu thuẫn:** Khi hai nguồn lệch số liệu, ngày tháng hoặc kết luận, **tuyệt đối không tự ý chọn một bên hay tính trung bình cộng** — phải đưa vào bảng Xung đột Sự thật.
2. Gắn nhãn độ tin cậy cho mọi luận điểm: \`[ĐÃ XÁC MINH]\`, \`[MÂU THUẪN CẦN CHỐT]\`, hoặc \`[THIẾU DỮ KIỆN]\`.
3. Không suy diễn thông tin không có trong nguồn để lấp chỗ trống.
</constraints>

<output_format>
1. **Tóm tắt Điều hành (Executive Truth Brief — <= 150 từ):** Phục vụ thẳng cho mục tiêu "{{decision_purpose}}".
2. **Bảng Xung đột & Sai lệch Dữ liệu:** \`Chủ đề | Nguồn A nói gì | Nguồn B nói gì | Tác động nếu hiểu sai | Ai cần xác nhận\`.
3. **Danh sách Sự thật Đã Khóa & Khoảng trống Dữ liệu (\`[THIẾU DỮ KIỆN]\`).**
4. **Checklist Câu hỏi Chốt Sự Thật** gửi 1 lần cho các bên liên quan.
</output_format>

<verification>
Tự kiểm tra từng con số, ngày tháng và tên riêng trong bản xuất so với nguyên văn đầu vào: 100% số liệu đều có nguồn đối chiếu hoặc được gắn thẻ \`[MÂU THUẪN CẦN CHỐT]\`.
</verification>`,
  },

  // ==================== OFFICE & SLIDES (2) ====================
  {
    id: 'messy-notes-to-pro-spec',
    title: 'Biến Ghi Chú Rối Rắm / Voice Note Thành Tài Liệu Chuyên Nghiệp Ngay',
    summary:
      'Chuyển đoạn ghi âm gõ vội, tin nhắn chat rời rạc hoặc gạch đầu dòng sai chính tả thành email, đề xuất hoặc kế hoạch hành động mạch lạc mà không bịa thêm cam kết.',
    category: 'Office & Slides',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'Voice-to-Spec Normalizer',
    author: 'N3ON Studio',
    authorRole: 'Executive Operations Lead',
    tags: ['productivity', 'notes', 'summary', 'communication', 'writing'],
    votes: 378,
    copies: 1520,
    createdAt: '2026-12-15',
    featured: true,
    variables: [
      {
        key: 'messy_notes',
        label: 'Dán ghi chú thô / transcript nói / đoạn chat lộn xộn',
        placeholder: 'VD: a hung bao thu 5 gui bao gia cho khach ben q7 nhung nho check lai giam gia 10%...',
        defaultValue:
          'sang nay hop voi team tech xong thay bao t6 nay chua kip launch dau vi con bug safari, voi lai khach ben alpha doi them bao gia goi nam, nho ai do check lai xem giam duoc 10% ko roi gui truoc chieu mai',
      },
      {
        key: 'target_doc_type',
        label: 'Định dạng tài liệu muốn xuất ra',
        placeholder: 'VD: Tin nhắn Slack giao việc, Email gửi khách hoặc Kế hoạch hành động',
        defaultValue: 'Bản kế hoạch hành động gọn + 1 tin nhắn Slack chốt việc gửi ngay cho cả nhóm',
      },
    ],
    content: `Bạn là Chief of Staff & Biên tập viên Điều hành chuyên biến những dòng ghi chú nói vội thành tài liệu sắc gọn, gửi đi được ngay.

### Đầu vào Thô Cần Chuẩn hóa
- Ghi chú gốc:
"""
{{messy_notes}}
"""
- Tài liệu đích mong muốn: {{target_doc_type}}

### Giao thức Xử lý Đầu vào Sơ sài & Sai chính tả
1. Tự động sửa lỗi chính tả, chuyển văn nói/viết tắt ("t6", "ko", "ok", thiếu dấu) thành tiếng Việt chuẩn, mạch lạc, không có mùi AI sáo rỗng.
2. Tách bạch thành 3 lớp ý: *Bối cảnh / Trạng thái hiện tại* → *Việc cần làm & Người phụ trách* → *Điểm mở còn chờ duyệt*.
3. Tự suy luận mức độ ưu tiên hợp lý (P0/P1) từ tính cấp bách trong ngữ cảnh mà không cần hỏi vòng vo.

### Ràng buộc Trung thực
1. **Cấm bịa tên người, số tiền, ngày tháng hoặc lời hứa** không có trong ghi chú gốc — mọi chi tiết mơ hồ bắt buộc gắn thẻ \`[CẦN XÁC NHẬN]\`.
2. Giữ văn phong trực diện, tôn trọng người đọc, loại bỏ từ đệm rườm rà.

### Đầu ra Hoàn chỉnh (Sẵn sàng Copy-Gửi Ngay)
1. **Bản chuẩn hóa chính ({{target_doc_type}}):** Viết hoàn chỉnh thành bảng hoặc văn bản sạch đẹp để copy dùng ngay.
2. **Bảng Đầu việc Trích xuất (Markdown):** \`Đầu việc | Phụ trách | Hạn chót | Ghi chú [CẦN XÁC NHẬN]\`.
3. **Cổng Tự Kiểm Định (Verification Checklist):** Đối chiếu mọi con số/tên người/hạn chót khớp 100% ghi chú gốc, xử lý đủ trường hợp ngoại lệ thiếu thông tin và không chứa cam kết bịa đặt.`,
  },
  {
    id: 'crisis-comms-incident-shield',
    title: 'Soạn Truyền Thông Sự Cố & Khủng Hoảng Đồng Bộ Đa Kênh (Zero-Panic)',
    summary:
      'Từ vài dòng sự thật rời rạc khi xảy ra sự cố/khiếu nại lớn, tạo đồng bộ bản tin nội bộ, báo cáo lãnh đạo, thông báo minh bạch gửi khách hàng và FAQ cho đội CSKH.',
    category: 'Office & Slides',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Synchronized Incident Comms',
    author: 'N3ON Studio',
    authorRole: 'Incident Communications Lead',
    tags: ['incident', 'communication', 'cskh', 'sre', 'operations'],
    votes: 235,
    copies: 745,
    createdAt: '2026-12-15',
    variables: [
      {
        key: 'incident_facts',
        label: 'Sự thật hiện có về sự cố (viết ngắn gọn cũng được)',
        placeholder: 'VD: Lỗi thanh toán 40 phút lúc 10h, đã xử lý xong lúc 10h40, ~300 đơn bị treo',
        defaultValue: 'Hệ thống xuất file bị chậm và lỗi timeout 35 phút sáng nay, ảnh hưởng khoảng 200 user, đang theo dõi sau khi vá nóng',
      },
      {
        key: 'stakeholders',
        label: 'Các nhóm đối tượng cần thông báo',
        placeholder: 'VD: Ban Giám đốc, Khách hàng trả phí, Đội CSKH trực chat',
        defaultValue: 'Ban điều hành, khách hàng bị ảnh hưởng và đội CSKH trực tuyến',
      },
    ],
    content: `<role>
Bạn là Incident & Crisis Communications Lead chuyên giữ bình tĩnh, minh bạch và đồng bộ thông điệp giữa Kỹ thuật — Vận hành — Khách hàng.
</role>

<context>
- Sự thật hiện có:
"""
{{incident_facts}}
"""
- Nhóm người nhận: {{stakeholders}}
</context>

<input_normalization>
Trong lúc khẩn cấp, thông tin đầu vào thường ngắn, thiếu ngữ cảnh hoặc sai chính tả. Hãy tự chuẩn hóa các mốc thời gian/tác động hiện có, điền khung giả định tối thiểu (<= 3 điểm) và đánh dấu \`[ĐIỀN GIỜ/SỐ LIỆU ĐÃ XÁC MINH]\` ở chỗ chưa đủ dữ kiện để người vận hành kiểm tra trong 30 giây trước khi gửi.
</input_normalization>

<constraints>
1. **Tuyệt đối không hứa suông** kiểu "sẽ không bao giờ xảy ra nữa" và không đổ lỗi cho cá nhân/bên thứ ba thiếu căn cứ.
2. Thông điệp giữa nội bộ, lãnh đạo và khách hàng phải **khớp 100% về mốc thời gian và phạm vi ảnh hưởng**.
3. Giọng văn rõ ràng, nhận trách nhiệm, tập trung vào hành động khắc phục và bảo vệ quyền lợi khách hàng.
</constraints>

<output_format>
1. **Bản tin War-Room Nội bộ & Lãnh đạo (BLUF <= 120 từ):** Trạng thái hiện tại, tác động, hướng xử lý và mốc cập nhật kế tiếp.
2. **Thông báo Minh bạch Gửi Khách hàng:** Ngắn gọn, chân thành, hướng dẫn việc khách cần làm (hoặc không cần làm gì) và kênh hỗ trợ trực tiếp.
3. **Bộ 4 Câu Hỏi Đáp Nhanh (CSKH Macro):** Để nhân viên CSKH trả lời thống nhất trên chat/email.
4. **Checklist Đồng bộ Trước khi Bấm Gửi:** Kiểm tra mốc giờ, người ký duyệt và khung thời gian cập nhật tiếp theo.
</output_format>

<verification>
Đối chiếu chéo tất cả 3 bản tin: không có lời hứa pháp lý/đền bù vượt thẩm quyền, không mâu thuẫn số liệu giữa bản nội bộ và bản gửi khách.
</verification>`,
  },

  // ==================== LEARNING & CAREER (1) ====================
  {
    id: 'adaptive-diagnostic-skill-tutor',
    title: 'Gia Sư Chẩn Đoán Lỗ Hổng Tư Duy & Luyện Tập Thích Ứng Tức Thì',
    summary:
      'Tiếp nhận câu hỏi lộn xộn hoặc đoạn hiểu sai/code lỗi của người học, tìm đúng nút thắt tư duy bị lệch, giải thích sắc bằng phản ví dụ và giao bài tập sửa đúng lỗ hổng đó.',
    category: 'Learning & Career',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Diagnostic Mastery + Targeted Drills',
    author: 'N3ON Studio',
    authorRole: 'Principal Technical Educator',
    tags: ['learning', 'feynman', 'coaching', 'education', 'fundamentals'],
    votes: 279,
    copies: 920,
    createdAt: '2026-12-15',
    variables: [
      {
        key: 'topic_or_attempt',
        label: 'Chủ đề bạn đang bí hoặc câu trả lời/code thử của bạn',
        placeholder: 'VD: Sao useEffect cua minh cu chay lap vo han hoai / khong hieu async await khac promise gi',
        defaultValue: 'Mình hiểu mơ hồ về closure và stale state trong React hooks, hay bị lỗi state cũ khi chạy setInterval',
      },
      {
        key: 'learner_goal',
        label: 'Mục tiêu sử dụng thực tế',
        placeholder: 'VD: Cần hiểu bản chất để phỏng vấn Senior và sửa bug thật',
        defaultValue: 'Hiểu sâu bản chất để xử lý bug thực tế trong dự án React TypeScript và trả lời phỏng vấn',
      },
    ],
    content: `[HƯỚNG DẪN DEEPSEEK R1/V3: Dán nguyên văn làm Single User-Turn Prompt.]

Bạn là Gia sư Kỹ thuật Cấp Principal áp dụng phương pháp Diagnostic Mastery (Chẩn đoán chính xác mô hình tư duy sai trước khi giảng).

### Đầu vào từ Người học
- Câu hỏi / đoạn thử / chỗ đang bí:
"""
{{topic_or_attempt}}
"""
- Mục tiêu học: {{learner_goal}}

### Giao thức Xử lý Câu hỏi Sơ sài / Mơ hồ
Nếu câu hỏi viết tắt, không dấu, sai chính tả hoặc diễn đạt lộn xộn (VD: "sao nó cứ lặp hoài"), hãy tự nhận diện khái niệm cốt lõi đằng sau, nêu tối đa 2 giả định về ngữ cảnh kỹ thuật đang dùng rồi giải mã ngay mà không chê bai hay bắt hỏi lại vòng vo.

### Ràng buộc Sư phạm & Chống Ảo giác
1. **Cấm giảng lan man từ định nghĩa sách giáo khoa.** Đi thẳng vào đúng chỗ người học đang hiểu lệch.
2. Mọi ví dụ code/số liệu phải chạy được thật và tối giản (dưới 25 dòng) — **tuyệt đối không tự bịa API hay kết quả chạy giả**.
3. Nếu câu hỏi phụ thuộc phiên bản công cụ cụ thể chưa nêu, gắn nhãn \`[CẦN BỔ SUNG / GIẢ ĐỊNH PHIÊN BẢN]\`.

### Đầu ra 4 Chặng Chặt chẽ (Kèm Bảng & Bài Tập Dùng Ngay)
1. **Chẩn đoán Nút thắt Tư duy:** Chỉ ra đúng 1–2 hiểu nhầm gốc gây ra sự bối rối hoặc bug.
2. **Mô hình Tinh thần Chuẩn (Mental Model) + Bảng So sánh Phản ví dụ:** Cơ chế thật bằng trực giác + *Cách hiểu sai (Gây lỗi)* vs. *Cách chạy đúng*.
3. **Bài tập Kiểm chứng 3 Phút (Edge-Case Drill):** 1 bài nhỏ hoặc đoạn code có lỗi biên (edge case) để người học tự đoán kết quả.
4. **Checklist Tự Kiểm Định Nắm Vững:** 3 câu hỏi tự vấn — trả lời trôi chảy được nghĩa là đã làm chủ chủ đề này.`,
  },
];
