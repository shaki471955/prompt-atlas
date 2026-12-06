import type { SkillCatalogItem } from '../types/prompt';

function skillhubOrigin(canonicalName: string) {
  const clean = canonicalName.replace(/^@/, '');
  return {
    originUrl: `https://skillhub.cn/skills/${clean}`,
    originZipUrl: `https://api.skillhub.cn/api/v1/download?slug=${encodeURIComponent(canonicalName)}`,
  };
}

export const SKILLS_CATALOG: SkillCatalogItem[] = [
  {
    slug: 'dev-god-vi',
    nameVi: 'Siêu Kỹ Sư Lập Trình Full-Stack (Dev God)',
    originHandle: '@ake/dev-god',
    ...skillhubOrigin('@ake/dev-god'),
    source: 'SkillHub.cn',
    domain: 'Engineering',
    downloads: '12.56M',
    aiScore: '4.6 / 5.0',
    summary:
      'Tiếp quản codebase lạ, phân rã yêu cầu, gỡ lỗi tận gốc bằng tái hiện lỗi và kiểm chứng chạy thật với 5 nguyên tắc hành động nghiêm ngặt.',
    highlights: [
      'Kế thừa hiện trường: đọc quy ước và tôn trọng kiến trúc đang chạy',
      'Phán đoán bằng bằng chứng: build xanh ≠ tính năng chạy đúng',
      'Ma trận kiểm chứng riêng cho UI, Logic, API và Migration',
    ],
    activationExample:
      'Hãy dùng skill dev-god-vi để tiếp quản codebase này, chẩn đoán nguyên nhân gốc của lỗi và bàn giao bản vá đã kiểm chứng.',
    localPath: '.agents/skills/dev-god-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'dev-expert-loop-vi',
    nameVi: 'Chuyên Gia Lập Trình Vòng Lặp Khép Kín P8',
    originHandle: '@indiv-ebandao/dev-expert',
    ...skillhubOrigin('@indiv-ebandao/dev-expert'),
    source: 'SkillHub.cn',
    domain: 'Engineering',
    downloads: '9.39M',
    aiScore: '4.8 / 5.0',
    summary:
      'Kỷ luật kỹ thuật cấp P8 với vòng lặp 7 bước (Step 0–6), định tuyến 3 nhánh, khóa tồn tại API, cổng GATE-CHECK và báo cáo SELF-AUDIT 5 trường.',
    highlights: [
      'Định tuyến 3 nhánh: Truy vấn / Fast Track / Full Loop đa tệp',
      'Existence Lock: kiểm chứng tên tệp & API thật, không đoán import',
      'GATE-CHECK & SELF-AUDIT 5 trường bàn giao bắt buộc',
    ],
    activationExample:
      'Kích hoạt skill dev-expert-loop-vi theo vòng lặp 7 bước để thiết kế và triển khai module xác thực đa tệp có GATE-CHECK.',
    localPath: '.agents/skills/dev-expert-loop-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'ui-ux-pro-max-vi',
    nameVi: 'Thiết Kế UI/UX Pro Max & Hệ Thống Thiết Kế',
    originHandle: '@user_692c63a9/ui-ux-pro-max',
    ...skillhubOrigin('@user_692c63a9/ui-ux-pro-max'),
    source: 'SkillHub.cn',
    domain: 'Graphics & 3D',
    downloads: '28.5K',
    aiScore: '4.8 / 5.0',
    summary:
      'Gói thiết kế UI/UX chuyên sâu từ SkillHub kèm 35 cơ sở dữ liệu CSV ngành hàng, Google Fonts, bảng màu, biểu đồ và quy tắc chuẩn cho React, Next.js, Tailwind, Three.js.',
    highlights: [
      'Tích hợp sẵn 35 tệp CSV tra cứu phong cách, màu sắc, font chữ, chuyển động',
      'Script Python tìm kiếm & tạo Design System tự động theo lĩnh vực',
      'Hỗ trợ đa nền tảng: Web, React, Next.js, Flutter, SwiftUI, Three.js',
    ],
    activationExample:
      'Kích hoạt skill ui-ux-pro-max-vi để thiết kế hệ thống UI/UX, chọn cặp font và bảng màu chuẩn ngành cho ứng dụng SaaS này.',
    localPath: '.agents/skills/ui-ux-pro-max-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'multi-search-verify-vi',
    nameVi: 'Tìm Kiếm Đa Nguồn & Kiểm Chứng Chéo',
    originHandle: '@zcwl/multi-search-engine',
    ...skillhubOrigin('@zcwl/multi-search-engine'),
    source: 'SkillHub.cn',
    domain: 'Research & Data',
    downloads: '11.49M',
    aiScore: '4.7 / 5.0',
    summary:
      'Quy trình 6 bước truy xuất đa công cụ tìm kiếm song ngữ, dùng toán tử sắc bén, khử trùng lặp nguồn, kiểm chứng chéo tối thiểu 3 nguồn và nêu rõ mâu thuẫn.',
    highlights: [
      'Tìm song ngữ (EN + VI) để lấy nguồn tài liệu gốc chuẩn nhất',
      'Tối thiểu 3 nguồn độc lập khi kiểm chứng sự thật / số liệu',
      'Gắn nhãn độ tin cậy [ĐÃ XÁC MINH] / [SUY LUẬN] / [CHƯA XÁC NHẬN]',
    ],
    activationExample:
      'Dùng skill multi-search-verify-vi để nghiên cứu đa nguồn và kiểm chứng chéo số liệu so sánh các framework WebGPU 2026.',
    localPath: '.agents/skills/multi-search-verify-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'humanizer-vi',
    nameVi: 'Khử "Mùi AI" Chuẩn Biên Tập (Humanizer)',
    originHandle: '@user_ab5ae6ee/unclecheng-reduce-ai-perception-v2',
    ...skillhubOrigin('@user_ab5ae6ee/unclecheng-reduce-ai-perception-v2'),
    source: 'SkillHub.cn',
    domain: 'Writing & Content',
    downloads: '1.58M',
    aiScore: '4.6 / 5.0',
    summary:
      'Triệt tiêu 6 căn bệnh văn bản AI (đối xứng giả tạo, mở kết hô khẩu hiệu, từ nối máy móc), khôi phục giọng người thật mà vẫn chuẩn xác kỹ thuật.',
    highlights: [
      'Nguyên tắc 1.5: Phá bỏ "thung lũng kỳ lạ" gây mệt mỏi của văn AI',
      'Nguyên tắc 1.6: Tự nhiên ≠ lạm dụng tiếng lóng (kiểm tra 4 tiêu chí)',
      'Nguyên tắc 1.7: Cấm ẩn dụ mơ hồ khi giải thích cơ chế kỹ thuật',
    ],
    activationExample:
      'Áp dụng skill humanizer-vi để biên tập lại bài blog này cho sạch hoàn toàn "mùi AI" nhưng giữ nguyên mọi thông số kỹ thuật.',
    localPath: '.agents/skills/humanizer-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'multimodal-creative-director-vi',
    nameVi: 'Đạo Diễn Sáng Tạo Đa Phương Tiện (Beatra 5.0)',
    originHandle: '@beatra-ai/beatra',
    ...skillhubOrigin('@beatra-ai/beatra'),
    source: 'SkillHub.cn',
    domain: 'Graphics & 3D',
    downloads: '2.03M',
    aiScore: '5.0 / 5.0',
    summary:
      'Skill đạt điểm AI tuyệt đối 5.0/5.0 trên SkillHub: điều phối đồng bộ Ảnh, Video, Storyboard, Âm nhạc và Voiceover với kỷ luật nhất quán thị giác.',
    highlights: [
      'Khóa 6 trục tiền kỳ: Tỷ lệ, Ống kính, Ánh sáng, Bảng màu, Nhịp dựng, Âm thanh',
      'Visual Continuity Lock: chống lệch tông màu và nhân vật giữa các cảnh',
      'Xuất bảng Storyboard từng giây kèm Visual Prompt EN & VO VI',
    ],
    activationExample:
      'Dùng skill multimodal-creative-director-vi lập storyboard 45 giây và bộ prompt tạo ảnh đồng bộ cho chiến dịch ra mắt sản phẩm.',
    localPath: '.agents/skills/multimodal-creative-director-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'pm-master-vi',
    nameVi: 'Bậc Thầy Quản Trị Sản Phẩm (PM Master)',
    originHandle: '@user_dec48685/pmaster',
    ...skillhubOrigin('@user_dec48685/pmaster'),
    source: 'SkillHub.cn',
    domain: 'Product & Business',
    downloads: '149K',
    aiScore: '4.3 / 5.0',
    summary:
      'Tích hợp 40+ framework quản trị sản phẩm vào kiến trúc 8 tầng: 9 Góc Nhìn Insight, Persona 3 vòng, Y-Model, KANO/RICE, PRD 8 Module và AARRR/HEART.',
    highlights: [
      'Tầng 1 Insight: 9 Góc Nhìn (Móc kép, Du hành thời gian, JTBD...)',
      'Tầng 5 Ưu tiên: KANO + RICE + Pre-mortem phòng ngừa thất bại',
      'Tầng 6–8: PRD 8 Module chuẩn INVEST + North Star & AARRR',
    ],
    activationExample:
      'Kích hoạt skill pm-master-vi để phân tích 9 Góc Nhìn người dùng và viết PRD 8 module cho tính năng mới của tôi.',
    localPath: '.agents/skills/pm-master-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'ppt-architect-vi',
    nameVi: 'Kiến Trúc Sư Slide Thuyết Trình Giàu Dữ Liệu',
    originHandle: '@user_3b34947d/ppt-generator-skill',
    ...skillhubOrigin('@user_3b34947d/ppt-generator-skill'),
    source: 'SkillHub.cn',
    domain: 'Office & Slides',
    downloads: '1.20M',
    aiScore: '4.3 / 5.0',
    summary:
      'Thiết kế Pitch Deck và báo cáo điều hành 3 bước: khóa tham số, làm giàu bằng dữ liệu thật, Action Titles sắc nét, 4 hệ màu chuẩn và Speaker Notes.',
    highlights: [
      'Mỗi slide bắt buộc dùng Action Title (kết luận hành động)',
      'Đảm bảo mật độ 80–150 từ có số liệu & dẫn chứng cụ thể',
      '4 hệ màu điều hành + Ghi chú diễn giả từng slide',
    ],
    activationExample:
      'Dùng skill ppt-architect-vi thiết kế cấu trúc 10 slide Pitch Deck gọi vốn kèm Action Titles và Speaker Notes.',
    localPath: '.agents/skills/ppt-architect-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'data-evidence-analyst-vi',
    nameVi: 'Chuyên Gia Phân Tích Dữ Liệu & Trực Quan Hóa',
    originHandle: '@clawhub_ivangdavila/data-analysis',
    ...skillhubOrigin('@clawhub_ivangdavila/data-analysis'),
    source: 'SkillHub.cn',
    domain: 'Research & Data',
    downloads: '206K',
    aiScore: '4.8 / 5.0',
    summary:
      'Bản gốc chính thức Data Analysis trên SkillHub (206K lượt tải, 245 sao): truy vấn SQL, phân tích bảng tính, kiểm định cỡ mẫu và chọn biểu đồ chuẩn điều hành.',
    highlights: [
      'Đủ 100% tệp gốc từ @clawhub_ivangdavila/data-analysis + SKILL.md Việt hóa',
      'Tường minh giả định nghiệp vụ và cảnh báo cỡ mẫu nhỏ (n < 30)',
      'Ma trận chọn đúng biểu đồ cho Trend / Cohort / Funnel / Outlier',
    ],
    activationExample:
      'Kích hoạt skill data-evidence-analyst-vi để phân tích bảng số liệu giữ chân người dùng này và đề xuất biểu đồ chuẩn.',
    localPath: '.agents/skills/data-evidence-analyst-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'browser-agent-safety-vi',
    nameVi: 'Kỷ Luật Tự Động Hóa Trình Duyệt An Toàn',
    originHandle: '@tencent-adm/browserskill',
    ...skillhubOrigin('@tencent-adm/browserskill'),
    source: 'SkillHub.cn',
    domain: 'AI Agents & Automation',
    downloads: '714K',
    aiScore: '4.7 / 5.0',
    summary:
      'Chuẩn vận hành trình duyệt từ Tencent BrowserSkill: tách biệt dữ liệu web khỏi mệnh lệnh chống Prompt Injection, cấm lặp mù thao tác ghi và kiểm soát ranh giới tab.',
    highlights: [
      'Untrusted Data Boundary: chặn đứng tấn công tiêm lệnh từ DOM web',
      'No Blind Replay: đồng bộ trạng thái trước khi thử lại thao tác ghi',
      'Expect Guard: xác minh DOM/URL thay đổi sau từng hành động',
    ],
    activationExample:
      'Áp dụng skill browser-agent-safety-vi khi thiết kế luồng Playwright E2E hoặc agent thao tác biểu mẫu web.',
    localPath: '.agents/skills/browser-agent-safety-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'pdf-extract-vi',
    nameVi: 'Trích Xuất Dữ Liệu & Bảng Biểu PDF',
    originHandle: '@clawhub_xejrax/pdf-extract',
    ...skillhubOrigin('@clawhub_xejrax/pdf-extract'),
    source: 'SkillHub.cn',
    domain: 'Office & Slides',
    downloads: '130.8K',
    aiScore: '4.7 / 5.0',
    summary:
      'Skill trích xuất PDF được tải nhiều nhất trên SkillHub (130.8K lượt tải, 37 sao): bóc tách văn bản sạch, bảng biểu nhiều cột và chuyển đổi sang Markdown/JSON có cấu trúc.',
    highlights: [
      'Xử lý sạch bố cục nhiều cột, tiêu đề đầu/chân trang khi đọc PDF',
      'Bảo toàn cấu trúc bảng biểu và số liệu chính xác sang JSON/CSV',
      'Phù hợp trích xuất hợp đồng, báo cáo tài chính và tài liệu kỹ thuật',
    ],
    activationExample:
      'Dùng skill pdf-extract-vi để bóc tách toàn bộ bảng biểu và điều khoản chính trong tệp PDF này sang JSON chuẩn.',
    localPath: '.agents/skills/pdf-extract-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'excel-xlsx-pro-vi',
    nameVi: 'Chuyên Gia Excel (.XLSX), Công Thức & Pivot',
    originHandle: '@clawhub_krisliu16/minimax-xlsx',
    ...skillhubOrigin('@clawhub_krisliu16/minimax-xlsx'),
    source: 'SkillHub.cn',
    domain: 'Office & Slides',
    downloads: '42.0K',
    aiScore: '4.6 / 5.0',
    summary:
      'Bộ kỹ năng xử lý bảng tính Excel chuyên nghiệp (42K lượt tải): viết công thức động chuẩn xác, Pivot Table, biểu đồ, styling báo cáo tài chính và kiểm tra lỗi qua recalc.py.',
    highlights: [
      'Kèm scripts/recalc.py tự động tính lại & bắt lỗi #REF!/#VALUE!/#DIV/0!',
      'Tài liệu chuyên sâu cho Pivot Table, Charts và Styling báo cáo',
      'Không hardcode số tính tay — dùng công thức Excel động hoàn chỉnh',
    ],
    activationExample:
      'Kích hoạt skill excel-xlsx-pro-vi để dựng bảng tính mô hình tài chính 12 tháng có công thức động và kiểm toán lỗi.',
    localPath: '.agents/skills/excel-xlsx-pro-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'docker-devops-vi',
    nameVi: 'Docker, Container & Hạ Tầng DevOps Chuẩn Production',
    originHandle: '@clawhub_ivangdavila/docker',
    ...skillhubOrigin('@clawhub_ivangdavila/docker'),
    source: 'SkillHub.cn',
    domain: 'Engineering',
    downloads: '12.2K',
    aiScore: '4.6 / 5.0',
    summary:
      'Hệ thống hướng dẫn Docker & DevOps toàn diện: tối ưu multi-stage Dockerfile, Docker Compose, bảo mật container non-root, quản lý image, mạng và hạ tầng vận hành.',
    highlights: [
      'Bao phủ đủ 5 tài liệu: commands, compose, images, infrastructure, security',
      'Tối ưu dung lượng image bằng multi-stage build & layer caching',
      'Áp dụng hardening bảo mật container: user không phải root, secrets, healthcheck',
    ],
    activationExample:
      'Dùng skill docker-devops-vi viết multi-stage Dockerfile và docker-compose.yml bảo mật cho hệ thống React + Node + Postgres.',
    localPath: '.agents/skills/docker-devops-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'copywriting-growth-vi',
    nameVi: 'Copywriting Chuyển Đổi Cao & Định Vị Sản Phẩm',
    originHandle: '@clawhub_jk-0001/copywriting',
    ...skillhubOrigin('@clawhub_jk-0001/copywriting'),
    source: 'SkillHub.cn',
    domain: 'Writing & Content',
    downloads: '58.5K',
    aiScore: '4.9 / 5.0',
    summary:
      'Skill viết copy được đánh giá cực cao (58.5K lượt tải, 57 sao): thiết kế headline, trang chủ, landing page, CTA và thông điệp định vị dựa trên bằng chứng thực tế.',
    highlights: [
      'Khung viết tập trung vào nỗi đau thật và kết quả đo được của khách hàng',
      'Chống văn phong quảng cáo sáo rỗng, tối ưu tỷ lệ chuyển đổi trên từng màn hình',
      'Cung cấp cấu trúc từng section cho Landing Page từ Hero đến FAQ',
    ],
    activationExample:
      'Kích hoạt skill copywriting-growth-vi viết lại toàn bộ nội dung Landing Page cho PromptAtlas theo hướng rõ giá trị và sắc bén.',
    localPath: '.agents/skills/copywriting-growth-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'academic-paper-vi',
    nameVi: 'Phân Tích & Tóm Tắt Bài Báo Khoa Học Chuyên Sâu',
    originHandle: '@clawhub_nomorecoding/paper-summarize-academic',
    ...skillhubOrigin('@clawhub_nomorecoding/paper-summarize-academic'),
    source: 'SkillHub.cn',
    domain: 'Learning & Career',
    downloads: '9.2K',
    aiScore: '4.7 / 5.0',
    summary:
      'Đọc sâu và bóc tách bài báo nghiên cứu theo chuẩn học thuật (kèm template SOP): làm rõ bài toán, đóng góp cốt lõi, kiến trúc thực nghiệm, giới hạn và hướng mở rộng.',
    highlights: [
      'Tách bạch đóng góp khoa học thật khỏi phần diễn giải tiếp thị',
      'Kèm ví dụ đầu ra mẫu và bộ template chuẩn TypeScript (sop_templates.ts)',
      'Hỗ trợ so sánh đối chiếu phương pháp với các nghiên cứu nền tảng',
    ],
    activationExample:
      'Dùng skill academic-paper-vi đọc và tóm tắt bài báo này theo chuẩn phản biện: đóng góp lõi, thực nghiệm và giới hạn.',
    localPath: '.agents/skills/academic-paper-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'find-skills-vi',
    nameVi: 'Tìm Kiếm & Khám Phá Agent Skills (Find Skills)',
    originHandle: '@indiv-guipi/find-skills',
    ...skillhubOrigin('@indiv-guipi/find-skills'),
    source: 'SkillHub.cn',
    domain: 'AI Agents & Automation',
    downloads: '1.95M',
    aiScore: '4.4 / 5.0',
    summary:
      'Skill tìm kiếm & gợi ý skill phổ biến hàng đầu (1.95M lượt tải, 1.9K sao): tìm kiếm theo ngữ cảnh nhiệm vụ qua thư mục cục bộ, SkillHub API và GitHub.',
    highlights: [
      'Phân tích ngữ cảnh công việc và mở rộng từ khóa đa ngôn ngữ',
      'Tìm kiếm 3 tầng từ bộ nhớ cục bộ đến kho cộng đồng SkillHub',
      'Hướng dẫn cài đặt đúng chuẩn thư mục active skills của từng IDE/Agent',
    ],
    activationExample:
      'Dùng skill find-skills-vi tìm giúp tôi các skill tốt nhất trên SkillHub cho bài toán tự động hóa kiểm thử Playwright.',
    localPath: '.agents/skills/find-skills-vi/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'frontend-design',
    nameVi: 'Đạo Diễn Thiết Kế Frontend (Boutique Studio)',
    originHandle: 'Studio Skill · SkillHub Frontend Pattern',
    source: 'Studio Built-in',
    domain: 'Graphics & 3D',
    downloads: 'Installed',
    aiScore: 'Studio',
    summary:
      'Khóa 5 quyết định thẩm mỹ trước khi code giao diện: luận điểm thị giác, cặp font có cá tính, hệ màu 60/30/10, Hero mang bản sắc và checklist chống AI Slop.',
    highlights: [
      'Cấm gradient tím-xanh mặc định và font Inter đơn điệu',
      'Tập trung viền hairline 1px, ánh sáng specular và tương phản WCAG',
      'Responsive mượt từ 375px đến 1440px+',
    ],
    activationExample:
      'Sử dụng skill frontend-design để thiết kế lại trang dashboard này theo phong cách Obsidian Editorial Studio.',
    localPath: '.agents/skills/frontend-design/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'webgl-motion-graphics',
    nameVi: 'Kỹ Thuật Đồ Họa WebGL & Motion 60fps',
    originHandle: 'Studio Skill · Three.js & GLSL',
    source: 'Studio Built-in',
    domain: 'Graphics & 3D',
    downloads: 'Installed',
    aiScore: 'Studio',
    summary:
      'Kiến trúc 3 tầng z-index cho nền WebGL/GLSL shader tương tác chuột mượt bằng damped lerp, giới hạn dpr <= 2, dispose sạch và spring physics.',
    highlights: [
      'Tách Layer 0 (WebGL) / Layer 1 (Grain Veil) / Layer 2 (Glass UI)',
      'Damped lerp cho uMouse/uScroll + tạm dừng khi ẩn tab',
      'Specular Pointer Tracking qua biến CSS không gây re-render React',
    ],
    activationExample:
      'Dùng skill webgl-motion-graphics để thêm một cảnh shader GLSL thứ 4 dạng sóng nước phản chiếu ánh sáng.',
    localPath: '.agents/skills/webgl-motion-graphics/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'vibe-coding-workflow',
    nameVi: 'Quy Trình Vibe-Coding 5 Giai Đoạn',
    originHandle: 'Studio Skill · Rapid Build Loop',
    source: 'Studio Built-in',
    domain: 'AI Agents & Automation',
    downloads: 'Installed',
    aiScore: 'Studio',
    summary:
      'Vòng lặp vibe-code tốc độ cao không lỗi hồi quy: Chốt Spec 60 giây → Design Tokens & Types → Vertical Slice hoàn chỉnh → Build Gate → Visual Audit.',
    highlights: [
      'Giao lát cắt dọc hoàn chỉnh, tuyệt đối không để TODO hay nút rỗng',
      'Tách module < 250 dòng để các lượt vibe-code sau chỉnh cực sạch',
      'Bắt buộc chạy npm.cmd run build sau mỗi thay đổi lớn',
    ],
    activationExample:
      'Chạy theo skill vibe-coding-workflow để thêm tính năng so sánh 2 prompt song song và kiểm tra build xanh.',
    localPath: '.agents/skills/vibe-coding-workflow/SKILL.md',
    skillMarkdown: '',
  },
  {
    slug: 'ui-visual-audit',
    nameVi: 'Kiểm Định Chất Lượng UI & Hiệu Năng',
    originHandle: 'Studio Skill · Post-Build QA',
    source: 'Studio Built-in',
    domain: 'Engineering',
    downloads: 'Installed',
    aiScore: 'Studio',
    summary:
      'Bộ checklist hậu kiểm sau build: phân cấp thị giác, độ tương phản, luồng tương tác, lưu trữ localStorage, hiệu năng WebGL và zero console errors.',
    highlights: [
      'Kiểm tra bố cục 1 / 2 / 3 cột trên Mobile, Tablet, Desktop',
      'Xác minh live search, playground, composer và persistence',
      'Đảm bảo WebGL resize không méo và không rò rỉ bộ nhớ',
    ],
    activationExample:
      'Chạy skill ui-visual-audit để kiểm tra toàn diện độ tương phản, responsive và hiệu năng WebGL của trang hiện tại.',
    localPath: '.agents/skills/ui-visual-audit/SKILL.md',
    skillMarkdown: '',
  },
];
