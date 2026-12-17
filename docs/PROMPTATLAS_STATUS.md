# PromptAtlas — Repository Status (`v4.3`)

## 1. Release Summary
- **Current Milestone:** `v4.3` — **Full-Game Asset Production Studio (`Asset Bible & Multi-Project Studio` · `1-Click Google Colab .ipynb Packager` · `Pipeline ↔ Tool Adapter ↔ Critic Deep-Link & Full Project Kit v2`)** trên nền tảng `v4.2` (`P0 Param Finder` · `P1 Style DNA Lock` · `P2 Critic & Repair Loop`) với **700/700 Grade S (`A=0, B=0, C=0`)**, **58 Starter Game Assets** (`18` DST · `20` Diablo IV · `20` PoE 2) và **12 Dây chuyền Sản xuất 5 Bước**.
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
- **Taxonomy Coverage:** `9` Domain Tabs + `Asset Bible` + `Dây chuyền Asset` + `SkillHub Việt Hóa` · `47` Subtopics · `17` Quick Use-Case Presets.

## 2. Quality Benchmark (`npm run benchmark -- --min-avg 97`)
- **Total Prompts:** `700`
- **Average Score:** `98.6 / 100` (`Median: 100 / 100`, `Min: 89`, `Max: 100`)
- **Grade Distribution:** **Grade S (`700`)** | Grade A (`0`) | Grade B (`0`) | Grade C (`0`)
- **Framework Coverage:** `100%`
- **Variable Parity (1:1):** `100%`
- **Messy Input Resilience:** `100%`
- **Self-Verify Coverage:** `100%`

## 3. Full-Game Asset Production Stack (`v4.3`)
1. **Asset Bible & Multi-Project Workspace (`src/data/assetBibleTemplates.ts`, `src/utils/assetBible.ts`, `src/components/AssetBibleSection.tsx`, `src/components/ProjectStyleDnaBar.tsx`):** Tab riêng `Asset Bible` quản lý đa dự án lưu qua `promptatlas_game_projects_v1` (tự động migrate Style DNA từ `v4.2`), nạp sẵn **58 Starter Assets** liên kết 100% tới `SEED_PROMPTS` và `PRODUCTION_PIPELINES` có thật, tích hợp **AI Asset Bible Generator** (`jsonExtractor.ts` array parser), bộ lọc nhóm/trường phái/trạng thái, xuất Markdown GDD và mở thẳng sang Playground / Công cụ Colab / Dây chuyền 5 Bước / Critic.
2. **1-Click Google Colab `.ipynb` Packager (`src/utils/colabNotebookBuilder.ts`, `PlaygroundModal.tsx`, `AssetBibleSection.tsx`):** Tạo notebook `nbformat 4.5` chạy trên Google Colab Free không cần GPU local — tự cài Blender `4.2.3` LTS headless, chạy `%%writefile` generator script, xuất `.glb` kèm **bảng ảnh kiểm lỗi 4 góc `turntable_qa.png`** + `qa_report.json` (hoặc Batch hàng loạt kèm `batch_qa_report.csv`) nén `.zip` tải về máy.
3. **Nối mạch Pipeline ↔ Tool Adapter ↔ Critic & Full Project Kit (`WorkflowPipelinesSection.tsx`, `src/utils/projectKitTransfer.ts`, `TransferModal.tsx`):** Từng bước trong `12` dây chuyền có nút **`Công cụ / Colab`** và **`Lỗi? Sửa Critic`** deep-link thẳng đúng tab và prefill `PlaygroundModal`; `TransferModal` hỗ trợ sao lưu/khôi phục **`Full Project Kit (v4.3)`** (`schemaVersion: 2`) chứa toàn bộ `projects`, `Style DNA`, `Asset Bibles`, `pipelineState`, và `customPrompts`.
4. **Performance & Chunk Splitting (`App.tsx`, `vite.config.ts`):** Lazy-load `AssetBibleSection` (`19.68 kB`) cùng tách chunk `asset-bible-data` (`41.23 kB`) và `colab-builder` (`15.60 kB`); toàn bộ bundle đều `< 500 kB` (`three` `466.64 kB`, `index` `471.29 kB`), zero cảnh báo Vite.

## 4. Verification Status
- **Vitest Suite:** `20` test files, `102` tests passing (`npm test`) — kiểm định `700/700 Grade S`, `47` subtopics, `17` presets, `12/12` Pipelines, `58/58` Starter Assets ↔ `SEED_PROMPTS` / `PRODUCTION_PIPELINES`, `colabNotebookBuilder` (single & batch `.ipynb`), `projectKitTransfer` (round-trip & safety), `loadGameProjectsWorkspace` (`TC-MIG-10`), `paramFinder`, `projectStyleDna`, và `assetCriticBuilder`.
- **TypeScript & Vite Production Build:** Verified with `npx tsc -b --noEmit` (`0` errors) and `GITHUB_ACTIONS=true npm run build` (`2103` modules transformed in `10.44s`, `dist/index.html` `3.19 kB` using `/prompt-atlas/`, `20` bundled skills JSON + `21` archives).
