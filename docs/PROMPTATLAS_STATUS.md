# PromptAtlas — Repository Status (`v4.5`)

## 1. Release Summary
- **Current Milestone:** `v4.5` — **Unified 4-Tab Playground Studio (`1. Tìm Params` · `2. Prompt Chính` · `3. Công cụ / Colab` · `4. Sửa lỗi`) · Auto-Handoff & Missing-Key Recovery · `StudioErrorBoundary` · Live `MotionConfig` & ARIA Dialogs · Headless Blender Colab `CYCLES` CPU Fix** trên nền tảng `v4.4` (`Param Interviewer v2` · `Compiled Input Linter` · `Deterministic Build`) và `v4.3` (`Asset Bible Studio` · `1-Click Colab .ipynb` · `Full Project Kit v2`) với **700/700 Grade S (`A=0, B=0, C=0`)**, **58 Starter Game Assets** (`18` DST · `20` Diablo IV · `20` PoE 2) và **12 Dây chuyền Sản xuất 5 Bước**.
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

## 3. Unified Playground & Audit Hardening (`v4.5`)
1. **Unified 4-Tab Playground & Single Entry Point (`src/components/PlaygroundModal.tsx`, `src/components/playground/*.tsx`, `PromptCard.tsx`, `AssetBibleSection.tsx`, `App.tsx`):**
   - Gộp 2 cửa vào thành 1 nút **`Playground`** duy nhất trên thẻ prompt và **`Mở Studio`** trên Asset Bible (tự mở thẳng Tab `1. Tìm Params` khi asset ở trạng thái `todo`).
   - Tách `PlaygroundModal` thành 4 tab con sạch sẽ: `ParamFinderTab.tsx`, `LlmOutputTab.tsx`, `AiToolOutputTab.tsx`, `CriticOutputTab.tsx`.
   - Bổ sung **Auto-Handoff (`Áp dụng & sang Prompt chính`)**, pill khóa phạm vi biến tại chỗ, và **Missing-Key Recovery** (`buildMissingParamsFollowupPrompt` trong `src/utils/paramFinder.ts`) khi JSON AI trả về thiếu biến.
2. **Error Resilience, Accessibility & Motion (`src/components/ui/StudioErrorBoundary.tsx`, `App.tsx`, `index.css`, `ComposeModal.tsx`, `SkillsVaultSection.tsx`, `Navbar.tsx`):**
   - Bọc `StudioErrorBoundary` quanh lazy `ShaderBackdrop` (kèm CSS radial fallback) và lazy `AssetBibleSection`.
   - Thêm live `matchMedia` listener + Framer Motion `<MotionConfig>` + CSS `@media (prefers-reduced-motion: reduce)`.
   - Bổ sung `role="dialog"` / `aria-modal="true"` cho `ComposeModal` và modal chi tiết Skill, cùng `aria-label` / `aria-pressed` cho nút giảm chuyển động ở `Navbar`.
3. **Colab Headless QA Fix (`src/utils/colabNotebookBuilder.ts`):** Ép `CYCLES` CPU (`samples = 16`, `use_denoising = False`) trong `run_qa_turntable.py` thay vì `BLENDER_EEVEE_NEXT` (dễ lỗi thiếu display/EGL trên Colab CPU miễn phí) và loại bỏ biến thừa `direction`.

## 4. Verification Status
- **Vitest Suite:** `21` test files, `112` tests passing (`npm test`) — bổ sung test cho `buildMissingParamsFollowupPrompt`, kiểm định `CYCLES` CPU trong `colabNotebookBuilder.test.ts`, và chuẩn hóa tên `TC-SEED-02` / `TC-SEED-03` trong `seedPrompts.test.ts`.
- **TypeScript & Vite Production Build:** Verified with `tsc -b` (`0` errors) and `GITHUB_ACTIONS=true npm run build` (`2109` modules transformed in `7.89s`, `dist/index.html` `3.38 kB` using `/prompt-atlas/`, `index` chunk `443.88 kB` / `131.77 kB` gzip, `three` `466.64 kB`, zero chunk warnings, `20` bundled skills JSON + `21` archives, working tree clean on repeat build).
