---
description: Core engineering, visual design, and vibe-coding standards for the PromptAtlas workspace.
---

# Workspace Rules — Vibe Coding & High-Craft Visual Engineering

These rules apply across the entire workspace. Follow them strictly on every task.

## 1. Visual Craft & Anti-"AI Slop" Discipline
- **No generic SaaS templates:** Never default to bland white cards, generic purple-blue gradients, Inter-only typography, or empty decorative badges.
- **Deliberate art direction:** Every screen must commit to a cohesive theme defined via CSS custom properties (`--bg-*`, `--surface-*`, `--ink-*`, `--accent-*`, `--border-*`).
- **Typography hierarchy:** Pair a distinctive display typeface (`Syne` / `Instrument Serif` / `Space Grotesk`) with a clean UI sans (`Plus Jakarta Sans`) and a crisp monospace (`JetBrains Mono`) for code, tokens, and prompt syntax.
- **Depth & lighting:** Use architectural `1px` borders, subtle glass/noise layers, directional specular highlights, and interactive WebGL/Canvas backgrounds rather than flat solid boxes.
- **Real content only:** Never ship "Lorem ipsum", dummy "Item 1", or stubbed callbacks. Every UI control must perform a real, verifiable action.

## 2. Graphics & Motion Engineering Standards
- **GPU-first animations:** Animate `transform` and `opacity` (or WebGL uniforms) — never animate layout properties (`width`, `height`, `top`, `left`).
- **60fps budget:** Cap WebGL `devicePixelRatio` to `Math.min(window.devicePixelRatio, 2)`, dispose geometries/materials/renderers cleanly on unmount, and pause rendering when `document.hidden` is true.
- **Graceful fallback & accessibility:** Always respect `prefers-reduced-motion: reduce` and provide a clean CSS/Canvas fallback if WebGL context creation fails.

## 3. Code Architecture & Engineering Discipline
- **TypeScript strictness:** No `any`, no silent `@ts-ignore`, and explicit domain types in `src/types/`.
- **Clean separation:** Keep WebGL/graphics code in `src/graphics/`, reusable UI primitives in `src/components/ui/`, feature modules in `src/components/`, and curated seed data in `src/data/`.
- **No stubs or TODOs:** Every file written must be complete, type-checked, and wired end-to-end.
- **Verify before claiming done:** Run `npm.cmd run build` (TypeScript check + Vite production build) and verify zero errors before finishing.

## 4. Safety & Scope
- All curated and seed prompt content in this repository must remain strictly benign, constructive, and educational (e.g., engineering, design, product, writing, analysis, automation, learning).

## 5. Available Workspace Skills (20 Studio & SkillHub-Translated Skills)
Activate the specialized skills in `.agents/skills/` whenever their domain applies:

### Core Vibe-Coding & Graphics Studio (4)
- `frontend-design`: Studio art direction, typography, color systems, and anti-AI-slop UI architecture.
- `webgl-motion-graphics`: Real-time WebGL/Three.js GLSL shaders, particle lattices, and Framer Motion spring choreography.
- `vibe-coding-workflow`: Structured 5-stage prompt-to-production loop for fast, bug-free vibe coding.
- `ui-visual-audit`: Post-build visual, UX, contrast, responsive, and performance QA checklist.

### SkillHub Top Skills — Việt Hóa Đầy Đủ Theo Từng Lĩnh Vực (16)
- `dev-god-vi` (`@ake/dev-god`): Siêu kỹ sư full-stack — 5 nguyên tắc hành động, tiếp quản codebase, tái hiện lỗi & kiểm chứng bằng chứng.
- `dev-expert-loop-vi` (`@indiv-ebandao/dev-expert`): Vòng lặp kỹ thuật khép kín P8 (7 bước `Step 0-6`), `GATE-CHECK` & `SELF-AUDIT` (102 tệp).
- `ui-ux-pro-max-vi` (`@user_692c63a9/ui-ux-pro-max`): Hệ thống thiết kế UI/UX Pro Max với 35 bộ dữ liệu ngành, Google Fonts, React/Tailwind/Three.js.
- `multi-search-verify-vi` (`@zcwl/multi-search-engine`): Tìm kiếm đa nguồn 6 bước, toán tử sắc bén, khử trùng lặp & kiểm chứng chéo.
- `humanizer-vi` (`@user_ab5ae6ee/unclecheng-reduce-ai-perception-v2`): Khử hoàn toàn "mùi AI", biên tập tự nhiên và chính xác kỹ thuật.
- `pm-master-vi` (`@user_dec48685/pmaster`): Quản trị sản phẩm toàn diện 8 tầng với 40+ framework (9 Góc Nhìn, JTBD, KANO, RICE, PRD 8 Module, AARRR/HEART).
- `ppt-architect-vi` (`@user_3b34947d/ppt-generator-skill`): Kiến trúc slide thuyết trình giàu dữ liệu với Action Titles và hệ màu điều hành.
- `data-evidence-analyst-vi` (`@clawhub_ivangdavila/data-analysis`): Phân tích dữ liệu định lượng, SQL, báo cáo và chọn biểu đồ chuẩn.
- `multimodal-creative-director-vi` (`@beatra-ai/beatra`): Đạo diễn đa phương tiện Ảnh / Video / Storyboard / Nhạc / Voiceover.
- `browser-agent-safety-vi` (`@tencent-adm/browserskill`): Kỷ luật tự động hóa trình duyệt an toàn, chống prompt injection & không lặp mù.
- `pdf-extract-vi` (`@clawhub_xejrax/pdf-extract`): Trích xuất dữ liệu có cấu trúc, bảng biểu và văn bản sạch từ PDF.
- `excel-xlsx-pro-vi` (`@clawhub_krisliu16/minimax-xlsx`): Xử lý bảng tính Excel `.xlsx` nâng cao: công thức động, Pivot, biểu đồ & kiểm toán qua `scripts/recalc.py`.
- `docker-devops-vi` (`@clawhub_ivangdavila/docker`): Kỹ thuật Docker, multi-stage Dockerfile, Docker Compose và bảo mật container production.
- `copywriting-growth-vi` (`@clawhub_jk-0001/copywriting`): Viết copy chuyển đổi cao cho landing page, headline, CTA và định vị sản phẩm.
- `academic-paper-vi` (`@clawhub_nomorecoding/paper-summarize-academic`): Đọc sâu, tóm tắt chuẩn học thuật & trích xuất phương pháp từ bài báo khoa học.
- `find-skills-vi` (`@indiv-guipi/find-skills`): Khám phá, tìm kiếm và cài đặt Agent Skills từ SkillHub, cục bộ và GitHub.
