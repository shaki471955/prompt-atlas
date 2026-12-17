# PromptAtlas — Repository Status (`v4.0`)

## 1. Release Summary
- **Current Milestone:** `v4.0` — **100% Grade S Library (`680/680` Grade S, `A=0, B=0, C=0`)**, **Dây chuyền Sản xuất Asset Đa bước (`WorkflowPipelinesSection`)** với **8 Production Pipelines** (`Diablo IV / PoE 2 Hero 3D 0đ`, `Don't Starve Together 2.5D Ink`, `ARPG Skill VFX/Slash/SFX`, `Modular Dungeon + Trim Sheet`, `Stylized Hades/Anime 3D + Sprite Baker`, `Brand Identity/Wordmark/CMYK`, `Solo Indie Vertical Slice`, `Hybrid RAG + Multi-Agent CI/CD`), **AI Image & 3D Tool Adapter (`ComfyUI / Flux`, `Midjourney v6.1`, `Hunyuan3D / TRELLIS`)** tích hợp ngay trong `PlaygroundModal`, và **Lazy WebGL Loading** tách `three.js` (`466.64 kB`) khỏi bundle khởi đầu.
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

## 2. Quality Benchmark (`npm run benchmark -- --min-avg 97`)
- **Total Prompts:** `680`
- **Average Score:** `98.6 / 100` (`Median: 100 / 100`, `Min: 89`, `Max: 100`)
- **Grade Distribution:** **Grade S (`680`)** | Grade A (`0`) | Grade B (`0`) | Grade C (`0`)
- **Framework Coverage:** `100%`
- **Variable Parity (1:1):** `100%`
- **Messy Input Resilience:** `100%`
- **Self-Verify Coverage:** `100%`
- **v4.0 End-to-End Quality Gate:** All `47` legacy non-Grade-S prompts across `PROMPTS_PART_1..4`, plus all `14` domain packs built via `packBuilder.ts`, meet Grade S (`>= 89/100`) with full XML tags, messy-input normalization, negative constraints, and self-verification checklists while keeping mandatory Legal and Fitness disclaimers intact (`TC-SEED-04`).

## 3. Architecture, Pipelines & Tool Adapters (`v4.0`)
1. **Production Pipeline Builder (`src/data/workflows.ts`, `src/utils/workflowCompiler.ts`, `src/components/WorkflowPipelinesSection.tsx`):** Tab riêng **`Dây chuyền Asset (8)`** trong `DomainTabsBar.tsx`. Người dùng điền bối cảnh chung 1 lần duy nhất (`Shared Context`), đồng bộ live cả 5 bước liên hoàn, tích đánh dấu tiến độ từng bước (`X/5`), mở từng bước sang Playground giữ nguyên toàn bộ biến đã bind, chép 1 bước hoặc xuất trọn SOP Markdown (`.md`).
2. **Direct AI Image & 3D Output Adapter (`src/utils/aiToolAdapter.ts`, `src/components/PlaygroundModal.tsx`):** Bộ chuyển đổi **`Chat LLM (5 mô hình)` ↔ `Ảnh & 3D AI`** hỗ trợ trực tiếp **ComfyUI / Flux.1 Dev** (Positive + Negative + Steps/CFG/IP-Adapter), **Midjourney v6.1** (`/imagine prompt: ... --ar ... --v 6.1 --stylize ... --no ...`), và **Hunyuan3D / TRELLIS** (2D Seed nền `#808080` Unlit + Preset dọn lưới Blender) kèm 4 tỷ lệ (`1:1`, `16:9`, `4:5`, `3:2`).
3. **Lazy WebGL Splitting & Performance (`src/App.tsx`, `vite.config.ts`):** Lazy-load `ShaderBackdrop` qua `React.lazy` + `<Suspense>` tách sạch `ShaderBackdrop` (`8.01 kB`) và `three` (`466.64 kB` / `116.96 kB` gzip) khỏi entry bundle `index` (`346.18 kB` / `106.14 kB` gzip), 0 cảnh báo chunk `> 500 kB` và 0 circular chunk warning.

## 4. Verification Status
- **Vitest Suite:** `14` test files, `83` tests passing (`npm test`), bao gồm kiểm định chặt `100% Grade S` (`promptQuality.test.ts`), `8/8` Pipeline resolution (`workflowCompiler.test.ts`), và `ComfyUI/Midjourney/Hunyuan3D` adapter (`aiToolAdapter.test.ts`).
- **TypeScript & Vite Production Build:** Verified with `npx tsc -b --noEmit` and `GITHUB_ACTIONS=true npm run build` (`dist/index.html` using `/prompt-atlas/`, `20` bundled skills JSON + `21` archives).
