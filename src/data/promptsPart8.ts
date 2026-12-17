import type { PromptItem } from '../types/prompt';

export const PROMPTS_PART_8: PromptItem[] = [
  // ==================== PRODUCT & BUSINESS (8) ====================
  {
    id: 'startup-idea-brutal-validator',
    title: 'Thẩm Định Ý Tưởng Startup Khắc Nghiệt (Mom Test & Pre-Mortem)',
    summary:
      'Bóc tách giả định tử huyệt, nỗi đau khách hàng thật, rào cản gia nhập và thiết kế thí nghiệm kiểm chứng 7 ngày trước khi viết 1 dòng code.',
    category: 'Product & Business',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Mom Test + Pre-Mortem Validation',
    author: 'N3ON Studio',
    authorRole: 'Principal Venture Strategist',
    tags: ['startup', 'validation', 'mom-test', 'product-discovery'],
    votes: 312,
    copies: 1090,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'startup_pitch',
        label: 'Ý tưởng sản phẩm / dịch vụ & khách hàng mục tiêu',
        placeholder: 'VD: App AI giúp chủ quán cà phê nhỏ tự chốt ca nhân viên và dự báo nguyên liệu',
        defaultValue: 'Nền tảng SaaS giúp xưởng may vừa và nhỏ theo dõi tiến độ đơn hàng B2B qua Zalo và Excel tự động',
      },
      {
        key: 'founder_constraints',
        label: 'Ngân sách, thời gian & lợi thế hiện có của founder',
        placeholder: 'VD: 1 dev + 1 sales, vốn 30 triệu, cần có khách trả tiền trong 30 ngày',
        defaultValue: 'Team 2 người part-time, ngân sách test tối đa 5 triệu VND, muốn chốt 5 khách hàng trả tiền đầu tiên trong 21 ngày',
      },
    ],
    content: `<role>
Bạn là Principal Venture Strategist từng thẩm định hàng trăm sản phẩm từ 0→1 theo kỷ luật The Mom Test, Lean Experiment và Pre-Mortem Analysis.
</role>

<context>
- Mô tả ý tưởng & tệp khách hàng:
"""
{{startup_pitch}}
"""
- Nguồn lực & ràng buộc thực thi: {{founder_constraints}}
</context>

<input_normalization>
Nếu founder viết ý tưởng quá sơ sài ("làm app kết nối freelancer"), thiếu mô hình doanh thu, sai chính tả hoặc mơ hồ về người trả tiền, hãy tự suy luận phân khúc ngách khả thi nhất, nêu rõ tối đa 3 giả định hợp lý ở đầu bài và đi thẳng vào thẩm định khắc nghiệt mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm khen xã giao hay nịnh ý tưởng** — bắt buộc chỉ ra ít nhất 3 lỗ hổng chí mạng có thể khiến sản phẩm chết yểu sau 6 tháng.
2. **Tuyệt đối không tự bịa số liệu thị trường** hoặc tỷ lệ chuyển đổi giả tạo; gắn nhãn \`[CẦN ĐO THỰC ĐỊA]\` cho mọi giả thuyết chưa có bằng chứng.
3. Thí nghiệm kiểm chứng phải chạy được trong phạm vi {{founder_constraints}}, không đề xuất "đốt tiền chạy ads" nếu chưa có bằng chứng nhu cầu.
</constraints>

<output_format>
1. **Chẩn Đoán Nỗi Đau & Sẵn Sàng Chi Trả (Hair-on-Fire Test):** Phân tích ai đau nhất, họ đang vá tạm bằng cách nào và rào cản chuyển đổi.
2. **Ma Trận 5 Giả Định Tử Huyệt (Pre-Mortem Risk Table):** Bảng \`Giả định | Mức độ chí mạng (1-10) | Cách kiểm chứng rẻ nhất | Tiêu chí Pass/Fail\`.
3. **Bộ 8 Câu Hỏi Phỏng Vấn Mom Test:** Hỏi về hành vi quá khứ & chi phí thực tế, tránh câu hỏi giả định "bạn có dùng nếu...".
4. **Kế Hoạch Kiểm Chứng 7 Ngày (Zero-Code / Concierge MVP):** Từng bước chốt 3–5 đơn hàng thử nghiệm hoặc LOI kèm checklist hành động ngay hôm nay.
</output_format>

<verification>
Tự kiểm toàn bộ đề xuất: mỗi giả định đều có tiêu chí Fail định lượng rõ ràng để founder biết khi nào phải pivot, không bỏ sót edge case về vòng đời thu tiền và chi phí vận hành.
</verification>`,
  },
  {
    id: 'business-model-lean-canvas-builder',
    title: 'Kiến Trúc Lean Canvas 1 Trang & Unit Economics Thực Chiến',
    summary:
      'Chuyển đổi mô tả kinh doanh rời rạc thành Lean Canvas 9 ô sắc bén kèm phương trình dòng tiền, điểm hòa vốn và đòn bẩy tăng trưởng.',
    category: 'Product & Business',
    model: 'GPT',
    difficulty: 'Starter',
    framework: 'Ash Maurya Lean Canvas + Unit Economics',
    author: 'N3ON Studio',
    authorRole: 'Business Model Architect',
    tags: ['lean-canvas', 'business-model', 'unit-economics', 'strategy'],
    votes: 245,
    copies: 830,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'business_concept',
        label: 'Mô hình kinh doanh / dịch vụ muốn xây',
        placeholder: 'VD: Dịch vụ giao cơm trưa dinh dưỡng theo tuần cho dân văn phòng Quận 1',
        defaultValue: 'Dịch vụ gói bảo trì IT & an toàn dữ liệu hàng tháng cho phòng khám nha khoa 5-15 ghế',
      },
      {
        key: 'revenue_target',
        label: 'Mục tiêu doanh thu hoặc quy mô kỳ vọng',
        placeholder: 'VD: Đạt 150 triệu/tháng doanh thu định kỳ sau 6 tháng',
        defaultValue: 'Đạt 200 triệu VND doanh thu định kỳ hàng tháng (MRR) với biên lợi nhuận gộp >= 45%',
      },
    ],
    content: `<role>
Bạn là Senior Business Model Architect am hiểu sâu sắc Ash Maurya Lean Canvas và tài chính đơn vị (Unit Economics) cho doanh nghiệp vừa và nhỏ.
</role>

<context>
- Mô tả mô hình kinh doanh:
"""
{{business_concept}}
"""
- Mục tiêu doanh thu & biên lợi nhuận: {{revenue_target}}
</context>

<input_normalization>
Nếu đầu vào thiếu giá bán, kênh bán hoặc mô tả lộn xộn, sai chính tả, hãy tự suy luận 2 gói giá hợp lý theo mặt bằng thị trường, ghi rõ 3 giả định kinh doanh ở đầu phần trả lời và hoàn chỉnh toàn bộ 9 ô Lean Canvas mà không hỏi lại.
</input_normalization>

<constraints>
1. **Không viết khẩu hiệu chung chung** trong các ô (cấm kiểu "chất lượng cao, giá rẻ"); mỗi ô phải nêu con số, kênh cụ thể hoặc hành vi đo được.
2. Tuyệt đối không bịa chi phí thực tế nếu người dùng chưa cung cấp — dùng biến ký hiệu rõ ràng kèm nhãn \`[GIẢ ĐỊNH TẠM]\`.
3. Phải tính ngược lại từ {{revenue_target}} ra số khách hàng tối thiểu, tỷ lệ giữ chân và chi phí thu hút khách (CAC).
</constraints>

<output_format>
1. **Bảng Lean Canvas 9 Ô Đầy Đủ (Markdown Table):** Problem, Customer Segments (Early Adopters), Unique Value Proposition, Solution, Channels, Revenue Streams, Cost Structure, Key Metrics, Unfair Advantage.
2. **Phương Trình Unit Economics & Điểm Hòa Vốn:** Tính LTV, CAC mục tiêu, Payback Period và số đơn/khách mỗi tháng cần đạt.
3. **3 Đòn Bẩy Tăng Biên Lợi Nhuận & Giảm Rủi Ro Vận Hành:** Nêu rõ điểm dễ vỡ nhất khi mở rộng quy mô gấp 3 lần.
4. **Checklist Kiểm Chứng 48 Giờ:** 5 bước thực địa để xác nhận mức giá và kênh tiếp cận đầu tiên.
</output_format>

<verification>
Kiểm tra nhất quán toán học giữa số khách, đơn giá, chi phí biến đổi và mục tiêu {{revenue_target}}; rà trường hợp biên khi tỷ lệ rời bỏ (churn) tăng gấp đôi.
</verification>`,
  },
  {
    id: 'freelance-agency-proposal-closer',
    title: 'Soạn Proposal & Báo Giá Freelance/Agency Chống Scope Creep',
    summary:
      'Biến brief lộn xộn của khách hàng thành đề xuất dịch vụ 3 tầng giá (Good-Better-Best), ranh giới phạm vi thép và lịch thanh toán an toàn.',
    category: 'Product & Business',
    model: 'GPT',
    difficulty: 'Starter',
    framework: 'Value-Based Tiered Proposal + Scope Guard',
    author: 'N3ON Studio',
    authorRole: 'Commercial Agency Director',
    tags: ['freelance', 'proposal', 'pricing', 'scope-creep'],
    votes: 294,
    copies: 1180,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'client_brief',
        label: 'Yêu cầu của khách hàng & bối cảnh dự án',
        placeholder: 'VD: Khách làm shop mỹ phẩm cần làm lại web bán hàng + tối ưu tốc độ + gắn pixel trong 3 tuần',
        defaultValue: 'Khách hàng B2B muốn làm lại landing page giới thiệu sản phẩm SaaS, tích hợp form nhận lead vào CRM và viết lại toàn bộ copy trong 2 tuần',
      },
      {
        key: 'pricing_terms',
        label: 'Khung ngân sách / đơn giá & điều kiện của bạn',
        placeholder: 'VD: Giá mục tiêu 25-40 triệu, cọc 50%, tối đa 2 vòng sửa',
        defaultValue: 'Ngân sách mục tiêu 20-35 triệu VND, tạm ứng 50% khi khởi động, tối đa 2 vòng chỉnh sửa mỗi milestone',
      },
    ],
    content: `<role>
Bạn là Commercial Agency Director chuyên định giá theo giá trị (Value-Based Pricing) và thiết kế hợp đồng dịch vụ chống phát sinh (anti-scope-creep).
</role>

<context>
- Brief từ khách hàng:
"""
{{client_brief}}
"""
- Khung giá & điều kiện thương mại: {{pricing_terms}}
</context>

<input_normalization>
Nếu brief khách hàng quá ngắn ("báo giá làm app giống Shopee"), sai chính tả hoặc thiếu thời hạn bàn giao, hãy tự suy luận 2 kịch bản phạm vi khả dĩ, ghi 3 giả định rõ ràng và xuất ngay bộ proposal 3 gói sẵn sàng gửi mà không hỏi dò nhiều lần.
</input_normalization>

<constraints>
1. **Bắt buộc có mục "Ngoài Phạm Vi (Out of Scope)"** liệt kê tường minh các yêu cầu hay bị khách đòi thêm miễn phí và đơn giá Change Request.
2. Không viết văn phong năn nỉ hay hạ giá vô lý; giữ vị thế đối tác chuyên nghiệp giải quyết bài toán kinh doanh của khách.
3. Không hứa hẹn KPI doanh số nằm ngoài tầm kiểm soát kỹ thuật (cấm cam kết "chắc chắn x3 doanh thu").
</constraints>

<output_format>
1. **Tóm Tắt Bài Toán & Kết Quả Kinh Doanh Cho Khách:** Đúng ngôn ngữ ROI của khách hàng.
2. **Bảng So Sánh 3 Gói Giải Pháp (Essential / Recommended / Growth):** Chia cột \`Hạng mục bàn giao | Thời gian | Giá trị mang lại | Mức đầu tư\`.
3. **Lộ Trình Bàn Giao & Mốc Thanh Toán (Milestones):** Chia % thanh toán gắn liền điều kiện nghiệm thu rõ ràng theo {{pricing_terms}}.
4. **Điều Khoản Ranh Giới Phạm Vi (Anti-Scope-Creep) & Email Gửi Kèm Sẵn Sàng Dùng:** Bao gồm số vòng sửa, SLA phản hồi và chi phí phát sinh minh bạch.
</output_format>

<verification>
Rà lại toàn văn bản: không mơ hồ ở tiêu chí nghiệm thu ("đẹp", "ổn"), có edge case xử lý khi khách chậm gửi tài liệu đầu vào, sẵn sàng copy-paste gửi khách ngay.
</verification>`,
  },
  {
    id: 'feature-prioritization-rice-roadmap',
    title: 'Chấm Điểm Ưu Tiên Backlog (RICE + Kano) & Lộ Trình Quý',
    summary:
      'Dọn sạch danh sách tính năng hỗn độn từ sếp, sales và người dùng thành bảng xếp hạng RICE minh bạch, nhóm Now-Next-Later và lý do từ chối khéo.',
    category: 'Product & Business',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'RICE Scoring + Kano Model + Now-Next-Later',
    author: 'N3ON Studio',
    authorRole: 'Staff Product Manager',
    tags: ['roadmap', 'prioritization', 'rice', 'product-management'],
    votes: 229,
    copies: 740,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'backlog_items',
        label: 'Danh sách tính năng / yêu cầu đang tranh cãi',
        placeholder: 'Dán danh sách tính năng thô từ sếp, sales, CSKH hoặc người dùng...',
        defaultValue: '1) Dark mode, 2) Đăng nhập Google/Apple một chạm, 3) Xuất báo cáo PDF cho kế toán, 4) Tích hợp thanh toán QR tự động, 5) Chatbot AI hỏi đáp, 6) Sửa lỗi tìm kiếm chậm trên mobile',
      },
      {
        key: 'team_capacity',
        label: 'Năng lực đội ngũ & mục tiêu quý này',
        placeholder: 'VD: 2 backend + 1 frontend trong 6 tuần, mục tiêu tăng tỷ lệ kích hoạt trả phí',
        defaultValue: 'Team 3 dev trong 1 quý (12 tuần), mục tiêu số 1 là tăng tỷ lệ chuyển đổi từ dùng thử sang trả phí thêm 20%',
      },
    ],
    content: `<role>
Bạn là Staff Product Manager chuyên điều phối roadmap sản phẩm bằng mô hình RICE kết hợp phân loại Kano và quản trị kỳ vọng các bên liên quan.
</role>

<context>
- Danh sách ý tưởng / yêu cầu đầu vào:
"""
{{backlog_items}}
"""
- Năng lực triển khai & North Star quý: {{team_capacity}}
</context>

<input_normalization>
Nếu danh sách backlog viết cộc lốc, thiếu ước lượng Effort/Reach hoặc sai chính tả, hãy tự chấm điểm tham chiếu minh bạch theo nhóm tác động điển hình, nêu tối đa 3 giả định chấm điểm và xuất bảng ưu tiên hoàn chỉnh mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Mọi điểm RICE (Reach, Impact, Confidence, Effort) phải giải thích công thức và lý do** — cấm gán điểm cảm tính không căn cứ.
2. Bắt buộc chọn ít nhất 2 hạng mục đưa vào nhóm **Park / Not Now** kèm lý do định lượng để tránh phình phạm vi.
3. Không tự bịa số liệu traffic hay công năng dev thực tế — đánh dấu \`[ƯỚC LƯỢNG CẦN CHỐT VỚI TECH LEAD]\` ở cột Effort.
</constraints>

<output_format>
1. **Bảng Chấm Điểm RICE & Phân Loại Kano:** Cột \`Tính năng | Nhóm Kano | Reach | Impact | Confidence | Effort | RICE Score | Quyết định\`.
2. **Lộ Trình Now / Next / Later Khớp Với {{team_capacity}}:** Nêu rõ dependencies kỹ thuật và rủi ro trễ hạn.
3. **Bộ Script Từ Chối / Trì Hoãn Khéo Với Stakeholders:** Cách giải thích ngắn gọn bằng số liệu cho Sales/Ban giám đốc khi tính năng họ thích bị xếp sau.
4. **Checklist Điều Chỉnh Sau 2 Tuần Sprint:** Chỉ số dẫn dắt cần đo để xác nhận quyết định ưu tiên đúng hướng.
</output_format>

<verification>
Kiểm tra lại phép tính \`(Reach * Impact * Confidence) / Effort\` cho từng dòng; đảm bảo tổng Effort của nhóm "Now" không vượt quá năng lực thực tế trong {{team_capacity}}.
</verification>`,
  },
  {
    id: 'investor-fundraising-qa-prep',
    title: 'Đấu Tập Hỏi Xoáy Đáp Xoay Gọi Vốn Nhà Đầu Tư (VC / Angel Q&A)',
    summary:
      'Mô phỏng 12 câu hỏi hóc búa nhất từ quỹ đầu tư về traction, moat, unit economics và chuẩn bị khung trả lời sắc bén không né tránh.',
    category: 'Product & Business',
    model: 'GPT',
    difficulty: 'Studio',
    framework: 'VC Investment Committee Stress-Test',
    author: 'N3ON Studio',
    authorRole: 'Venture Fundraising Advisor',
    tags: ['fundraising', 'investor-qa', 'pitch-deck', 'startup'],
    votes: 198,
    copies: 615,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'company_snapshot',
        label: 'Tóm tắt công ty, traction & số liệu hiện tại',
        placeholder: 'VD: B2B SaaS logistics, 45 khách trả phí, MRR $8k, burn $12k/tháng, churn 4%/tháng',
        defaultValue: 'Nền tảng EdTech B2B2C cho trung tâm ngoại ngữ, 30 trung tâm đang dùng, doanh thu 180tr/tháng, tăng trưởng 12%/tháng, đang gọi vòng Seed 300k USD',
      },
      {
        key: 'weak_spots',
        label: 'Điểm yếu hoặc câu hỏi bạn đang sợ bị hỏi nhất',
        placeholder: 'VD: Sợ bị hỏi Google/Microsoft ra tính năng tương tự hoặc churn cao ở gói nhỏ',
        defaultValue: 'Lo ngại nhà đầu tư xoáy vào quy mô thị trường ngách nhỏ, khả năng cạnh tranh với ông lớn và chi phí triển khai thủ công cho từng trung tâm',
      },
    ],
    content: `<role>
Bạn là Senior Venture Partner trong Hội đồng Đầu tư (Investment Committee) đóng vai người phản biện sắc sảo, đồng thời là cố vấn chiến lược gọi vốn cho founder.
</role>

<context>
- Hồ sơ công ty & số liệu hiện tại:
"""
{{company_snapshot}}
"""
- Điểm yếu nhạy cảm cần chuẩn bị: {{weak_spots}}
</context>

<input_normalization>
Nếu founder cung cấp số liệu thiếu (chưa có LTV/CAC, runway hoặc tỷ lệ giữ chân), sai chính tả hoặc diễn đạt rời rạc, hãy tự liệt kê các khoảng trống số liệu mà VC chắc chắn sẽ hỏi, nêu 2–3 giả định bối cảnh gọi vốn và dựng bộ Q&A stress-test đầy đủ mà không chờ hỏi thêm.
</input_normalization>

<constraints>
1. **Cấm viết câu trả lời né tránh, đánh bóng hay nói dối số liệu** — dạy founder thừa nhận giới hạn trung thực đi kèm kế hoạch xử lý cụ thể.
2. Không bịa benchmark quỹ hay tỷ lệ ngành; mọi ví dụ chứng minh ngoài hồ sơ phải gắn \`[ĐIỀN SỐ LIỆU DATA ROOM CỦA BẠN]\`.
3. Phải xoáy sâu trực tiếp vào {{weak_spots}} thay vì chỉ hỏi các câu cơ bản chung chung.
</constraints>

<output_format>
1. **Chẩn Đoán 4 Cờ Đỏ (Red Flags) Trong Mắt Nhà Đầu Tư:** Điểm nào khiến VC bấm nút "Pass" trong 5 phút đầu.
2. **12 Câu Hỏi Hóc Búa Nhất & Khung Trả Lời 45 Giây:** Phân nhóm (Traction & Churn, Moat & Cạnh tranh, Unit Economics & Sử dụng vốn, Team & Timing) kèm "Bẫy cần tránh".
3. **Danh Mục Tài Liệu Data Room Bắt Buộc Chuẩn Bị Trước Buổi Pitch:** Checklist số liệu cần xuất sẵn để không lúng túng khi Due Diligence.
4. **Kịch Bản Xử Lý Khi Không Biết Câu Trả Lời Ngay Tại Chỗ:** Cách ghi điểm uy tín và follow-up trong 24 giờ.
</output_format>

<verification>
Tự kiểm: từng câu trả lời không vượt quá 120 từ để nói trọn trong 45 giây; bao phủ trọn vẹn tình huống số liệu xấu lẫn câu hỏi "tại sao là bây giờ / tại sao là team bạn".
</verification>`,
  },
  {
    id: 'local-sme-fb-retail-launch-plan',
    title: 'Kế Hoạch Mở Quán F&B / Shop Bán Lẻ & Chốt Đơn 30 Ngày Đầu',
    summary:
      'Lập kế hoạch khai trương thực tế cho mô hình kinh doanh địa phương: tính điểm hòa vốn theo ngày, phễu kéo khách bán kính 3km và kịch bản giữ chân quay lại.',
    category: 'Product & Business',
    model: 'GPT',
    difficulty: 'Starter',
    framework: 'Local Retail Launch + Daily Break-Even Ops',
    author: 'N3ON Studio',
    authorRole: 'Retail & F&B Operations Strategist',
    tags: ['sme', 'retail', 'fb-business', 'launch-plan'],
    votes: 264,
    copies: 910,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'store_model',
        label: 'Loại hình cửa hàng / quán, vị trí & sản phẩm chủ lực',
        placeholder: 'VD: Quán cà phê mang đi 20m2 gần cụm văn phòng Cầu Giấy, giá ly 25k-38k',
        defaultValue: 'Tiệm bánh ngọt thủ công & trà sữa quy mô nhỏ tại khu dân cư đông đúc, đơn trung bình 65.000đ/khách, bán tại chỗ và giao hàng quanh 3km',
      },
      {
        key: 'budget_staff',
        label: 'Chi phí cố định hàng tháng, vốn marketing & nhân sự',
        placeholder: 'VD: Mặt bằng 15tr/tháng, 2 nhân viên, vốn marketing tháng đầu 8tr',
        defaultValue: 'Tiền thuê 18 triệu/tháng, 3 nhân sự xoay ca, ngân sách marketing khai trương 10 triệu VND',
      },
    ],
    content: `<role>
Bạn là Chuyên gia Vận hành & Marketing Bán Lẻ / F&B thực chiến tại Việt Nam, chuyên tối ưu dòng tiền và tỷ lệ quay lại cho chủ hộ kinh doanh vừa và nhỏ.
</role>

<context>
- Mô hình cửa hàng & sản phẩm chủ lực:
"""
{{store_model}}
"""
- Chi phí cố định & nguồn lực tháng đầu: {{budget_staff}}
</context>

<input_normalization>
Nếu chủ quán nhập yêu cầu sơ sài ("sắp mở quán ăn nhỏ cần tư vấn bán hàng"), sai chính tả hoặc chưa rõ biên lợi nhuận gộp (COGS), hãy tự suy luận mức COGS phổ biến của ngành, ghi rõ 3 giả định tài chính ở đầu và xuất ngay kế hoạch chạy thực tế 30 ngày không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm đề xuất các chiến dịch đốt tiền hoành tráng kiểu tập đoàn**; mọi ý tưởng kéo khách phải phù hợp với ngân sách trong {{budget_staff}} và bán kính địa phương.
2. Không bịa giá mặt bằng hay chi phí nguyên vật liệu cố định — ghi rõ \`[THAY BẰNG GIÁ NHẬP THỰC TẾ]\` ở bảng tính hòa vốn.
3. Mọi chương trình khuyến mãi khai trương phải kèm điều kiện khóa biên lợi nhuận để không "càng bán càng lỗ".
</constraints>

<output_format>
1. **Bảng Tính Điểm Hòa Vốn Theo Ngày & Theo Giờ:** Số đơn tối thiểu mỗi ngày để hòa chi phí mặt bằng + nhân sự + nguyên liệu.
2. **Chiến Lược Khai Trương Bán Kính 3km (Tuần 1–2):** Tận dụng Google Maps (GBP), cộng đồng khu dân cư, seeding nhóm văn phòng/cư dân và ưu đãi mồi kéo lần 1.
3. **Cơ Chế Giữ Chân Khách Quay Lại (Tuần 3–4):** Thẻ tích điểm đơn giản, Zalo OA/Mini-group, combo khung giờ vắng khách (14h–17h).
4. **Checklist Vận Hành & Chống Thất Thoát 7 Ngày Đầu:** Kiểm soát tồn kho, chất lượng đồng đều, thời gian ra món và thu thập đánh giá 5 sao thật.
</output_format>

<verification>
Rà soát phép tính số đơn hòa vốn/ngày và xử lý trường hợp biên: tuần đầu mưa bão vắng khách hoặc đơn app giao đồ ăn bị chiết khấu cao.
</verification>`,
  },
  {
    id: 'partnership-affiliate-deal-structurer',
    title: 'Thiết Kế Cấu Trúc Hợp Tác Đối Tác / Affiliate & Chia Doanh Thu',
    summary:
      'Xây dựng cơ chế chia sẻ hoa hồng win-win, cơ chế tracking chống gian lận, KPI tối thiểu và kịch bản pitch gửi đối tác B2B/KOL.',
    category: 'Product & Business',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Win-Win Partner Economics + Deal Term Sheet',
    author: 'N3ON Studio',
    authorRole: 'Head of Strategic Partnerships',
    tags: ['partnership', 'affiliate', 'b2b-deal', 'revenue-share'],
    votes: 176,
    copies: 520,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'deal_context',
        label: 'Sản phẩm của bạn & chân dung đối tác muốn hợp tác',
        placeholder: 'VD: Phần mềm quản lý spa muốn bắt tay với nhà cung cấp máy thẩm mỹ và KOL ngành làm đẹp',
        defaultValue: 'Sản phẩm khóa học & công cụ tự động hóa cho chủ shop online; muốn hợp tác phân phối qua các kế toán dịch vụ và KOC hướng dẫn bán hàng',
      },
      {
        key: 'margin_rules',
        label: 'Giá bán, biên lợi nhuận tối đa có thể chia & kỳ vọng',
        placeholder: 'VD: Giá gói 5 triệu/năm, tối đa chia 25-30% đơn đầu hoặc 15% recurring',
        defaultValue: 'Gói dịch vụ 3.6 triệu/năm, biên gộp 75%, có thể chi tối đa 30% doanh thu năm đầu hoặc 15% định kỳ trọn đời nếu đạt ngưỡng tối thiểu',
      },
    ],
    content: `<role>
Bạn là Head of Strategic Partnerships chuyên thiết kế cấu trúc chia sẻ doanh thu (Revenue Share / Affiliate) bền vững và bảo vệ biên lợi nhuận doanh nghiệp.
</role>

<context>
- Bối cảnh sản phẩm & đối tác mục tiêu:
"""
{{deal_context}}
"""
- Khung biên lợi nhuận & giới hạn chia sẻ: {{margin_rules}}
</context>

<input_normalization>
Nếu thông tin đầu vào còn thiếu mô hình thanh toán, thời gian hoàn tiền hoặc gõ tắt/sai chính tả, hãy tự suy luận 2 nhóm đối tác chính (đối tác giới thiệu thụ động vs đối tác đồng triển khai), nêu 3 giả định ở đầu và hoàn chỉnh cấu trúc deal mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Bắt buộc thiết kế cơ chế chống gian lận & hoàn hủy đơn (Clawback)** — chỉ chốt hoa hồng sau khi hết thời gian hoàn tiền.
2. Cấm chia mức hoa hồng vượt trần {{margin_rules}}; phải tính thử kịch bản xấu nhất khi đối tác chạy quảng cáo đè từ khóa thương hiệu.
3. Rõ ràng các điều khoản không mang tính tư vấn pháp lý chính thức (\`[CẦN LUẬT SƯ RÀ SOÁT HỢP ĐỒNG CHÍNH THỨC]\` nếu dùng làm phụ lục ký kết).
</constraints>

<output_format>
1. **Bảng Cấu Trúc Hoa Hồng 3 Bậc (Tiered Incentive Matrix):** Phân biệt Partner Referral, Co-selling Partner và White-label/Reseller kèm điều kiện giữ hạng.
2. **Quy Định Tracking, Attribution Window & Điều Khoản Bảo Vệ (Clawback / Brand Bidding):** Ngăn tự giới thiệu hoặc tranh chấp khách trùng.
3. **Bộ Tài Liệu Kích Hoạt Đối Tác (Partner Enablement Kit):** Những gì bạn chuẩn bị sẵn để đối tác chỉ việc bán trong 15 phút.
4. **2 Mẫu Tin Nhắn / Email Chào Hợp Tác Cá Nhân Hóa:** Gọn, chỉ thẳng lợi ích cho tệp khách của họ, sẵn sàng gửi ngay.
</output_format>

<verification>
Kiểm tra edge case: khách đến từ nhiều đối tác (Last-touch vs First-touch), khách nâng cấp gói hoặc hủy gia hạn giữa kỳ; đảm bảo tính nhất quán với {{margin_rules}}.
</verification>`,
  },
  {
    id: 'customer-feedback-theme-miner',
    title: 'Khai Thác Phản Hồi Khách Hàng Thành Hành Động (VoC Miner)',
    summary:
      'Gom hàng chục bình luận, ticket CSKH, review 1–5 sao lộn xộn thành bản đồ cụm nỗi đau theo tần suất, trích dẫn nguyên văn và quyết định sửa ngay.',
    category: 'Product & Business',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'Voice of Customer (VoC) Thematic Coding',
    author: 'N3ON Studio',
    authorRole: 'Customer Insights Lead',
    tags: ['customer-feedback', 'voc', 'reviews', 'ux-insights'],
    votes: 242,
    copies: 860,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'raw_feedback',
        label: 'Dữ liệu phản hồi thô (review, chat CSKH, khảo sát...)',
        placeholder: 'Dán toàn bộ review, comment, nội dung ticket hỗ trợ vào đây...',
        defaultValue: '- "App hay nhưng lúc xuất file PDF toàn bị lỗi font tiếng Việt"\n- "Nhân viên tư vấn nhiệt tình nhưng giao hàng chậm hơn hẹn 2 ngày"\n- "Giá gói Pro hơi chát cho team 2 người, giá mà có gói mini 199k"\n- "Mục tìm kiếm không hiểu gõ không dấu, kiếm mãi chẳng ra đơn cũ"',
      },
      {
        key: 'analysis_goal',
        label: 'Mục tiêu ưu tiên xử lý & bối cảnh sản phẩm',
        placeholder: 'VD: Giảm ticket hỗ trợ tuần tới và ưu tiên bản vá sprint sắp tới',
        defaultValue: 'Tìm ra top nguyên nhân gây mất khách để đưa vào sprint sửa lỗi tuần tới và viết lại trang FAQ hỗ trợ',
      },
    ],
    content: `<role>
Bạn là Senior Customer Insights Lead chuyên mã hóa định tính dữ liệu Voice of Customer (VoC) thành quyết định sản phẩm và vận hành đo lường được.
</role>

<context>
- Dữ liệu phản hồi thô của khách hàng:
"""
{{raw_feedback}}
"""
- Mục tiêu sử dụng kết quả: {{analysis_goal}}
</context>

<input_normalization>
Nếu dữ liệu thô lẫn lộn ngôn ngữ không dấu, teencode, sai chính tả hoặc thiếu nhãn thời gian/kênh nguồn, hãy tự chuẩn hóa ngữ nghĩa trong khi **giữ nguyên trích dẫn gốc (verbatim)** làm bằng chứng, nêu rõ giới hạn cỡ mẫu và xuất phân tích ngay không hỏi lại.
</input_normalization>

<constraints>
1. **Không tự bịa số lượng thống kê** nếu {{raw_feedback}} ít mẫu — đếm chính xác đúng số mục có trong đầu vào; gắn \`[MẪU NHỎ - CẦN ĐỐI CHIẾU THÊM DỮ LIỆU]\` nếu dưới 15 phản hồi.
2. Không làm loãng phản hồi bằng nhận xét chung chung; mọi cụm chủ đề (theme) phải gắn ít nhất 1 câu trích nguyên văn của khách.
3. Tách rạch ròi giữa **Triệu chứng khách nói** và **Giải pháp gốc nên làm** (khách hay tự đề xuất tính năng sai hướng).
</constraints>

<output_format>
1. **Bảng Tổng Hợp Cụm Chủ Đề (Theme Matrix):** \`Chủ đề | Nhóm (Bug / UX / Pricing / Ops / Khen ngợi) | Số lượt nhắc | Mức độ khẩn cấp | Trích dẫn nguyên văn\`.
2. **Top 3 Hành Động "Quick Win" Làm Ngay Trong 7 Ngày:** Phân biệt việc sửa code, sửa nội dung hướng dẫn và sửa quy trình CSKH.
3. **Những "Điểm Sáng" Nên Đưa Vào Copy Bán Hàng:** Tận dụng chính ngôn từ thật khách dùng để khen.
4. **Checklist Thẻ Tag Phân Loại Cho Đội CSKH Từ Ngày Mai:** Giúp đo xu hướng tuần sau chính xác hơn hướng tới {{analysis_goal}}.
</output_format>

<verification>
Đối chiếu từng con số đếm và câu trích dẫn khớp 100% với {{raw_feedback}}; kiểm tra tính khả thi hành động cho cả team Product và Support.
</verification>`,
  },

  // ==================== RESEARCH & DATA (8) ====================
  {
    id: 'ab-test-experiment-stat-designer',
    title: 'Thiết Kế A/B Test Chuẩn Thống Kê & Chống Bẫy Nhìn Số Sớm',
    summary:
      'Tính cỡ mẫu, xác định MDE, chọn metric chính/guardrail và xuất checklist phân tích tránh p-hacking, novelty effect và Simpson’s Paradox.',
    category: 'Research & Data',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'Frequentist Power Analysis + Guardrail Design',
    author: 'N3ON Studio',
    authorRole: 'Principal Experimentation Scientist',
    tags: ['ab-testing', 'statistics', 'experimentation', 'analytics'],
    votes: 235,
    copies: 710,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'experiment_hypothesis',
        label: 'Giả thuyết thay đổi & chỉ số muốn cải thiện',
        placeholder: 'VD: Đổi nút checkout thành thanh toán 1 bước giúp tăng tỷ lệ hoàn tất đơn từ 3.2% lên 3.8%',
        defaultValue: 'Thay đổi luồng onboarding từ form 5 bước sang 2 bước trên web để tăng tỷ lệ kích hoạt tài khoản trong 24h (hiện tại là 28%)',
      },
      {
        key: 'traffic_baseline',
        label: 'Lưu lượng hiện có & đơn vị ngẫu nhiên hóa',
        placeholder: 'VD: 12.000 user mới/tuần, mức tăng tối thiểu đáng làm MDE = +10% tương đối',
        defaultValue: 'Khoảng 8.000 người đăng ký mới mỗi tuần, alpha=0.05, power=0.80, muốn phát hiện mức tăng tối thiểu +3 điểm phần trăm (28% lên 31%)',
      },
    ],
    content: `<role>
Bạn là Principal Experimentation Scientist chuyên thiết kế thử nghiệm A/B quy mô lớn, ngăn chặn sai lầm thống kê (peeking, SRM, Simpson's Paradox).
</role>

<context>
- Giả thuyết & thay đổi dự kiến:
"""
{{experiment_hypothesis}}
"""
- Baseline traffic & tham số thống kê: {{traffic_baseline}}
</context>

<input_normalization>
Nếu người dùng mô tả sơ sài ("muốn test đổi màu nút xem có tăng đơn không") hoặc thiếu traffic/MDE/power, sai chính tả, hãy dùng chuẩn mặc định ngành (\`alpha = 0.05\`, \`power = 0.80\`, test 2 đuôi), nêu rõ tối đa 3 giả định thống kê và xuất trọn gói thiết kế thí nghiệm không cần hỏi lại.
</input_normalization>

<constraints>
1. **Ghi rõ công thức tính cỡ mẫu xấp xỉ** (\`n = 2 * ((Z_alpha + Z_beta)^2 * p * (1 - p)) / delta^2\` hoặc ước lượng phương sai) và kiểm tra tính khả thi theo số tuần chạy thực tế.
2. **Bắt buộc có Guardrail Metrics** (chỉ số bảo vệ chống gian lận tăng giả tạo như tỷ lệ hủy đơn, thời gian tải trang, tỷ lệ lỗi).
3. Cấm khuyến nghị "thấy xanh sau 2 ngày là tắt test chạy luôn" — cảnh báo rõ lỗi Peeking / Sequential testing nếu không dùng alpha-spending.
</constraints>

<output_format>
1. **Đặc Tả Giả Thuyết & Biến Kiểm Nghiệm:** Unit of Randomization (User vs Session), Control vs Variant, Primary Metric và 3 Guardrail Metrics.
2. **Ước Lượng Cỡ Mẫu & Thời Gian Chạy Khuyến Nghị:** Bảng kịch bản theo 3 mức MDE dựa trên {{traffic_baseline}} (tính đủ chu kỳ tuần chống hiệu ứng cuối tuần).
3. **Kế Hoạch Kiểm Tra Chất Lượng Dữ Liệu (Pre-Analysis Sanity Checks):** Sample Ratio Mismatch (SRM chi-square test), kiểm tra logging bắn thiếu ở biến thể mới, Novelty/Primacy effect.
4. **Ma Trận Ra Quyết Định Sau Thí Nghiệm:** Cả 4 tình huống (Primary tăng + Guardrail ổn / Primary không đổi / Guardrail tụt / Kết quả trái chiều giữa Mobile vs Desktop).
</output_format>

<verification>
Tự kiểm toán lại công thức cỡ mẫu, kiểm tra xem đơn vị phân bổ (randomization unit) có bị rò rỉ chéo giữa thiết bị hay cùng tổ chức B2B không.
</verification>`,
  },
  {
    id: 'python-pandas-eda-script-generator',
    title: 'Sinh Script Python Pandas/Polars Khám Phá Dữ Liệu (EDA) Sẵn Chạy',
    summary:
      'Viết bộ script Python sạch hoàn chỉnh để làm sạch cột bẩn, phát hiện ngoại lai, tìm tương quan ẩn và xuất bảng tóm tắt chất lượng dữ liệu.',
    category: 'Research & Data',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Systematic EDA + Data Quality Pipeline',
    author: 'N3ON Studio',
    authorRole: 'Staff Data Scientist',
    tags: ['python', 'pandas', 'eda', 'data-cleaning'],
    votes: 287,
    copies: 965,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'dataset_schema',
        label: 'Mô tả file dữ liệu, các cột & vấn đề nghi ngờ',
        placeholder: 'VD: File orders.csv 200k dòng gồm order_id, created_at, customer_id, amount, status, channel...',
        defaultValue: 'File sales_2026.csv (~150.000 dòng) có các cột: order_id, order_date, customer_id, category, unit_price, quantity, discount_pct, status, region; nghi ngờ trùng order_id, sai định dạng ngày và có giá âm',
      },
      {
        key: 'analysis_questions',
        label: 'Câu hỏi kinh doanh cần trả lời từ bộ dữ liệu',
        placeholder: 'VD: Tìm nguyên nhân sụt giảm AOV tháng gần nhất và phân nhóm khách mua lặp lại',
        defaultValue: 'Làm sạch dữ liệu, tìm dị thường doanh thu theo kênh/vùng, phân tích phân bố giá trị đơn hàng và phát hiện yếu tố kéo giảm đơn hoàn tất',
      },
    ],
    content: `<role>
Bạn là Staff Data Scientist chuyên thiết kế từng bước pipeline Exploratory Data Analysis (EDA) & Data Quality Audit bằng Python (pandas/numpy/polars) sạch, chạy mượt và kiểm chứng dị thường dữ liệu.
</role>

<context>
- Cấu trúc dữ liệu đầu vào:
"""
{{dataset_schema}}
"""
- Câu hỏi cần giải đáp: {{analysis_questions}}
</context>

<input_normalization>
Nếu người dùng chỉ mô tả sơ sài, mơ hồ kiểu file hoặc sai chính tả tên cột, thiếu kiểu dữ liệu, hãy tự suy luận từ điển mapping cột linh hoạt ở đầu script, nêu 2–3 giả định hợp lý về định dạng ngày/tiền tệ và cung cấp code Python đầy đủ sẵn sàng chạy ngay mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Code Python phải hoàn chỉnh 100%, không dấu \`...\`, không hàm giả stub**, kèm đầy đủ \`import\` và xử lý ngoại lệ đọc file (\`encoding='utf-8-sig'\`, fallback kiểu số).
2. **Cấm tự bịa số liệu thống kê hay kết quả phân tích giả** — mọi chỉ số thiếu cột đầu vào phải gắn nhãn \`[CẦN BỔ SUNG CỘT DỮ LIỆU]\`; tuyệt đối không âm thầm \`dropna()\` làm mất dấu nguyên nhân lỗi.
3. Chỉ rõ các bẫy kiểu dữ liệu hay gặp (ngày tháng hỗn hợp DD/MM vs MM/DD, chuỗi có ký tự tiền tệ, trùng khóa chính).
</constraints>

<output_format>
1. **Bản Đồ Kiểm Toán Chất Lượng Dữ Liệu (6-Step Data Quality Matrix):** Liệt kê 6 bước kiểm tra bắt buộc (Missingness, Duplicates, Type Mismatch, Range Outliers, Date Gaps, Categorical Typos).
2. **Script Python EDA Hoàn Chỉnh Sẵn Sàng Chạy:** Chia thành các hàm mô-đun rõ ràng (\`load_and_audit\`, \`clean_transactions\`, \`detect_anomalies_iqr\`, \`generate_summary_tables\`) trả lời trực tiếp {{analysis_questions}}.
3. **Hướng Dẫn Chạy Nhanh & Bảng Diễn Giải Kết Quả:** Cách đọc \`skewness\`, \`p50\` vs \`p95\`, tỷ lệ dòng bị loại để ra quyết định tiếp theo.
4. **Checklist Tự Kiểm Định Script:** Kiểm tra edge cases trước khi đưa vào báo cáo chính thức.
</output_format>

<verification>
Rà soát code Python: không có lỗi cú pháp, xử lý được cột trống hoặc chia cho 0 khi tính tỷ lệ, không mutate DataFrame gốc gây lỗi \`SettingWithCopyWarning\`.
</verification>`,
  },
  {
    id: 'google-sheets-excel-formula-wizard',
    title: 'Pháp Sư Công Thức Excel & Google Sheets (XLOOKUP / QUERY / ARRAY)',
    summary:
      'Giải bài toán bảng tính phức tạp bằng công thức động chuẩn xác (XLOOKUP, SUMIFS, QUERY, LAMBDA), giải thích từng tham số và chống lỗi #N/A, #REF!.',
    category: 'Research & Data',
    model: 'DeepSeek',
    difficulty: 'Starter',
    framework: 'Dynamic Formula Engineering',
    author: 'N3ON Studio',
    authorRole: 'Spreadsheet & BI Architect',
    tags: ['excel', 'google-sheets', 'formulas', 'automation'],
    votes: 356,
    copies: 1420,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'sheet_problem',
        label: 'Mô tả cấu trúc bảng, tên cột/ô & kết quả muốn tính',
        placeholder: 'VD: Sheet DonHang cột A ngày, B mã NV, C trạng thái, D doanh số; tính tổng doanh số tháng 11 trừ đơn Hủy',
        defaultValue: 'Google Sheets có tab DonHang (A: Ngày, B: Mã sản phẩm, C: Trạng thái, D: Thành tiền) và tab DanhMuc (A: Mã sản phẩm, B: Nhóm hàng). Cần tự động kéo Nhóm hàng sang và lập bảng tổng hợp doanh thu theo Nhóm hàng trong tháng hiện tại nhưng bỏ qua đơn "Hủy" và "Hoàn"',
      },
      {
        key: 'platform_version',
        label: 'Nền tảng bảng tính & ràng buộc sử dụng',
        placeholder: 'VD: Google Sheets hoặc Excel 365 (không dùng VBA/Macro)',
        defaultValue: 'Google Sheets chuẩn (tương thích thêm phương án thay thế cho Excel 2021/365, không dùng script/VBA)',
      },
    ],
    content: `<role>
Bạn là Spreadsheet & BI Architect chuyên viết công thức động hiệu năng cao trên Excel 365 và Google Sheets (QUERY, MAP/LAMBDA, XLOOKUP, FILTER, ARRAYFORMULA).
</role>

<context>
- Bài toán bảng tính & vị trí ô/cột:
"""
{{sheet_problem}}
"""
- Môi trường & ràng buộc: {{platform_version}}
</context>

<input_normalization>
Nếu người dùng mô tả thiếu tọa độ cột cụ thể, viết sai chính tả tên hàm hoặc trộn lẫn khái niệm Excel với Google Sheets, hãy tự gán dải ô mẫu rõ ràng (VD: \`A2:D\`), nêu tối đa 2 giả định về định dạng ngày/ngăn cách dấu phẩy (\`,\` vs \`;\`) và đưa ngay công thức copy-dán dùng được luôn mà không hỏi lắt nhắt.
</input_normalization>

<constraints>
1. **Cung cấp chính xác cả biến thể dấu \`,\` (chuẩn US) và lưu ý đổi sang \`;\` (locale Việt Nam/Châu Âu)** để người dùng dán vào không bị lỗi \`Formula parse error\`.
2. Bắt buộc bọc xử lý lỗi (\`IFERROR\` / \`IFNA\` / kiểm tra ô trống \`IF(A2:A="",,)\`) và tránh hàm bay hơi (\`INDIRECT\`, \`OFFSET\`) gây giật file lớn.
3. Không gộp cú pháp chỉ có ở Google Sheets (như \`QUERY\`, \`ARRAYFORMULA\`) vào hướng dẫn cho Excel mà phải tách rõ 2 tab công thức nếu cần.
</constraints>

<output_format>
1. **Công Thức Dán Ngay (Copy-Ready):** Ghi rõ ô cần dán và công thức tối ưu nhất cho {{platform_version}} (kèm bản thay thế tương thích nếu dùng phiên bản cũ hơn).
2. **Giải Thích Từng Khúc Công Thức Bằng Tiếng Việt Dễ Hiểu:** Tại sao dùng tham số đó, dải ô khóa \`$\` ở đâu.
3. **Bảng Khắc Phục 4 Lỗi Thường Gặp (\`#N/A\`, \`#VALUE!\`, \`#REF!\`, Sai Locale \`;\`):** Cách kiểm tra dữ liệu text-vs-number hoặc khoảng trắng thừa (\`TRIM\`).
4. **Checklist Tự Kiểm Chứng Trên 3 Dòng Dữ Liệu Mẫu:** Cách đối chiếu tay xem kết quả công thức khớp 100%.
</output_format>

<verification>
Kiểm tra lại toàn bộ ngoặc đóng mở, phạm vi khóa dòng/cột và các edge case: ô trống ở cuối bảng, chuỗi có dấu cách thừa, ngày lưu dưới dạng text.
</verification>`,
  },
  {
    id: 'survey-questionnaire-bias-eliminator',
    title: 'Thiết Kế Bảng Khảo Sát & Khử Thiên Kiến Câu Hỏi (Survey Design)',
    summary:
      'Chuyển bản nháp khảo sát dẫn dắt thành bảng hỏi khoa học (Likert, hành vi thực, lọc spam) giúp tỷ lệ hoàn thành cao và dữ liệu sạch.',
    category: 'Research & Data',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'Behavioral Survey Methodology + Bias Audit',
    author: 'N3ON Studio',
    authorRole: 'Principal UX & Market Researcher',
    tags: ['survey', 'research-methods', 'bias-audit', 'ux-research'],
    votes: 184,
    copies: 540,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'survey_goal',
        label: 'Mục tiêu nghiên cứu & bản nháp câu hỏi (nếu có)',
        placeholder: 'VD: Khảo sát lý do khách ngừng dùng app học tiếng Anh sau 1 tháng; nháp: "Bạn có thấy app hữu ích không?"',
        defaultValue: 'Khảo sát mức độ hài lòng và sẵn sàng nâng cấp gói trả phí của người dùng app quản lý chi tiêu cá nhân; cần rút gọn dưới 3 phút để tránh bỏ dở',
      },
      {
        key: 'respondent_profile',
        label: 'Đối tượng trả lời & kênh phát khảo sát',
        placeholder: 'VD: Nhân viên văn phòng 22-35 tuổi, gửi qua email & popup trong app',
        defaultValue: 'Người đi làm 22–38 tuổi tại Việt Nam, gửi qua email và thông báo trong ứng dụng trên điện thoại',
      },
    ],
    content: `<role>
Bạn là Principal UX & Market Researcher chuyên thiết kế bảng hỏi định lượng khoa học, loại bỏ câu hỏi dẫn dắt (leading questions) và mệt mỏi khảo sát (survey fatigue).
</role>

<context>
- Mục tiêu nghiên cứu & đầu vào hiện có:
"""
{{survey_goal}}
"""
- Đối tượng & kênh thu thập: {{respondent_profile}}
</context>

<input_normalization>
Nếu đầu vào sơ sài, mơ hồ, lộn xộn hoặc viết sai chính tả và thiếu câu hỏi nháp, hãy tự suy luận cấu trúc 4 phần chuẩn từ câu sàng lọc (Screener) đến câu nhân khẩu học cuối bảng, nêu 3 giả định hợp lý về cỡ mẫu và xuất trọn bảng hỏi sẵn sàng dùng trên Google Forms/Typeform mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm viết câu hỏi gộp 2 ý (Double-barreled)**, câu dẫn dắt cảm xúc ("Bạn đồng ý sản phẩm này rất tiện phải không?"), hoặc thang đo mất cân đối.
2. **Cấm tự bịa tỷ lệ phản hồi hay kết quả khảo sát giả**; tách biệt Thái độ với Hành vi thực tế 7–30 ngày gần nhất để tránh nói dối xã giao; gắn \`[CẦN BỔ SUNG MỤC TIÊU CỠ MẪU]\` nếu chưa rõ lưu lượng.
3. Thời lượng trả lời phải giữ dưới mức làm mỏi trên mobile với {{respondent_profile}} (tối đa 10–12 câu cốt lõi + logic rẽ nhánh).
</constraints>

<output_format>
1. **Bảng Kiểm Toán Thiên Kiến & Sai Lầm Thiết Kế:** Chỉ ra lỗi và chuyển hóa câu yếu sang câu chuẩn.
2. **Bảng Hỏi Hoàn Chỉnh Đánh Số & Logic Rẽ Nhánh Sẵn Sàng Dùng (Markdown + JSON Logic):** Câu sàng lọc, câu hành vi, Likert 5 điểm neo rõ hai đầu, Attention check và câu mở cuối cùng.
3. **Kế Hoạch Pilot Test & Lọc Rác Dữ Liệu:** Dấu hiệu nhận diện người bấm bừa (Straight-lining / Speeders).
4. **Checklist Tự Kiểm Định & Khung Diễn Giải Sau Khi Thu Đủ Mẫu:** Tránh ngộ nhận tương quan thành nhân quả.
</output_format>

<verification>
Rà kiểm từng câu hỏi theo 4 tiêu chuẩn: trung lập, đơn nghĩa, đáp án loại trừ lẫn nhau (MECE) và luôn có lựa chọn "Không áp dụng / Khác".
</verification>`,
  },
  {
    id: 'cohort-churn-prediction-framework',
    title: 'Phân Tích Cohort & Mô Hình Cảnh Báo Sớm Rời Bỏ (Churn Radar)',
    summary:
      'Xây dựng bảng Cohort Retention theo tuần/tháng, tìm điểm gãy hành vi trước khi khách bỏ và thiết kế ma trận can thiệp giữ chân.',
    category: 'Research & Data',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'Cohort Survival Analysis + Leading Churn Signals',
    author: 'N3ON Studio',
    authorRole: 'Principal Retention Data Analyst',
    tags: ['cohort-analysis', 'churn', 'retention', 'analytics'],
    votes: 215,
    copies: 685,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'product_retention_info',
        label: 'Mô hình kinh doanh, dữ liệu hiện có & tình trạng rời bỏ',
        placeholder: 'VD: SaaS thuê bao tháng, sau 3 tháng chỉ còn 40% khách gia hạn, có log đăng nhập và ticket lỗi',
        defaultValue: 'Ứng dụng học tập & làm việc thu phí theo tháng/quý; tỷ lệ hủy gói tăng mạnh vào tuần thứ 3 và kỳ gia hạn đầu tiên; hiện có bảng users, subscriptions và activity_events',
      },
      {
        key: 'action_constraints',
        label: 'Khả năng can thiệp & công cụ phân tích của team',
        placeholder: 'VD: Dùng SQL/Metabase + gửi email/Zalo tự động theo trigger hành vi',
        defaultValue: 'Có thể chạy SQL trên PostgreSQL, gắn cờ cảnh báo trên dashboard nội bộ và kích hoạt luồng email/in-app message giữ chân',
      },
    ],
    content: `<role>
Bạn là Principal Retention Data Analyst chuyên phân tích sinh tồn (Survival / Cohort Analysis) và xây dựng hệ thống cảnh báo sớm rời bỏ (Early Churn Warning).
</role>

<context>
- Mô hình sản phẩm & dữ liệu hành vi hiện có:
"""
{{product_retention_info}}
"""
- Công cụ truy vấn & kênh can thiệp: {{action_constraints}}
</context>

<input_normalization>
Nếu dữ liệu mô tả sơ sài (chưa rõ định nghĩa "active user", sai chính tả tên bảng hoặc lẫn khách dùng thử với khách trả tiền), hãy tự đề xuất định nghĩa chuẩn tách riêng Trial Drop-off và Paid Churn, ghi 3 giả định dữ liệu ở đầu và triển khai khung phân tích đầy đủ không hỏi lại.
</input_normalization>

<constraints>
1. **Cấm trộn lẫn Voluntary Churn (chủ động hủy) với Involuntary Churn (thẻ hết hạn / thanh toán lỗi)** — đây là hai bài toán xử lý hoàn toàn khác nhau.
2. Không tự bịa hệ số tương quan giả; mọi "chỉ báo sớm (Leading Indicator)" phải kèm cách kiểm chứng Precision/Recall trên dữ liệu lịch sử.
3. Đảm bảo phân tích tách được yếu tố mùa vụ và thay đổi chất lượng nguồn kênh thu hút khách.
</constraints>

<output_format>
1. **Ma Trận Phân Loại Churn & Điểm Gãy Vòng Đời:** Phân biệt Day-1/Week-1 Activation Drop vs Mid-term Habit Decay vs Renewal Cliff.
2. **Thiết Kế Truy Vấn Cohort & Chấm Điểm Rủi Ro (Health Score Framework):** Kèm mẫu SQL chuẩn cho PostgreSQL/BigQuery tính Cohort Matrix theo tháng đăng ký và tín hiệu suy giảm tần suất 14 ngày gần nhất.
3. **Playbook Can Thiệp Theo Ngưỡng Rủi Ro (Green / Yellow / Red):** Kênh, thông điệp và ưu đãi khôi phục mà không tạo thói quen "dọa hủy để xin giảm giá".
4. **Checklist Kiểm Định Hiệu Quả Sau 30 Ngày:** Cách tạo nhóm đối chứng (Holdout group) đo hiệu quả giữ chân ròng (Incremental Lift).
</output_format>

<verification>
Rà kiểm các edge case trong công thức retention: khách tạm dừng gói (pause), gia hạn trễ (grace period), nâng/hạ bậc gói và xử lý múi giờ ngày đăng ký.
</verification>`,
  },
  {
    id: 'market-sizing-tam-sam-som-estimator',
    title: 'Ước Tính Quy Mô Thị Trường TAM / SAM / SOM Từ Dữ Liệu Gốc',
    summary:
      'Tính quy mô thị trường minh bạch bằng cả hai phương pháp Top-Down và Bottom-Up, đối chiếu độ lệch và ghi nguồn giả định kiểm chứng được.',
    category: 'Research & Data',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Dual Top-Down & Bottom-Up Market Sizing',
    author: 'N3ON Studio',
    authorRole: 'Principal Market Strategy Analyst',
    tags: ['market-sizing', 'tam-sam-som', 'strategy', 'research'],
    votes: 204,
    copies: 670,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'target_market_offer',
        label: 'Sản phẩm, giá bán dự kiến & phạm vi địa lý',
        placeholder: 'VD: Phần mềm chấm công + tính lương cho chuỗi bán lẻ 5-50 nhân viên tại TP.HCM & Hà Nội, giá 499k/tháng',
        defaultValue: 'Nền tảng quản lý kho & đơn sỉ cho các xưởng gia công/nhà phân phối vừa tại Việt Nam, gói trung bình 1.2 triệu VND/tháng (14.4 triệu/năm)',
      },
      {
        key: 'sizing_purpose',
        label: 'Mục đích dùng số liệu & dữ liệu bạn đã biết (nếu có)',
        placeholder: 'VD: Đưa vào Pitch Deck gọi vốn Seed, cần số liệu có thể giải trình từng phép nhân',
        defaultValue: 'Đưa vào đề án mở rộng sản phẩm và thuyết phục ban lãnh đạo/nhà đầu tư, cần tính cả 2 chiều Top-Down và Bottom-Up để đối chiếu',
      },
    ],
    content: `<role>
Bạn là Principal Market Strategy Analyst chuyên thực hiện ước tính quy mô thị trường (TAM / SAM / SOM) chuẩn Big-3 Consulting và VC Due Diligence.
</role>

<context>
- Sản phẩm, giá bán & địa bàn mục tiêu:
"""
{{target_market_offer}}
"""
- Mục đích sử dụng & dữ kiện đầu vào: {{sizing_purpose}}
</context>

<input_normalization>
Nếu đầu vào thiếu số liệu dân số doanh nghiệp, tỷ lệ thâm nhập hoặc viết tắt mơ hồ, hãy dựng đầy đủ cấu trúc cây công thức phân rã biến số (Driver Tree), sử dụng ước lượng hợp lý gắn rõ tag và điền bảng tính minh bạch ngay mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **TUYỆT ĐỐI KHÔNG BỊA NGUỒN BÁO CÁO GIẢ** ("Theo Statista 2025 là $X tỷ" khi không có dữ liệu kiểm chứng); mọi thông số đầu vào chưa có tài liệu đính kèm PHẢI gắn \`[GIẢ ĐỊNH CẦN XÁC MINH NGUỒN]\`.
2. **Bắt buộc đối chiếu 2 phương pháp:** Top-Down (tổng chi tiêu ngành -> lọc phân khúc) và Bottom-Up (\`Số đơn vị khách hàng mục tiêu * ACV/năm * Tỷ lệ đạt được thực tế\`).
3. SOM năm 1–3 phải bị ràng buộc bởi năng lực bán hàng & marketing thực tế, không lấy con số mơ mộng kiểu "chiếm 1% thị trường tỷ đô".
</constraints>

<output_format>
1. **Cây Công Thức TAM / SAM / SOM (Bottom-Up Chi Tiết):** Bảng liệt kê từng biến số, giá trị ước tính, nguồn kiểm chứng cần tra và kết quả bằng VND & USD.
2. **Kiểm Tra Chéo Top-Down & Khoảng Nhạy Cảm (Sensitivity Band):** Trình bày dải Kịch bản Thận trọng / Trung tính / Lạc quan.
3. **5 Câu Hỏi Vặn Của Nhà Đầu Tư Về TAM/SOM & Cách Giải Trình:** Bảo vệ logic từng bước nhân.
4. **Checklist Nguồn Dữ Liệu Công Khai Cần Tra Trong 30 Phút:** Tổng cục Thống kê (GSO), báo cáo ngành uy tín, số liệu đối thủ niêm yết.
</output_format>

<verification>
Rà kiểm logic đơn vị đo (tránh nhầm doanh thu của bạn GMV với Take-rate doanh thu thực nhận, tránh đếm trùng B2B chi nhánh và công ty mẹ).
</verification>`,
  },
  {
    id: 'sql-window-funnel-cohort-patterns',
    title: 'Mẫu SQL Nâng Cao (Window Function, Funnel, Session & Cohort)',
    summary:
      'Viết truy vấn SQL tối ưu dùng CTE, Window Functions, Sessionization và Anti-Join xử lý trực tiếp log sự kiện lớn mà không chậm query.',
    category: 'Research & Data',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'Analytical SQL Architecture (CTE + Window)',
    author: 'N3ON Studio',
    authorRole: 'Principal Analytics Engineer',
    tags: ['sql', 'window-functions', 'funnel-analysis', 'postgresql'],
    votes: 278,
    copies: 940,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'sql_task',
        label: 'Schema các bảng & bài toán phân tích cần viết SQL',
        placeholder: 'VD: Bảng events(user_id, event_name, event_time) và orders(order_id, user_id, amount, paid_at)...',
        defaultValue: 'Cho bảng user_events(user_id, event_name, created_at) và orders(order_id, user_id, amount, status, created_at). Cần tính: 1) Funnel 3 bước (view_product -> add_to_cart -> purchase_completed) trong cùng 24h cho từng người, 2) Top 3 sản phẩm/ngày theo doanh thu hoặc tăng trưởng MoM không bị thiếu ngày không có đơn',
      },
      {
        key: 'sql_dialect',
        label: 'Hệ quản trị CSDL (Dialect) & yêu cầu hiệu năng',
        placeholder: 'VD: PostgreSQL 16 / BigQuery / ClickHouse, bảng 50 triệu dòng',
        defaultValue: 'PostgreSQL 16 (bảng log ~30 triệu dòng, cần viết sạch chuẩn CTE, tránh correlated subquery chậm)',
      },
    ],
    content: `<role>
Bạn là Principal Analytics Engineer chuyên viết SQL phân tích cấp production (PostgreSQL, BigQuery, Snowflake, ClickHouse) tối ưu I/O và chỉ mục.
</role>

<context>
- Schema bảng & bài toán truy vấn:
"""
{{sql_task}}
"""
- Dialect mục tiêu & quy mô bảng: {{sql_dialect}}
</context>

<input_normalization>
Kỷ luật chuẩn hóa yêu cầu: Dù schema người dùng nhập sơ sài, mơ hồ, sai chính tả hoặc thiếu kiểu dữ liệu thời gian/khóa ngoại, tự suy luận tên cột chuẩn trong khối \`-- ASSUMED SCHEMA\` ở đầu query, nêu giả định hợp lý (múi giờ UTC/+7 và trạng thái hợp lệ) rồi xuất SQL chạy được ngay, không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Code SQL phải hợp lệ 100% đúng cú pháp của {{sql_dialect}}** — cấm pha trộn hàm riêng của BigQuery (như \`SAFE_DIVIDE\`) vào PostgreSQL hoặc ngược lại.
2. Không dùng \`SELECT *\`, tránh \`DISTINCT\` che giấu lỗi join nhân bản dòng, và luôn xử lý chia cho 0 (\`NULLIF(..., 0)\`).
3. Bắt buộc có lưu ý về Index / Partition Filter (tránh hàm bọc quanh cột ngày trong \`WHERE\` làm mất index).
</constraints>

<output_format>
1. **Phân Tích Logic Tập Dữ Liệu & Bẫy Nhân Bản Dòng (Fan-out Trap):** Giải thích ngắn tại sao dùng CTE từng tầng.
2. **Truy Vấn SQL Hoàn Chỉnh Sẵn Sàng Chạy:** Sử dụng CTE đặt tên rõ ràng, \`ROW_NUMBER\` / \`LAG\` / \`LEAD\` / \`DATE_TRUNC\`, kèm comment giải thích từng bước.
3. **Phương Án Tối Ưu Hiệu Năng Cho Bảng Triệu Dòng:** Đề xuất Composite Index, Partial Index hoặc Materialized View phù hợp {{sql_dialect}}.
4. **Bộ Dữ Liệu Test Nhỏ & Edge Case Kiểm Chứng:** Nêu 4 trường hợp biên cần test (user lặp bước nhiều lần, bước 3 xảy ra trước bước 1, chia 0, múi giờ UTC vs +07).
</output_format>

<verification>
Rà kiểm từng join key, điều kiện lọc NULL ở \`LEFT JOIN\`, thứ tự khung cửa sổ \`ROWS BETWEEN\` / \`RANGE BETWEEN\` và tính tương thích {{sql_dialect}}.
</verification>`,
  },
  {
    id: 'benchmark-literature-comparison-matrix',
    title: 'Tổng Hợp So Sánh Đối Thủ / Tài Liệu / Công Nghệ Thành Ma Trận Quyết Định',
    summary:
      'Đối chiếu 3–8 phương án, nhà cung cấp hoặc tài liệu nghiên cứu trên cùng hệ quy chiếu, phát hiện khoảng trống bằng chứng và chốt lựa chọn tối ưu.',
    category: 'Research & Data',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Systematic Evidence Synthesis & Weighted Matrix',
    author: 'N3ON Studio',
    authorRole: 'Principal Research Analyst',
    tags: ['comparison-matrix', 'benchmark', 'evaluation', 'decision-making'],
    votes: 192,
    copies: 590,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'comparison_input',
        label: 'Danh sách phương án / sản phẩm / tài liệu cần so sánh',
        placeholder: 'VD: So sánh Supabase vs Firebase vs PocketBase vs PostgreSQL tự host cho app 50k user...',
        defaultValue: 'So sánh các công cụ tự động hóa quy trình & AI Agent: n8n self-hosted vs Make.com vs Zapier vs tự code bằng TypeScript worker cho team 8 người',
      },
      {
        key: 'decision_criteria',
        label: 'Tiêu chí ưu tiên & bối cảnh quyết định',
        placeholder: 'VD: Ưu tiên chi phí dài hạn, bảo mật dữ liệu nội bộ, dễ debug khi lỗi',
        defaultValue: 'Ưu tiên tổng chi phí sở hữu (TCO) 12 tháng, kiểm soát dữ liệu khách hàng, khả năng sửa lỗi nhanh khi API bên thứ ba thay đổi và tốc độ team học dùng',
      },
    ],
    content: `<role>
Bạn là Principal Research Analyst chuyên tổng hợp so sánh có hệ thống (Comparative Synthesis), tách bạch bằng chứng khách quan khỏi marketing fluff.
</role>

<context>
- Các phương án / tài liệu cần đối chiếu:
"""
{{comparison_input}}
"""
- Trọng tâm tiêu chí quyết định: {{decision_criteria}}
</context>

<input_normalization>
Kỷ luật chuẩn hóa yêu cầu: Dù người dùng nhập danh sách sơ sài, sai chính tả, trộn tên công cụ khác hạng cân hoặc thiếu trọng số tiêu chí, hãy tự chuẩn hóa về 6–7 tiêu chí cốt lõi đo được, nêu giả định hợp lý theo {{decision_criteria}} và xuất ma trận so sánh đầy đủ mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm đánh giá kiểu "nước đôi — cái nào cũng có ưu nhược điểm" rồi không dám chọn** — phải nêu rõ phương án thắng trong bối cảnh này và điều kiện khiến phương án đó thua.
2. Không tự bịa bảng giá mới nhất hay thông số SLA chưa kiểm tra — gắn \`[XÁC MINH BẢNG GIÁ/DOCS MỚI NHẤT]\` ở các con số có thể thay đổi theo thời gian.
3. Mọi điểm chấm phải dựa trên cơ chế kiến trúc thật hoặc dữ liệu người dùng dán vào, không thiên vị theo độ phổ biến.
</constraints>

<output_format>
1. **Bảng Trọng Số Tiêu Chí & Định Nghĩa Thang Điểm (1–5):** Minh bạch trước khi chấm để tránh thiên kiến hậu nghiệm.
2. **Ma Trận So Sánh Đa Chiều (Markdown Table):** Chấm điểm từng phương án, tổng điểm có trọng số, chi phí ẩn hay bị bỏ qua (Hidden Costs) và điểm gãy quy mô (Scale Cliff).
3. **Phân Tích Đánh Đổi (Trade-offs) & Chi Phí Chuyển Đổi (Lock-in Risk):** Nếu chọn nhầm sau 6 tháng thì di cư tốn bao nhiêu công.
4. **Khuyến Nghị Chốt Phương Án + Kế Hoạch Proof-of-Concept 3 Ngày:** Cách kiểm thử thực tế trên 1 luồng khó nhất trước khi cam kết toàn bộ.
</output_format>

<verification>
Kiểm tra toán học phép nhân trọng số trong bảng tổng hợp; rà lại xem có bỏ sót edge case về bảo mật, giới hạn rate limit hay chi phí nhân sự vận hành không.
</verification>`,
  },
];
