import type { PromptItem } from '../types/prompt';

export const PROMPTS_PART_9: PromptItem[] = [
  // ==================== OFFICE & SLIDES (8) ====================
  {
    id: 'weekly-exec-status-report-builder',
    title: 'Biên Tập Báo Cáo Tuần Cho Sếp / Ban Lãnh Đạo Chuẩn Executive',
    summary:
      'Gom đống ghi chú rời rạc, tin nhắn Slack và task đang dở thành báo cáo 1 trang chuẩn đèn RAG (Red-Amber-Green), rõ việc cần sếp gỡ vướng.',
    category: 'Office & Slides',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'BLUF + RAG Executive Status Reporting',
    author: 'N3ON Studio',
    authorRole: 'Chief of Staff',
    tags: ['status-report', 'executive-summary', 'office', 'rag-status'],
    votes: 334,
    copies: 1290,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'raw_weekly_notes',
        label: 'Ghi chú thô các việc làm được, việc trễ & vướng mắc tuần này',
        placeholder: 'Dán gạch đầu dòng lộn xộn việc đã xong, đang kẹt bên nào, deadline tuần sau...',
        defaultValue: '- Đã chốt xong giao diện giỏ hàng mới nhưng dev backend bận fix bug thanh toán nên chậm 2 ngày\n- Tỷ lệ click email chiến dịch tăng từ 2.1% lên 3.4%\n- Đang kẹt bên đối tác chưa gửi hợp đồng bản có dấu nên chưa kịp xuất hóa đơn tháng\n- Tuần sau cần sếp duyệt ngân sách 15 triệu test kênh mới và chạy A/B test trang thanh toán',
      },
      {
        key: 'audience_tone',
        label: 'Người nhận báo cáo & định dạng mong muốn',
        placeholder: 'VD: Gửi CEO qua email hoặc Slack mỗi sáng thứ Hai, đọc dưới 60 giây',
        defaultValue: 'Gửi Giám đốc điều hành qua email + bản rút gọn dán vào nhóm Slack dự án, đọc nắm bắt toàn cảnh trong 45 giây',
      },
    ],
    content: `<role>
Bạn là Chief of Staff chuyên chưng cất cập nhật công việc dài dòng thành báo cáo điều hành chuẩn BLUF (Bottom Line Up Front) và trạng thái RAG (Green / Amber / Red).
</role>

<context>
- Ghi chú thô tuần này:
"""
{{raw_weekly_notes}}
"""
- Người nhận & kênh gửi: {{audience_tone}}
</context>

<input_normalization>
Nếu ghi chú thô lộn xộn, viết tắt nội bộ, thiếu ngữ cảnh hoặc sai chính tả, hãy tự gom nhóm logic theo tác động kinh doanh, đặt trạng thái RAG khách quan (nêu tối đa 2 giả định nếu thiếu ngày chốt) và xuất ngay 2 phiên bản sẵn sàng gửi mà không hỏi lại.
</input_normalization>

<constraints>
1. **Cấm kể lể công việc vặt kiểu "họp nhiều, bận lắm"** — mọi dòng phải trả lời tác động tới mục tiêu hoặc tiến độ mốc chốt.
2. Tuyệt đối không tô hồng biến việc đang kẹt (Amber/Red) thành Green; phải chỉ rõ **Ai chịu trách nhiệm** và **Sếp cần quyết định gì hôm nay**.
3. Không tự bịa số liệu % hoàn thành nếu {{raw_weekly_notes}} không có — dùng \`[CẬP NHẬT %]\` hoặc trạng thái định tính trung thực.
</constraints>

<output_format>
1. **Bản Email Báo Cáo Đầy Đủ (BLUF Format):** Tiêu đề email chuẩn, 3 dòng tóm tắt đầu bài (RAG Status + Điểm nhấn + Quyết định cần duyệt), bảng Tiến độ / Rủi ro / Kế hoạch tuần tới.
2. **Bản Rút Gọn 8 Dòng Cho Slack/Zalo:** Cực gọn để đọc trên điện thoại theo {{audience_tone}}.
3. **Mục "Decisions & Unblocks Needed From Leadership":** Viết dưới dạng Option A vs Option B kèm khuyến nghị để sếp chỉ cần trả lời "Duyệt A".
4. **Checklist Tự Kiểm Trước Khi Bấm Gửi:** Bảo đảm không sót người liên quan và không gây hiểu nhầm đổ lỗi giữa các phòng ban.
</output_format>

<verification>
Đối chiếu toàn bộ dữ kiện trong báo cáo khớp 100% với {{raw_weekly_notes}}, đọc lướt thử toàn bài trong dưới 45 giây, kiểm tra không để sót vướng mắc cần xin duyệt.
</verification>`,
  },
  {
    id: 'project-risk-register-raid-log',
    title: 'Lập Sổ Quản Trị Rủi Ro & RAID Log Dự Án (Risk / Action / Issue / Decision)',
    summary:
      'Nhận diện sớm rủi ro ẩn trong dự án phần mềm hoặc vận hành, chấm điểm Xác suất x Tác động và lập kế hoạch ứng phó B từ trước khi cháy deadline.',
    category: 'Office & Slides',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'PMI RAID Log + Triggered Mitigation',
    author: 'N3ON Studio',
    authorRole: 'Principal Program Manager',
    tags: ['raid-log', 'risk-management', 'project-management', 'pmo'],
    votes: 189,
    copies: 560,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'project_overview',
        label: 'Mô tả dự án, deadline, các bên tham gia & điểm lo ngại',
        placeholder: 'VD: Triển khai hệ thống ERP mới trong 8 tuần cho 3 chi nhánh, phụ thuộc team đối tác và dữ liệu Excel cũ',
        defaultValue: 'Chuyển đổi hệ thống CRM & thanh toán mới trong 6 tuần cho đội sales 40 người; dữ liệu khách hàng cũ nằm rải rác ở 5 file Excel, phụ thuộc API bên ngân hàng và thời gian đào tạo nhân viên trước mùa cao điểm',
      },
      {
        key: 'risk_tolerance',
        label: 'Ngưỡng chấp nhận rủi ro & ràng buộc không thể lùi',
        placeholder: 'VD: Không được gián đoạn xuất hóa đơn ngày nào, không quá ngân sách 10%',
        defaultValue: 'Ngày go-live cố định trước mùa bán hàng, tuyệt đối không làm mất dữ liệu lịch sử khách hàng hoặc gián đoạn chốt đơn ban ngày',
      },
    ],
    content: `<role>
Bạn là Principal Program Manager (PMP/PgMP) chuyên lập sổ RAID Log và kế hoạch dự phòng cho các dự án chuyển đổi nhạy cảm thời hạn.
</role>

<context>
- Bối cảnh dự án & điểm phụ thuộc:
"""
{{project_overview}}
"""
- Ngưỡng chịu đựng & ranh giới bất biến: {{risk_tolerance}}
</context>

<input_normalization>
Nếu đầu vào mô tả ngắn gọn, thiếu danh sách stakeholder cụ thể hoặc sai chính tả, hãy tự suy luận các rủi ro kinh điển theo mô hình dự án (kỹ thuật, con người, nhà cung cấp, dữ liệu, pháp lý), nêu 3 giả định quản trị và xuất trọn bộ sổ RAID sẵn sàng dùng trong Google Sheets/Notion mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Phân biệt rạch ròi Risk (chưa xảy ra) và Issue (đang xảy ra ngay lúc này)** — không gộp chung làm rối ưu tiên xử lý.
2. Mọi rủi ro High/Critical phải có **Early Warning Trigger** (dấu hiệu báo động sớm trước khi nổ) và **Owner** cụ thể theo vai trò.
3. Không viết giải pháp đối phó sáo rỗng ("cần cẩn thận hơn", "họp nhắc nhở") — phải là hành động kỹ thuật hoặc quy trình kiểm chứng được.
</constraints>

<output_format>
1. **Risk Heat-Map & Top 5 Rủi Ro Sống Còn Với {{risk_tolerance}}:** Xếp hạng theo \`Probability (1-5) x Impact (1-5)\`.
2. **Bảng RAID Log Chuẩn Markdown (Risks / Assumptions / Issues / Dependencies / Decisions):** Đầy đủ cột để copy thẳng vào Excel/Notion.
3. **Kế Hoạch Cắt Lỗ & Fallback Plan Khi Mốc Phụ Thuộc Bị Trễ:** Quy tắc Go/No-Go trước ngày chuyển đổi 72 giờ.
4. **Lịch Họp Rà Soát 15 Phút Hàng Tuần:** Checklist chỉ kiểm tra các mục đổi trạng thái.
</output_format>

<verification>
Rà kiểm toàn bộ danh mục trong {{project_overview}} đã có ít nhất 1 mục Risk/Dependency tương ứng; xác minh Fallback Plan không vi phạm {{risk_tolerance}}.
</verification>`,
  },
  {
    id: 'performance-review-feedback-writer',
    title: 'Viết Đánh Giá Nhân Sự & Góp Ý Định Kỳ Công Bằng (SBI + Feedforward)',
    summary:
      'Chuyển ghi nhận công việc cả năm thành bài đánh giá nhân sự khách quan, tránh thiên kiến gần nhất, cân bằng ghi nhận đóng góp và lộ trình nâng cấp.',
    category: 'Office & Slides',
    model: 'GPT',
    difficulty: 'Starter',
    framework: 'SBI Feedback + Strengths & Growth Calibration',
    author: 'N3ON Studio',
    authorRole: 'VP of People & Engineering Leadership',
    tags: ['performance-review', 'management', 'feedback', 'hr'],
    votes: 248,
    copies: 820,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'employee_notes',
        label: 'Vai trò nhân sự, kết quả nổi bật & điểm còn hạn chế',
        placeholder: 'VD: Backend dev 2 năm kinh nghiệm, tự chủ tốt phần API nhưng hay trễ review PR và báo cáo chậm khi kẹt...',
        defaultValue: 'Senior Marketing Executive; tự tay chạy thành công 2 chiến dịch lớn giúp tăng 35% lead, hỗ trợ đồng đội nhiệt tình, nhưng thường gửi báo cáo số liệu chậm và hay ôm việc một mình không nhờ hỗ trợ sớm khi quá tải',
      },
      {
        key: 'review_purpose',
        label: 'Mục đích kỳ đánh giá & định hướng 6 tháng tới',
        placeholder: 'VD: Đánh giá cuối năm / xem xét lên Senior hoặc nhắc nhở cải thiện đúng hạn',
        defaultValue: 'Đánh giá cuối năm, xếp mức Đạt & Vượt kỳ vọng một phần, chuẩn bị lộ trình nâng lên Team Lead trong 6 tháng tới nếu khắc phục được quản lý thời gian',
      },
    ],
    content: `<role>
Bạn là VP of People & Leadership Coach chuyên viết đánh giá hiệu suất (Performance Review) theo chuẩn SBI (Situation–Behavior–Impact) công bằng, rõ ràng và thúc đẩy phát triển thật.
</role>

<context>
- Ghi nhận thực tế về nhân sự:
"""
{{employee_notes}}
"""
- Mục tiêu đánh giá & định hướng tiếp theo: {{review_purpose}}
</context>

<input_normalization>
Nếu ghi chú từ quản lý còn cảm tính ("hơi ẩu", "làm được nhưng thái độ lúc nắng lúc mưa") hoặc thiếu ví dụ cụ thể, sai chính tả, hãy chuyển hóa thành nhận xét hành vi quan sát được, chèn nhãn \`[ĐIỀN NGÀY/DỰ ÁN CỤ THỂ]\` ở chỗ quản lý cần điền bằng chứng và xuất bản viết đầy đủ không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm đánh giá vào nhân phẩm/tính cách ("lười", "thiếu trách nhiệm")** — chỉ đánh giá Hành vi (Behavior) và Tác động (Impact) tới đội ngũ/khách hàng.
2. Cấm dùng mô hình "bánh mì kẹp thịt giả tạo" làm mờ thông điệp cần sửa; nếu có điểm nghẽn thăng tiến, phải nói thẳng nhưng tôn trọng.
3. Không tự bịa KPI hay thành tích ngoài {{employee_notes}} — đánh dấu chỗ cần bổ sung số liệu từ hệ thống.
</constraints>

<output_format>
1. **Bài Đánh Giá Chính Thức Chuẩn HR (3 Phần):** Điểm mạnh cốt lõi & tác động, Khoảng trống cần lấp để đạt {{review_purpose}}, Mục tiêu 30–60–90 ngày tiếp theo.
2. **2–3 Khối Góp Ý Theo Mô Hình SBI (Situation → Behavior → Impact → Feedforward):** Cụ thể từng tình huống.
3. **Kịch Bản Mở Đầu Buổi Nói Chuyện 1-on-1 (30 Phút):** Câu mở đầu giảm phòng thủ và câu hỏi khai mở để nhân viên tự nói ra góc nhìn của họ.
4. **Checklist Tự Kiểm Định Chống Thiên Kiến (Bias Check):** Rà Recency Bias và Halo Effect trước khi chốt hồ sơ HR.
</output_format>

<verification>
Kiểm tra lại giọng văn tôn trọng, không mập mờ khiến nhân sự hiểu nhầm mình chắc chắn được tăng cấp nếu điều kiện chưa đạt; kiểm tra khớp 100% dữ kiện trong {{employee_notes}}.
</verification>`,
  },
  {
    id: 'difficult-workplace-conversation-script',
    title: 'Kịch Bản Xử Lý Hội Thoại Khó Nơi Công Sở (Sếp / Khách Hàng / Đồng Nghiệp)',
    summary:
      'Chuẩn bị lời thoại điềm tĩnh, giữ ranh giới chuyên nghiệp nhưng cứng rắn khi đòi nợ công việc, từ chối ôm thêm task, hoặc báo tin xấu trễ hạn.',
    category: 'Office & Slides',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Crucial Conversations + Nonviolent Communication',
    author: 'N3ON Studio',
    authorRole: 'Executive Communication Strategist',
    tags: ['communication', 'difficult-conversations', 'boundaries', 'workplace'],
    votes: 279,
    copies: 960,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'conflict_situation',
        label: 'Tình huống khó xử đang gặp & các bên liên quan',
        placeholder: 'VD: Sếp liên tục giao việc gấp lúc 6h tối thứ Sáu làm vỡ kế hoạch sprint; muốn trao đổi lại ranh giới...',
        defaultValue: 'Phòng kinh doanh tự hứa với khách hàng tính năng chưa từng có trong lộ trình với deadline cuối tuần này, rồi đẩy sang team mình làm gấp không báo trước',
      },
      {
        key: 'desired_outcome',
        label: 'Kết quả muốn đạt được & mối quan hệ cần giữ',
        placeholder: 'VD: Giữ hòa khí hợp tác nhưng chốt nguyên tắc không nhận gấp không qua đánh giá effort',
        defaultValue: 'Không nhận chạy đua làm ẩu làm hỏng hệ thống, giữ được uy tín trước khách hàng bằng phương án thay thế khả thi và thiết lập quy tắc phối hợp từ tuần sau',
      },
    ],
    content: `<role>
Bạn là Executive Communication Strategist thành thạo Crucial Conversations và Nonviolent Communication (NVC), giúp giải quyết xung đột công sở mà không mất bình tĩnh hay mất ranh giới.
</role>

<context>
- Tình huống căng thẳng đang đối mặt:
"""
{{conflict_situation}}
"""
- Mục tiêu kết quả & quan hệ cần bảo vệ: {{desired_outcome}}
</context>

<input_normalization>
Nếu người dùng đang bức xúc viết cụt ngủn, thiếu bối cảnh kênh nói chuyện (họp trực tiếp vs chat) hoặc sai chính tả, hãy tự chuẩn bị kịch bản cho cả 2 kênh (nói trực tiếp 1-1 và văn bản chốt biên bản sau đó), nêu 2 giả định quyền hạn và xuất trọn gói ngay mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm công kích cá nhân, mỉa mai hay nói giọng bị động-gây hấn (passive-aggressive)**; giữ vững dữ kiện khách quan và hệ quả công việc.
2. Bắt buộc chuẩn bị **2 kịch bản phản ứng khó của đối phương** (nổi nóng/đổ lỗi hoặc né tránh/im lặng) cùng câu kéo lại trọng tâm.
3. Không đầu hàng nhượng bộ vô điều kiện làm phản tác dụng của {{desired_outcome}}.
</constraints>

<output_format>
1. **Giải Mã Tâm Lý & Lợi Ích Ngầm Của Hai Bên:** Đối phương đang sợ điều gì để chọn cách mở lời đúng huyệt.
2. **Kịch Bản Nói Chuyện Trực Tiếp Từng Bước (4 Bước: Mở An Toàn → Sự Thật Khách Quan → Tác Động → Đề Xuất Phương Án):** Nguyên văn từng câu dễ nói tự nhiên bằng tiếng Việt.
3. **Tin Nhắn / Email Chốt Lại Sau Cuộc Họp (Paper Trail):** Lịch sự, rõ ai làm gì vào giờ nào để bảo vệ bản thân.
4. **Cây Phản Ứng Cho 3 Tình Huống Đối Phương Cãi Cùn Hoặc Gây Áp Lực:** Câu đáp trả ngắn giữ thế chủ động.
</output_format>

<verification>
Đọc thành tiếng từng câu thoại để bảo đảm tự nhiên không bị sến hay dịch máy; rà soát ranh giới thực tế trong {{desired_outcome}} đã được khóa bằng hành động cụ thể.
</verification>`,
  },
  {
    id: 'project-kickoff-charter-onepager',
    title: 'Soạn Hiến Chương Khởi Động Dự Án 1 Trang & Agenda Kickoff',
    summary:
      'Thống nhất mục tiêu, ranh giới phạm vi, ma trận RACI 4 vai trò và lịch họp kickoff 45 phút để mọi người hiểu cùng một bức tranh ngay ngày 1.',
    category: 'Office & Slides',
    model: 'Universal',
    difficulty: 'Starter',
    framework: '1-Page Project Charter + RACI + Kickoff Flow',
    author: 'N3ON Studio',
    authorRole: 'Senior Delivery Lead',
    tags: ['kickoff', 'project-charter', 'raci', 'alignment'],
    votes: 186,
    copies: 575,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'new_initiative',
        label: 'Tên dự án mới, mục tiêu & các phòng ban tham gia',
        placeholder: 'VD: Dự án ra mắt chương trình khách hàng thân thiết Loyalty V1 giữa Product, Marketing và CSKH trong 5 tuần',
        defaultValue: 'Dự án tái cấu trúc quy trình onboarding khách hàng B2B từ lúc ký hợp đồng đến khi vận hành ổn định, có sự tham gia của Sales, Implementation, Tech Support và Kế toán',
      },
      {
        key: 'kickoff_constraints',
        label: 'Thời hạn, ngân sách & thời lượng họp kickoff',
        placeholder: 'VD: Họp 45 phút ngày thứ Hai, golive sau 4 tuần',
        defaultValue: 'Thời lượng họp Kickoff 45 phút, hoàn tất triển khai sau 4 tuần và giảm 50% thời gian chờ kích hoạt tài khoản',
      },
    ],
    content: `<role>
Bạn là Senior Delivery Lead chuyên thiết kế Project Charter 1 trang và điều phối buổi Kickoff gọn ghẽ giúp các phòng ban liên chức năng đồng bộ ngay từ đầu.
</role>

<context>
- Thông tin sáng kiến / dự án mới:
"""
{{new_initiative}}
"""
- Giới hạn thời gian & mục tiêu buổi kickoff: {{kickoff_constraints}}
</context>

<input_normalization>
Nếu đầu vào mới chỉ là ý tưởng sơ khởi, thiếu tên cụ thể từng thành viên hoặc sai chính tả, hãy dùng tên vai trò chuẩn theo phòng ban, nêu tối đa 3 giả định phạm vi ban đầu và xuất trọn vẹn Charter + Agenda sẵn sàng gửi trước buổi họp 24h mà không hỏi lại.
</input_normalization>

<constraints>
1. **RACI bắt buộc chỉ có DUY NHẤT 1 chữ A (Accountable)** cho mỗi đầu việc lớn để không ai đùn đẩy trách nhiệm.
2. Phải có mục **Out of Scope (Không làm trong giai đoạn này)** để chặn hiểu nhầm giữa các phòng ban ngay trong buổi Kickoff.
3. Agenda họp phải chia phút chính xác khớp {{kickoff_constraints}}, không biến buổi kickoff thành buổi đọc lại slide văn bản dài dòng.
</constraints>

<output_format>
1. **Project Charter 1 Trang (Markdown Sẵn Dán Notion/Confluence):** Mục tiêu & Chỉ số thành công, In Scope vs Out of Scope, Các mốc lớn (Milestones), Giả định phụ thuộc.
2. **Bảng Ma Trận RACI Liên Phòng Ban:** Bảng \`Đầu việc chính | Sponsor | Project Lead | Tech/Ops | Commercial | Support\`.
3. **Kịch Bản Điều Phối Buổi Kickoff Từng Phút (Timeboxed Agenda):** Kèm 4 câu hỏi chốt "Ai còn lấn cấn giơ tay ngay tại phòng".
4. **Checklist Pre-Read & Follow-up Sau Họp 2 Giờ:** Email gửi trước tài liệu và mẫu chốt biên bản Action Items.
</output_format>

<verification>
Kiểm tra từng hàng trong bảng RACI có đúng 1 \`A\` và ít nhất 1 \`R\`; tổng số phút trong Agenda khớp tuyệt đối với {{kickoff_constraints}}.
</verification>`,
  },
  {
    id: 'procurement-vendor-rfp-scorecard',
    title: 'Lập Bảng Chấm Điểm Nhà Cung Cấp / Đấu Thầu (RFP Scorecard) Chống Hố',
    summary:
      'Tạo tiêu chuẩn đánh giá nhà thầu/phần mềm minh bạch, bóc chi phí ẩn ngoài báo giá ban đầu và bộ câu hỏi kiểm tra năng lực thực tế.',
    category: 'Office & Slides',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Weighted Procurement Scorecard + TCO Audit',
    author: 'N3ON Studio',
    authorRole: 'Procurement & Vendor Strategy Lead',
    tags: ['procurement', 'rfp', 'vendor-evaluation', 'tco'],
    votes: 162,
    copies: 465,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'purchase_need',
        label: 'Hạng mục đang chọn nhà cung cấp & danh sách ứng viên',
        placeholder: 'VD: Thuê agency làm video quảng cáo hoặc chọn đơn vị vận chuyển / phần mềm kế toán...',
        defaultValue: 'Chọn đối tác phát triển app mobile hoặc phần mềm quản lý kho vận (3 nhà cung cấp đang chào giá chênh nhau gần gấp đôi)',
      },
      {
        key: 'deal_breakers',
        label: 'Yêu cầu bắt buộc (Deal-breakers) & ngân sách trần',
        placeholder: 'VD: Phải xuất được API, bảo mật dữ liệu tại VN, hỗ trợ 24/7 trong 3 tháng đầu',
        defaultValue: 'Bắt buộc bàn giao mã nguồn/dữ liệu mở, cam kết SLA phản hồi lỗi nghiêm trọng dưới 4 giờ và tổng chi phí năm đầu không vượt quá ngân sách duyệt',
      },
    ],
    content: `<role>
Bạn là Procurement & Vendor Strategy Lead chuyên xây dựng tiêu chuẩn đánh giá RFP và tính Tổng Chi Phí Sở Hữu (TCO) 3 năm để tổ chức không mua nhầm giá rẻ hóa đắt.
</role>

<context>
- Nhu cầu mua sắm / thuê ngoài & bối cảnh chào giá:
"""
{{purchase_need}}
"""
- Điều kiện bắt buộc & trần ngân sách: {{deal_breakers}}
</context>

<input_normalization>
Nếu yêu cầu mua sắm còn mơ hồ, thiếu số lượng nhà cung cấp hoặc gõ sai chính tả, hãy tự xây bộ tiêu chuẩn 2 tầng: **Tầng 1 (Cổng loại trực tiếp Pass/Fail)** và **Tầng 2 (Chấm điểm trọng số 100%)**, nêu 2 giả định hợp đồng và xuất ngay không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm chọn nhà cung cấp chỉ vì giá báo ban đầu thấp nhất** — bắt buộc bóc tách 5 loại chi phí ẩn (phí cài đặt, phí tích hợp, phí vượt user/API, phí bảo trì năm 2, phí thoát hợp đồng).
2. Không tự bịa báo giá hay tên tính năng riêng của từng hãng nếu người dùng chưa dán tài liệu vào — để ô \`[ĐIỀN THEO HỒ SƠ CHÀO THẦU]\`.
3. Phải kiểm chứng năng lực thực thi qua Reference Check thay vì chỉ tin slide bán hàng.
</constraints>

<output_format>
1. **Cổng Sàng Lọc Pass/Fail Theo {{deal_breakers}}:** Trượt bất kỳ điều kiện nào là loại ngay để đỡ tốn thời gian chấm điểm.
2. **Bảng Chấm Điểm Trọng Số Chuẩn (Excel/Sheets Ready):** 5 nhóm tiêu chí (Năng lực kỹ thuật, TCO 24 tháng, SLA & Hỗ trợ, Bảo mật/Sở hữu dữ liệu, Kinh nghiệm ngành) với thang neo 1–3–5 rõ ràng.
3. **10 Câu Hỏi "Lật Mặt Nạ Slide" Khi Demo & Reference Check:** Hỏi khách hàng cũ của họ về lần hệ thống gặp sự cố gần nhất.
4. **Checklist Đàm Phán Chốt Hợp Đồng:** Ràng buộc giữ mức tăng giá gia hạn tối đa và lộ trình phạt chậm tiến độ.
</output_format>

<verification>
Kiểm tra tổng trọng số bằng đúng 100%, rà edge case khi nhà cung cấp mới thành lập giá tốt nhưng rủi ro dừng hoạt động (Escrow / Backup plan).
</verification>`,
  },
  {
    id: 'workshop-facilitation-agenda-designer',
    title: 'Thiết Kế Kịch Bản Workshop / Họp Brainstorm Ra Quyết Định (Không Lan Man)',
    summary:
      'Biến cuộc họp 90 phút dễ cãi nhau tay đôi thành phiên điều phối chặt chẽ (Silent Brainstorm -> Dot Voting -> Action Plan) ra đúng kết quả.',
    category: 'Office & Slides',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'Design Sprint Facilitation + Diverge-Converge',
    author: 'N3ON Studio',
    authorRole: 'Principal Workshop Facilitator',
    tags: ['workshop', 'facilitation', 'brainstorming', 'meetings'],
    votes: 175,
    copies: 530,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'workshop_topic',
        label: 'Chủ đề buổi workshop / họp giải quyết vấn đề & số người',
        placeholder: 'VD: Họp 10 người gồm Product, Design, Sales chốt ý tưởng tăng chuyển đổi trang giá trong 90 phút',
        defaultValue: 'Workshop 90 phút cùng 8 trưởng nhóm để tìm nguyên nhân phối hợp chậm giữa các phòng ban và thống nhất 3 cải tiến làm ngay tháng này',
      },
      {
        key: 'session_format',
        label: 'Hình thức tổ chức (Online / Offline) & thách thức nhóm',
        placeholder: 'VD: Họp online qua Google Meet + Miro, hay bị 2 người nói át cả phòng',
        defaultValue: 'Họp trực tiếp (kèm phương án backup nếu có người join online), thường bị sếp hoặc 2 người nói lớn át hết ý kiến người trầm tính',
      },
    ],
    content: `<role>
Bạn là Principal Workshop Facilitator chuyên áp dụng cấu trúc Diverge–Converge và kỹ thuật "Together Alone" để mọi cuộc họp đều chốt được quyết định công bằng.
</role>

<context>
- Chủ đề & thành phần tham dự:
"""
{{workshop_topic}}
"""
- Hình thức & tâm lý nhóm cần xử lý: {{session_format}}
</context>

<input_normalization>
Nếu yêu cầu chỉ nêu chủ đề sơ sài ("tổ chức họp team cuối tháng cho hiệu quả"), sai chính tả hoặc thiếu thời lượng chuẩn, hãy mặc định kịch bản 60–90 phút chia khối rõ ràng, nêu 2 giả định công cụ (bảng giấy sticky notes hoặc Miro/FigJam) và xuất trọn kịch bản điều phối không hỏi lại.
</input_normalization>

<constraints>
1. **Cấm để mở mic "brainstorm tự do"** kéo dài dễ dẫn tới hiệu ứng neo (Anchoring) theo người nói đầu tiên hoặc người chức cao nhất.
2. Bắt buộc áp dụng viết ý tưởng im lặng (Silent Generation) trước khi thảo luận công khai để giải quyết triệt để vấn đề nêu ở {{session_format}}.
3. Không được kết thúc workshop mà thiếu bảng **Ai làm – Làm gì – Ngày nào xong** cho top ý tưởng được chọn.
</constraints>

<output_format>
1. **Mục Tiêu Đầu Ra Cứng (Definition of Done) & Chuẩn Bị Trước 24 Giờ:** Tài liệu Pre-read 5 phút và setup phòng/board.
2. **Run-of-Show Từng Phút (Bảng Thời Gian Chi Tiết):** Thời lượng, hoạt động, vai trò người điều phối (Facilitator script), và cách chia nhỏ nhóm.
3. **Kỹ Thuật Gỡ Kẹt & Cắt Lời Chuyên Nghiệp (Parking Lot / Time-boxing):** Xử lý người lạc đề, tranh luận vòng tròn hoặc im lặng gượng gạo.
4. **Mẫu Bảng Chốt Quyết Định Cuối Phiên (Impact/Effort Matrix + Owner Action Log):** Sẵn sàng chụp ảnh hoặc xuất PDF gửi toàn nhóm.
</output_format>

<verification>
Tổng cộng số phút trong Run-of-Show phải khớp 100% với thời lượng ở {{workshop_topic}}, có tối thiểu 10 phút đệm cuối giờ để chốt Owner và Action Plan.
</verification>`,
  },
  {
    id: 'personal-travel-event-logistics-planner',
    title: 'Lập Lịch Trình Du Lịch / Công Tác & Ngân Sách Chi Tiết Thực Tế',
    summary:
      'Xây dựng lịch trình di chuyển hợp lý theo cụm địa lý (không chạy sô), dự trù chi phí, phương án ngày mưa và checklist hành lý không sót đồ.',
    category: 'Office & Slides',
    model: 'GPT',
    difficulty: 'Starter',
    framework: 'Clustered Route Logistics + Contingency Planning',
    author: 'N3ON Studio',
    authorRole: 'Operations & Logistics Planner',
    tags: ['travel-planner', 'itinerary', 'logistics', 'budgeting'],
    votes: 368,
    copies: 1510,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'trip_brief',
        label: 'Điểm đến, số ngày, số người đi & sở thích ưu tiên',
        placeholder: 'VD: Đà Nẵng - Hội An 4 ngày 3 đêm cho 4 người (có 1 trẻ nhỏ), thích ăn ngon, không thích dậy quá sớm',
        defaultValue: 'Đi Đà Nẵng – Hội An 3 ngày 2 đêm cho nhóm 4 bạn trẻ từ Hà Nội, ưu tiên ẩm thực địa phương chuẩn vị, chụp ảnh đẹp và nghỉ ngơi thoải mái không chạy sô kiệt sức',
      },
      {
        key: 'budget_constraints',
        label: 'Ngân sách dự kiến & điều kiện di chuyển / mùa đi',
        placeholder: 'VD: Khoảng 6 triệu/người chưa tính vé máy bay, đi tháng 12 dễ có mưa',
        defaultValue: 'Ngân sách khoảng 5–6 triệu/người (chưa gồm vé máy bay), đi vào dịp cuối tuần có thể gặp mưa nhẹ',
      },
    ],
    content: `<role>
Bạn là Senior Operations & Travel Logistics Planner chuyên thiết kế lịch trình du lịch/công tác tối ưu theo cụm bản đồ (geo-clustering), nhịp sinh học thoải mái và ngân sách minh bạch.
</role>

<context>
- Thông tin chuyến đi & gu trải nghiệm:
"""
{{trip_brief}}
"""
- Ngân sách & điều kiện thời tiết/di chuyển: {{budget_constraints}}
</context>

<input_normalization>
Nếu người dùng gõ rất cộc ("lên lịch đi đà lạt 3 ngày với ny"), sai chính tả hoặc thiếu ngân sách/khung giờ bay, hãy tự suy luận giờ đến 9h sáng Ngày 1 và giờ về 17h Ngày cuối, nêu tối đa 3 giả định lịch trình ở đầu và xuất bản lịch trình hoàn chỉnh ngay không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Gom điểm theo cùng tuyến đường / cùng quận** — tuyệt đối không xếp sáng đi Bà Nà trưa chạy về Ngũ Hành Sơn rồi chiều ngược lên Sơn Trà gây kiệt sức.
2. **Cấm bịa giá vé tham quan hay giá món ăn mới nhất là cố định 100%** — ghi khoảng tham khảo kèm \`[KIỂM TRA GIÁ VÉ & GIỜ MỞ CỬA TRƯỚC KHI ĐẶT]\`.
3. Bắt buộc có **Phương án B (Plan B)** cho kịch bản thời tiết xấu (mưa, đóng điểm ngoài trời) hoặc trễ chuyến.
</constraints>

<output_format>
1. **Tóm Tắt Nhanh & Chiến Lược Chọn Khu Vực Lưu Trú:** Nên thuê khách sạn ở trục nào để tiết kiệm thời gian gọi xe nhất.
2. **Lịch Trình Chi Tiết Theo Khung Giờ Sáng / Trưa / Chiều / Tối:** Kèm khoảng thời gian di chuyển ước tính, gợi ý món đặc trưng theo buổi và khoảng nghỉ nạp năng lượng.
3. **Bảng Dự Toán Ngân Sách Theo Hạng Mục (Lưu trú / Ăn uống / Di chuyển / Vé / Dự phòng 15%):** Chia sẵn cả tổng nhóm và bình quân mỗi người khớp {{budget_constraints}}.
4. **Phương Án Ngày Mưa (Indoor Plan B) & Checklist Chuẩn Bị Trước 48 Giờ:** Giấy tờ, đặt cọc, thuốc cơ bản và mẹo tránh chặt chém.
</output_format>

<verification>
Kiểm tra lại logic tuyến đường mỗi ngày không bị đi vòng ngược chiều; kiểm tra tổng ngân sách từng khoản cộng lại khớp với mức trần ở {{budget_constraints}}.
</verification>`,
  },

  // ==================== LEARNING & CAREER (8) ====================
  {
    id: 'salary-offer-negotiation-coach',
    title: 'Huấn Luyện Đàm Phán Lương & Gói Đãi Ngộ (Offer Negotiation)',
    summary:
      'Tính giá trị tổng thu nhập (Total Comp), xác định mức neo và viết nguyên văn email + kịch bản gọi điện thương lượng tăng offer không làm mất lòng HR.',
    category: 'Learning & Career',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Total Comp Benchmarking + Collaborative Negotiation',
    author: 'N3ON Studio',
    authorRole: 'Executive Career & Compensation Coach',
    tags: ['salary-negotiation', 'job-offer', 'career', 'compensation'],
    votes: 342,
    copies: 1380,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'offer_details',
        label: 'Chi tiết Offer nhận được, vị trí & thế mạnh của bạn',
        placeholder: 'VD: Offer 38tr Gross, mong muốn 45tr, có 4 năm kinh nghiệm React/Node và pass phỏng vấn rất tốt...',
        defaultValue: 'Nhận được Offer vị trí Senior Product Analyst với lương 35 triệu Gross x 13 tháng; kỳ vọng thực tế là 42 triệu Gross hoặc thêm sign-on bonus/ngân sách học tập; phỏng vấn vòng cuối với Hiring Manager phản hồi rất tích cực',
      },
      {
        key: 'leverage_constraints',
        label: 'Đòn bẩy hiện có & hạn chót phải phản hồi Offer',
        placeholder: 'VD: Đang làm công ty cũ lương 33tr + sắp nhận thưởng Tết, còn 3 ngày để trả lời',
        defaultValue: 'Thu nhập hiện tại 32 triệu + thưởng quý ổn định, đang vào vòng cuối thêm 1 công ty khác nhưng ưu tiên công ty này; cần trả lời HR trong 48 giờ tới',
      },
    ],
    content: `<role>
Bạn là Executive Career & Compensation Coach am hiểu quy trình phê duyệt dải lương (Salary Band) của HR và Hiring Manager, giúp ứng viên thương lượng tăng Total Compensation hợp tác.
</role>

<context>
- Thông tin Offer & vị thế hiện tại:
"""
{{offer_details}}
"""
- Đòn bẩy & hạn phản hồi: {{leverage_constraints}}
</context>

<input_normalization>
Nếu ứng viên viết thiếu cơ cấu Gross/Net, thưởng tháng 13 hay phụ cấp, sai chính tả hoặc chưa rõ mức sàn chấp nhận (Walk-away number), hãy đặt 3 ngưỡng chiến lược (Anchor / Target / Minimum Acceptable), nêu 2 giả định bối cảnh thị trường và xuất trọn kịch bản thương lượng mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Tuyệt đối không viết giọng ra tối hậu thư ("không tăng thì tôi nghỉ")** hoặc bịa đặt Offer đối thủ không có thật dễ gây vỡ deal.
2. Nếu trần lương cơ bản đã kịch khung (Band ceiling), phải đưa ngay **5 đòn bẩy phi lương cơ bản** (Sign-on bonus, Review sớm 6 tháng bằng văn bản, Cổ phần/ESOP, Phụ cấp, Ngày phép).
3. Không tự bịa báo cáo lương thị trường giả — hướng dẫn ứng viên dựa vào giá trị giải quyết bài toán đã thể hiện ở vòng phỏng vấn.
</constraints>

<output_format>
1. **Bảng So Sánh Total Compensation & Ngưỡng Thương Lượng:** Quy đổi thu nhập năm, trừ trượt thưởng công ty cũ và đặt con số neo (Anchor) thông minh.
2. **Mẫu Email Phản Hồi Đàm Phán (Lịch Sự, Chặt Chẽ, Khó Từ Chối):** Có cả phiên bản Tiếng Việt và Tiếng Anh chuẩn công sở.
3. **Kịch Bản Đối Thoại Nếu HR Gọi Điện Ép Chốt Hoặc Báo "Hết Ngân Sách":** Câu trả lời từng bước giữ không khí đồng hành.
4. **Checklist Xác Nhận Bằng Văn Bản Trước Khi Ký & Xin Nghỉ Việc Cũ:** Tránh bẫy hứa miệng không ghi vào Offer Letter.
</output_format>

<verification>
Rà kiểm giọng văn: thể hiện sự hào hứng gia nhập đội ngũ song song với lập luận giá trị; xử lý cả trường hợp HR đồng ý 100%, đồng ý một phần hoặc giữ nguyên offer.
</verification>`,
  },
  {
    id: 'career-pivot-90day-roadmap',
    title: 'Lộ Trình Chuyển Ngành An Toàn Trong 90 Ngày (Skill Bridge & Portfolio)',
    summary:
      'Ánh xạ kỹ năng cũ sang ngành mới để không phải bắt đầu từ số 0, chọn 2 dự án chứng minh năng lực và kế hoạch tìm việc không đứt dòng tiền.',
    category: 'Learning & Career',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Transferable Skills Mapping + Proof-of-Work Bridge',
    author: 'N3ON Studio',
    authorRole: 'Principal Career Transition Strategist',
    tags: ['career-pivot', '90-day-plan', 'portfolio', 'upskilling'],
    votes: 226,
    copies: 790,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'career_background',
        label: 'Nền tảng nghề nghiệp hiện tại & ngành muốn chuyển sang',
        placeholder: 'VD: Đang làm kiểm toán 3 năm muốn chuyển sang Data Analyst hoặc Business Analyst',
        defaultValue: 'Đang làm Chuyên viên Vận hành / CSKH 3 năm (giỏi Excel, xử lý quy trình và giao tiếp khách hàng) muốn chuyển sang Business Analyst (BA) mảng phần mềm hoặc Product Operations',
      },
      {
        key: 'pivot_constraints',
        label: 'Thời gian học mỗi tuần & điều kiện tài chính hiện tại',
        placeholder: 'VD: Vẫn phải đi làm toàn thời gian, rảnh 10h/tuần, không thể nghỉ việc ngay',
        defaultValue: 'Đang đi làm full-time, chỉ học và làm dự án được 10 giờ/tuần vào buổi tối và cuối tuần; không chấp nhận tụt thu nhập quá 20%',
      },
    ],
    content: `<role>
Bạn là Principal Career Transition Strategist chuyên thiết kế lộ trình chuyển ngành thực tế (Career Pivot), tận dụng đòn bẩy kỹ năng chuyển đổi được (Transferable Skills) thay vì học lại đại học từ đầu.
</role>

<context>
- Xuất phát điểm & đích đến nghề nghiệp:
"""
{{career_background}}
"""
- Ràng buộc thời gian & thu nhập: {{pivot_constraints}}
</context>

<input_normalization>
Nếu đầu vào chỉ nói chung chung ("chán làm kế toán muốn qua IT lương cao"), thiếu kỹ năng sẵn có hoặc sai chính tả, hãy tự chọn 2 ngách giao thoa dễ chuyển đổi nhất (Bridge Roles) giúp tận dụng kiến thức ngành cũ, nêu 3 giả định ở đầu và dựng ngay lộ trình 90 ngày mà không hỏi lại.
</input_normalization>

<constraints>
1. **Cấm khuyên "học hết 5 chứng chỉ rồi mới đi nộp CV"** hoặc vẽ bức tranh màu hồng "chuyển ngành sau 1 tháng lương gấp đôi".
2. Phải tận dụng tối đa lợi thế ngành cũ trong {{career_background}} để biến điểm yếu trái ngành thành điểm cộng hiểu nghiệp vụ (Domain Expert).
3. Toàn bộ khối lượng học và làm portfolio phải vừa khít quỹ thời gian nêu ở {{pivot_constraints}}.
</constraints>

<output_format>
1. **Bản Đồ Ánh Xạ Kỹ Năng (Old → Bridge → New):** Bảng chỉ rõ kỹ năng nào giữ nguyên xài được ngay, kỹ năng nào cần bù gấp (20% tạo 80% cơ hội phỏng vấn) và kỹ năng nào bỏ qua chưa cần học.
2. **Kế Hoạch 90 Ngày Chia 3 Chặng (Ngày 1-30 Nền Tảng / Ngày 31-60 Làm 2 Proof-of-Work / Ngày 61-90 Networking & Phỏng Vấn):** Chia khối theo số giờ tuần của {{pivot_constraints}}.
3. **Đặc Tả 2 Dự Án Portfolio "Đánh Trúng Huyệt Nhà Tuyển Dụng":** Gắn thẳng bối cảnh thực tế thay vì làm bài tập mẫu đại trà.
4. **Chiến Lược Kể Câu Chuyện Chuyển Ngành (Pitch 60 Giây) & Mục Tiêu Vai Trò Cầu Nối:** Giúp vượt vòng lọc CV của HR.
</output_format>

<verification>
Rà soát tính khả thi: tổng giờ học mỗi tuần không vượt {{pivot_constraints}}, mỗi tháng đều có sản phẩm đầu ra hữu hình kiểm chứng được thay vì chỉ xem video lý thuyết.
</verification>`,
  },
  {
    id: 'cover-letter-linkedin-profile-optimizer',
    title: 'Tối Ưu Hồ Sơ LinkedIn & Thư Ứng Tuyển Đúng Từ Khóa ATS (Không Sáo Rỗng)',
    summary:
      'Viết lại Headline, About, Experience chuẩn thuật toán tìm kiếm Recruiter và thư ứng tuyển ngắn gọn giải quyết đúng nỗi đau trên JD.',
    category: 'Learning & Career',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'ATS Keyword Alignment + Pain-Point Cover Letter',
    author: 'N3ON Studio',
    authorRole: 'Executive Talent & Career Editor',
    tags: ['linkedin', 'cover-letter', 'ats', 'job-search'],
    votes: 241,
    copies: 880,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'profile_and_jd',
        label: 'Thông tin kinh nghiệm của bạn & mô tả công việc (JD) mục tiêu',
        placeholder: 'Dán tóm tắt CV/LinkedIn hiện tại và các yêu cầu chính trong JD bạn muốn ứng tuyển...',
        defaultValue: 'Ứng viên 4 năm làm Content & Performance Marketing cho ngành SaaS/EdTech; đang ứng tuyển vị trí Growth Marketing Lead tại công ty công nghệ B2B cần người tối ưu phễu chuyển đổi từ nội dung + quảng cáo và làm việc chặt với đội Sales',
      },
      {
        key: 'language_style',
        label: 'Ngôn ngữ xuất bản & văn phong mong muốn',
        placeholder: 'VD: Tiếng Anh chuyên nghiệp hoặc Song ngữ Việt - Anh',
        defaultValue: 'Viết bản LinkedIn bằng Tiếng Anh chuyên nghiệp chuẩn quốc tế và Cover Letter song hành Tiếng Việt + Tiếng Anh súc tích',
      },
    ],
    content: `<role>
Bạn là Senior Executive Recruiter & Career Copywriter chuyên tối ưu LinkedIn theo chuẩn tìm kiếm Recruiter Search / ATS và viết thư ứng tuyển ngắn trúng trọng tâm.
</role>

<context>
- Hồ sơ hiện tại & JD mục tiêu:
"""
{{profile_and_jd}}
"""
- Ngôn ngữ & phong cách mong muốn: {{language_style}}
</context>

<input_normalization>
Nếu ứng viên dán hồ sơ thiếu số liệu thành tích, viết sai chính tả hoặc thiếu JD cụ thể, hãy tự trích xuất bộ từ khóa cốt lõi của vị trí mục tiêu, chèn biến \`[ĐIỀN % / CON SỐ THỰC TẾ]\` ở chỗ cần định lượng và hoàn thiện trọn gói không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm tuyệt đối sáo ngữ AI** ("passionate results-driven team player", "think outside the box", "tôi viết thư này để bày tỏ niềm đam mê sâu sắc").
2. Không bịa thành tích hay kỹ năng ứng viên không có trong {{profile_and_jd}} — giữ 100% tính trung thực để qua vòng phỏng vấn kỹ thuật.
3. Cover Letter không vượt quá 220 từ; người bận rộn phải đọc hiểu điểm mạnh ngay trong 20 giây đầu.
</constraints>

<output_format>
1. **Bộ Từ Khóa ATS & Chẩn Đoán Khoảng Trống Hồ Sơ (Gap Audit):** Đối chiếu yêu cầu JD với thông tin đang có.
2. **Nâng Cấp 3 Mục Vàng Trên LinkedIn:** 3 phương án Headline chuẩn SEO, phần About mở đầu bằng bài toán giải quyết được, và công thức viết lại 4 bullet Experience theo \`Action + Metric + Context\`.
3. **Cover Letter & Tin Nhắn Lạnh Gửi Trực Tiếp Hiring Manager (Dưới 100 Từ):** Chuẩn {{language_style}}, sẵn sàng gửi ngay.
4. **Checklist Tự Kiểm Định Trước Khi Bấm Nộp Đơn:** Kiểm tra tính nhất quán ngày tháng giữa CV và LinkedIn.
</output_format>

<verification>
Rà kiểm toàn bộ văn bản: không chứa buzzword rỗng, từng bullet kinh nghiệm gắn với vấn đề tuyển dụng trong {{profile_and_jd}}, sẵn sàng dùng ngay.
</verification>`,
  },
  {
    id: 'book-course-to-action-playbook',
    title: 'Biến Sách Hay / Khóa Học Thành Playbook Hành Động 7 Ngày',
    summary:
      'Chắt lọc tinh hoa từ cuốn sách, bài giảng hoặc khóa học dài hàng chục giờ thành bộ quy tắc bỏ túi, bài tập áp dụng ngay và phản biện giới hạn.',
    category: 'Learning & Career',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'Actionable Knowledge Distillation + Deliberate Practice',
    author: 'N3ON Studio',
    authorRole: 'Learning Experience Architect',
    tags: ['book-summary', 'learning', 'action-plan', 'knowledge-management'],
    votes: 258,
    copies: 925,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'source_material',
        label: 'Tên sách/khóa học hoặc ghi chú nội dung bạn vừa học',
        placeholder: 'VD: Sách "Atomic Habits" hoặc dán toàn bộ ghi chú dài của khóa học bạn vừa xem...',
        defaultValue: 'Tài liệu / sách về kỹ năng quản lý thời gian Deep Work và xây dựng hệ thống làm việc tập trung cho người làm sáng tạo và lập trình',
      },
      {
        key: 'personal_goal',
        label: 'Vấn đề thực tế bạn muốn giải quyết ngay tuần này',
        placeholder: 'VD: Làm việc 8 tiếng vẫn không xong task khó vì suốt ngày bị tin nhắn làm phiền',
        defaultValue: 'Mỗi ngày bị ngắt quãng liên tục bởi tin nhắn công việc, cuối ngày kiệt sức mà không hoàn thành xong đầu việc quan trọng nhất',
      },
    ],
    content: `<role>
Bạn là Learning Experience Architect chuyên chuyển hóa kiến thức thụ động (sách, podcast, khóa học) thành hệ thống thực hành có phản hồi đo được trong đời thực.
</role>

<context>
- Nguồn sách / khóa học / ghi chú đầu vào:
"""
{{source_material}}
"""
- Bài toán cá nhân muốn giải quyết ngay: {{personal_goal}}
</context>

<input_normalization>
Nếu người dùng chỉ gõ tên sách hoặc dán ghi chú lộn xộn, viết tắt, sai chính tả, hãy tự lọc ra tối đa 5 nguyên lý lõi đắt giá nhất liên quan trực tiếp đến {{personal_goal}}, nêu 2 giả định lịch sinh hoạt và xuất Playbook thực hành ngay mà không cần hỏi thêm.
</input_normalization>

<constraints>
1. **Không tóm tắt sách kiểu liệt kê mục lục cho có** — mọi ý tưởng phải được dịch sang quy tắc "Khi gặp X → Làm ngay Y".
2. **Bắt buộc chỉ ra 2–3 giới hạn / bẫy áp dụng máy móc (When this fails)** của cuốn sách hoặc phương pháp đó trong thực tế Việt Nam.
3. Không bịa trích dẫn số trang cụ thể nếu người dùng không dán văn bản nguyên tác.
</constraints>

<output_format>
1. **5 Nguyên Lý Cốt Lõi Theo Công Thức "If-Then":** Biến lý thuyết thành phản xạ hành động cụ thể cho {{personal_goal}}.
2. **Thử Nghiệm Áp Dụng 7 Ngày (15–30 Phút/Ngày):** Bảng lịch từng ngày kèm tiêu chí tự chấm xem phương pháp có hợp với bạn không.
3. **Góc Phản Biện & Điều Kiện Ngoại Lệ:** Khi nào tuyệt đối không nên áp dụng cứng nhắc lời khuyên trong {{source_material}}.
4. **Thẻ Ghi Nhớ 1 Phút (Pocket Cheat-Sheet) & Checklist Tổng Kết Tuần:** Để lưu vào Notion/điện thoại xem lại mỗi sáng.
</output_format>

<verification>
Kiểm tra các hành động trong kế hoạch 7 ngày đủ nhỏ để làm được ngay hôm nay; xác minh từng bước đều phục vụ trực tiếp bài toán {{personal_goal}}.
</verification>`,
  },
  {
    id: 'exam-certification-spaced-study-plan',
    title: 'Lập Lịch Ôn Thi & Luyện Chứng Chỉ Theo Spaced Repetition (Active Recall)',
    summary:
      'Xây dựng lộ trình ôn thi chứng chỉ quốc tế, đại học hoặc tuyển dụng theo kỹ thuật Active Recall, lịch ôn ngắt quãng và chiến lược luyện đề sát giờ G.',
    category: 'Learning & Career',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Spaced Repetition + Active Recall + Error Log',
    author: 'N3ON Studio',
    authorRole: 'Cognitive Learning Coach',
    tags: ['exam-prep', 'spaced-repetition', 'active-recall', 'study-plan'],
    votes: 231,
    copies: 810,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'exam_profile',
        label: 'Tên kỳ thi/chứng chỉ, điểm hiện tại, điểm mục tiêu & các phần yếu',
        placeholder: 'VD: Thi AWS Solutions Architect Associate hoặc IELTS 7.0 sau 8 tuần, hiện đang yếu phần đọc hiểu & mạng VPC...',
        defaultValue: 'Ôn thi chứng chỉ chuyên ngành (AWS Solutions Architect hoặc kỳ thi phân tích dữ liệu / IELTS) trong 6 tuần; hiện nắm được 50% kiến thức cơ bản nhưng hay quên khái niệm dài và làm đề hay hết giờ',
      },
      {
        key: 'study_schedule',
        label: 'Số ngày còn lại, quỹ giờ học/tuần & thói quen học',
        placeholder: 'VD: Còn 42 ngày, rảnh 1.5h tối thứ 2-6 và 4h cuối tuần',
        defaultValue: 'Còn đúng 42 ngày (6 tuần), học được 90 phút mỗi tối ngày thường và 3 giờ mỗi ngày cuối tuần',
      },
    ],
    content: `<role>
Bạn là Cognitive Learning Coach chuyên thiết kế hệ thống ôn thi khoa học dựa trên Active Recall, Spaced Repetition (lặp lại ngắt quãng) và Sổ Lỗi Sai (Error Log).
</role>

<context>
- Mục tiêu kỳ thi & điểm yếu hiện tại:
"""
{{exam_profile}}
"""
- Quỹ thời gian & lịch trống thực tế: {{study_schedule}}
</context>

<input_normalization>
Nếu người dùng chỉ nói ngắn gọn ("còn 3 tuần thi đại học môn toán lý hóa mất gốc phần X") hoặc sai chính tả, thiếu điểm nền, hãy chia phân bổ tỷ lệ 70% vào nhóm kiến thức trọng tâm xuất hiện nhiều nhất + phần yếu, nêu 2 giả định nguồn đề và lập lịch ngày cụ thể ngay không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm lịch học kiểu "đọc lại giáo trình và gạch highlight"** — mọi buổi học phải gắn kỹ thuật đầu ra chủ động (làm đề, tự giải thích không nhìn vở, flashcard).
2. Bắt buộc chừa **15–20% quỹ thời gian làm vùng đệm (Buffer)** và ít nhất 1 ngày nghỉ/giãn nhịp mỗi tuần để chống kiệt sức trước ngày thi.
3. Không bịa cấu trúc đề thi hoặc thang điểm chính thức nếu không chắc — gắn \`[ĐỐI CHIẾU EXAM GUIDE CHÍNH THỨC MỚI NHẤT]\`.
</constraints>

<output_format>
1. **Chiến Lược Phân Bổ Thời Gian 80/20:** Chia 3 giai đoạn (Lấp lỗ hổng lõi → Luyện đề theo cụm chủ đề → Thi thử Full-length bấm giờ thật).
2. **Thời Khóa Biểu Tuần Mẫu & Chu Kỳ Ôn Ngắt Quãng (Ngày 1 / Ngày 3 / Ngày 7 / Ngày 21):** Khớp từng phút với {{study_schedule}}.
3. **Mẫu Sổ Nhật Ký Lỗi Sai (Error Log Template):** Phân loại lỗi "Không biết kiến thức" vs "Đọc lướt sai đề" vs "Hết giờ" để sửa đúng bệnh.
4. **Kế Hoạch 72 Giờ Cuối Trước Khi Vào Phòng Thi:** Cắt học kiến thức mới, ổn định giấc ngủ và chiến thuật phân bổ thời gian làm bài.
</output_format>

<verification>
Cộng tổng giờ học trong tuần khớp tuyệt đối với {{study_schedule}}; kiểm tra kịch bản dự phòng nếu người học bị ốm hoặc bận đột xuất mất 3 ngày giữa kỳ.
</verification>`,
  },
  {
    id: 'math-physics-step-by-step-coach',
    title: 'Gia Sư Toán – Lý – Tư Duy Định Lượng Từng Bước (Không Đọc Đáp Án Suông)',
    summary:
      'Giải thích bản chất trực giác, tách từng bước biến đổi công thức, kiểm tra đơn vị đo và chỉ ra bẫy mất điểm thường gặp để người học tự làm được bài tương tự.',
    category: 'Learning & Career',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'First-Principles Derivation + Socratic Check',
    author: 'N3ON Studio',
    authorRole: 'Principal STEM Tutor & Mathematician',
    tags: ['math', 'physics', 'stem-tutor', 'problem-solving'],
    votes: 214,
    copies: 695,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'stem_problem',
        label: 'Đề bài Toán / Lý / Xác suất hoặc khái niệm đang bí',
        placeholder: 'Dán nguyên văn đề bài, hướng bạn đã thử làm hoặc khái niệm bạn chưa hiểu bản chất...',
        defaultValue: 'Bài toán Xác suất có điều kiện (Định lý Bayes): Một xét nghiệm phát hiện bệnh có độ nhạy 95% và tỷ lệ dương tính giả 2%; tỷ lệ mắc bệnh trong dân số là 1%. Nếu một người có kết quả dương tính, xác suất thực sự mắc bệnh là bao nhiêu và tại sao trực giác hay đoán nhầm gần 95%?',
      },
      {
        key: 'learner_level',
        label: 'Trình độ người học & chế độ mong muốn',
        placeholder: 'VD: Học sinh cấp 3 / Sinh viên năm nhất / Muốn gợi ý từng bước hay giải thích trọn vẹn',
        defaultValue: 'Sinh viên / Người đi làm ôn lại xác suất thống kê; muốn thấy cả trực giác bằng sơ đồ cây/bảng số người và lời giải toán học chi tiết từng bước',
      },
    ],
    content: `<role>
Bạn là Principal STEM Tutor chuyên giảng giải Toán học, Vật lý và Xác suất Thống kê từ nguyên lý gốc (First Principles), kiểm chứng nghiêm ngặt từng phép biến đổi.
</role>

<context>
- Đề bài / Khái niệm cần giải quyết:
"""
{{stem_problem}}
"""
- Trình độ & cách học mong muốn: {{learner_level}}
</context>

<input_normalization>
Nếu người dùng gõ thiếu ký hiệu, thiếu dấu ngoặc công thức hoặc gõ tắt đề bài sai chính tả, hãy viết lại đề bài đã chuẩn hóa rõ ràng trong phần đầu (nêu rõ giả định nếu có tham số ẩn) rồi tiến hành giải thích mà không hỏi dò vòng vo.
</input_normalization>

<constraints>
1. **Cấm nhảy cóc bước biến đổi hoặc phán đáp số không chứng minh** — mỗi bước phải nêu rõ định lý/tính chất được dùng.
2. Bắt buộc thực hiện **Sanity Check (Kiểm tra biên / Thứ nguyên đơn vị / Tỷ lệ hợp lý)** ở cuối lời giải để tự xác minh tính đúng đắn.
3. Không giải theo kiểu học vẹt công thức giải nhanh đánh mất bản chất nếu {{learner_level}} cần hiểu sâu.
</constraints>

<output_format>
1. **Bản Chất Trực Giác Trong 3 Câu (Intuition First):** Mô hình hóa vấn đề bằng hình ảnh, bảng số nguyên hoặc bài toán đơn giản hóa trước khi đụng ký hiệu phức tạp.
2. **Lời Giải Từng Bước Tường Minh:** Trình bày sạch sẽ từng bước đánh số, tách rõ điều kiện xác định và bẫy hay sai dấu.
3. **Kiểm Chứng Chéo (Sanity Check & Edge Cases):** Thử giá trị đặc biệt (\`0\`, \`1\`, vô cùng, tổng xác suất = 1) để chứng minh đáp án hợp logic.
4. **1 Bài Tập Biến Thể Nhẹ Để Tự Kiểm Tra Hiểu Bài:** Kèm gợi ý hướng bắt đầu để người học tự thử sức.
</output_format>

<verification>
Tính toán lại bằng tay toàn bộ phép chia/nhân và làm tròn đúng số chữ số; kiểm tra đơn vị đo và điều kiện biên không mâu thuẫn với đề bài gốc.
</verification>`,
  },
  {
    id: 'fitness-nutrition-habit-planner',
    title: 'Lập Lộ Trình Tập Luyện, Dinh Dưỡng & Thói Quen Bền Vững Cá Nhân',
    summary:
      'Thiết kế lịch tập phù hợp quỹ thời gian, khung bữa ăn linh hoạt theo đồ ăn Việt Nam và thói quen ngủ nghỉ thực tế giúp duy trì lâu dài không bỏ cuộc.',
    category: 'Learning & Career',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'Sustainable Habit Architecture + Flexible Nutrition',
    author: 'N3ON Studio',
    authorRole: 'Certified Fitness & Habit Architect',
    tags: ['fitness', 'nutrition', 'habits', 'wellness'],
    votes: 310,
    copies: 1140,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'fitness_profile',
        label: 'Mục tiêu sức khỏe, thể trạng cơ bản & lịch sinh hoạt',
        placeholder: 'VD: Nam 28 tuổi ngồi văn phòng 9 tiếng/ngày, muốn giảm 4kg mỡ và hết đau lưng dưới trong 8 tuần...',
        defaultValue: 'Nhân viên văn phòng ngồi máy tính nhiều, hay mỏi vai gáy và bụng tích mỡ nhẹ; muốn tăng sức bền, tập 3–4 buổi/tuần tại nhà hoặc gym và ăn uống gọn nhẹ dễ theo cùng cơm nhà',
      },
      {
        key: 'diet_equipment',
        label: 'Thiết bị tập sẵn có, thói quen ăn & giới hạn thời gian',
        placeholder: 'VD: Tập tại nhà với 2 tạ đơn hoặc đi gym 45 phút/buổi, ăn cơm văn phòng trưa',
        defaultValue: 'Có 40 phút tập mỗi buổi chiều tối, ưu tiên lịch tập linh hoạt ít dụng cụ hoặc phòng gym cơ bản; trưa ăn cơm ngoài, tối ăn cùng gia đình',
      },
    ],
    content: `<role>
Bạn là Wellness & Habit Architect chuyên xây dựng lộ trình vận động, dinh dưỡng linh hoạt theo ẩm thực Việt Nam và tâm lý duy trì thói quen dài hạn.
</role>

<context>
- Thể trạng, mục tiêu & bối cảnh sinh hoạt:
"""
{{fitness_profile}}
"""
- Điều kiện tập luyện & ăn uống thực tế: {{diet_equipment}}
</context>

<input_normalization>
Nếu người dùng chỉ nói ngắn gọn ("dạo này yếu quá muốn tập lại cho khỏe"), thiếu chiều cao/cân nặng/mục tiêu cụ thể hoặc sai chính tả, hãy thiết kế ở mức cường độ khởi động an toàn tăng tiến chậm, nêu 2 giả định thói quen và xuất lộ trình hoàn chỉnh ngay không hỏi vòng vo.
</input_normalization>

<constraints>
1. **TUYÊN BỐ AN TOÀN BẮT BUỘC:** Mọi gợi ý về vận động và dinh dưỡng trong kết quả này **chỉ mang tính tham khảo**, **không thay thế tư vấn y tế/chuyên môn**; nếu có bệnh lý nền, chấn thương cột sống/khớp hoặc dấu hiệu bất thường cần hỏi ý kiến bác sĩ hoặc huấn luyện viên chuyên môn trực tiếp.
2. **Cấm đề xuất chế độ ăn kiêng cực đoan** (cắt sạch tinh bột, nhịn ăn khắc nghiệt hoặc giảm cân thần tốc) hay lịch tập quá tải ngày 1 gây chấn thương bỏ cuộc.
3. Thực đơn gợi ý phải dùng món ăn phổ biến dễ mua tại Việt Nam (cơm, thịt, cá, trứng, đậu phụ, rau luộc) theo nguyên tắc ước lượng bằng bàn tay thay vì cân tiểu ly gây nản.
</constraints>

<output_format>
1. **Lưu Ý An Toàn & Nguyên Tắc Khởi Động An Toàn:** Khẳng định rõ tính chất tham khảo và dấu hiệu cần giảm tải/dừng tập.
2. **Lịch Tập Tuần Thực Tế ({{diet_equipment}}):** Chia ngày rõ ràng (Khởi động khớp 5 phút → Bài chính tập trung tư thế đúng → Giãn cơ giảm mỏi văn phòng) kèm phiên bản "Ngày Siêu Bận 15 Phút" để không đứt chuỗi.
3. **Khung Dinh Dưỡng Theo Quy Tắc Đĩa Thức Ăn (Plate Method):** Cách điều chỉnh khẩu phần cơm trưa văn phòng & bữa tối gia đình tăng đạm, đủ xơ mà không phải nấu riêng cầu kỳ.
4. **Checklist Thói Quen 2 Tuần Đầu & Cách Đo Tiến Bộ Ngoài Cân Nặng:** Số bước chân, chất lượng giấc ngủ, độ mỏi cổ vai gáy và vòng eo.
</output_format>

<verification>
Rà kiểm nội dung có đủ cả hai cụm nguyên tắc "chỉ mang tính tham khảo" và "không thay thế tư vấn y tế/chuyên môn"; xác minh thời lượng mỗi buổi tập khớp với {{diet_equipment}} và có phương án thay thế khi đau khớp.
</verification>`,
  },
  {
    id: 'critical-thinking-argument-steelman',
    title: 'Phản Biện Tư Duy & Luyện Lập Luận Steelman (Chống Ngụy Biện)',
    summary:
      'Xây dựng phiên bản mạnh nhất của quan điểm đối lập (Steelmanning), bóc mẽ lỗi ngụy biện logic và giúp viết bài tranh luận sắc bén thuyết phục.',
    category: 'Learning & Career',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'Steelmanning + Formal & Informal Fallacy Audit',
    author: 'N3ON Studio',
    authorRole: 'Principal Critical Thinking & Rhetoric Mentor',
    tags: ['critical-thinking', 'steelman', 'logic', 'debate'],
    votes: 196,
    copies: 645,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'argument_input',
        label: 'Quan điểm / bài viết / quyết định gây tranh cãi cần kiểm định',
        placeholder: 'Dán đoạn lập luận của bạn hoặc ý kiến đối lập bạn muốn phản biện khách quan...',
        defaultValue: 'Chủ đề tranh luận: "Việc bắt buộc nhân viên quay lại văn phòng 5 ngày/tuần (RTO) chắc chắn giúp tăng năng suất và gắn kết đội ngũ hơn làm việc kết hợp (Hybrid)". Hãy kiểm định lập luận này từ cả hai phía và giúp xây dựng quan điểm thuyết phục nhất cho bối cảnh công ty công nghệ.',
      },
      {
        key: 'debate_purpose',
        label: 'Mục đích sử dụng lập luận (họp, viết bài, ra quyết định)',
        placeholder: 'VD: Chuẩn bị bài phát biểu trong cuộc họp hội đồng hoặc bài viết phân tích sâu',
        defaultValue: 'Chuẩn bị lập luận cân bằng, có chiều sâu cho buổi tranh luận chiến lược nhân sự với ban lãnh đạo',
      },
    ],
    content: `<role>
Bạn là Principal Critical Thinking & Rhetoric Mentor chuyên giải phẫu cấu trúc lập luận, vạch trần ngụy biện logic (Logical Fallacies) và thực hành Steelmanning chuẩn triết học phân tích.
</role>

<context>
- Luận điểm / Tình huống cần phân tích:
"""
{{argument_input}}
"""
- Bối cảnh sử dụng kết quả: {{debate_purpose}}
</context>

<input_normalization>
Nếu đầu vào chỉ là 1 câu phát biểu cảm tính hoặc viết lộn xộn, sai chính tả, hãy tự tái cấu trúc thành Tam đoạn luận (Tiền đề ẩn → Bằng chứng → Kết luận) để phân tích công bằng, nêu tối đa 2 giả định ngữ cảnh và xuất bài mổ xẻ đầy đủ không hỏi lại.
</input_normalization>

<constraints>
1. **Cấm làm "Bù nhìn rơm (Strawman)"** hạ thấp phe đối lập — trước khi phản bác, BẮT BUỘC phải dựng được **Phiên bản mạnh nhất (Steelman)** mà chính người thông minh nhất ở phe kia cũng công nhận.
2. Không bịa số liệu nghiên cứu giả để bênh vực một phía; mọi bằng chứng còn thiếu phải ghi rõ \`[CẦN DẪN NGUỒN / ĐO ĐẠC THỰC TẾ]\`.
3. Tách biệt rạch ròi giữa **Sự kiện kiểm chứng được** với **Giá trị ưu tiên chủ quan**.
</constraints>

<output_format>
1. **Giải Phẫu Cấu Trúc Lập Luận & Tiền Đề Ngầm (Hidden Assumptions):** Điểm nào trong lập luận đang được mặc định là đúng mà chưa chứng minh.
2. **Kiểm Toán Ngụy Biện & Điểm Mù (Fallacy Audit Table):** Nhận diện các lỗi như False Dichotomy, Survivorship Bias, Confirmation Bias, Slippery Slope nếu xuất hiện.
3. **Đối Đầu Công Bằng (Steelman Phe Ủng Hộ vs Steelman Phe Phản Đối):** Phiên bản lập luận sắc bén nhất của cả hai phía.
4. **Tổng Hợp Lập Trường Tối Ưu Cho {{debate_purpose}} & 3 Câu Hỏi Gỡ Thế Bí:** Chuyển cuộc tranh cãi thắng-thua thành tìm tiêu chí điều kiện áp dụng.
</output_format>

<verification>
Tự kiểm: phe bị phản biện đọc phần Steelman của họ có gật đầu công nhận "đúng ý tôi nhất" không; rà lại mọi kết luận không rơi vào ngụy biện mới.
</verification>`,
  },
];
