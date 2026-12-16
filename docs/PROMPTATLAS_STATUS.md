# PromptAtlas — Repository Status (`v3.2`)

## 1. Release Summary
- **Current Milestone:** `v3.2` — Mở rộng thêm **+90 prompt Grade S** chuyên sâu cho **Game Dev** (`Game Design`, `Unity C#`, `Unreal Engine 5`, `Godot 4`, `Netcode`, `AI/Procgen`), **Thiết kế Đồ họa** (`Logo Grid`, `Brand Identity`, `Wordmark Việt`, `In ấn CMYK/Pantone`, `Packaging`, `POSM`), **Game Assets 2D/3D** (`PBR`, `Substance Painter/Designer`, `Pixel Art`, `Spine/Live2D`, `Tilemap`, `UI Atlas`), **Concept Art & Illustration**, và **Blender 3D** (`Sub-D`, `Retopology`, `UV/UDIM`, `Baking`, `Sculpt`, `Rigify`, `ARKit Shape Keys`, `Python bpy`, `NPR/Grease Pencil`, `Cycles/EEVEE Next`) trên nền hệ thống khám phá đa tầng từ `v3.1`.
- **Total Verified Curated Prompts:** `600` (`150` baseline `PROMPTS_PART_1..9` + `450` across `11` modular domain packs under `src/data/packs/`).
- **Category Coverage (`9` domains, all `>= 60`):**
  - `Graphics & 3D` (`Thiết kế Đồ họa, UI & 3D`): `88`
  - `Engineering` (`Kỹ thuật Phần mềm`): `67`
  - `Product & Business` (`Kinh doanh & Sản phẩm`): `66`
  - `Game & 3D Art` (`Game, Art & Blender`): `65`
  - `Office & Slides` (`Văn phòng, Slide & Đời sống`): `64`
  - `Research & Data` (`Dữ liệu & Nghiên cứu`): `63`
  - `AI Agents & Automation` (`AI Agents & Tự động hóa`): `63`
  - `Writing & Content` (`Viết lách & Nội dung`): `62`
  - `Learning & Career` (`Học tập, Sự nghiệp & Sống khỏe`): `62`
- **Model Distribution (`5` targets, all `>= 115`):**
  - `Claude`: `131` · `GPT`: `120` · `Universal`: `117` · `Gemini`: `116` · `DeepSeek`: `116`

## 2. Quality Benchmark (`npm run benchmark -- --min-avg 92`)
- **Total Prompts:** `600`
- **Average Score:** `93.2 / 100` (Median: `95 / 100`, Min: `47`, Max: `100`)
- **Grade Distribution:** Grade S (`553`), Grade A (`10`), Grade B (`18`), Grade C (`19`)
- **Framework Coverage:** `100%`
- **Variable Parity (1:1):** `100%`
- **Messy Input Resilience:** `85.7%`
- **Self-Verify Coverage:** `92.3%`
- **v3.2 Pack Quality Gate:** All `450` modular domain pack templates across `11` packs score `>= 90` (Grade S).

## 3. Architecture, UX & Discovery Upgrades (`v3.1` → `v3.2`)
1. **Semantic Taxonomy & Drilldown (`src/utils/promptTaxonomy.ts`, `intentMatcher.ts`):** Nhóm toàn bộ `600` prompt (`0` mẫu mồ côi) vào **`41` chuyên đề con (`>= 5` mẫu/chuyên đề)** thuộc `9` danh mục tiếng Việt (`CATEGORY_META`) cùng **`11` Quick Use-Case Presets** (bổ sung `Game Design, Unity, UE5 & Godot`, `Blender 3D, Retopo, UV & Game Assets`, `Thiết kế Đồ họa, Logo, In ấn & Key Art`) và `5` cụm `INTENT_LEXICON` mới cho Game/Blender/Assets/Concept Art/Graphic Design.
2. **4-Tier FilterWorkbench & Custom Select (`src/components/FilterWorkbench.tsx`, `StudioSelect.tsx`):**
   - Tìm kiếm tiếng Việt không dấu dùng `WeakMap` cache (`src/utils/promptFilters.ts`) khớp tiêu đề, tóm tắt, nội dung, danh mục Việt/Anh và chuyên đề con.
   - Dropdown `StudioSelect` đa chọn cho **Model** (`Universal`, `Gemini`, `Claude`, `GPT`, `DeepSeek`), **Độ khó** (`Starter`, `Pro`, `Studio`), bộ lọc nhanh **Grade S (90+)**, **Nổi bật**, **Đã lưu** và **5 chế độ sắp xếp** (`trending`, `quality`, `copies`, `votes`, `newest`).
   - **Tag theo ngữ cảnh + Tag Explorer Popover:** Tự động tính chéo (`computeFacetCounts`) top tags theo lĩnh vực/chuyên đề đang chọn, hỗ trợ chuyển **`AND` / `OR`**, tìm kiếm toàn bộ tag khả dụng, quản lý Collection nội tuyến và chip gỡ từng bộ lọc / Đặt lại tất cả.
3. **Multi-Select, Grid/List & Compact Fold (`PromptCard.tsx`, `BulkSelectionBar.tsx`, `IntentStudioPanel.tsx`):**
   - Chuyển nhanh **Lưới ↔ Danh sách**, chọn nhiều prompt hoặc chọn cả trang để **Lưu tất cả**, **Gán/Tạo Collection**, **Xuất JSON**, **Sao chép Markdown**, hỗ trợ phím `Escape`.
   - Chia gói chunk Vite riêng cho `pack-game-dev`, `pack-art-blender`, `pack-graphic-design` bảo đảm bundle gọn nhẹ dưới ngưỡng cảnh báo.

## 4. Verification Status
- **Vitest Suite:** `12` test files, `78` tests passing (`npm test`).
- **TypeScript & Vite Production Build:** Verified with `npx tsc -b --noEmit` and `GITHUB_ACTIONS=true npm run build` (`dist/index.html` using `/prompt-atlas/`, `20` bundled skills JSON + `21` archives, zero chunks `> 500 kB`).

