# PromptAtlas — Repository Status (`v4.4`)

## 1. Release Summary
- **Current Milestone:** `v4.4` — **Param Interviewer v2 (`Clarify-All-Assumptions` + `1-Chat All-in-One`) · Smart Auto-Fill v2 (Clipboard, Diff Preview, Field Lock, Undo, Param Snapshots) · Compiled Input Linter & Style DNA Conflict Guard · Deterministic Build & CI Gate** trên nền tảng `v4.3` (`Asset Bible Studio` · `1-Click Colab .ipynb` · `Full Project Kit v2`) với **700/700 Grade S (`A=0, B=0, C=0`)**, **58 Starter Game Assets** (`18` DST · `20` Diablo IV · `20` PoE 2) và **12 Dây chuyền Sản xuất 5 Bước**.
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

## 3. Param Discovery v2, Linting & Studio Stack (`v4.4`)
1. **Param Discovery & Clarify-All-Assumptions Engine (`src/utils/paramFinder.ts`, `src/components/ParamFinderDrawer.tsx`):**
   - Hỗ trợ **9 hồ sơ chuyên gia theo từng `PromptCategory`** (`DOMAIN_COACH_PROFILES`) thay vì hardcode ngữ cảnh game.
   - Rút trích `<constraints>` và `<output_format>` của prompt chính (`extractPromptContextExcerpt`) + tôn trọng các biến đã khóa (`<locked_params_do_not_change>`).
   - 3 chế độ chính trên UI: **`Hỏi chốt giả định → JSON`** (`clarify-interview`, mặc định), **`1-Chat: Hỏi xong chạy luôn`** (`all-in-one`), và **`1 phát ra JSON`** (`quick-json`).
   - Hỗ trợ **Dán từ Clipboard**, **Diff Preview** (`computeParamDiff`), **Hoàn tác (Undo)**, **Khóa từng biến (`Lock`)**, và lưu **Param Snapshots** (`promptatlas_param_snapshots_v1`, tối đa `60` bộ) trong `src/utils/storageMigration.ts`.
2. **Compiled Input Linter & Style DNA Conflict Guard (`src/utils/promptInputLinter.ts`, `PlaygroundModal.tsx`):** Chấm điểm sẵn sàng (`0–100`) theo 4 nhóm: biến trống (`empty-param`), còn nguyên giá trị mẫu mặc định (`unchanged-default`), biến chính quá mỏng `< 12` ký tự (`thin-input`), và xung đột với `ProjectStyleDna` (`style-dna-conflict` cho vibe, engine, Zero Local GPU).
3. **1-Click Discovery Entry Points (`PromptCard.tsx`, `AssetBibleSection.tsx`, `App.tsx`):** Nút **`Hỏi Params`** ngay trên từng thẻ prompt và **`Hỏi Params (AI)`** trên từng item Asset Bible (tự nạp sẵn tên, brief, budget và target engine).
4. **Build Hygiene, Chunk Splitting & CI Gate (`scripts/sync-skills-bundle.mjs`, `vite.config.ts`, `package.json`, `.github/workflows/ci-deploy.yml`):**
   - Cố định ZIP entry timestamp (`FIXED_ZIP_DATE`) và chỉ ghi `src/data/skillsIndex.json` khi dữ liệu thay đổi — giữ working tree sạch 100% sau mỗi lần build.
   - Tách thêm chunk `workflows-data` (`50.62 kB`) và `skills-data` (`32.15 kB`), giảm `index` từ `471.29 kB` xuống `419.10 kB` (`gzip: 124.84 kB`); mọi chunk đều `< 500 kB`.
   - Khai báo tường minh `esbuild` trong `devDependencies` (`package.json` `v4.4.0`) và chạy `npm run benchmark -- --min-avg 97` trong CI.

## 4. Verification Status
- **Vitest Suite:** `21` test files, `111` tests passing (`npm test`) — bổ sung test cho `clarify-interview`, `all-in-one`, `computeParamDiff`, `lintCompiledPromptInputs`, và `TC-MIG-11` (`loadParamSnapshots` / `saveParamSnapshots`).
- **TypeScript & Vite Production Build:** Verified with `tsc -b` (`0` errors) and `GITHUB_ACTIONS=true npm run build` (`2104` modules transformed in `8.64s`, `dist/index.html` `3.38 kB` using `/prompt-atlas/`, `20` bundled skills JSON + `21` archives, working tree clean on repeat build).
