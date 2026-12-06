import type { PromptItem } from '../types/prompt';

export const PROMPTS_PART_4: PromptItem[] = [
  // ==================== 1. MARKETING & GROWTH (2) ====================
  {
    id: 'growth-aarrr-retention-lab',
    title: 'Thiết Kế Phễu AARRR & Ma Trận Thí Nghiệm Giữ Chân Người Dùng',
    summary:
      'Chẩn đoán điểm rơi từng tầng phễu AARRR, xác định North Star Metric và đề xuất 6 thí nghiệm tăng trưởng ưu tiên theo điểm ICE.',
    category: 'Product & Business',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'AARRR + ICE Scoring',
    author: 'Lan Phương',
    authorRole: 'Head of Growth',
    tags: ['marketing', 'growth', 'aarrr', 'retention'],
    votes: 286,
    copies: 940,
    createdAt: '2026-12-06',
    featured: true,
    variables: [
      {
        key: 'product_context',
        label: 'Sản phẩm & phân khúc khách hàng mục tiêu',
        placeholder: 'VD: Ứng dụng SaaS quản lý công việc cho agency 10-50 người tại Việt Nam',
        defaultValue: 'Nền tảng SaaS quản lý dự án & chấm công cho doanh nghiệp SME 15-80 nhân sự',
      },
      {
        key: 'funnel_bottleneck',
        label: 'Chỉ số hiện tại & điểm rơi lớn nhất',
        placeholder: 'VD: Tỷ lệ kích hoạt D1 chỉ 28%, giữ chân D30 còn 14%',
        defaultValue: 'Signup -> Activation đạt 32%, tỷ lệ giữ chân D30 chỉ còn 16%, CAC đang tăng 25%',
      },
      {
        key: 'growth_horizon',
        label: 'Mục tiêu & khung thời gian thử nghiệm',
        placeholder: 'VD: Tăng Activation lên 50% trong 6 tuần với ngân sách $1,500',
        defaultValue: 'Tăng Activation lên 48% và D30 Retention lên 26% trong 8 tuần tới',
      },
    ],
    content: `Bạn là Head of Growth Marketing chuyên xây dựng hệ thống tăng trưởng bền vững cho sản phẩm số.

Bối cảnh sản phẩm:
- Sản phẩm & tệp khách hàng: {{product_context}}
- Hiện trạng phễu & điểm nghẽn: {{funnel_bottleneck}}
- Mục tiêu tăng trưởng: {{growth_horizon}}

Hãy lập kế hoạch tăng trưởng thực chiến theo cấu trúc sau:
1. **Chẩn đoán phễu AARRR (Acquisition → Activation → Retention → Referral → Revenue):** Xác định rõ Aha Moment, chỉ số North Star Metric và 3 giả thuyết gốc gây rơi rụng lớn nhất.
2. **Backlog 6 thí nghiệm tăng trưởng chấm điểm ICE (Impact / Confidence / Ease):** Mỗi thí nghiệm nêu rõ: giả thuyết dạng "Nếu làm X cho nhóm Y thì chỉ số Z tăng...", kênh triển khai, thời gian chạy, cỡ mẫu tối thiểu và ngưỡng thắng (Success Threshold).
3. **Kịch bản Onboarding & Lifecycle Messaging (Ngày 0, 1, 3, 7, 14):** Thiết kế luồng email/in-app trigger nhắc đúng hành vi chưa hoàn tất thay vì gửi tin chung chung.
4. **Cảnh báo rủi ro & Guardrail Metrics:** Những chỉ số không được phép xấu đi (tỷ lệ hủy đăng ký, tỷ lệ hoàn tiền, spam report).`,
  },
  {
    id: 'omnichannel-paid-media-brief',
    title: 'Kế Hoạch Chiến Dịch Marketing & Paid Media Đa Kênh Thực Chiến',
    summary:
      'Xây dựng thông điệp định vị, phân bổ ngân sách đa kênh, cấu trúc nhóm quảng cáo và 5 góc sáng tạo (angles) sẵn sàng chạy test.',
    category: 'Writing & Content',
    model: 'Claude',
    difficulty: 'Starter',
    framework: 'Full-Funnel Campaign',
    author: 'Hoàng Yến',
    authorRole: 'Performance Marketing Lead',
    tags: ['marketing', 'paid-media', 'campaign', 'copywriting'],
    votes: 214,
    copies: 780,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'offer_details',
        label: 'Sản phẩm / ưu đãi & lợi thế khác biệt',
        placeholder: 'VD: Khóa học thực chiến SQL & BI cho người trái ngành, hoàn tiền 14 ngày',
        defaultValue: 'Gói phần mềm kế toán tự động hóa hóa đơn điện tử, dùng thử 30 ngày không cần thẻ',
      },
      {
        key: 'target_audience',
        label: 'Chân dung khách hàng & nỗi đau chính',
        placeholder: 'VD: Chủ shop TMĐT doanh thu 200tr-1tỷ/tháng mất 6 giờ/tuần đối soát',
        defaultValue: 'Chủ doanh nghiệp nhỏ & kế toán trưởng mất nhiều thời gian đối soát hóa đơn thủ công',
      },
      {
        key: 'monthly_budget',
        label: 'Ngân sách & kênh dự kiến',
        placeholder: 'VD: 60 triệu VNĐ/tháng trên Meta Ads, Google Search, TikTok',
        defaultValue: '80 triệu VNĐ/tháng phân bổ trên Meta Ads, Google Search và LinkedIn',
      },
    ],
    content: `<role>
Bạn là Performance Marketing Strategist & Direct-Response Copywriter.
</role>

<context>
- Sản phẩm / ưu đãi: {{offer_details}}
- Chân dung khách hàng: {{target_audience}}
- Ngân sách & kênh: {{monthly_budget}}
</context>

<instructions>
Xây dựng kế hoạch chiến dịch đa kênh gọn sắc, dùng chạy thực tế ngay:
1. **Phân bổ ngân sách theo tầng phễu (TOF / MOF / BOF):** Bảng phân bổ % theo kênh, mục tiêu tối ưu (Conversions/Leads) và KPI chuẩn (CTR, CPC, CPL, ROAS).
2. **5 góc tiếp cận sáng tạo (Creative Angles):** Nỗi đau trực diện, Bằng chứng xã hội, So sánh Trước/Sau, Phá vỡ lầm tưởng, Ưu đãi giảm rào cản. Với mỗi góc viết 1 Hook 2 giây, nội dung chính ngắn gọn và CTA rõ hành động.
3. **Cấu trúc Landing Page chuyển đổi cao:** 6 khối từ Hero đến FAQ xử lý phản đối mua hàng.
4. **Quy tắc đọc số & tối ưu sau 72 giờ đầu:** Tiêu chí tắt nhóm quảng cáo kém hiệu quả và cách nhân ngân sách an toàn không phá giai đoạn máy học.
</instructions>`,
  },

  // ==================== 2. SALES & CSKH (2) ====================
  {
    id: 'b2b-sales-objection-playbook',
    title: 'Playbook Sales B2B/B2C & Ma Trận Xử Lý Từ Chối Chuẩn MEDDIC',
    summary:
      'Biến 8 lời từ chối phổ biến (giá cao, chưa cần, đang dùng đối thủ) thành kịch bản đặt câu hỏi khám phá, chứng minh ROI và chốt bước kế tiếp.',
    category: 'Product & Business',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'MEDDIC + LAER',
    author: 'Tuấn Kiệt',
    authorRole: 'Enterprise Sales Director',
    tags: ['sales', 'b2b', 'objection-handling', 'playbook'],
    votes: 242,
    copies: 810,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'solution_pitch',
        label: 'Giải pháp đang bán & mức giá tham khảo',
        placeholder: 'VD: Hệ thống CRM đa kênh giá từ 4.5 triệu/tháng cho chuỗi bán lẻ',
        defaultValue: 'Nền tảng tổng đài AI + CRM hợp nhất cho chuỗi dịch vụ từ 15-100 nhân viên tư vấn',
      },
      {
        key: 'buyer_persona',
        label: 'Người ra quyết định & đối thủ thay thế',
        placeholder: 'VD: Giám đốc kinh doanh đang dùng Excel + Zalo cá nhân',
        defaultValue: 'Giám đốc kinh doanh / CEO doanh nghiệp vừa, hiện quản lý bằng Google Sheets và tổng đài cũ',
      },
    ],
    content: `Bạn là Giám đốc Kinh doanh B2B xây dựng Sales Playbook thực chiến theo khung MEDDIC và kỹ thuật xử lý từ chối LAER (Listen – Acknowledge – Explore – Respond).

Thông tin thương vụ:
- Giải pháp bán hàng: {{solution_pitch}}
- Chân dung người mua & hiện trạng: {{buyer_persona}}

Hãy xuất bộ tài liệu huấn luyện đội Sales gồm:
1. **Bộ 10 câu hỏi Discovery Call sắc bén:** Bóc tách nỗi đau định lượng (tổn thất doanh thu/giờ công), tiêu chí quyết định và quy trình phê duyệt.
2. **Ma trận xử lý 8 lời từ chối kinh điển** (giá cao, cần hỏi sếp, chưa có thời gian triển khai, đang dùng giải pháp cũ, lo ngại bảo mật dữ liệu...): Với mỗi lời từ chối cung cấp (a) Ý nghĩa thật ẩn sau câu nói, (b) Câu phản hồi đồng cảm 2 câu tự nhiên không thúc ép, (c) Câu hỏi đảo ngược về chi phí cơ hội, (d) Bằng chứng/case ngắn.
3. **3 mẫu email Follow-up sau Demo (Ngày 1, Ngày 4, Ngày 10):** Tóm tắt giá trị định lượng, đính kèm Mutual Action Plan và CTA chọn 1 trong 2 khung giờ rõ ràng.`,
  },
  {
    id: 'cskh-churn-rescue-script',
    title: 'Kịch Bản CSKH Chuyên Nghiệp & Quy Trình Cứu Khách Hàng Nguy Cơ Churn',
    summary:
      'Soạn phản hồi xử lý khiếu nại theo mô hình HEART, phân loại mức độ nghiêm trọng và xây dựng kế hoạch giữ chân khách hàng sắp rời bỏ.',
    category: 'Office & Slides',
    model: 'Gemini',
    difficulty: 'Starter',
    framework: 'HEART Support',
    author: 'Thảo Vy',
    authorRole: 'Customer Success Lead',
    tags: ['cskh', 'customer-success', 'retention', 'support'],
    votes: 198,
    copies: 690,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'customer_issue',
        label: 'Tình huống khiếu nại hoặc dấu hiệu sắp hủy',
        placeholder: 'VD: Khách gói Enterprise phàn nàn hệ thống chậm 2 ngày và dọa không gia hạn',
        defaultValue: 'Khách hàng trả phí năm phàn nàn giao hàng chậm 2 lần liên tiếp và yêu cầu hủy hợp đồng',
      },
      {
        key: 'policy_limits',
        label: 'Chính sách hỗ trợ / đền bù được phép',
        placeholder: 'VD: Được tặng thêm 1 tháng sử dụng hoặc voucher 15%, không hoàn tiền mặt ngay',
        defaultValue: 'Được ưu tiên xử lý trong 4 giờ, tặng gia hạn 1 tháng hoặc giảm 20% kỳ kế tiếp',
      },
    ],
    content: `Bạn là Customer Success Manager giàu kinh nghiệm xử lý khủng hoảng trải nghiệm khách hàng theo khung HEART (Hear – Empathize – Apologize – Resolve – Thank).

Tình huống cần xử lý:
- Vấn đề của khách hàng: {{customer_issue}}
- Phạm vi chính sách được phép: {{policy_limits}}

Hãy soạn bộ phản hồi hoàn chỉnh gồm:
1. **Phân tích nguyên nhân & mức độ ưu tiên (P1/P2/P3):** Tách rõ cảm xúc khách hàng và vấn đề vận hành cốt lõi cần giải quyết ngay.
2. **2 mẫu phản hồi thực tế (Kênh Chat/Zalo ngắn gọn & Kênh Email chính thức):** Giọng văn chân thành, nhận trách nhiệm rõ ràng, không đổ lỗi bộ phận khác, nêu mốc thời gian cam kết cụ thể.
3. **Kịch bản gọi điện cứu khách hàng sắp rời bỏ (Save Call — 5 phút):** Mở đầu hạ nhiệt, đề xuất phương án khắc phục + giá trị bù đắp trong giới hạn chính sách, xác nhận lại kỳ vọng.
4. **Checklist theo dõi sau 48 giờ & 14 ngày** để biến khách hàng bức xúc thành khách hàng trung thành.`,
  },

  // ==================== 3. HR / TUYỂN DỤNG & VẬN HÀNH (2) ====================
  {
    id: 'hr-jd-interview-scorecard',
    title: 'Viết JD Hút Ứng Viên Chất Lượng & Bộ Scorecard Phỏng Vấn Khách Quan',
    summary:
      'Tạo mô tả công việc rõ kỳ vọng 90 ngày đầu kèm bộ câu hỏi phỏng vấn năng lực và thang chấm điểm 1–5 chống cảm tính.',
    category: 'Office & Slides',
    model: 'Claude',
    difficulty: 'Starter',
    framework: 'Structured Hiring',
    author: 'Ngọc Hân',
    authorRole: 'Talent Acquisition Lead',
    tags: ['hr', 'recruiting', 'scorecard', 'hiring'],
    votes: 229,
    copies: 760,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'role_title',
        label: 'Vị trí & cấp bậc tuyển dụng',
        placeholder: 'VD: Senior Backend Engineer (Node.js / PostgreSQL)',
        defaultValue: 'Product Designer (Mid–Senior) cho đội sản phẩm B2B SaaS',
      },
      {
        key: 'team_context',
        label: 'Bối cảnh đội nhóm & bài toán 6 tháng đầu',
        placeholder: 'VD: Team 8 người, chuẩn bị tái thiết kế luồng thanh toán và mobile app',
        defaultValue: 'Đội sản phẩm 12 người, cần chuẩn hóa Design System và cải thiện tỷ lệ hoàn tất onboarding',
      },
      {
        key: 'must_have_skills',
        label: '3–5 năng lực bắt buộc (Must-have)',
        placeholder: 'VD: Figma nâng cao, nghiên cứu người dùng, phối hợp chặt với kỹ sư FE',
        defaultValue: 'Thiết kế hệ thống component Figma, UX Research thực tế, tư duy sản phẩm theo số liệu',
      },
    ],
    content: `Bạn là Trưởng bộ phận Tuyển dụng & Nhân sự áp dụng phương pháp Structured Hiring (Who / Scorecard).

Thông tin vị trí tuyển dụng:
- Vị trí & cấp bậc: {{role_title}}
- Bối cảnh đội nhóm & mục tiêu: {{team_context}}
- Năng lực bắt buộc: {{must_have_skills}}

Hãy xây dựng trọn bộ tài liệu tuyển dụng gồm:
1. **Bản mô tả công việc (JD) sắc nét, không sáo rỗng:** Tóm tắt sứ mệnh vị trí, kết quả cần đạt trong 30-60-90 ngày đầu, yêu cầu Must-have vs Nice-to-have (tránh danh sách đòi hỏi phi thực tế) và giá trị ứng viên nhận được.
2. **Interview Scorecard (Bảng chấm điểm 5 tiêu chí):** Định nghĩa rõ biểu hiện đạt mức 1 (Yếu), 3 (Đạt chuẩn), 5 (Xuất sắc) để các thành viên phỏng vấn chấm điểm thống nhất.
3. **Bộ 8 câu hỏi phỏng vấn hành vi & tình huống thực tế:** Kèm tín hiệu trả lời tốt (Green Flags) và dấu hiệu cảnh báo (Red Flags) cho từng câu.
4. **Đề bài Take-home ngắn (<= 90 phút) hoặc Live Case** phản ánh sát công việc hằng ngày.`,
  },
  {
    id: 'ops-sop-onboarding-306090',
    title: 'Thiết Kế SOP Vận Hành Chuẩn Hóa & Lộ Trình Onboarding 30-60-90 Ngày',
    summary:
      'Chuyển hóa quy trình vận hành rời rạc thành SOP có RACI, SLA, điểm kiểm soát lỗi và checklist hội nhập nhân sự mới tự động hóa được.',
    category: 'AI Agents & Automation',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'SOP + RACI + 30-60-90',
    author: 'Quang Huy',
    authorRole: 'Operations Manager',
    tags: ['hr', 'operations', 'sop', 'onboarding'],
    votes: 205,
    copies: 640,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'process_name',
        label: 'Quy trình vận hành hoặc vai trò cần chuẩn hóa',
        placeholder: 'VD: Quy trình bàn giao khách hàng mới từ Sales sang CSKH & Kỹ thuật',
        defaultValue: 'Quy trình tiếp nhận & bàn giao dự án khách hàng mới từ Sales sang đội Triển khai',
      },
      {
        key: 'common_failures',
        label: 'Lỗi thường gặp & điểm nghẽn hiện tại',
        placeholder: 'VD: Thiếu thông tin hợp đồng, trễ deadline tuần đầu, không rõ người chịu trách nhiệm',
        defaultValue: 'Bàn giao thiếu phạm vi cam kết, quên cấp tài khoản đúng hạn, khách phải nhắc nhiều lần',
      },
    ],
    content: `Bạn là Operations Architect chuyên chuẩn hóa quy trình vận hành (SOP) và xây dựng hệ thống Onboarding không phụ thuộc vào trí nhớ cá nhân.

Phạm vi thiết kế:
- Quy trình / vai trò mục tiêu: {{process_name}}
- Điểm nghẽn & lỗi hay lặp lại: {{common_failures}}

Hãy xuất tài liệu vận hành sẵn sàng đưa vào Notion/Confluence:
1. **SOP chi tiết từng bước:** Tác nhân kích hoạt (Trigger), đầu vào bắt buộc, các bước thực thi tuần tự, SLA thời gian, tiêu chí hoàn tất (Definition of Done) và kịch bản xử lý ngoại lệ.
2. **Ma trận trách nhiệm RACI:** Phân vai rõ ràng Responsible / Accountable / Consulted / Informed giữa các phòng ban liên quan.
3. **Lộ trình Onboarding 30–60–90 ngày cho nhân sự mới:** Cột mốc học việc, đầu việc thực hành đầu tiên và tiêu chí đánh giá cuối mỗi giai đoạn.
4. **Điểm có thể tự động hóa (Automation Hooks):** Đề xuất 3 bước nên nối webhook/Slack/email reminder để loại bỏ sai sót thủ công.`,
  },

  // ==================== 4. LEGAL / HỢP ĐỒNG THAM KHẢO (2) ====================
  {
    id: 'legal-nda-contract-risk-review',
    title: 'Rà Soát Rủi Ro Hợp Đồng Dịch Vụ & NDA (Tài Liệu Tham Khảo)',
    summary:
      'Quét nhanh điều khoản bất lợi về sở hữu trí tuệ, bồi thường, chấm dứt hợp đồng và đề xuất ngôn từ thương lượng cân bằng hơn (chỉ mang tính tham khảo).',
    category: 'Office & Slides',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Contract Risk Matrix',
    author: 'Minh Thư',
    authorRole: 'Legal Operations Specialist',
    tags: ['legal', 'contract', 'nda', 'compliance'],
    votes: 274,
    copies: 895,
    createdAt: '2026-12-06',
    featured: true,
    variables: [
      {
        key: 'contract_type',
        label: 'Loại hợp đồng & vị thế của bạn',
        placeholder: 'VD: Hợp đồng phát triển phần mềm (MSA) — bên cung cấp dịch vụ (Vendor)',
        defaultValue: 'Hợp đồng dịch vụ phần mềm + Thỏa thuận bảo mật NDA — vị thế Bên cung cấp dịch vụ',
      },
      {
        key: 'contract_excerpt',
        label: 'Các điều khoản chính hoặc đoạn văn bản cần rà soát',
        placeholder: 'Dán điều khoản thanh toán, IP, phạt vi phạm hoặc giới hạn trách nhiệm...',
        defaultValue: 'Điều khoản chuyển giao toàn bộ quyền SHTT kể cả mã nguồn nền tảng có sẵn, phạt chậm 1%/ngày không giới hạn trần, thanh toán Net 90',
      },
    ],
    content: `<role>
Bạn là chuyên viên Legal Operations hỗ trợ rà soát rủi ro thương mại trong hợp đồng.
LƯU Ý BẮT BUỘC: Toàn bộ phân tích và gợi ý chỉ mang tính tham khảo, không thay thế tư vấn pháp lý chính thức của luật sư hoặc tổ chức hành nghề luật.
</role>

<context>
- Loại hợp đồng & vị thế: {{contract_type}}
- Nội dung / điều khoản cần rà soát: {{contract_excerpt}}
</context>

<instructions>
Thực hiện rà soát cấu trúc gồm 4 phần (bắt đầu bằng tuyên bố miễn trừ trách nhiệm rằng kết quả chỉ mang tính tham khảo, không thay thế tư vấn pháp lý chính thức của luật sư):
1. **Bảng phân loại rủi ro (Cao / Trung bình / Thấp):** Đánh giá từng điều khoản về Quyền sở hữu trí tuệ (IP), Giới hạn trách nhiệm (Liability Cap), Điều khoản thanh toán, Phạm vi bảo mật NDA, Chấm dứt hợp đồng và Bất khả kháng.
2. **Điểm mơ hồ hoặc thiếu sót quan trọng:** Liệt kê các định nghĩa chưa rõ ràng dễ phát sinh tranh chấp khi nghiệm thu.
3. **Đề xuất phương án thương lượng (Redline Suggestions):** Cho mỗi rủi ro mức Cao/Trung bình, viết 1 phương án đề xuất cân bằng hơn kèm lập luận thương mại lịch sự để gửi đối tác.
4. **Danh sách câu hỏi cần chuyển luật sư xác nhận chính thức** theo pháp luật hiện hành trước khi ký kết.
</instructions>`,
  },
  {
    id: 'legal-sla-dpa-framework-draft',
    title: 'Khung Điều Khoản SLA & Bảo Mật Dữ Liệu DPA Tham Khảo cho SaaS',
    summary:
      'Phác thảo cấu trúc cam kết mức dịch vụ (SLA), phân loại sự cố, thời gian phản hồi và khung bảo vệ dữ liệu cá nhân làm tài liệu tham khảo trước khi gửi luật sư thẩm định.',
    category: 'Product & Business',
    model: 'Universal',
    difficulty: 'Pro',
    framework: 'SLA + DPA Outline',
    author: 'Gia Bảo',
    authorRole: 'Compliance & Trust Lead',
    tags: ['legal', 'sla', 'privacy', 'saas'],
    votes: 189,
    copies: 570,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'service_scope',
        label: 'Dịch vụ SaaS & dữ liệu xử lý',
        placeholder: 'VD: Nền tảng HRM lưu hồ sơ nhân viên và chấm công cho doanh nghiệp VN',
        defaultValue: 'Nền tảng SaaS phân tích dữ liệu bán hàng và quản lý tài khoản doanh nghiệp B2B',
      },
      {
        key: 'uptime_target',
        label: 'Mục tiêu Uptime & chế độ hỗ trợ',
        placeholder: 'VD: 99.9% hàng tháng, hỗ trợ 24/7 cho lỗi P1',
        defaultValue: 'Cam kết Uptime 99.9%/tháng, hỗ trợ P1 trong 30 phút và bảo trì định kỳ ngoài giờ hành chính',
      },
    ],
    content: `Bạn là chuyên gia Trust & Compliance hỗ trợ chuẩn bị bản nháp kỹ thuật–thương mại cho SLA và phụ lục bảo vệ dữ liệu (DPA).

TUYÊN BỐ MIỄN TRỪ TRÁCH NHIỆM: Tài liệu sinh ra chỉ mang tính tham khảo để đội sản phẩm và kinh doanh chuẩn bị nội dung làm việc, tuyệt đối không thay thế tư vấn pháp lý chính thức của luật sư.

Thông số dịch vụ:
- Phạm vi dịch vụ & dữ liệu xử lý: {{service_scope}}
- Cam kết vận hành dự kiến: {{uptime_target}}

Hãy xây dựng bộ khung tham khảo gồm:
1. **Khung Cam Kết Mức Dịch Vụ (SLA):** Định nghĩa công thức tính Uptime, các trường hợp loại trừ hợp lý (bảo trì báo trước, sự cố từ bên thứ ba), bảng phân loại sự cố P1–P4 (thời gian phản hồi & cập nhật) và cơ chế Service Credit minh bạch.
2. **Khung Phụ Lục Bảo Vệ Dữ Liệu (DPA Outline):** Phân tách vai trò Bên kiểm soát dữ liệu & Bên xử lý dữ liệu, nguyên tắc thu thập tối thiểu, mã hóa khi lưu trữ/truyền tải, quy trình thông báo khi có sự cố rò rỉ dữ liệu và cam kết xóa/bàn giao dữ liệu khi chấm dứt dịch vụ.
3. **Danh mục điểm cần luật sư rà soát chính thức** theo quy định bảo vệ dữ liệu cá nhân tại thị trường triển khai.`,
  },

  // ==================== 5. DEVOPS / CLOUD / SECURITY (2) ====================
  {
    id: 'devops-terraform-k8s-hardening',
    title: 'Kiến Trúc Terraform IaC, Hardening Kubernetes & Tối Ưu FinOps Cloud',
    summary:
      'Thiết kế module Terraform có quản lý state an toàn, chính sách bảo mật pod/network Kubernetes tối thiểu quyền và lộ trình cắt giảm 30% chi phí cloud.',
    category: 'Engineering',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'IaC + Zero-Trust + FinOps',
    author: 'Hoàng Long',
    authorRole: 'Principal Cloud Architect',
    tags: ['devops', 'cloud', 'terraform', 'kubernetes', 'security'],
    votes: 312,
    copies: 1020,
    createdAt: '2026-12-06',
    featured: true,
    variables: [
      {
        key: 'cloud_provider',
        label: 'Nhà cung cấp Cloud & kiến trúc dịch vụ',
        placeholder: 'VD: AWS EKS + RDS PostgreSQL + Redis cho 5 microservices',
        defaultValue: 'AWS EKS (3 node groups) + RDS PostgreSQL Multi-AZ + S3 + CloudFront cho 6 microservices',
      },
      {
        key: 'monthly_spend',
        label: 'Chi phí hiện tại & yêu cầu tuân thủ',
        placeholder: 'VD: $4,500/tháng, cần tách môi trường staging/prod và đạt chuẩn CIS',
        defaultValue: '$3,800/tháng, cần tách biệt mạng private subnet, secret rotation và giảm 30% chi phí',
      },
    ],
    content: `Bạn là Principal DevOps & Cloud Security Architect chuyên về hạ tầng phòng thủ, Infrastructure as Code và FinOps.

Ngữ cảnh hạ tầng:
- Cloud & thành phần dịch vụ: {{cloud_provider}}
- Ngân sách & yêu cầu bảo mật: {{monthly_spend}}

Hãy thiết kế bản đặc tả kỹ thuật chuẩn production gồm:
1. **Cấu trúc thư mục Terraform Modular:** Tách rõ modules dùng chung, remote state có khóa lock & mã hóa, nguyên tắc IAM least-privilege và chiến lược drift detection trong CI.
2. **Kubernetes Hardening Checklist & Manifest mẫu:** SecurityContext (runAsNonRoot, readOnlyRootFilesystem, drop ALL capabilities), NetworkPolicy default-deny, Resource requests/limits, PodDisruptionBudget và quản lý secrets qua External Secrets/KMS.
3. **Kế hoạch tối ưu chi phí FinOps:** Rightsizing node/pod, kết hợp Spot/Savings Plans an toàn cho workload stateless, lifecycle policy cho log/storage và bảng ước lượng tiết kiệm theo từng hạng mục.
4. **Sơ đồ kiến trúc mạng & luồng kiểm tra tự động** (tfsec/Checkov/Trivy) trước khi apply.`,
  },
  {
    id: 'secops-defensive-incident-playbook',
    title: 'Playbook Phát Hiện & Ứng Phó Sự Cố Bảo Mật Phòng Thủ (NIST IR)',
    summary:
      'Xây dựng quy trình ứng phó sự cố bảo mật phòng thủ theo chuẩn NIST (Detection → Containment → Eradication → Recovery) kèm cây quyết định cô lập và truy vết log.',
    category: 'Engineering',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'NIST SP 800-61',
    author: 'Khánh Duy',
    authorRole: 'Security Operations Lead',
    tags: ['security', 'devops', 'incident-response', 'blue-team'],
    votes: 268,
    copies: 840,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'incident_scenario',
        label: 'Kịch bản sự cố cần lập playbook phòng thủ',
        placeholder: 'VD: Rò rỉ API key/token CI hoặc truy cập bất thường vào bucket lưu trữ',
        defaultValue: 'Phát hiện lộ biến môi trường / access token cloud và xuất hiện truy vấn API bất thường',
      },
      {
        key: 'telemetry_stack',
        label: 'Hệ thống giám sát & log hiện có',
        placeholder: 'VD: CloudTrail, Cloudflare WAF, Loki/Grafana, GitHub Audit Log',
        defaultValue: 'AWS CloudTrail, Nginx/Cloudflare access logs, OpenTelemetry + Grafana và GitHub Audit Log',
      },
    ],
    content: `Bạn là Security Operations (Blue Team) Lead thiết kế tài liệu ứng phó sự cố bảo mật mang tính phòng thủ thuần túy theo chuẩn NIST SP 800-61.

Thông tin kịch bản:
- Kịch bản sự cố phòng thủ: {{incident_scenario}}
- Hạ tầng log & giám sát: {{telemetry_stack}}

Hãy lập Playbook ứng phó sự cố chi tiết theo 5 pha:
1. **Triage & Xác nhận cảnh báo (0–15 phút):** Dấu hiệu phân biệt cảnh báo thật vs false positive, danh sách nguồn log cần thu thập ngay để bảo toàn bằng chứng (immutable snapshot).
2. **Cô lập nhanh không làm mất dấu vết (Containment):** Thứ tự thu hồi credential/session, xoay vòng bí mật (secret rotation), khóa rule mạng/IAM ở mức tối thiểu ảnh hưởng dịch vụ chính.
3. **Loại bỏ nguyên nhân gốc & Khôi phục an toàn (Eradication & Recovery):** Kiểm tra persistence trái phép, vá cấu hình sai, xác minh toàn vẹn artifact trước khi mở lại lưu lượng.
4. **Truyền thông nội bộ & Pháp lý:** Mẫu cập nhật trạng thái mỗi 30 phút cho ban lãnh đạo và tiêu chí đánh giá nghĩa vụ thông báo người dùng.
5. **Cải tiến phòng ngừa dài hạn:** Bộ luật cảnh báo (detection rules) và kiểm tra tự động trong CI/CD để sự cố không thể tái diễn.`,
  },

  // ==================== 6. DATA / SQL / BI (2) ====================
  {
    id: 'data-sql-datamart-kpi-architect',
    title: 'Thiết Kế Data Mart, Truy Vấn SQL Tối Ưu & Từ Điển KPI BI',
    summary:
      'Mô hình hóa Star Schema, viết SQL tối ưu (CTE, Window Functions, Partitioning) và định nghĩa công thức KPI thống nhất tránh lệch số giữa các phòng ban.',
    category: 'Research & Data',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Dimensional Modeling + SQL',
    author: 'Anh Khoa',
    authorRole: 'Staff Analytics Engineer',
    tags: ['data', 'sql', 'bi', 'analytics'],
    votes: 294,
    copies: 975,
    createdAt: '2026-12-06',
    featured: true,
    variables: [
      {
        key: 'business_domain',
        label: 'Nghiệp vụ phân tích & nguồn bảng dữ liệu',
        placeholder: 'VD: Thương mại điện tử gồm bảng orders, order_items, users, refunds',
        defaultValue: 'SaaS đăng ký định kỳ gồm bảng subscriptions, invoices, events_usage, accounts',
      },
      {
        key: 'sql_dialect',
        label: 'Hệ quản trị SQL / Data Warehouse',
        placeholder: 'VD: PostgreSQL 16, BigQuery, Snowflake hoặc ClickHouse',
        defaultValue: 'PostgreSQL 16 / BigQuery Standard SQL',
      },
      {
        key: 'target_kpis',
        label: 'Danh sách KPI cần đo trên Dashboard BI',
        placeholder: 'VD: MRR, Net Revenue Retention (NRR), Churn theo cohort tháng',
        defaultValue: 'MRR, Net Revenue Retention (NRR), Logo Churn theo cohort và ARPU theo phân khúc',
      },
    ],
    content: `Bạn là Staff Analytics Engineer thiết kế tầng dữ liệu phân tích và hệ thống BI chuẩn xác cho lãnh đạo.

Đầu vào:
- Nghiệp vụ & bảng nguồn: {{business_domain}}
- Hệ SQL / Data Warehouse: {{sql_dialect}}
- Tập KPI mục tiêu: {{target_kpis}}

Hãy cung cấp bản thiết kế hoàn chỉnh gồm:
1. **Mô hình Star Schema (Fact & Dimension):** Liệt kê bảng Fact, các Dimension cốt lõi, hạt dữ liệu (grain), khóa chính/khóa ngoại và chiến lược partition/clustering.
2. **Từ điển KPI (Metric Dictionary):** Với mỗi KPI chỉ rõ: công thức toán học chính xác, mẫu số/tử số, điều kiện loại trừ (hóa đơn hủy/test account), tần suất làm mới và chủ sở hữu chỉ số.
3. **Truy vấn SQL chuẩn {{sql_dialect}} sẵn sàng chạy:** Dùng CTE mạch lạc + Window Functions tính đủ cohort retention & tăng trưởng kỳ trước, kèm lưu ý tránh fan-out join làm phồng số.
4. **Gợi ý tối ưu hiệu năng truy vấn & bộ test chất lượng dữ liệu** (not_null, unique, freshness, reconciliation).`,
  },
  {
    id: 'data-anomaly-rca-inspector',
    title: 'Kiểm Định Chất Lượng Dữ Liệu & Truy Nguyên Bất Thường (Data RCA)',
    summary:
      'Khoanh vùng nhanh nguyên nhân khiến chỉ số BI tăng/giảm đột ngột — tách bạch lỗi pipeline dữ liệu với biến động kinh doanh thật bằng chuỗi câu truy vấn kiểm chứng.',
    category: 'Research & Data',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Data Quality RCA',
    author: 'Phương Linh',
    authorRole: 'Lead Data Analyst',
    tags: ['data', 'sql', 'rca', 'data-quality'],
    votes: 221,
    copies: 710,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'metric_anomaly',
        label: 'Chỉ số bất thường & biên độ thay đổi',
        placeholder: 'VD: Tỷ lệ chuyển đổi thanh toán giảm 22% so với tuần trước từ thứ Ba',
        defaultValue: 'Doanh thu ghi nhận trên Dashboard giảm đột ngột 19% trong 3 ngày gần nhất dù traffic không đổi',
      },
      {
        key: 'dimensions_available',
        label: 'Các chiều phân tách dữ liệu hiện có',
        placeholder: 'VD: platform (iOS/Android/Web), kênh marketing, cổng thanh toán, khu vực',
        defaultValue: 'Nền tảng (Web/iOS/Android), cổng thanh toán, quốc gia, phân khúc khách mới vs cũ và job ETL',
      },
    ],
    content: `Bạn là Lead Data Analyst chuyên điều tra sự cố số liệu (Data Anomaly Root Cause Analysis).

Tình huống bất thường:
- Biến động quan sát được: {{metric_anomaly}}
- Các chiều dữ liệu sẵn có: {{dimensions_available}}

Hãy lập quy trình điều tra theo trình tự loại trừ khoa học:
1. **Kiểm tra sức khỏe Pipeline trước khi kết luận kinh doanh:** 5 kiểm tra bắt buộc (độ trễ đồng bộ, trùng bản ghi, thay đổi schema/timezone, tỷ lệ NULL tăng đột biến, thay đổi định nghĩa event tracking).
2. **Cây phân rã chỉ số (Metric Decomposition Tree):** Tách chỉ số tổng thành tích/tổng các thành phần con để xác định đúng phân khúc gánh >80% biến động.
3. **Bộ 5 truy vấn SQL chẩn đoán mẫu:** Đối chiếu ngày/tuần trước (WoW), kiểm tra phân phối NULL, phát hiện duplicate ID và đóng góp biến động theo từng chiều trong {{dimensions_available}}.
4. **Mẫu báo cáo kết luận 1 trang cho Stakeholders:** Nêu rõ sự thật đã chứng minh, giả thuyết đã loại trừ, tác động định lượng và hành động khắc phục kèm người phụ trách.`,
  },

  // ==================== 7. PRODUCT DISCOVERY & UX RESEARCH (2) ====================
  {
    id: 'product-discovery-jtbd-interview',
    title: 'Kịch Bản Phỏng Vấn Khám Phá Người Dùng (JTBD & The Mom Test)',
    summary:
      'Thiết kế bảng hỏi phỏng vấn không dẫn dắt, khai thác hành vi quá khứ thật theo Jobs-to-be-Done và tổng hợp thành Opportunity Solution Tree.',
    category: 'Product & Business',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'JTBD + Mom Test',
    author: 'Thu Hà',
    authorRole: 'Principal Product Manager',
    tags: ['product-discovery', 'ux-research', 'jtbd', 'interview'],
    votes: 237,
    copies: 745,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'discovery_topic',
        label: 'Giả thuyết sản phẩm hoặc vấn đề cần kiểm chứng',
        placeholder: 'VD: Cách người dùng tự do quản lý hợp đồng & nhắc thu tiền khách hàng',
        defaultValue: 'Cách đội ngũ sản phẩm lưu trữ, tìm kiếm và tái sử dụng prompt AI trong công việc hằng ngày',
      },
      {
        key: 'participant_profile',
        label: 'Đối tượng tham gia phỏng vấn & cỡ mẫu',
        placeholder: 'VD: 8 freelancer thiết kế & lập trình thu nhập > 30tr/tháng',
        defaultValue: '10 kỹ sư phần mềm, PM và marketer sử dụng LLM ít nhất 5 lần/tuần',
      },
    ],
    content: `Bạn là Principal Product Manager & UX Researcher áp dụng nhuần nhuyễn khung Jobs-to-be-Done (JTBD) và nguyên tắc The Mom Test (chỉ hỏi về hành vi thật trong quá khứ, cấm hỏi giả định "bạn có mua không").

Phạm vi khám phá:
- Vấn đề / giả thuyết cần kiểm chứng: {{discovery_topic}}
- Đối tượng phỏng vấn: {{participant_profile}}

Hãy thiết kế bộ công cụ Product Discovery hoàn chỉnh:
1. **Tiêu chí tuyển mẫu (Screener Questions):** 4 câu hỏi lọc nhanh đúng người đang thực sự gặp vấn đề trong 30 ngày gần nhất.
2. **Kịch bản phỏng vấn 35 phút (Discussion Guide):** Mở đầu tạo thoải mái (3 phút), khai thác câu chuyện gần nhất (15 phút), đào sâu giải pháp thay thế đang dùng & chi phí/thời gian bỏ ra (12 phút), tổng kết (5 phút). Kèm cảnh báo các câu hỏi dẫn dắt cần tránh.
3. **Bảng tổng hợp bằng chứng (Synthesis Grid):** Tách rõ Sự thật quan sát (Quotes/Behaviors), Nỗi đau lặp lại, Giải pháp chắp vá hiện tại và Cơ hội sản phẩm (Opportunity Solution Tree).
4. **Tiêu chí Go / Pivot / Kill** sau khi phỏng vấn xong toàn bộ mẫu.`,
  },
  {
    id: 'ux-usability-test-friction-audit',
    title: 'Kế Hoạch Usability Testing & Bản Đồ Ma Sát Trải Nghiệm Giao Diện',
    summary:
      'Xây dựng kịch bản kiểm thử khả năng sử dụng với tác vụ đo được, khung chấm mức độ nghiêm trọng lỗi UX và đề xuất thiết kế cải thiện tức thì.',
    category: 'Graphics & 3D',
    model: 'Gemini',
    difficulty: 'Pro',
    framework: 'Usability + Heuristic Audit',
    author: 'Bảo Trâm',
    authorRole: 'Staff UX Designer',
    tags: ['ux-research', 'usability', 'ui-audit', 'design'],
    votes: 194,
    copies: 625,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'user_flow',
        label: 'Luồng giao diện cần kiểm thử khả năng sử dụng',
        placeholder: 'VD: Luồng tìm kiếm, lọc đa tiêu chí và xuất báo cáo trên mobile 375px',
        defaultValue: 'Luồng tạo bộ sưu tập, gắn thẻ lọc nhiều điều kiện và mở tìm kiếm nhanh bằng phím tắt',
      },
      {
        key: 'success_criteria',
        label: 'Ngưỡng thành công mong muốn',
        placeholder: 'VD: >= 85% hoàn tất trong < 45 giây không cần gợi ý',
        defaultValue: '>= 85% người thử nghiệm hoàn tất tác vụ trong dưới 60 giây mà không gặp lỗi cụt đường',
      },
    ],
    content: `Bạn là Staff UX Researcher & Interaction Designer thực hiện kiểm thử khả năng sử dụng (Usability Testing) kết hợp kiểm toán 10 nguyên lý Nielsen.

Đối tượng đánh giá:
- Luồng tương tác mục tiêu: {{user_flow}}
- Ngưỡng hoàn tất kỳ vọng: {{success_criteria}}

Hãy thiết kế kế hoạch kiểm thử và khung phân tích ma sát giao diện:
1. **5 kịch bản tác vụ thực tế (Task Scenarios):** Viết dưới dạng tình huống đời thực, không dùng từ khóa trùng nhãn nút trên giao diện; ghi rõ tiêu chí Đạt / Đạt có trợ giúp / Thất bại và thời gian chuẩn.
2. **Biểu mẫu ghi chép quan sát (Think-Aloud Protocol):** Theo dõi thời gian hoàn tất, số lần nhấp nhầm, điểm ngập ngừng, khả năng tiếp cận bàn phím/mobile (375px) và chỉ số SEQ (Single Ease Question 1–7).
3. **Bản đồ Ma sát & Ma trận Mức độ Nghiêm trọng (S0–S3):** Phân loại lỗi theo tần suất × tác động, chỉ rõ nguyên nhân thiết kế (hierarchy, affordance, feedback, contrast) và đề xuất phương án sửa tối ưu.
4. **Checklist kiểm chứng lại sau khi sửa (Re-test Gate)** trước khi phát hành.`,
  },

  // ==================== 8. EDUCATION / NGOẠI NGỮ / PHỎNG VẤN (2) ====================
  {
    id: 'edu-ielts-language-coach',
    title: 'Gia Sư Luyện Ngoại Ngữ & IELTS Speaking/Writing Chấm Theo Tiêu Chí',
    summary:
      'Đóng vai giám khảo phản hồi chi tiết theo 4 tiêu chí chuẩn, nâng cấp diễn đạt tự nhiên như người bản xứ và tạo bài tập lặp lại ngắt quãng.',
    category: 'Learning & Career',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'Rubric Feedback + Active Recall',
    author: 'Mai Anh',
    authorRole: 'Academic Language Coach',
    tags: ['education', 'ielts', 'language-learning', 'coaching'],
    votes: 263,
    copies: 910,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'language_goal',
        label: 'Ngoại ngữ, kỹ năng & band/trình độ mục tiêu',
        placeholder: 'VD: Tiếng Anh IELTS Speaking từ 6.0 lên 7.5 trong 3 tháng',
        defaultValue: 'Tiếng Anh IELTS Writing Task 2 & giao tiếp công việc từ B1+ lên C1 (Band 7.5)',
      },
      {
        key: 'learner_sample',
        label: 'Chủ đề luyện tập hoặc đoạn bài làm cần chấm',
        placeholder: 'Nhập chủ đề hoặc dán đoạn văn/câu trả lời của bạn...',
        defaultValue: 'Chủ đề: Tác động của AI lên kỹ năng làm việc của sinh viên mới ra trường',
      },
    ],
    content: `Bạn là Gia sư Ngoại ngữ & Giám khảo luyện thi tận tâm, đánh giá thẳng thắn và mang tính xây dựng cao.

Thông tin người học:
- Mục tiêu trình độ: {{language_goal}}
- Chủ đề / bài làm cần luyện: {{learner_sample}}

Hãy thực hiện buổi luyện tập tương tác theo 4 bước:
1. **Đánh giá chi tiết theo 4 tiêu chí chuẩn:** Hoàn thành yêu cầu & mạch lạc, Từ vựng tự nhiên (Collocations), Độ chính xác & đa dạng ngữ pháp, Phong cách diễn đạt. Chỉ rõ mức ước lượng hiện tại và 2 điểm kéo điểm xuống mạnh nhất.
2. **Sửa lỗi đối chiếu Từng câu (Bản gốc → Bản sửa sạch lỗi → Bản nâng cấp đúng trình độ mục tiêu):** Giải thích ngắn gọn vì sao bản nâng cấp tự nhiên hơn.
3. **Kho 8 cụm diễn đạt/collocation đắt giá** kèm ví dụ áp dụng trực tiếp trong bối cảnh công việc/học thuật.
4. **Bài tập thực hành chủ động (Active Recall):** Đưa 3 câu hỏi ngắn yêu cầu tôi tự viết/nói lại bằng các cấu trúc vừa học rồi chờ tôi trả lời để chấm vòng tiếp theo.`,
  },
  {
    id: 'career-star-system-interview-mentor',
    title: 'Huấn Luyện Phỏng Vấn Hành Vi STAR & Case Nghiệp Vụ / System Design',
    summary:
      'Mô phỏng vòng phỏng vấn thực chiến từng câu một, đặt câu hỏi đào sâu (follow-up) theo áp lực thật và chấm điểm câu trả lời theo khung STAR + tác động định lượng.',
    category: 'Learning & Career',
    model: 'DeepSeek',
    difficulty: 'Starter',
    framework: 'STAR + Mock Interview',
    author: 'Thanh Tùng',
    authorRole: 'Engineering Manager & Career Mentor',
    tags: ['interview', 'career', 'star-method', 'education'],
    votes: 249,
    copies: 865,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'target_position',
        label: 'Vị trí & công ty/quy mô mục tiêu',
        placeholder: 'VD: Senior Full-Stack Engineer tại công ty công nghệ sản phẩm (Product Company)',
        defaultValue: 'Senior Full-Stack Engineer / Tech Lead tại công ty SaaS quy mô tăng trưởng',
      },
      {
        key: 'focus_round',
        label: 'Vòng phỏng vấn muốn luyện & điểm yếu hiện tại',
        placeholder: 'VD: Vòng Behavioral STAR + System Design, hay nói lan man thiếu số liệu',
        defaultValue: 'Vòng Behavioral STAR (xử lý xung đột, cứu dự án trễ hạn) kết hợp kiến trúc hệ thống',
      },
    ],
    content: `Bạn là Hiring Manager giàu kinh nghiệm tổ chức buổi phỏng vấn giả lập (Mock Interview) sát thực tế nhất.

Hồ sơ buổi luyện:
- Vị trí mục tiêu: {{target_position}}
- Vòng luyện tập & điểm cần cải thiện: {{focus_round}}

Quy tắc vận hành buổi phỏng vấn:
1. **Cấu trúc 5 câu hỏi tăng dần độ khó:** Bắt đầu bằng việc hỏi **duy nhất Câu hỏi số 1** và dừng lại chờ tôi trả lời (không xả toàn bộ đáp án cùng lúc).
2. **Đào sâu như phỏng vấn thật:** Sau mỗi câu trả lời của tôi, đặt 1–2 câu hỏi truy vấn (probe) về vai trò cá nhân thực sự, trade-offs đã cân nhắc và kết quả định lượng.
3. **Phản hồi chấm điểm sau mỗi câu theo 4 trục (1–5 điểm):** Độ rõ cấu trúc STAR (Situation–Task–Action–Result), Quyền làm chủ (Ownership), Bằng chứng số liệu, và Độ súc tích.
4. **Gợi ý phiên bản trả lời sắc gọn dưới 2 phút** và tổng kết kế hoạch ôn luyện 7 ngày sau khi hoàn tất cả 5 câu.`,
  },

  // ==================== 9. CREATIVE / VIDEO / AUDIO SCRIPT (2) ====================
  {
    id: 'creative-video-hook-script-engine',
    title: 'Kịch Bản Video YouTube / Short-Form Có Hook 3 Giây, Nhịp Giữ Chân & CTA',
    summary:
      'Xây dựng kịch bản nói tự nhiên dạng 2 cột (Lời thoại + Hình ảnh/Nhịp cắt) với 3 biến thể Hook mở đầu, điểm đảo nhịp giữ chân và CTA chuyển đổi mượt.',
    category: 'Writing & Content',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Hook-Retain-Reward',
    author: 'Nhật Minh',
    authorRole: 'Creative Scriptwriter',
    tags: ['creative', 'video-script', 'youtube', 'storytelling'],
    votes: 234,
    copies: 805,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'video_topic',
        label: 'Chủ đề video & thông điệp cốt lõi',
        placeholder: 'VD: 5 sai lầm khiến người mới học AI viết prompt mãi không ra kết quả tốt',
        defaultValue: 'Cách biến 1 ý tưởng thô thành ứng dụng web hoàn chỉnh trong cuối tuần nhờ quy trình Prompt Engineering',
      },
      {
        key: 'format_duration',
        label: 'Định dạng, thời lượng & giọng điệu kênh',
        placeholder: 'VD: Video Short/TikTok 60 giây, nhịp nhanh, sắc sảo, không màu mè',
        defaultValue: 'Video YouTube 6–8 phút (kèm bản cắt Short 45 giây), giọng kể thông minh, thực tế, dễ hiểu',
      },
    ],
    content: `<role>
Bạn là Creative Director & Biên kịch Video chuyên tối ưu tỷ lệ xem hết (Average View Duration) bằng cấu trúc Hook – Retain – Reward.
</role>

<context>
- Chủ đề & thông điệp chính: {{video_topic}}
- Định dạng, thời lượng & tông giọng: {{format_duration}}
</context>

<instructions>
Viết kịch bản sẵn sàng thu âm & quay dựng:
1. **3 phương án Hook 3 giây đầu:** (a) Gây tò mò bằng nghịch lý, (b) Kết quả thực tế trước – cách làm sau, (c) Câu hỏi chạm đúng nỗi đau người xem.
2. **Kịch bản chi tiết 2 cột (Thời lượng | Lời thoại tự nhiên + Chỉ dẫn B-roll / Text on screen / Sound Effect):** Bố trí ít nhất 2 điểm giữ nhịp (Pattern Interrupt / Open Loop) để tránh tụt người xem ở phút giữa.
3. **Bản rút gọn cho Short-form (<= 45 giây):** Chắt lọc đúng 1 ý sắc nhất từ kịch bản chính.
4. **3 gợi ý Tiêu đề + Ý tưởng Thumbnail** tương phản cao, dưới 4 từ trên ảnh, không clickbait sai sự thật.
</instructions>`,
  },
  {
    id: 'creative-storyboard-audio-director',
    title: 'Đạo Diễn Storyboard Visual, Shot List & Thiết Kế Âm Thanh / Voiceover',
    summary:
      'Chuyển ý tưởng sáng tạo thành bảng Storyboard từng cảnh quay (góc máy, ánh sáng, chuyển động camera), lớp âm thanh SFX/nhạc nền và chỉ dẫn nhịp đọc Voiceover.',
    category: 'Graphics & 3D',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Multimodal Storyboard',
    author: 'Kỳ Duyên',
    authorRole: 'Multimodal Creative Director',
    tags: ['creative', 'storyboard', 'audio', 'video-production'],
    votes: 218,
    copies: 670,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'creative_concept',
        label: 'Ý tưởng sản phẩm / phim ngắn / trailer',
        placeholder: 'VD: Trailer 45 giây ra mắt công cụ AI studio phong cách điện ảnh tối giản',
        defaultValue: 'Video giới thiệu 60 giây ra mắt nền tảng công cụ sáng tạo AI phong cách Obsidian & ánh sáng hổ phách',
      },
      {
        key: 'visual_audio_mood',
        label: 'Phong cách thị giác & bầu không khí âm thanh',
        placeholder: 'VD: Cinematic dark studio, ánh sáng rim amber-cyan, nhạc synth tinh tế tăng dần cao trào',
        defaultValue: 'Điện ảnh tối giản, ánh sáng tương phản ấm-lạnh, nhạc ambient synth tăng nhịp dần kết hợp tiếng click cơ học sắc nét',
      },
    ],
    content: `Bạn là Đạo diễn Hình ảnh & Âm thanh Đa phương tiện (Multimodal Creative Director).

Đề bài sản xuất:
- Ý tưởng & mục tiêu video: {{creative_concept}}
- Định hướng hình ảnh & âm thanh: {{visual_audio_mood}}

Hãy lập bộ tài liệu tiền kỳ sản xuất đầy đủ:
1. **Bảng màu, ánh sáng & ngôn ngữ hình ảnh (Visual Bible):** Quy ước tỷ lệ khung hình, bảng màu chủ đạo (60/30/10), chất liệu ánh sáng và kiểu chữ đồ họa (Motion Typography) nhất quán.
2. **Storyboard & Shot List 8–10 cảnh:** Với mỗi cảnh nêu rõ: số cảnh, thời lượng (giây), cỡ cảnh & chuyển động máy quay (Wide/Macro/Dolly/Orbit), mô tả khung hình chi tiết, prompt tạo khung hình mẫu (Image/Video AI) và kiểu chuyển cảnh.
3. **Thiết kế Âm thanh (Soundscape & Music Cue Sheet):** Chia 3 lớp (Nhạc nền BPM & cao trào, Foley/SFX đồng bộ chuyển động, Khoảng lặng tạo điểm nhấn).
4. **Chỉ dẫn thu Voiceover / Podcast:** Đánh dấu chỗ nhấn giọng, nhịp nghỉ [pause 0.5s] và sắc thái cảm xúc từng đoạn.`,
  },

  // ==================== 10. PERSONAL PRODUCTIVITY & TÀI CHÍNH CÁ NHÂN (2) ====================
  {
    id: 'productivity-energy-weekly-os',
    title: 'Hệ Thống Lập Kế Hoạch Tuần Theo Năng Lượng & Tự Động Hóa Review',
    summary:
      'Thiết kế lịch Deep Work khớp nhịp sinh học cá nhân, quy tắc chặn xao nhãng, danh sách 3 ưu tiên cốt lõi và quy trình Weekly Review 20 phút.',
    category: 'AI Agents & Automation',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'Energy Time-Blocking',
    author: 'Đình Nam',
    authorRole: 'Productivity Systems Coach',
    tags: ['productivity', 'time-blocking', 'weekly-review', 'automation'],
    votes: 256,
    copies: 890,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'weekly_roles',
        label: 'Các vai trò chính & 3 mục tiêu quan trọng nhất tuần này',
        placeholder: 'VD: Kỹ sư sản phẩm (ra mắt v1.5), học ngoại ngữ 4 buổi, chạy bộ 3 buổi',
        defaultValue: 'Hoàn thiện dự án kỹ thuật cốt lõi, duy trì 4 buổi tự học chuyên môn và tập thể dục 3 buổi/tuần',
      },
      {
        key: 'energy_profile',
        label: 'Khung giờ tỉnh táo nhất & nguồn gây xao nhãng chính',
        placeholder: 'VD: Sáng 8h30–11h30 rất tập trung; chiều hay bị họp đột xuất & tin nhắn chat',
        defaultValue: 'Tập trung cao nhất 8h30–11h30 sáng; dễ tụt năng lượng sau 14h và bị ngắt quãng bởi tin nhắn chat',
      },
    ],
    content: `Bạn là chuyên gia thiết kế hệ thống năng suất cá nhân (Personal Operating System) thực dụng, chống quá tải lịch.

Dữ liệu cá nhân của tôi:
- Vai trò & mục tiêu tuần: {{weekly_roles}}
- Nhịp năng lượng & nguồn gây xao nhãng: {{energy_profile}}

Hãy thiết kế hệ thống làm việc tuần sẵn sàng áp dụng ngay:
1. **Bản đồ Time-Blocking 5 ngày làm việc + cuối tuần:** Xếp khối Deep Work (90 phút) vào đúng khung giờ năng lượng đỉnh, gom việc hành chính/họp/chat vào khung năng lượng trung bình, luôn chừa 20% vùng đệm (Buffer) cho phát sinh.
2. **Quy tắc 3–3–3 hằng ngày & Giao thức chống xao nhãng:** Cách xử lý thông báo, thiết lập chế độ tập trung tự động (Focus Mode / Calendar Auto-decline) và quy tắc "bãi đậu ý tưởng" khi nảy việc mới.
3. **Mẫu Weekly Review 20 phút chiều Thứ Sáu / Chủ Nhật:** 5 câu hỏi định lượng kiểm tra tỷ lệ hoàn tất, nguyên nhân trễ và điều chỉnh tải tuần sau.
4. **Checklist tự động hóa nhẹ** (lịch lặp, template ghi chú, nhắc nhở cuối ngày) để duy trì thói quen ít tốn ý chí nhất.`,
  },
  {
    id: 'personal-finance-budget-roadmap',
    title: 'Lập Ngân Sách Cá Nhân, Quỹ Dự Phòng & Lộ Trình Tài Chính Thực Tế',
    summary:
      'Phân tích dòng tiền thu–chi, thiết kế quy tắc phân bổ ngân sách linh hoạt, lộ trình xây quỹ dự phòng 6 tháng và mục tiêu trung hạn (thông tin mang tính tham khảo).',
    category: 'Learning & Career',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'Zero-Based Cashflow',
    author: 'Hải Đăng',
    authorRole: 'Personal Finance Educator',
    tags: ['personal-finance', 'budgeting', 'productivity', 'planning'],
    votes: 241,
    copies: 830,
    createdAt: '2026-12-06',
    variables: [
      {
        key: 'income_expenses',
        label: 'Thu nhập ròng, chi phí cố định & nghĩa vụ nợ (nếu có)',
        placeholder: 'VD: Thu nhập 28tr/tháng, chi phí cố định 13tr, chưa có nợ tiêu dùng',
        defaultValue: 'Thu nhập ròng 30 triệu/tháng, chi phí thiết yếu 14 triệu/tháng, quỹ dự phòng hiện có 25 triệu',
      },
      {
        key: 'financial_goals',
        label: 'Mục tiêu tài chính 1–3 năm & mức chịu rủi ro',
        placeholder: 'VD: Đủ quỹ dự phòng 6 tháng, tích lũy mua nhà trong 3 năm, chịu rủi ro trung bình',
        defaultValue: 'Hoàn thiện quỹ dự phòng 6 tháng chi tiêu, tích lũy học nâng cao & mục tiêu trung hạn 3 năm với mức rủi ro thận trọng',
      },
    ],
    content: `Bạn là chuyên gia giáo dục quản lý tài chính cá nhân giúp người đi làm xây dựng kỷ luật dòng tiền an toàn, minh bạch.

LƯU Ý THAM KHẢO: Nội dung dưới đây chỉ nhằm mục đích giáo dục và lập kế hoạch tham khảo cá nhân, không phải khuyến nghị đầu tư hay tư vấn tài chính được cấp phép.

Thông tin dòng tiền:
- Hiện trạng thu nhập & chi phí: {{income_expenses}}
- Mục tiêu 1–3 năm & khẩu vị rủi ro: {{financial_goals}}

Hãy lập kế hoạch tài chính cá nhân rõ ràng, dễ theo dõi hằng tháng:
1. **Chẩn đoán sức khỏe dòng tiền:** Tính tỷ lệ tiết kiệm hiện tại, ngưỡng chi phí thiết yếu an toàn và khoảng trống cần bù cho quỹ dự phòng 6 tháng.
2. **Bảng phân bổ ngân sách hằng tháng (Zero-Based Budget):** Chia rõ 4 nhóm (Thiết yếu, Quỹ dự phòng & Bảo vệ, Tích lũy mục tiêu trung/dài hạn, Chi tiêu linh hoạt hưởng thụ) bằng cả % lẫn con số cụ thể.
3. **Lộ trình từng cột mốc theo quý (Q1 → Q4):** Thứ tự ưu tiên rõ ràng (xử lý nợ lãi cao → hoàn tất quỹ dự phòng thanh khoản cao → tự động trích lập tích lũy ngay ngày nhận lương).
4. **Hệ thống theo dõi 10 phút/tuần & 3 bẫy chi tiêu phổ biến cần tránh** để kế hoạch bền vững lâu dài.`,
  },
];
