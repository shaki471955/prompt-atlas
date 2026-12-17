# PromptAtlas — Repository Status (`v4.1`)

## 1. Release Summary
- **Current Milestone:** `v4.1` — **Dual-Track Cloud Asset Studio (2 Trường phái · DST · Diablo IV · PoE 2 · Zero Local AI GPU)** với **700/700 Grade S (`A=0, B=0, C=0`)**, **12 Dây chuyền Sản xuất 5 Bước (`WorkflowPipelinesSection`)** hỗ trợ lọc Trường phái + Vibe Game, lưu tiến độ `localStorage` (`promptatlas_pipeline_state_v1`) và **Output Chaining** (`<previous_step_output source_step="Bước N-1">`), **Playground Cloud & Script Adapter** 5 đích (`Blender Cloud (.py)`, `Leonardo.ai`, `Meshy / Tripo 3D`, `Midjourney`, `Hunyuan3D Space`) kèm tải file `.py` headless, và tích hợp trực tiếp Dây chuyền vào **`CommandPalette` (`Ctrl+K`)** & **`IntentStudioPanel`**.
- **Total Verified Curated Prompts:** `700` (`150` baseline `PROMPTS_PART_1..9` + `550` across `15` modular domain packs under `src/data/packs/`).
- **Category Coverage (`9` domains, ordered by `DOMAIN_TAB_ORDER`, all `>= 62`):**
  - `Graphics & 3D` (`Đồ họa & Thiết kế`): `88`
  - `Game & 3D Art` (`Asset Game, Art & Blender`): `165`
  - `Engineering` (`Kỹ thuật Phần mềm`): `67`
  - `Product & Business` (`Kinh doanh & Sản phẩm`): `66`
  - `Office & Slides` (`Văn phòng, Slide & Đời sống`): `64`
  - `Research & Data` (`Dữ liệu & Nghiên cứu`): `63`
  - `AI Agents & Automation` (`AI Agents & Tự động hóa`): `63`
  - `Writing & Content` (`Viết lách & Nội dung`): `62`
  - `Learning & Career` (`Học tập, Sự nghiệp & Sống khỏe`): `62`
- **Model Distribution (`5` targets, all `>= 132`):**
  - `Claude`: `153` · `Universal`: `141` · `Gemini`: `138` · `GPT`: `136` · `DeepSeek`: `132`
- **Taxonomy Coverage:** `9` Domain Tabs · `47` Subtopics (`11` thuộc `Game & 3D Art`, gồm `T.Phái 1 · Cloud & Code` và `T.Phái 2 · Plugin Web`) · `17` Quick Use-Case Presets.

## 2. Quality Benchmark (`npm run benchmark -- --min-avg 97`)
- **Total Prompts:** `700`
- **Average Score:** `98.6 / 100` (`Median: 100 / 100`, `Min: 89`, `Max: 100`)
- **Grade Distribution:** **Grade S (`700`)** | Grade A (`0`) | Grade B (`0`) | Grade C (`0`)
- **Framework Coverage:** `100%`
- **Variable Parity (1:1):** `100%`
- **Messy Input Resilience:** `100%`
- **Self-Verify Coverage:** `100%`

## 3. Dual-Track Cloud Architecture (`v4.1`)
1. **Zero-Local-AI Pack (`src/data/packs/gameCloudDualTrackPack.ts`):** `20` prompt mới (`10` Trường phái 1: Google Colab/Blender Cloud headless `bpy`, Python Pillow Atlas Batcher, `.gdshader`/HLSL, Pure SVG + `10` Trường phái 2: Leonardo.ai Web, Recraft V3, Meshy.ai Web, Tripo3D Web, Midjourney Web, Hunyuan3D HuggingFace Cloud Space, Ideogram, Mixamo Web, PolyHaven/AmbientCG CC0, Photopea Web, Blender MCP QC).
2. **12 Multi-Step Dual-Track Pipelines (`src/data/workflows.ts`, `src/utils/workflowCompiler.ts`, `src/utils/storageMigration.ts`, `src/components/WorkflowPipelinesSection.tsx`):** Gồm `6` dây chuyền trọng tâm cho **`DST`**, **`Diablo IV`**, **`PoE 2`** (mỗi vibe đủ cả Trường phái 1 & 2) và `6` dây chuyền studio; toàn bộ hỗ trợ bộ lọc Trường phái + Vibe Game, lưu bền trên `localStorage` (`STORAGE_KEYS.pipelineState`), và truyền kết quả từ Bước `N-1` vào `<previous_step_output source_step="Bước N-1">` của Bước `N`.
3. **Playground Cloud & Script Adapter (`src/utils/aiToolAdapter.ts`, `src/components/PlaygroundModal.tsx`):** Phân tách riêng vibe **`Diablo IV`**, **`PoE 2`** và **`DST`**; cung cấp tab **`Công cụ Cloud & Script (2 Trường phái)`** với `Blender Cloud (.py)` (kèm nút **`Tải script .py`** xuất script Blender 4.2+ chạy headless `--background`) và 4 plugin web ngoài.
4. **Universal Pipeline Discovery (`src/utils/commandPalette.ts`, `src/components/CommandPalette.tsx`, `src/components/IntentStudioPanel.tsx`):** Tìm và mở thẳng dây chuyền 5 bước từ `Ctrl+K` hoặc hộp định tuyến ngôn ngữ tự nhiên `IntentStudioPanel`.
5. **Lazy WebGL Splitting (`src/App.tsx`, `vite.config.ts`):** `three` (`466.64 kB` / `116.96 kB` gzip) và `ShaderBackdrop` (`8.01 kB`) được lazy-load; pack mới tách riêng tại `pack-game-cloud-dual` (`67.17 kB` / `24.82 kB` gzip); `index` entry (`394.99 kB` / `121.27 kB` gzip), 0 cảnh báo chunk `> 500 kB`.

## 4. Verification Status
- **Vitest Suite:** `14` test files, `86` tests passing (`npm test`), kiểm định `700/700 Grade S`, `47` subtopics, `17` presets, `12/12` Pipelines + Output Chaining, `5` Cloud/Script targets, `CommandPalette` pipeline search, và `loadPipelineState`.
- **TypeScript & Vite Production Build:** Verified with `npx tsc -b --noEmit` and `GITHUB_ACTIONS=true npm run build` (`dist/index.html` using `/prompt-atlas/`, `20` bundled skills JSON + `21` archives).
