# PromptAtlas — Repository Status (`v3.3`)

## 1. Release Summary
- **Current Milestone:** `v3.3` — Kiến trúc **Tab riêng cho từng lĩnh vực (`DomainTabsBar`)** sắp xếp ưu tiên từ **`Đồ họa & Thiết kế` → `Asset Game, Art & Blender`** và mở rộng thêm **+80 prompt Grade S (`100/100`)** chuyên sâu về **Asset Game bằng AI + Công cụ Free** (`Hunyuan3D 2.0/2.1`, `TRELLIS.2`, `ComfyUI/Flux + IP-Adapter`, `Blender`, `Krita`, `Material Maker`, `Mixamo`, `Cascadeur Free`, `LibreSprite/Pixelorama`, `Godot Skeleton2D`, `Audacity/Vital`), **Đa phong cách / Vibe** (`Diablo IV / Path of Exile 2`, `Don't Starve Together (DST) 2.5D`, `Hades`, `Darkest Dungeon`, `Hollow Knight`, `Elden Ring/Soulsborne`, `Genshin/Ghibli`, `HD-2D`, `PS1 Retro`, `Vampire Survivors`, `Cyberpunk`, `Cozy Game`), **Skill VFX**, **Combat Animation** và **Character Production**.
- **Total Verified Curated Prompts:** `680` (`150` baseline `PROMPTS_PART_1..9` + `530` across `14` modular domain packs under `src/data/packs/`).
- **Category Coverage (`9` domains, ordered by `DOMAIN_TAB_ORDER`, all `>= 60`):**
  - `Graphics & 3D` (`Đồ họa & Thiết kế`): `88`
  - `Game & 3D Art` (`Asset Game, Art & Blender`): `145`
  - `Engineering` (`Kỹ thuật Phần mềm`): `67`
  - `Product & Business` (`Kinh doanh & Sản phẩm`): `66`
  - `Writing & Content` (`Viết lách & Nội dung`): `62`
  - `Research & Data` (`Dữ liệu & Nghiên cứu`): `63`
  - `AI Agents & Automation` (`AI Agents & Tự động hóa`): `63`
  - `Office & Slides` (`Văn phòng, Slide & Đời sống`): `64`
  - `Learning & Career` (`Học tập, Sự nghiệp & Sống khỏe`): `62`
- **Model Distribution (`5` targets, all `>= 132`):**
  - `Claude`: `147` · `GPT`: `136` · `Universal`: `133` · `Gemini`: `132` · `DeepSeek`: `132`

## 2. Quality Benchmark (`npm run benchmark -- --min-avg 92`)
- **Total Prompts:** `680`
- **Average Score:** `94.0 / 100` (`avg=94/100`, Median: `97 / 100`, Min: `47`, Max: `100`)
- **Grade Distribution:** Grade S (`633`), Grade A (`10`), Grade B (`18`), Grade C (`19`)
- **Framework Coverage:** `100%`
- **Variable Parity (1:1):** `100%`
- **Messy Input Resilience:** `87.4%`
- **Self-Verify Coverage:** `93.2%`
- **v3.3 Pack Quality Gate:** All `530` modular domain pack templates across `14` packs score `>= 90` (Grade S), and all `80` new `v3.3` prompts score `100 / 100`.

## 3. Architecture, UX & Discovery Upgrades (`v3.1` → `v3.3`)
1. **Per-Domain Workspace Tabs (`src/components/DomainTabsBar.tsx`, `FilterWorkbench.tsx`, `DOMAIN_TAB_ORDER`):** Tách mỗi lĩnh vực thành một Tab không gian làm việc độc lập kèm biểu tượng và bộ đếm trực tiếp (mở đầu bằng `Đồ họa & Thiết kế` → `Asset Game, Art & Blender`), kết hợp thanh **Active Domain Studio** và dải **Chuyên đề con** ngay phía dưới.
2. **Semantic Taxonomy & Drilldown (`src/utils/promptTaxonomy.ts`, `intentMatcher.ts`):** Nhóm toàn bộ `680` prompt (`0` mẫu mồ côi) vào **`45` chuyên đề con (`>= 5` mẫu/chuyên đề)** — trong đó `Asset Game, Art & Blender` sở hữu **`9` chuyên đề chuyên sâu** (`AI + Công cụ Free`, `Diablo IV / PoE 2`, `DST / Hades / Indie`, `Skill VFX & Animation`, `Game Design & GDD`, `Unity / UE5 / Godot`, `Blender 3D & bpy`, `Game Assets & PBR`, `Concept Art & Key Art`) cùng **`15` Quick Use-Case Presets** (đưa 7 preset sáng tạo/đồ họa/asset game lên đầu) và `3` cụm `INTENT_LEXICON` mới.
3. **4-Tier FilterWorkbench, Multi-Select & Production Bundle (`vite.config.ts`):**
   - Tìm kiếm tiếng Việt không dấu dùng `WeakMap` cache, `StudioSelect` đa chọn Model/Độ khó, bộ lọc **Grade S (90+)**, **Nổi bật**, **Đã lưu**, Tag Explorer `AND`/`OR`, chế độ **Lưới ↔ Danh sách** và **BulkSelectionBar**.
   - Chia riêng chunk Vite cho `pack-game-ai-free`, `pack-game-vibes`, `pack-game-vfx-anim` giữ toàn bộ chunk dưới ngưỡng `500 kB`.

## 4. Verification Status
- **Vitest Suite:** `12` test files, `79` tests passing (`npm test`).
- **TypeScript & Vite Production Build:** Verified with `npx tsc -b --noEmit` and `GITHUB_ACTIONS=true npm run build` (`dist/index.html` using `/prompt-atlas/`, `20` bundled skills JSON + `21` archives, zero chunks `> 500 kB`).
