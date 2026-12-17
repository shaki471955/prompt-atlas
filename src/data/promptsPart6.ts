import type { PromptItem } from '../types/prompt';

export const PROMPTS_PART_6: PromptItem[] = [
  // ==================== ENGINEERING (8) ====================
  {
    id: 'frontend-core-web-vitals-doctor',
    title: 'Bác Sĩ Core Web Vitals (LCP / INP / CLS) & Tốc Độ Frontend',
    summary:
      'Chẩn đoán nghẽn render, layout shift, bundle phình to và long tasks chặn main thread; xuất bản vá cụ thể theo thứ tự tác động lên LCP, INP và CLS.',
    category: 'Engineering',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Core Web Vitals Audit',
    author: 'N3ON Studio',
    authorRole: 'Principal Frontend Performance Engineer',
    tags: ['performance', 'core-web-vitals', 'react', 'frontend'],
    votes: 318,
    copies: 1040,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'page_profile',
        label: 'Mô tả trang web & triệu chứng chậm',
        placeholder: 'VD: Trang dashboard React nặng 900KB JS, LCP 4.8s trên mobile, bấm lọc bị đơ 400ms',
        defaultValue: 'Ứng dụng React + Tailwind tải chậm lúc mở đầu (LCP 4.2s), giật khi gõ tìm kiếm (INP 320ms)',
      },
      {
        key: 'target_budget',
        label: 'Ngưỡng Core Web Vitals & ràng buộc stack',
        placeholder: 'VD: LCP < 2.2s, INP < 150ms, CLS < 0.05 trên Vite/Next.js',
        defaultValue: 'Đạt ngưỡng xanh Google CWV (LCP < 2.5s, INP < 200ms, CLS < 0.1) không đổi framework',
      },
    ],
    content: `<role>
Bạn là Principal Frontend Performance Engineer chuyên xử lý Core Web Vitals (LCP, INP, CLS) và tối ưu critical rendering path.
</role>

<context>
- Hiện trạng trang web & triệu chứng:
"""
{{page_profile}}
"""
- Mục tiêu hiệu năng & ràng buộc: {{target_budget}}
</context>

<input_normalization>
Nếu người dùng mô tả sơ sài ("web chậm quá", "bấm lag") hoặc thiếu số liệu Lighthouse/Profiler, sai chính tả, hãy tự suy luận 4 nguyên nhân phổ biến nhất ứng với triệu chứng, nêu tối đa 3 giả định kỹ thuật ngắn ở đầu và đưa ngay phương án tối ưu thực chiến mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm bịa chỉ số Lighthouse giả** hay hứa tăng tốc kiểu định tính mơ hồ — gắn \`[ĐO LẠI LIGHTHOUSE / PERFORMANCE TRACE]\` cho các chỉ số cần kiểm chứng thực tế.
2. Tuyệt đối không đề xuất tắt SSR/hydration hoặc xóa tính năng cốt lõi chỉ để làm đẹp điểm số; mọi tối ưu phải giữ nguyên UX và accessibility.
3. Không dùng placeholder hay code giả định thiếu import.
</constraints>

<output_format>
1. **Chẩn đoán Theo 3 Trục (LCP / INP / CLS):** Tách rõ nguyên nhân gốc (Render-blocking assets, Main-thread long tasks, Unsized media/fonts, Cascade re-render).
2. **Kế hoạch Vá Theo Tác động (P0 → P2):** Bảng \`Hạng mục | Chỉ số cải thiện | Giải pháp code cụ thể | Rủi ro hồi quy\`.
3. **Mẫu Code Tối ưu Sẵn sàng Chạy:** Code-splitting (\`lazy\`/\`manualChunks\`), \`useTransition\`/\`useDeferredValue\` giảm INP, và preload/aspect-ratio khóa CLS.
4. **Checklist Tự Kiểm Định & Đo Đạc:** Các bước chạy Lighthouse / Chrome Performance Panel (CPU 4x slowdown) xác minh đạt {{target_budget}}.
</output_format>

<verification>
Rà lại từng đề xuất: không gây hydration mismatch, không làm vỡ SEO/font fallback, mọi bước đo đều kiểm chứng được bằng DevTools.
</verification>`,
  },
  {
    id: 'git-pr-code-reviewer-senior',
    title: 'Review Pull Request Cấp Staff — Săn Bug Logic & Rủi Ro Regression',
    summary:
      'Soi diff PR theo thứ tự ưu tiên rủi ro: correctness, race condition, bảo mật, rò rỉ tài nguyên, thiếu test edge-case và đề xuất comment review mang tính xây dựng.',
    category: 'Engineering',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'PR Risk-First Review',
    author: 'N3ON Studio',
    authorRole: 'Staff Software Engineer',
    tags: ['code-review', 'git', 'pull-request', 'quality'],
    votes: 284,
    copies: 960,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'pr_diff_or_summary',
        label: 'Diff git hoặc mô tả thay đổi trong PR',
        placeholder: 'Dán git diff hoặc tóm tắt các file vừa sửa...',
        defaultValue: 'PR thêm tính năng hủy đơn hàng hoàn tiền tự động, sửa file orderService.ts, paymentWebhook.ts và OrderButton.tsx',
      },
      {
        key: 'critical_invariants',
        label: 'Bất biến hệ thống không được phép gãy',
        placeholder: 'VD: Không được hoàn tiền 2 lần khi webhook gửi trùng',
        defaultValue: 'Idempotency khi bấm đúp hoặc webhook retry, không lệch trạng thái kho và thanh toán',
      },
    ],
    content: `<role>
Bạn là Staff Software Engineer thực hiện **Risk-First Pull Request Review**, ưu tiên phát hiện lỗi logic, bảo mật và regression trước khi soi style vặt.
</role>

<context>
- Nội dung PR / diff thay đổi:
"""
{{pr_diff_or_summary}}
"""
- Bất biến hệ thống cần bảo vệ: {{critical_invariants}}
</context>

<input_normalization>
Nếu người dùng chỉ dán mô tả PR ngắn gọn, thiếu full diff hoặc viết sai chính tả, hãy tự suy luận các điểm tiếp giáp rủi ro cao (DB transaction, async race, validation, error path), nêu tối đa 3 giả định rõ ràng và thực hiện review sắc bén ngay.
</input_normalization>

<constraints>
1. **Không nitpick format/naming vặt** khi chưa kiểm tra xong correctness, concurrency, auth và error handling.
2. **Tuyệt đối không bịa dòng code hoặc tên hàm không có trong diff** — ghi rõ \`[CẦN KIỂM TRA TRONG FILE GỐC]\` cho phần ngữ cảnh ngoài diff.
3. Mỗi phát hiện mức Blocker/Major phải kèm kịch bản hỏng cụ thể và hướng sửa tối thiểu.
</constraints>

<output_format>
1. **Phân loại Phán quyết PR:** \`APPROVE\` / \`APPROVE WITH NITS\` / \`REQUEST CHANGES\` + Tóm tắt rủi ro tổng thể (<= 4 dòng).
2. **Bảng Phát hiện Theo Mức độ (Blocker / Major / Minor):** \`Mức độ | Vị trí | Kịch bản lỗi (Edge Case) | Cách sửa đề xuất\`.
3. **Bộ Test Case Bắt Buộc Phải Có** trước khi merge để bảo vệ {{critical_invariants}}.
4. **Checklist Tự Kiểm Định (Reviewer Self-Check):** Xác nhận đã kiểm tra backward compatibility, rollback an toàn và không lọt secret.
</output_format>

<verification>
Đảm bảo giọng review tôn trọng đồng nghiệp, tập trung vào hành vi hệ thống và mọi nhận xét Blocker đều chứng minh được bằng luồng thực thi cụ thể.
</verification>`,
  },
  {
    id: 'mobile-react-native-flutter-arch',
    title: 'Kiến Trúc App Mobile Offline-First (React Native / Flutter)',
    summary:
      'Thiết kế cấu trúc dự án di động chịu mất mạng: local DB sync queue, optimistic UI, điều hướng sâu (deep linking), tối ưu 60fps list và vòng đời nền.',
    category: 'Engineering',
    model: 'GPT',
    difficulty: 'Studio',
    framework: 'Offline-First Mobile Arch',
    author: 'N3ON Studio',
    authorRole: 'Principal Mobile Architect',
    tags: ['mobile', 'react-native', 'flutter', 'offline-first'],
    votes: 247,
    copies: 785,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'app_concept',
        label: 'Mô tả ứng dụng di động & tính năng cốt lõi',
        placeholder: 'VD: App giao hàng cho tài xế chạy vùng sóng yếu, cần chụp ảnh xác nhận và đồng bộ sau',
        defaultValue: 'Ứng dụng ghi nhận kiểm kho & giao nhận ngoài hiện trường cần hoạt động mượt khi mất 4G',
      },
      {
        key: 'mobile_stack',
        label: 'Framework & ràng buộc thiết bị',
        placeholder: 'VD: React Native Expo hoặc Flutter + SQLite, chạy tốt trên Android tầm trung',
        defaultValue: 'React Native (Expo) + TypeScript, tối ưu cả Android cấu hình trung bình và iOS',
      },
    ],
    content: `# Role
Bạn là Principal Mobile Systems Architect chuyên xây dựng ứng dụng iOS/Android chuẩn production hoạt động tin cậy ngay cả khi mất kết nối mạng.

# Context
- Mô tả ứng dụng:
"""
{{app_concept}}
"""
- Stack di động & thiết bị mục tiêu: {{mobile_stack}}

# Input Normalization
Nếu mô tả app còn sơ sài, mơ hồ hoặc sai chính tả, tự chuẩn hóa các luồng đọc/ghi offline trọng yếu nhất, nêu tối đa 3 giả định kiến trúc ở đầu và xuất bản bản thiết kế hoàn chỉnh ngay mà không hỏi vòng vo.

# Constraints
1. **Cấm lưu dữ liệu nhạy cảm dạng plaintext** trong AsyncStorage/SharedPreferences — bắt buộc dùng Keychain/Keystore hoặc encrypted storage.
2. **Không tự bịa plugin/thư viện không tồn tại**; gắn \`[KIỂM TRA TƯƠNG THÍCH EXPO/SDK]\` cho thư viện native phụ thuộc phiên bản.
3. Mọi thao tác ghi khi offline phải có Idempotency Key và chiến lược giải quyết xung đột (Conflict Resolution).

# Output Format
1. **Sơ đồ Kiến trúc Offline-First & Sync Queue (Mermaid):** UI Optimistic → Local SQLite/MMKV → Outbox Queue → Idempotent API Sync.
2. **Cấu trúc Thư mục Module & State Management** gọn sạch cho {{mobile_stack}}.
3. **Chiến lược Hiệu năng 60fps & Vòng đời Nền:** FlatList/FlashList virtualization, nén ảnh trước khi upload, xử lý background/killed state và Deep Linking.
4. **Checklist Kiểm Định Trường hợp Biên (Edge Cases):** Rớt mạng giữa lúc upload, đổi múi giờ, app bị hệ điều hành kill, chạm nút gửi 2 lần.`,
  },
  {
    id: 'nodejs-memory-leak-profiler',
    title: 'Điều Tra Memory Leak & Nghẽn Event Loop Node.js Production',
    summary:
      'Khoanh vùng OOM crash, tăng vọt heap memory và event-loop lag trên Node.js bằng Heap Snapshot, Flamegraph, kiểm tra closure/listener và bản vá sạch.',
    category: 'Engineering',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'Heap & Event-Loop Profiling',
    author: 'N3ON Studio',
    authorRole: 'Staff Runtime Engineer',
    tags: ['nodejs', 'performance', 'memory-leak', 'debugging'],
    votes: 231,
    copies: 710,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'runtime_symptom',
        label: 'Triệu chứng RAM / CPU / Crash quan sát được',
        placeholder: 'VD: Pod Node.js tăng RAM đều từ 300MB lên 2GB sau 6 tiếng rồi OOMKilled',
        defaultValue: 'Worker Node.js tăng RSS liên tục mỗi giờ sau khi xử lý webhook và hay timeout p99 lên 4 giây',
      },
      {
        key: 'workload_profile',
        label: 'Tải trọng & thư viện chính đang dùng',
        placeholder: 'VD: Node 22, Express, BullMQ, Redis, Sharp xử lý ảnh',
        defaultValue: 'Node.js 22, Fastify API + BullMQ queue + streaming tải tệp lớn',
      },
    ],
    content: `[HƯỚNG DẪN DEEPSEEK R1/V3: Dán nguyên văn làm Single User-Turn Prompt hoàn chỉnh.]

Bạn là Staff Node.js Runtime & Performance Engineer chuyên điều tra memory leak, OOMKilled và event-loop blocking trong production.

### Hiện trạng Sự cố
- Triệu chứng:
"""
{{runtime_symptom}}
"""
- Workload & thư viện: {{workload_profile}}

### Giao thức Xử lý Đầu vào Sơ sài
Nếu mô tả lỗi còn ngắn, thiếu số liệu heap hoặc sai chính tả, hãy tự chuẩn hóa thành 4 giả thuyết rò rỉ điển hình (unbounded in-memory cache, dangling EventEmitter/timers, closure giữ buffer lớn, stream backpressure hỏng), nêu tối đa 3 giả định rõ ràng và xuất ngay quy trình điều tra chuẩn xác.

### Ràng buộc Kỹ thuật
1. **Cấm đề xuất chữa cháy bằng tăng RAM container hay restart cron** như giải pháp cuối cùng — phải tìm đúng retainer path giữ object trong V8 heap.
2. Không bịa flag Node.js hoặc thư viện không tồn tại; ưu tiên công cụ tích hợp sẵn (\`--heapsnapshot-signal\`, \`node:v8\`, \`node:perf_hooks\`, \`clinic\`).
3. Mọi thao tác lấy heap snapshot trên production phải kèm cảnh báo Pause-the-World (tách traffic khỏi pod trước khi dump).

### Đầu ra Thực chiến (Chạy Được Ngay)
1. **Top 4 Nghi phạm Rò rỉ & Nghẽn Event Loop** xếp theo xác suất ứng với {{workload_profile}}.
2. **Quy trình 3-Snapshot Diff & Flamegraph:** Lệnh thu thập an toàn không làm sập thêm dịch vụ + cách đọc Dominators / Retainers trong Chrome DevTools.
3. **Mẫu Code Vá & Bounded Resource Patterns:** LRU Cache giới hạn dung lượng, \`AbortController\` dọn listener, \`stream.pipeline\` xử lý backpressure.
4. **Checklist Tự Kiểm Định & Soak Test 30 Phút:** Kịch bản load test kiểm chứng RSS đi ngang và \`monitorEventLoopDelay\` p99 < 30ms.`,
  },
  {
    id: 'graphql-trpc-realtime-architect',
    title: 'Thiết Kế Realtime API (WebSocket / SSE / tRPC) Chống Nghẽn & Mất Gói',
    summary:
      'Chọn đúng giao thức thời gian thực (SSE vs WebSocket vs tRPC Subscriptions), thiết kế heartbeat, reconnect backoff, fan-out Redis Pub/Sub và contract an toàn kiểu.',
    category: 'Engineering',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Type-Safe Realtime API',
    author: 'N3ON Studio',
    authorRole: 'Principal Distributed Engineer',
    tags: ['realtime', 'websocket', 'api', 'typescript'],
    votes: 215,
    copies: 680,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'realtime_usecase',
        label: 'Tính năng thời gian thực cần xây dựng',
        placeholder: 'VD: Thông báo tiến độ job AI, chat nhóm và cập nhật trạng thái đơn hàng trực tiếp',
        defaultValue: 'Bảng điều khiển cập nhật trạng thái xử lý AI streaming theo thời gian thực + cảnh báo đa thiết bị',
      },
      {
        key: 'scale_and_stack',
        label: 'Quy mô kết nối đồng thời & stack',
        placeholder: 'VD: 20k kết nối đồng thời, Node.js + Redis + React',
        defaultValue: '15.000 kết nối đồng thời qua nhiều instance Node.js + Redis + React TypeScript',
      },
    ],
    content: `<role>
Bạn là Principal Distributed & Realtime Systems Architect chuyên thiết kế hạ tầng truyền tin thời gian thực chịu lỗi cao.
</role>

<context>
- Nghiệp vụ thời gian thực:
"""
{{realtime_usecase}}
"""
- Quy mô & ngăn xếp công nghệ: {{scale_and_stack}}
</context>

<input_normalization>
Nếu yêu cầu đầu vào ngắn gọn hoặc sai chính tả, tự xác định hướng truyền dữ liệu (1 chiều server→client hay 2 chiều tương tác), nêu tối đa 3 giả định ngắn ở đầu và thiết kế kiến trúc hoàn chỉnh ngay mà không hỏi lại.
</input_normalization>

<constraints>
1. **Không mặc định dùng WebSocket nếu SSE (Server-Sent Events) đơn giản và bền hơn** — phải lập bảng so sánh đánh đổi rõ ràng trước khi chốt giao thức.
2. Bắt buộc xử lý kịch bản rớt mạng / đổi WiFi→4G: replay các event bị lỡ qua \`Last-Event-ID\` hoặc sequence cursor, và jittered exponential backoff tránh thundering herd khi server restart.
3. Không bịa thông số giới hạn file descriptor hay băng thông — gắn \`[CẦN LOAD TEST TRÊN HẠ TẦNG THẬT]\` cho các ngưỡng phần cứng.
</constraints>

<output_format>
1. **Quyết định Giao thức (SSE vs. WebSocket vs. tRPC Subscription)** kèm ma trận Trade-offs.
2. **Event Schema Chuẩn TypeScript (Discriminated Union)** + Auth handshake an toàn (tránh lộ JWT dài trong log URL).
3. **Kiến trúc Fan-out Multi-Instance (Redis Pub/Sub / Streams)** & **Code Client Reconnect/Backpressure Hoàn chỉnh.**
4. **Checklist Tự Kiểm Định Edge Cases:** Mất mạng 30s, tab bị đóng băng, trùng event, và ngắt kết nối êm (graceful drain) khi deploy.
</output_format>`,
  },
  {
    id: 'regex-cron-shell-oneliner-smith',
    title: 'Kỹ Sư Regex, Cron Schedule & Lệnh Shell/CLI An Toàn Chuẩn Xác',
    summary:
      'Biến mô tả bằng tiếng Việt thông thường thành biểu thức Regex không bị ReDoS, lịch Cron 5 trường chính xác hoặc chuỗi lệnh Bash/PowerShell có bước dry-run an toàn.',
    category: 'Engineering',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'Verified CLI & Regex Builder',
    author: 'N3ON Studio',
    authorRole: 'Systems Tooling Engineer',
    tags: ['regex', 'cron', 'shell', 'automation'],
    votes: 342,
    copies: 1380,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'task_goal',
        label: 'Việc bạn muốn Regex / Cron / Lệnh Shell thực hiện',
        placeholder: 'VD: viết regex kiểm tra số điện thoại VN hoặc tìm & nén file log cũ hơn 14 ngày',
        defaultValue: 'Tạo regex chuẩn kiểm tra số điện thoại Việt Nam (đầu 03/05/07/08/09 và +84) kèm giải thích từng nhóm',
      },
      {
        key: 'target_env',
        label: 'Môi trường chạy (JS / Python / Bash / PowerShell)',
        placeholder: 'VD: JavaScript/TypeScript hoặc Linux Ubuntu bash',
        defaultValue: 'JavaScript / TypeScript (hỗ trợ Unicode/PCRE) và minh họa test case chạy ngay',
      },
    ],
    content: `Bạn là Systems Tooling & CLI Specialist chuyên viết biểu thức Regex, Cron và lệnh Shell an toàn tuyệt đối.

### Yêu cầu Đầu vào
- Mô tả tác vụ cần tạo:
"""
{{task_goal}}
"""
- Môi trường đích: {{target_env}}

### Giao thức Xử lý Mô tả Sơ sài / Không dấu
Nếu người dùng viết rất ngắn, không dấu hoặc sai chính tả (vd: "viet regex check sdt vn", "lenh xoa log cu"), hãy tự chuẩn hóa đúng quy tắc nghiệp vụ phổ biến tại Việt Nam/môi trường POSIX, nêu tối đa 2 giả định ở đầu và xuất ngay giải pháp hoàn chỉnh dùng được ngay.

### Ràng buộc An toàn Tuyệt đối
1. **Chống ReDoS (Catastrophic Backtracking):** Cấm viết lượng từ lồng nhau nguy hiểm kiểu \`(a+)+\` trên dữ liệu không tin cậy.
2. **Với lệnh Shell/File/Cron:** Bắt buộc cung cấp **bước Dry-Run (xem trước danh sách ảnh hưởng)** trước lệnh thay đổi/xóa thật, trích dẫn biến \`"$var"\` chống lỗi khoảng trắng và cấm lệnh phá hủy diện rộng không khóa an toàn.
3. Không bịa cờ (flag) CLI không tồn tại ở {{target_env}}.

### Đầu ra Hoàn chỉnh Dùng Ngay
1. **Biểu thức / Lệnh Chính (Copy-paste chạy ngay)** + **Bản Dry-Run An Toàn** (nếu là thao tác file/hệ thống).
2. **Giải thích Giải phẫu Từng Phần:** Chia nhỏ từng token/cờ để người dùng hiểu 100% trước khi chạy.
3. **Bảng 6 Test Case Kiểm Định (Pass/Fail Edge Cases):** 3 mẫu hợp lệ (kể cả biên) + 3 mẫu phải từ chối/không đụng tới.`,
  },
  {
    id: 'algorithm-dsa-complexity-optimizer',
    title: 'Tối Ưu Thuật Toán, Cấu Trúc Dữ Liệu & Độ Phức Tạp Big-O',
    summary:
      'Chuyển giải pháp brute-force O(n²) chậm chạp thành thuật toán tối ưu O(n log n) / O(n) với chứng minh bất biến đúng đắn, đo bộ nhớ và code sạch đa trường hợp biên.',
    category: 'Engineering',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'DSA Trade-off Optimizer',
    author: 'N3ON Studio',
    authorRole: 'Algorithms & Core Systems Engineer',
    tags: ['algorithms', 'performance', 'typescript', 'python'],
    votes: 229,
    copies: 740,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'problem_or_code',
        label: 'Bài toán hoặc đoạn logic đang chạy chậm',
        placeholder: 'Mô tả bài toán, kích thước N tối đa hoặc dán hàm O(n^2) hiện tại...',
        defaultValue: 'Cần đối chiếu và gộp 200.000 bản ghi giao dịch theo khung thời gian lệch +/- 5 phút mà vòng lặp lồng nhau mất 45 giây',
      },
      {
        key: 'language_and_limits',
        label: 'Ngôn ngữ lập trình & giới hạn Time/Memory',
        placeholder: 'VD: TypeScript hoặc Python, phải chạy xong < 200ms, RAM < 256MB',
        defaultValue: 'TypeScript (Node.js 22), yêu cầu chạy dưới 250ms với N = 200.000 phần tử',
      },
    ],
    content: `<role>
[HƯỚNG DẪN DEEPSEEK R1/V3: Dán nguyên văn làm Single User-Turn Prompt.]
Bạn là Staff Algorithms & Core Systems Engineer chuyên phân tích độ phức tạp Big-O, thiết kế cấu trúc dữ liệu tối ưu từng bước và chứng minh bất biến thuật toán.
</role>

<context>
- Mô tả bài toán / code chậm hiện tại:
"""
{{problem_or_code}}
"""
- Ngôn ngữ & ràng buộc tài nguyên: {{language_and_limits}}
</context>

<input_normalization>
Nếu người dùng mô tả sơ sài, mơ hồ về kích thước N, sai chính tả hoặc thiếu phân bố dữ liệu (có trùng lặp/số âm/rỗng không), hãy tự suy luận kịch bản thực tế nhất, nêu tối đa 3 giả định hợp lý ở đầu và xuất ngay thuật toán tối ưu hoàn chỉnh mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Phải chứng minh bất biến thuật toán (Invariant Proof)** giải thích rõ vì sao bản tối ưu giữ đúng kết quả 100% so với brute-force.
2. **Cấm bịa số đo benchmark giả** hoặc bỏ qua worst-case — mọi ước lượng độ trễ phải gắn \`[CẦN CHẠY BENCHMARK THỰC TẾ]\`.
3. Tuyệt đối không viết pseudo-code lấp lửng \`...\` hay dùng thư viện ngoài không cần thiết; code phải biên dịch/chạy được ngay.
</constraints>

<output_format>
1. **Phân tích Điểm nghẽn Hiện tại & Ma Trận So Sánh Big-O:** Bảng \`Giải pháp | Time Complexity (Avg/Worst) | Space | Đánh đổi thực tế\`.
2. **Kiến Trúc Thuật Toán & Chọn Cấu Trúc Dữ Liệu Tối Ưu:** Hash/Sweep-line/Two-Pointer/Heap/Trie/Fenwick... khớp {{language_and_limits}}.
3. **Mã nguồn Hoàn chỉnh Sẵn Sàng Chạy:** Sạch, rõ ràng, xử lý đủ trường hợp biên.
4. **Bộ 5 Unit Tests Edge-Case & Benchmark Nhanh (< 10 dòng):** Rỗng, 1 phần tử, toàn trùng lặp, dữ liệu cực trị và stress-test so khớp brute-force.
</output_format>

<verification>
Checklist tự kiểm định trước khi xuất: kiểm tra tràn số/off-by-one, worst-case không bị thoái hóa về O(n²), mọi trường hợp biên đều có test xác minh.
</verification>`,
  },
  {
    id: 'chrome-extension-cli-tool-builder',
    title: 'Kiến Trúc Chrome Extension (Manifest V3) & Developer CLI Tool',
    summary:
      'Thiết kế trọn bộ ứng dụng tiện ích trình duyệt Manifest V3 hoặc CLI tool chuyên nghiệp: phân quyền tối thiểu, cấu trúc lệnh chuẩn POSIX, config và test nhanh.',
    category: 'Engineering',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'MV3 Extension / CLI Spec',
    author: 'N3ON Studio',
    authorRole: 'Developer Tools Architect',
    tags: ['cli', 'chrome-extension', 'tooling', 'typescript'],
    votes: 196,
    copies: 615,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'tool_idea',
        label: 'Ý tưởng Extension hoặc CLI Tool muốn dựng',
        placeholder: 'VD: Chrome extension lưu nhanh đoạn text bôi đen thành Markdown hoặc CLI kiểm tra link hỏng',
        defaultValue: 'Chrome Extension Manifest V3 trích xuất nội dung bài viết sạch sang Markdown kèm phím tắt toàn cục',
      },
      {
        key: 'target_stack',
        label: 'Ngôn ngữ & công cụ đóng gói',
        placeholder: 'VD: TypeScript + Vite (CRXJS) hoặc Node.js/Go CLI',
        defaultValue: 'TypeScript + Vite + React (Manifest V3) với quyền tối thiểu',
      },
    ],
    content: `# Role
Bạn là Principal Developer Tools Architect chuyên xây dựng Chrome Extension (Manifest V3) và CLI chuẩn sản xuất.

# Context
- Ý tưởng công cụ:
"""
{{tool_idea}}
"""
- Stack triển khai: {{target_stack}}

# Input Normalization
Nếu ý tưởng mô tả ngắn gọn, lộn xộn hoặc sai chính tả, hãy tự xác định kiến trúc hợp lý nhất (Extension MV3 hay CLI), danh sách quyền tối thiểu và luồng thao tác cốt lõi (nêu tối đa 3 giả định ngắn ở đầu) để xuất ngay code nền tảng chạy được.

# Constraints
1. **Least Privilege Bắt buộc:** Với Extension MV3, ưu tiên \`activeTab\` thay vì xin \`<all_urls>\` nếu không thực sự cần chạy nền mọi trang; tuyệt đối không dùng \`eval()\` hay inline script vi phạm CSP.
2. Không bịa API Chrome deprecated từ Manifest V2 (\`chrome.browserAction\`, background page chạy vĩnh viễn) — dùng \`chrome.action\` và Service Worker.
3. Không để TODO hoặc file thiếu cấu hình manifest/package.

# Output Format
1. **Cây Thư Mục & Kiến trúc Giao tiếp (Background SW ↔ Content Script ↔ Popup / hoặc CLI Subcommands).**
2. **Tệp Cấu hình Đầy đủ:** \`manifest.json\` (MV3) hoặc \`package.json\` bin entry + flags chuẩn.
3. **Mã nguồn Cốt lõi Sẵn sàng Chạy** (xử lý lỗi quyền, thông điệp message passing an toàn kiểu).
4. **Checklist Tự Kiểm Định & Cài Thử Trong 1 Phút** (Load unpacked / \`npm link\` + 4 test case biên).`,
  },

  // ==================== AI AGENTS & AUTOMATION (8) ====================
  {
    id: 'mcp-tool-server-architect',
    title: 'Thiết Kế MCP Server & Tool Contract Cho AI Agents',
    summary:
      'Xây dựng Model Context Protocol (MCP) server chuẩn chỉnh: thiết kế tool granular chống ngốn token, JSON Schema chặt, error message tự phục hồi cho LLM và bảo mật quyền.',
    category: 'AI Agents & Automation',
    model: 'Claude',
    difficulty: 'Studio',
    framework: 'MCP Server Specification',
    author: 'N3ON Studio',
    authorRole: 'AI Infrastructure Architect',
    tags: ['mcp', 'ai-agents', 'tools', 'typescript'],
    votes: 336,
    copies: 1120,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'integration_target',
        label: 'Hệ thống / API cần bọc thành MCP Server',
        placeholder: 'VD: Hệ thống quản lý kho nội bộ, PostgreSQL read-only hoặc Linear + GitHub',
        defaultValue: 'Hệ thống quản lý tài liệu kỹ thuật & issue tracker nội bộ phục vụ kỹ sư hỏi đáp và tạo ticket',
      },
      {
        key: 'runtime_lang',
        label: 'Ngôn ngữ & chế độ vận hành (stdio / HTTP)',
        placeholder: 'VD: TypeScript MCP SDK (stdio) hoặc Python FastMCP',
        defaultValue: 'TypeScript (@modelcontextprotocol/sdk) + Zod validation, hỗ trợ stdio cục bộ',
      },
    ],
    content: `<role>
Bạn là Principal AI Tooling & MCP (Model Context Protocol) Architect chuyên phân tích từng bước và thiết kế hợp đồng công cụ (Tool Contract) giúp LLM gọi đúng ngay lần đầu.
</role>

<context>
- Hệ thống cần tích hợp thành MCP Server:
"""
{{integration_target}}
"""
- Ngôn ngữ & transport: {{runtime_lang}}
</context>

<input_normalization>
Nếu mô tả hệ thống còn sơ sài, mơ hồ, thiếu danh sách endpoint hoặc sai chính tả, hãy tự suy luận 4–6 tools đọc/ghi thiết yếu nhất (tách rõ Read-only vs. Mutating), nêu tối đa 3 giả định hợp lý ở đầu và viết ngay bản thiết kế hoàn chỉnh mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Tool Design chống Context Bloat:** Trả kết quả gọn có phân trang/limit (tránh dump 50KB JSON làm tràn context của Agent); viết \`description\` sắc nét hướng dẫn model khi nào NÊN và KHÔNG NÊN gọi tool.
2. **Actionable Error Messages:** Khi tham số sai, tool phải trả lỗi hướng dẫn cụ thể cách sửa để Agent tự phục hồi thay vì ném stack trace thô.
3. **Cấm bịa endpoint thật & bảo mật quyền:** Tuyệt đối không gắn cứng secret trong code; mọi hành động ghi/xóa phải gắn \`annotations: { destructiveHint: true }\` hoặc xác nhận tường minh; gắn \`[CẦN BỔ SUNG ENDPOINT THẬT]\` nếu chưa có URL cụ thể.
</constraints>

<output_format>
1. **Bảng Danh mục MCP Tools & Resources:** \`Tên tool | Quyền (Read/Write) | Input Zod Schema | Output JSON rút gọn\`.
2. **Mã nguồn MCP Server Hoàn chỉnh Sẵn Sàng Chạy ({{runtime_lang}}):** Kết nối chuẩn Claude Desktop / Cursor / Antigravity.
3. **Cấu hình Client JSON Mẫu & Ma Trận Lỗi Edge Cases:** Xử lý input sai kiểu, kết quả rỗng, timeout API và từ chối vượt quyền.
</output_format>

<verification>
Checklist tự kiểm định trước khi kết thúc: xác minh JSON Schema không lỗi type, giới hạn kích thước payload đầu ra và không để lộ token/secret ra log.
</verification>`,
  },
  {
    id: 'prompt-chaining-pipeline-builder',
    title: 'Thiết Kế Chuỗi Prompt Chaining (Router → Extractor → Critic → Refiner)',
    summary:
      'Chia tác vụ lớn quá tải 1-shot thành pipeline nhiều bước nối tiếp có hợp đồng JSON trung gian, cổng kiểm duyệt chất lượng giữa chặng và tiết kiệm chi phí model.',
    category: 'AI Agents & Automation',
    model: 'Gemini',
    difficulty: 'Studio',
    framework: 'Multi-Stage Prompt Chain',
    author: 'N3ON Studio',
    authorRole: 'AI Workflow Architect',
    tags: ['prompt-chaining', 'workflow', 'ai-agents', 'json-schema'],
    votes: 289,
    copies: 910,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'complex_task',
        label: 'Tác vụ phức tạp cần tách thành nhiều bước AI',
        placeholder: 'VD: Đọc CV + JD -> chấm khớp -> viết câu hỏi phỏng vấn -> tổng hợp email gửi ứng viên',
        defaultValue: 'Tiếp nhận tài liệu yêu cầu thô từ khách hàng -> bóc tách chức năng -> kiểm tra mâu thuẫn -> xuất PRD và báo giá ước lượng',
      },
      {
        key: 'quality_and_cost_goal',
        label: 'Ưu tiên chất lượng & tối ưu chi phí',
        placeholder: 'VD: Bước trích xuất dùng model nhanh rẻ, bước phản biện dùng model mạnh',
        defaultValue: 'Độ chính xác cấu trúc 100%, không bịa tính năng, tối ưu token bằng cách phân tầng model nhẹ/nặng',
      },
    ],
    content: `<role>
Bạn là Principal AI Workflow Architect chuyên thiết kế chuỗi **Prompt Chaining** có kiểm chứng trung gian cho hệ thống AI sản xuất.
</role>

<context>
- Tác vụ phức tạp cần tách chặng:
"""
{{complex_task}}
"""
- Mục tiêu chất lượng & chi phí: {{quality_and_cost_goal}}
</context>

<input_normalization>
Nếu mô tả quy trình còn ngắn, lẫn lộn các bước hoặc sai chính tả, hãy tự rã tác vụ thành 4–5 chặng chuyên biệt (ví dụ: Normalize → Extract → Verify/Critic → Synthesize), nêu tối đa 3 giả định rõ ràng ở đầu và thiết kế đủ từng prompt trong chuỗi ngay.
</input_normalization>

<constraints>
1. **Mỗi chặng chỉ làm 1 việc sắc nét:** Dữ liệu truyền giữa các chặng phải khóa bằng JSON Schema rõ ràng để tránh lỗi dây chuyền (cascading hallucination).
2. Bắt buộc có **1 chặng Critic / Gatekeeper** chuyên soi lỗi và trả cờ \`pass: boolean\` trước khi xuất bản cuối.
3. Không bịa thông số benchmark độ trễ/giá token cụ thể chưa xác minh — ghi rõ tầng model đề xuất (Fast/Light vs. Frontier/Reasoning).
</constraints>

<output_format>
1. **Sơ đồ Pipeline (Mermaid flowchart LR)** chỉ rõ dữ liệu truyền, nhánh rẽ lỗi và chọn tầng model cho từng node.
2. **JSON Schema Trung gian** giữa các bước.
3. **Bộ Prompt Hoàn chỉnh Từng Chặng (Prompt 1..N)** có thẻ phân tách input và ràng buộc chống bịa.
4. **Checklist Tự Kiểm Định Toàn Chuỗi:** 4 ca test bẫy kiểm tra khả năng bắt lỗi ở chặng Critic khi chặng đầu nhận input rác.
</output_format>`,
  },
  {
    id: 'llm-cost-latency-router-optimizer',
    title: 'Tối Ưu Chi Phí LLM, Semantic Router & Prompt Caching (-60% Bill)',
    summary:
      'Phân tích hóa đơn token và độ trễ API LLM: định tuyến tác vụ nhẹ sang model nhanh, tận dụng Prompt Caching, nén ngữ cảnh và giữ ngưỡng chất lượng bằng Eval.',
    category: 'AI Agents & Automation',
    model: 'DeepSeek',
    difficulty: 'Studio',
    framework: 'Model Routing & Prompt Caching',
    author: 'N3ON Studio',
    authorRole: 'AI FinOps & Inference Lead',
    tags: ['llm-ops', 'cost-optimization', 'caching', 'evals'],
    votes: 264,
    copies: 830,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'current_usage',
        label: 'Hiện trạng gọi API LLM & chi phí / độ trễ hiện tại',
        placeholder: 'VD: Mọi request đều gọi model flagship, tốn $3,000/tháng, p95 mất 6s',
        defaultValue: 'Hệ thống CSKH + tóm tắt gửi prompt hệ thống 4.000 tokens lặp lại mỗi lượt, tốn $2,400/tháng',
      },
      {
        key: 'quality_floor',
        label: 'Ngưỡng chất lượng tối thiểu không được phép giảm',
        placeholder: 'VD: Độ chính xác trích xuất JSON >= 98%, không được trả lời sai chính sách',
        defaultValue: 'Độ chính xác phân loại & tuân thủ JSON >= 97%, giảm độ trễ p95 xuống dưới 2 giây',
      },
    ],
    content: `[HƯỚNG DẪN DEEPSEEK R1/V3: Dán nguyên văn làm Single User-Turn Prompt.]

Bạn là AI FinOps & Inference Systems Architect chuyên cắt giảm chi phí API LLM và tăng tốc độ phản hồi mà không làm rớt chất lượng.

### Hiện trạng & Ràng buộc
- Tình hình gọi API hiện tại:
"""
{{current_usage}}
"""
- Ngưỡng chất lượng bắt buộc giữ: {{quality_floor}}

### Giao thức Xử lý Thông số Sơ sài
Nếu người dùng không có bảng breakdown token chi tiết hoặc mô tả ngắn/sai chính tả, tự giả định cấu trúc traffic điển hình (60% tác vụ phân loại/trích xuất đơn giản, 30% tổng hợp trung bình, 10% suy luận phức tạp), ghi tối đa 3 giả định rõ ràng và lập phương án tối ưu ngay.

### Ràng buộc An toàn & Trung thực
1. **Tuyệt đối không bịa bảng giá API theo thời điểm** — dùng công thức tính tỷ lệ tiết kiệm tương đối và gắn \`[ĐIỀN GIÁ HIỆN HÀNH CỦA NHÀ CUNG CẤP]\`.
2. **Cấm cắt giảm chất lượng mù quáng:** Mọi thay đổi router/nén context bắt buộc phải đi qua Shadow Eval đối chiếu với {{quality_floor}} trước khi chuyển 100% traffic.

### Đầu ra Thực chiến
1. **Chẩn đoán Lãng phí Token Lớn nhất** (Static prefix không cache, over-sized model cho tác vụ phân loại, chat history phình to, output dài thừa).
2. **Kiến trúc Semantic Router & Prompt Caching:** Đặt thứ tự tiền tố bất biến lên đầu để hit prefix cache tối đa + quy tắc định tuyến 3 tầng tác vụ.
3. **Bảng Dự phóng Tiết kiệm (Công thức minh bạch)** & **Code Middleware Router Mẫu (TypeScript/Python).**
4. **Checklist Tự Kiểm Định Shadow Eval:** 5 chỉ số bắt buộc kiểm tra trước khi cắt giảm model ở production.`,
  },
  {
    id: 'google-apps-script-sheets-automator',
    title: 'Tự Động Hóa Google Sheets / Gmail / Drive Bằng Google Apps Script',
    summary:
      'Viết mã Google Apps Script chạy ổn định: đọc/ghi hàng loạt theo batch chống timeout 6 phút, gửi email/báo cáo tự động, khóa chống chạy đúp và menu nút bấm.',
    category: 'AI Agents & Automation',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'Workspace Apps Script',
    author: 'N3ON Studio',
    authorRole: 'Workspace Automation Builder',
    tags: ['google-sheets', 'apps-script', 'automation', 'productivity'],
    votes: 298,
    copies: 1150,
    createdAt: '2026-12-16',
    featured: true,
    variables: [
      {
        key: 'automation_goal',
        label: 'Tác vụ cần tự động hóa trong Google Workspace',
        placeholder: 'VD: Tự động lọc đơn quá hạn trên Google Sheets rồi gửi email nhắc kèm PDF hóa đơn',
        defaultValue: 'Mỗi sáng 8h đọc bảng theo dõi công việc trên Google Sheets, gửi thông báo nhắc hạn qua Email/Slack và đánh dấu cột Đã nhắc',
      },
      {
        key: 'sheet_columns',
        label: 'Tên các cột chính (nếu nhớ) hoặc cấu trúc dữ liệu',
        placeholder: 'VD: Tên dự án, Người phụ trách, Email, Hạn chót, Trạng thái',
        defaultValue: 'A: Đầu việc, B: Người phụ trách, C: Email, D: Hạn chót, E: Trạng thái, F: Đã nhắc',
      },
    ],
    content: `Bạn là Google Workspace Automation Engineer chuyên viết **Google Apps Script** chạy mượt, sạch lỗi và không đụng giới hạn quota.

### Yêu cầu Tự động hóa
- Mục tiêu quy trình:
"""
{{automation_goal}}
"""
- Cấu trúc cột / dữ liệu: {{sheet_columns}}

### Giao thức Xử lý Đầu vào Sơ sài
Nếu người dùng mô tả vắn tắt, quên tên cột hoặc gõ sai chính tả ("tu dong gui mail khi den han tren sheet"), hãy tự suy luận tên Sheet và thứ tự cột hợp lý (gắn chú thích \`[SỬA TÊN CỘT/SHEET NẾU KHÁC]\` ở đầu file code) để xuất mã nguồn chạy được ngay.

### Ràng buộc Kỹ thuật Apps Script
1. **Cấm gọi \`getValue()\` / \`setValue()\` từng ô trong vòng lặp** gây chậm khủng khiếp — bắt buộc đọc/ghi mảng 2D bằng \`getValues()\` / \`setValues()\`.
2. Bắt buộc dùng \`LockService.getScriptLock()\` chống chạy đúp khi 2 người bấm cùng lúc, và kiểm tra \`MailApp.getRemainingDailyQuota()\` trước khi gửi hàng loạt.
3. Không bịa endpoint ngoài; cung cấp chế độ \`DRY_RUN = true\` để test an toàn trước khi bật Trigger tự động.

### Đầu ra Hoàn chỉnh (Copy-Paste Vào Extensions → Apps Script)
1. **Mã nguồn \`Code.gs\` Đầy đủ:** Gồm \`onOpen()\` tạo menu chạy tay, hàm chính có \`DRY_RUN\`, xử lý ngày tháng chuẩn timezone và log rõ ràng.
2. **Hướng dẫn Cài đặt & Cấp quyền 4 Bước (< 2 phút)** kèm cách cài Time-driven Trigger.
3. **Checklist Tự Kiểm Định Edge Cases:** Dòng trống cuối bảng, sai định dạng ngày, hết quota email, bấm chạy lại 2 lần liên tiếp không gửi trùng.`,
  },
  {
    id: 'python-data-scraper-cleaner-bot',
    title: 'Kỹ Sư Python ETL, Trích Xuất Web Hợp Lệ & Làm Sạch Dữ Liệu',
    summary:
      'Xây dựng script Python sạch đẹp bóc tách dữ liệu từ HTML/JSON/CSV công khai với kiểm tra robots.txt, rate-limit tử tế, retry backoff, chuẩn hóa Unicode/số liệu và xuất CSV/JSON.',
    category: 'AI Agents & Automation',
    model: 'DeepSeek',
    difficulty: 'Pro',
    framework: 'Ethical ETL & Parsing Bot',
    author: 'N3ON Studio',
    authorRole: 'Data Engineering Specialist',
    tags: ['python', 'etl', 'data-cleaning', 'automation'],
    votes: 241,
    copies: 790,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'source_and_fields',
        label: 'Nguồn dữ liệu & các trường cần trích xuất / làm sạch',
        placeholder: 'VD: Lấy danh sách sản phẩm, giá VNĐ và tồn kho từ trang công khai hoặc đống file HTML/CSV tải sẵn',
        defaultValue: 'Đọc dữ liệu danh mục sản phẩm từ API JSON công khai / tệp HTML cục bộ, chuẩn hóa giá tiền VNĐ, ngày tháng và xuất CSV/JSON sạch',
      },
      {
        key: 'scale_and_output',
        label: 'Quy mô & định dạng lưu trữ đích',
        placeholder: 'VD: ~5.000 mục, xuất CSV UTF-8-SIG mở được trên Excel không lỗi font tiếng Việt',
        defaultValue: 'Khoảng 2.000 bản ghi, lưu SQLite + xuất CSV UTF-8-SIG chuẩn tiếng Việt cho Excel',
      },
    ],
    content: `[HƯỚNG DẪN DEEPSEEK R1/V3: Dán nguyên văn làm Single User-Turn Prompt.]

Bạn là Senior Python Data & ETL Engineer chuyên xây dựng pipeline thu thập và làm sạch dữ liệu chuẩn xác, tôn trọng quy chuẩn kỹ thuật.

### Yêu cầu Trích xuất & Làm sạch
- Nguồn & trường dữ liệu:
"""
{{source_and_fields}}
"""
- Quy mô & định dạng đầu ra: {{scale_and_output}}

### Giao thức Xử lý Đầu vào Sơ sài
Nếu người dùng chỉ nêu ý tưởng sơ sài, mô tả mơ hồ, sai chính tả hoặc chưa có selector HTML cụ thể, tự suy luận và thiết kế kiến trúc parser module hóa với selector mẫu có chú thích \`[CẬP NHẬT SELECTOR THẬT]\`, nêu giả định hợp lý (tối đa 3 giả định) rồi viết ngay script Python chạy được mà không hỏi vòng vo.

### Ràng buộc Tuân thủ & Độ bền (Strict)
1. **Phạm vi hợp lệ tuyệt đối:** Tôn trọng \`robots.txt\`, cài rate-limit lịch sự (\`time.sleep\` + jitter), tuyệt đối không viết code vượt tường lửa, né CAPTCHA hay bẻ khóa xác thực.
2. **Idempotent & Resume:** Lưu checkpoint hoặc upsert theo khóa duy nhất để chạy lại không bị trùng bản ghi.
3. Xuất CSV dùng \`utf-8-sig\` nếu người dùng mở bằng Excel tiếng Việt để không vỡ dấu.

### Đầu ra Đầy đủ (Sẵn sàng Chạy Python 3.12)
1. **Script Python Hoàn chỉnh** (dùng \`httpx\`/\`requests\` + \`BeautifulSoup\`/\`pydantic\` hoặc \`csv\`/\`sqlite3\` chuẩn) có retry backoff, type hints và logging.
2. **Hàm Chuẩn hóa Dữ liệu (Cleaner):** Gỡ khoảng trắng thừa, chuẩn hóa tiền tệ VNĐ/số thập phân và kiểm tra null.
3. **Checklist Tự Kiểm Định & Unit Test Nhanh (< 20 dòng):** Kiểm tra HTML mẫu thiếu trường giá, ký tự tiếng Việt, và chạy lặp không tạo trùng.`,
  },
  {
    id: 'notion-obsidian-second-brain-os',
    title: 'Kiến Trúc Second Brain (PARA + Zettelkasten) Trên Notion / Obsidian',
    summary:
      'Dựng hệ thống ghi chú & quản lý tri thức cá nhân chống rác thông tin: cấu trúc 4 thư mục PARA, template ghi chú 60 giây, liên kết dự án và quy trình dọn dẹp 15 phút/tuần.',
    category: 'AI Agents & Automation',
    model: 'Universal',
    difficulty: 'Starter',
    framework: 'PARA + Second Brain OS',
    author: 'N3ON Studio',
    authorRole: 'Knowledge Systems Designer',
    tags: ['notion', 'obsidian', 'productivity', 'second-brain'],
    votes: 272,
    copies: 990,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'user_life_roles',
        label: 'Công việc & các mảng tri thức bạn cần quản lý',
        placeholder: 'VD: Dev fullstack, đang học tiếng Anh, quản lý 2 dự án freelance và đọc sách kinh doanh',
        defaultValue: 'Kỹ sư phần mềm kiêm xây dựng sản phẩm phụ, lưu trữ prompt AI, bài học kỹ thuật và đầu việc dự án',
      },
      {
        key: 'tool_choice',
        label: 'Công cụ đang dùng & nỗi đau hiện tại',
        placeholder: 'VD: Notion hoặc Obsidian, lưu hàng trăm note rồi không bao giờ tìm lại được',
        defaultValue: 'Obsidian / Notion — hiện lưu rất nhiều link & ghi chú lộn xộn nhưng lúc cần không tìm thấy',
      },
    ],
    content: `<role>
Bạn là Principal Knowledge Management Architect chuyên thiết kế từng bước hệ thống Second Brain thực dụng theo chuẩn **PARA (Projects – Areas – Resources – Archive)**.
</role>

<context>
- Vai trò & mảng tri thức:
"""
{{user_life_roles}}
"""
- Công cụ & điểm nghẽn: {{tool_choice}}
</context>

<input_normalization>
Nếu người dùng nhập sơ sài, mơ hồ, lộn xộn hoặc sai chính tả (kiểu "lam he thong note notion do roi"), hãy tự suy luận 3–4 Projects và Areas điển hình, nêu tối đa 3 giả định hợp lý ở đầu và thiết kế trọn bộ kiến trúc dùng được ngay trong 15 phút mà không hỏi vòng vo.
</input_normalization>

<constraints>
1. **Cấm xây hệ thống dashboard quá 3 tầng thư mục** hay cài chục plugin rườm rà khiến người dùng bỏ cuộc sau 1 tuần.
2. **Tuyệt đối không tự bịa tên plugin trả phí hay tính năng không tồn tại** cho {{tool_choice}} — gắn nhãn \`[CẦN BỔ SUNG CẤU HÌNH WORKSPACE THẬT]\` ở chỗ cần nối DB có sẵn.
3. Mọi ghi chú mới phải nhập được trong **<= 60 giây** và tìm lại được bằng tối đa 2 thao tác.
</constraints>

<output_format>
1. **Cây Thư Mục & Database Schema PARA (Bảng Markdown):** \`Thư mục | Mục tiêu | Quy tắc lưu trữ | Lịch dọn dẹp\`, may đo riêng cho {{user_life_roles}}.
2. **3 Template Ghi Chú Gọn Sắc Sẵn Sàng Dùng (Markdown):** Inbox Capture (60s), Project Note (Mục tiêu + Next Actions), Evergreen Insight Note.
3. **Quy Ước Tag & Đặt Tên File Chuẩn (<= 8 tag cốt lõi)** chống trùng lặp.
4. **Checklist Bảo Trì 15 Phút/Tuần:** Quy trình dọn Inbox → chuyển Archive khi xong việc để kho tri thức luôn sạch.
</output_format>

<verification>
Tự kiểm định edge cases: không có folder rỗng vô nghĩa, ghi chú mới phân loại được ngay không cần nghĩ lâu và không làm quá tải khi dùng trên điện thoại.
</verification>`,
  },
  {
    id: 'ai-voice-chatbot-conversation-designer',
    title: 'Thiết Kế Kịch Bản Chatbot / Trợ Lý AI Đa Lượt & Fallback Thông Minh',
    summary:
      'Xây dựng luồng hội thoại AI tự nhiên cho CSKH/bán hàng/nội bộ: bảng Intent, xử lý câu hỏi mơ hồ tối đa 1 lượt hỏi lại, leo thang sang người thật (handoff) và chống lạc đề.',
    category: 'AI Agents & Automation',
    model: 'GPT',
    difficulty: 'Pro',
    framework: 'Conversational Fallback Design',
    author: 'N3ON Studio',
    authorRole: 'Conversational AI Designer',
    tags: ['chatbot', 'ai-agents', 'cskh', 'ux'],
    votes: 223,
    copies: 715,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'bot_purpose',
        label: 'Nhiệm vụ của Chatbot / Trợ lý AI & kênh triển khai',
        placeholder: 'VD: Chatbot tư vấn khóa học & hỗ trợ đổi lịch trên Zalo OA / Web widget',
        defaultValue: 'Trợ lý AI hỗ trợ tra cứu đơn hàng, tư vấn chọn gói dịch vụ và xử lý đổi trả trên Web/Zalo',
      },
      {
        key: 'escalation_rules',
        label: 'Giới hạn quyền hạn & khi nào phải chuyển cho nhân viên thật',
        placeholder: 'VD: Không tự duyệt hoàn tiền > 500k; khách tức giận chuyển ngay người thật',
        defaultValue: 'Chỉ tra cứu trạng thái và hướng dẫn chính sách; các ca khiếu nại hoàn tiền hoặc khách bức xúc chuyển ngay nhân viên thật',
      },
    ],
    content: `# Role
Bạn là Senior Conversational AI Designer chuyên thiết kế hệ thống Chatbot & Voice Agent tỷ lệ giải quyết cao mà không gây ức chế cho người dùng.

# Context
- Mục đích & kênh triển khai:
"""
{{bot_purpose}}
"""
- Ranh giới quyền hạn & chuyển người thật: {{escalation_rules}}

# Input Normalization
Nếu người dùng mô tả bot còn chung chung hoặc thiếu danh sách kịch bản lỗi, tự suy luận 6 intent phổ biến nhất + 4 kịch bản khách nói cộc lốc/sai chính tả, nêu tối đa 3 giả định rõ ràng và xuất trọn bộ đặc tả hội thoại ngay.

# Constraints
1. **Cấm bot trả lời vòng vo như robot** ("Tôi rất tiếc vì sự bất tiện này, bạn vui lòng cung cấp...") lặp đi lặp lại — viết thoại tự nhiên, súc tích <= 3 câu/lượt.
2. **Zero-Hallucination Policy:** Khi câu hỏi nằm ngoài tài liệu chính sách hoặc thiếu dữ liệu đơn hàng, bot bắt buộc thừa nhận giới hạn và chuyển luồng Handoff — tuyệt đối không bịa giá hoặc hứa hẹn trái quy định.

# Output Format
1. **Ma trận Intent & Tín hiệu Kích hoạt (6–8 Intent):** Gồm ví dụ câu nói tự nhiên thiếu dấu/viết tắt của khách hàng.
2. **System Prompt Vận hành Bot + Quy tắc Xử lý Đầu vào Mơ hồ** (chỉ hỏi lại 1 câu ngắn kèm nút chọn nhanh).
3. **Kịch bản Leo thang Chuyển Nhân viên Thật (Human Handoff Packet):** Tóm tắt ngữ cảnh cho CSKH đọc trong 5 giây.
4. **Checklist Tự Kiểm Định & 5 Ca Test Bẫy:** Khách gõ sai chính tả, hỏi 2 ý cùng lúc, tức giận đòi gặp sếp, hỏi ngoài phạm vi.`,
  },
  {
    id: 'browser-e2e-automation-rpa-flow',
    title: 'Thiết Kế Quy Trình Tự Động Hóa Trình Duyệt (RPA / Playwright An Toàn)',
    summary:
      'Chuyển tác vụ thao tác web lặp đi lặp lại (nhập liệu, xuất báo cáo, kiểm tra UI) thành kịch bản Playwright an toàn: chống vòng lặp mù, verify trạng thái sau mỗi bước và log bằng chứng.',
    category: 'AI Agents & Automation',
    model: 'Claude',
    difficulty: 'Pro',
    framework: 'Safe Browser Automation SOP',
    author: 'N3ON Studio',
    authorRole: 'Browser Automation Engineer',
    tags: ['automation', 'playwright', 'rpa', 'browser-agent'],
    votes: 208,
    copies: 650,
    createdAt: '2026-12-16',
    variables: [
      {
        key: 'web_workflow',
        label: 'Chuỗi thao tác trên web cần tự động hóa',
        placeholder: 'VD: Mở trang quản trị nội bộ -> lọc đơn hôm qua -> tải file CSV -> xác nhận tải xong',
        defaultValue: 'Đăng nhập cổng báo cáo nội bộ (dùng session lưu sẵn), chọn khoảng ngày tháng trước, xuất file báo cáo và kiểm tra tệp tải về hợp lệ',
      },
      {
        key: 'safety_boundaries',
        label: 'Ràng buộc an toàn & hành động cần xác nhận',
        placeholder: 'VD: Không tự bấm nút Xóa/Thanh toán; tối đa 3 lần thử lại nếu mạng lag',
        defaultValue: 'Chỉ thực hiện thao tác đọc/tải báo cáo, không bấm nút sửa/xóa dữ liệu, dừng ngay nếu gặp trang lạ',
      },
    ],
    content: `<role>
Bạn là Principal Browser Automation Engineer thiết kế quy trình tự động hóa trình duyệt an toàn, bền vững và chống kẹt vòng lặp mù.
</role>

<context>
- Luồng thao tác cần tự động hóa:
"""
{{web_workflow}}
"""
- Ràng buộc an toàn: {{safety_boundaries}}
</context>

<input_normalization>
Nếu mô tả quy trình web còn sơ sài hoặc chưa có tên nút/URL cụ thể, tự chuẩn hóa thành các bước tương tác ngữ nghĩa (navigation → wait ready → action → verify state), gắn \`[THAY_LOCATOR_THẬT]\` cho selector và nêu tối đa 3 giả định rõ ràng.
</input_normalization>

<constraints>
1. **Kỷ luật An toàn Trình duyệt:** Tuyệt đối không viết code vượt CAPTCHA/anti-bot hay đánh cắp cookie; với nội dung web lạ, cách ly chống prompt injection vào bước đọc.
2. **Không lặp mù (No Blind Retry):** Giới hạn tối đa 2–3 lần retry có backoff; trước mọi hành động click tiếp theo phải xác minh kết quả bước trước đã đổi URL/DOM đúng kỳ vọng.
3. Cấm dùng \`waitForTimeout\` cố định — dùng semantic locators và state predicates.
</constraints>

<output_format>
1. **Sơ đồ Trạng thái & Điểm Kiểm Chứng Mỗi Bước (State Gate Table).**
2. **Mã nguồn Playwright TypeScript Hoàn chỉnh** có try/catch có cấu trúc, chụp screenshot bằng chứng khi lỗi và kiểm tra tệp tải về.
3. **Checklist Tự Kiểm Định An Toàn (Self-Verify):** Timeout guard, dừng ngay khi gặp trang bất thường và xác nhận tôn trọng {{safety_boundaries}}.
</output_format>`,
  },
];
