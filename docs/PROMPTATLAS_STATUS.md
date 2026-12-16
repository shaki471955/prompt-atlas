# PromptAtlas — Repository Status (`v3.1`)

## 1. Release Summary
- **Current Milestone:** `v3.1` — Toàn diện UX khám phá, phân tầng danh mục song ngữ + chuyên đề con (`35` sub-topics, `8` use-case presets), bộ lọc đa chiều trực quan (`FilterWorkbench`, `StudioSelect`), tìm kiếm tiếng Việt không dấu, xem Lưới/Danh sách (`Grid`/`List`) và thao tác chọn hàng loạt (`BulkSelectionBar`) trên nền `510` prompt chuẩn hóa từ `v3.0`.
- **Total Verified Curated Prompts:** `510` (`150` baseline `PROMPTS_PART_1..9` + `360` modular packs under `src/data/packs/`).
- **Category Coverage (`8` domains, all `>= 60`):**
  - `Engineering` (`Kỹ thuật Phần mềm`): `67`
  - `Product & Business` (`Kinh doanh & Sản phẩm`): `66`
  - `Office & Slides` (`Văn phòng, Slide & Đời sống`): `64`
  - `Graphics & 3D` (`Đồ họa, UI & 3D`): `63`
  - `Research & Data` (`Dữ liệu & Nghiên cứu`): `63`
  - `AI Agents & Automation` (`AI Agents & Tự động hóa`): `63`
  - `Writing & Content` (`Viết lách & Nội dung`): `62`
  - `Learning & Career` (`Học tập, Sự nghiệp & Sống khỏe`): `62`
- **Model Distribution (`5` targets, all `>= 95`):**
  - `Claude`: `113` · `GPT`: `102` · `Universal`: `99` · `Gemini`: `98` · `DeepSeek`: `98`

## 2. Quality Benchmark (`npm run benchmark -- --min-avg 92`)
- **Total Prompts:** `510`
- **Average Score:** `93.1 / 100` (Median: `97 / 100`, Min: `47`, Max: `100`)
- **Grade Distribution:** Grade S (`463`), Grade A (`10`), Grade B (`18`), Grade C (`19`)
- **Framework Coverage:** `100%`
- **Variable Parity (1:1):** `100%`
- **Messy Input Resilience:** `83.1%`
- **Self-Verify Coverage:** `91%`
- **v3.0 Pack Quality Gate:** All `360` modular domain pack templates score `>= 90` (Grade S).

## 3. Architecture, UX & Discovery Upgrades (`v3.1`)
1. **Semantic Taxonomy & Drilldown (`src/utils/promptTaxonomy.ts`):** Nhóm toàn bộ `510` prompt (`0` mẫu mồ côi) vào **`35` chuyên đề con (`>= 5` mẫu/chuyên đề)** thuộc 8 danh mục tiếng Việt (`CATEGORY_META`) cùng **`8` Quick Use-Case Presets** (`Shopee / TikTok`, `Slide & Báo cáo Sếp`, `Content & Video`, `Lập trình & Debug`, `AI Agent & RAG`, `SQL & BI`, `Phỏng vấn & CV`, `Công văn & Đời sống`).
2. **4-Tier FilterWorkbench & Custom Select (`src/components/FilterWorkbench.tsx`, `StudioSelect.tsx`):**
   - Tìm kiếm tiếng Việt không dấu dùng `WeakMap` cache (`src/utils/promptFilters.ts`) khớp tiêu đề, tóm tắt, nội dung, danh mục Việt/Anh và chuyên đề con.
   - Dropdown `StudioSelect` đa chọn cho **Model** (`Universal`, `Gemini`, `Claude`, `GPT`, `DeepSeek`), **Độ khó** (`Starter`, `Pro`, `Studio`), bộ lọc nhanh **Grade S (90+)**, **Nổi bật**, **Đã lưu** và **5 chế độ sắp xếp** (`trending`, `quality`, `copies`, `votes`, `newest`).
   - **Tag theo ngữ cảnh + Tag Explorer Popover:** Tự động tính chéo (`computeFacetCounts`) top tags theo lĩnh vực/chuyên đề đang chọn, hỗ trợ chuyển **`AND` / `OR`**, tìm kiếm toàn bộ tag khả dụng, quản lý Collection nội tuyến và chip gỡ từng bộ lọc / Đặt lại tất cả.
3. **Multi-Select, Grid/List & Compact Fold (`PromptCard.tsx`, `BulkSelectionBar.tsx`, `IntentStudioPanel.tsx`):**
   - Chuyển nhanh **Lưới ↔ Danh sách**, chọn nhiều prompt hoặc chọn cả trang để **Lưu tất cả**, **Gán/Tạo Collection**, **Xuất JSON**, **Sao chép Markdown**, hỗ trợ phím `Escape`.
   - Rút gọn `HeroStage` & thu gọn `IntentStudioPanel` về thanh nhập nhanh 1 dòng khi rảnh (tự mở rộng ngay khi gõ hoặc bấm mẫu thô), loại bỏ `/favicon.ico` 404 bằng `public/favicon.svg`.

## 4. Verification Status
- **Vitest Suite:** `12` test files, `76` tests passing (`npm test`).
- **TypeScript & Vite Production Build:** Verified with `npx tsc -b --noEmit` and `GITHUB_ACTIONS=true npm run build` (`dist/index.html` using `/prompt-atlas/`, `20` bundled skills JSON + `21` archives, zero chunks `> 500 kB`).

