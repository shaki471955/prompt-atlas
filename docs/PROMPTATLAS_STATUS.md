# PromptAtlas — Repository Status (`v4.2`)

## 1. Release Summary
- **Current Milestone:** `v4.2` — **P0 (`Param Finder + 1-Click Presets + JSON Auto-Fill`) · P1 (`Global Game Project Style DNA Lock`) · P2 (`Asset Critic & Repair Loop`)** trên nền tảng `v4.1` **Dual-Track Cloud Asset Studio (2 Trường phái · DST · Diablo IV · PoE 2 · Zero Local AI GPU)** với **700/700 Grade S (`A=0, B=0, C=0`)** và **12 Dây chuyền Sản xuất 5 Bước**.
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

## 3. Non-Expert Production Empowerment (`v4.2` P0 + P1 + P2)
1. **P0 · Param Finder, Quick Presets & JSON Auto-Fill (`src/utils/paramFinder.ts`, `src/utils/jsonExtractor.ts`, `src/components/ParamFinderDrawer.tsx`):** Gắn ngay trong `PlaygroundModal` (cho toàn bộ 700 prompts) và khung `Bối cảnh Chung` của `WorkflowPipelinesSection` (`12` dây chuyền). Người chưa có kiến thức kỹ thuật chỉ cần chọn preset 1-click (`DST 2.5D Ink`, `Diablo IV Grimdark`, `PoE 2 Vaal Baroque`, `Indie Nhẹ 60fps`), chép **Prompt Tìm Params** (`1 phát ra JSON` hoặc `AI hỏi 3 câu A/B/C`), rồi dán kết quả AI vào ô `Auto-Fill` để điền tự động 100% biến số.
2. **P1 · Global Game Project Style DNA Lock (`src/utils/projectStyleDna.ts`, `src/components/ProjectStyleDnaBar.tsx`):** Thanh khóa toàn cục bền vững qua `localStorage` (`promptatlas_project_style_dna_v1`) với 3 bộ Kit sẵn (`DST Kit`, `Diablo IV Kit`, `PoE 2 Kit`) cùng công cụ rút trích Style DNA JSON từ ảnh tham chiếu. Tự động chèn `<project_style_dna>` vào LLM prompt, `resolvePipelineSteps`, Markdown SOP export, và đồng bộ vibe/palette sang `aiToolAdapter.ts` (`Blender Cloud (.py)` + 4 Web Plugins).
3. **P2 · Asset Critic & Repair Loop (`src/utils/assetCriticBuilder.ts`, tab thứ 3 trong `PlaygroundModal`):** Tab **`Sửa lỗi & Tinh chỉnh (Critic)`** chẩn đoán và xuất ngay prompt vá lỗi/script `.py`/shader cho 4 nhóm ca hỏng thực tế (`Ảnh 2D Web AI`, `Mesh 3D Meshy/Tripo/Hunyuan`, `Script Blender (.py) 4.2+ Colab`, `Engine Godot/Unity LookDev`), kèm chọn triệu chứng nhanh và ô dán log Traceback.
4. **Dual-Track Cloud Asset Studio & Performance (`src/App.tsx`, `vite.config.ts`):** `three` (`466.64 kB` / `116.96 kB` gzip) và `ShaderBackdrop` (`8.01 kB`) lazy-load tách rời `index` (`443.86 kB` / `136.10 kB` gzip); zero cảnh báo chunk `> 500 kB`.

## 4. Verification Status
- **Vitest Suite:** `17` test files, `94` tests passing (`npm test`), kiểm định `700/700 Grade S`, `47` subtopics, `17` presets, `12/12` Pipelines + Output Chaining + Style DNA, `5` Cloud/Script targets, `paramFinder` (presets + 2 modes + JSON parser), `projectStyleDna` (`DST/Diablo IV/PoE 2` + XML + extractor), `assetCriticBuilder` (4 defect categories), và `loadProjectStyleDna`.
- **TypeScript & Vite Production Build:** Verified with `npx tsc -b --noEmit` and `GITHUB_ACTIONS=true npm run build` (`dist/index.html` using `/prompt-atlas/`, `20` bundled skills JSON + `21` archives).
