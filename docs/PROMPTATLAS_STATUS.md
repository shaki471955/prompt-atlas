# PromptAtlas — Persistent Development & Quality Status Ledger

> **Current Version:** `v2.0 — Batch 1 (Master Prompt Engine & Verifiable Benchmark)`
> **Updated:** `2026-12-15` (Branch: `feat/v2-master-prompt-engine-batch-1`)
> **Workspace Operating Basis:** Inline mission brief + `GEMINI.md` rules *(Note: No external attached Master Prompt file was present in `/home/antigravity/upload` or the repository at Batch 1 start).*

---

## 1. Verified Benchmark: Batch 0 Baseline vs. Batch 1 (Apples-to-Apples)

Both snapshots are evaluated with the deterministic 8-dimension rubric in `src/utils/promptQuality.ts` (`node scripts/benchmark-prompts.mjs`).

| Metric | Batch 0 (`main` · 74 prompts) | Batch 1 (`v2.0` · 86 prompts) | Delta |
|---|---:|---:|---:|
| **Total Prompts** | 74 | **86** | +12 Studio Master Prompts |
| **Average Score** | 54.4 / 100 | **77.7 / 100** | **+23.3 pts** |
| **Median Score** | 55.0 / 100 | **85.0 / 100** | **+30.0 pts** |
| **Min / Max Score** | 26 / 80 | **47 / 100** | +21 min / +20 max |
| **Grade `S` (>= 88)** | 0 | **39** | +39 |
| **Grade `A` (75–87)** | 1 | **10** | +9 |
| **Grade `B` (60–74)** | 23 | **18** | -5 |
| **Grade `C` (< 60)** | 50 | **19** | -31 |
| **Framework Metadata** | 59.5% | **100.0%** | +40.5% |
| **1:1 Variable Parity** | 98.6% *(1 leak)* | **100.0%** *(0 leaks)* | +1.4% |
| **Messy-Input Resilience** | 0.0% | **47.7%** | +47.7% |
| **Self-Verification Gate** | 12.2% | **46.5%** | +34.3% |

### 8-Dimension Rubric Breakdown

| Dimension | Max | Batch 0 Avg | Batch 1 Avg | Notes |
|---|---:|---:|---:|---|
| `role` (Vai trò & Chuyên môn) | 12 | 11.3 (94%) | **11.9 (99%)** | Senior role + domain alignment |
| `structure` (Cấu trúc & Input Delimiter) | 14 | 9.9 (71%) | **11.9 (85%)** | XML / Markdown headers + triple-quote isolation |
| `variables` (Biến số & Parity 1:1) | 14 | 13.7 (98%) | **13.8 (99%)** | Fixed `anthropic-xml-metaprompt` leak (`{{ten_bien}}`) |
| `messy_resilience` (Chống đầu vào sơ sài/sai chính tả) | 14 | 0.3 (2%) | **6.9 (49%)** | 100% in Parts 1, 2, 5 + 6 upgraded Part 3 prompts |
| `constraints` (Ràng buộc & Chống bịa đặt) | 14 | 3.3 (24%) | **8.3 (59%)** | Negative constraints + `[CẦN BỔ SUNG]` / `null` guards |
| `methodology` (Phương pháp & Framework) | 10 | 7.1 (71%) | **9.7 (97%)** | Explicit `framework` metadata on all 86 prompts |
| `output_contract` (Hợp đồng đầu ra dùng ngay) | 12 | 5.7 (48%) | **8.8 (73%)** | Concrete schemas, Markdown tables, checklists, code |
| `verification` (Cổng tự kiểm định) | 10 | 3.2 (32%) | **6.4 (64%)** | Self-audit, edge-case checks, rubrics |

---

## 2. Batch 1 Deliverables (Completed & Verified)

1. **8-Dimension Quality Evaluator & CLI Gate** (`src/utils/promptQuality.ts`, `scripts/benchmark-prompts.mjs`):
   - Deterministic 100-point rubric (`S >= 88`, `A >= 75`, `B >= 60`, `C < 60`).
   - CI/local command: `npm run benchmark -- --min-avg 74` (enforces 100% variable parity + score threshold).
2. **Natural-Language & Typo-Resilient Intent Router** (`src/utils/intentMatcher.ts`, `src/utils/commandPalette.ts`):
   - Vietnamese diacritic folding (`đ/Đ -> d`, NFD combining mark stripping) + Damerau-Levenshtein adjacent transposition typo tolerance (`phnog -> phong`, `refctor -> refactor`, `terrafom -> terraform`, `maketing -> marketing`).
   - 19 bilingual domain intent clusters mapping rough natural requests to methods & top matching prompts.
   - Enhanced `CommandPalette` (`Ctrl+K` / `Cmd+K`) with diacritic-free and typo-resilient search without breaking non-match precision.
3. **Multi-Model Prompt Adapter & Messy-Input Compiler** (`src/utils/modelAdapter.ts`):
   - **Universal**: Clean portable Markdown + optional messy-input normalization & self-check footer.
   - **Claude**: Anthropic XML contract framing (`<prompt_contract>`, `<task_specification>`, `<verification_gate>`).
   - **Gemini**: Grounded Studio Markdown headers + explicit evidence vs. assumption separation.
   - **GPT**: `# Execution Contract (GPT)` + `# Input Normalization & Assumptions` + `# Verification Gate`.
   - **DeepSeek**: Single User-Turn zero-shot direct prompt per DeepSeek-R1/V3 guidelines (no separate System prompt split).
4. **Prompt Library Expansion & Upgrades (`86` total prompts, `v5` lossless storage migration)**:
   - **Part 5 (`src/data/promptsPart5.ts`)**: 12 new Studio Master Prompts (all scoring **92–100/100 Grade S**), led by `universal-messy-intent-compiler`, `universal-prompt-upgrade-doctor`, `ai-eval-redteam-defense-harness`, `codebase-legacy-takeover-map`, `e2e-test-strategy-playwright`, `zero-downtime-db-migration`, `universal-decision-matrix-engine`, `ecommerce-cro-checkout-auditor`, `multi-doc-synthesis-truth-map`, `messy-notes-to-pro-spec`, `crisis-comms-incident-shield`, and `adaptive-diagnostic-skill-tutor`.
   - **Upgraded Parts 1 & 2 (`30` prompts)**: 100% scored **82–100/100** (all Grade S/A); fixed `anthropic-xml-metaprompt` variable leak.
   - **Hand-Upgraded 6 weakest Part 3 prompts**: `threejs-webgpu-3d-showcase`, `pas-storybrand-landing-page`, `chain-of-density-distiller`, `quarterly-okr-alignment`, `academic-peer-review-critic`, `xyz-impact-cv-rewriter`.
   - **Lossless Storage Migration (`src/utils/storageMigration.ts`)**: Bumped to `promptatlas_prompts_v5` preserving all `custom-*` prompts from `v4 > v3 > v2 > v1`.
5. **Interactive Studio UI & Bundle Optimization**:
   - `IntentStudioPanel` (`src/components/IntentStudioPanel.tsx`): Live messy-input compiler, 4 1-click rough sample chips, model selector, top 3 matched templates, live Master Prompt preview, and pre-filled Playground launch.
   - `PlaygroundModal` (`src/components/PlaygroundModal.tsx`): Multi-Model Adapter Bar, Messy-Input Guard toggle, and expandable 8-dimension Quality Scorecard.
   - `PromptCard` & `ComposeModal`: Grade pills (`S·95`, `A·84`) and live Quality Audit meter while drafting custom prompts.
   - `vite.config.ts`: Split `react-vendor`, `prompts-data`, `jszip`, `three`, `motion`, `lucide` chunks — **zero >500 kB chunk warnings**.
6. **Automated Verification**:
   - `npm test`: **11 test files, 65 tests passed** (Vitest).
   - `npm run benchmark -- --min-avg 74`: **Passed** (`avg=77.7/100`, `100%` parity, `100%` framework).
   - `GITHUB_ACTIONS=true npm run build`: **Passed** (`tsc -b` + `vite build`, 20 skills JSON, 21 ZIPs, `/prompt-atlas/` base).

---

## 3. Gap Analysis & Roadmap for Upcoming Batches

### Batch 2 — Complete Library Grade A/S Elevation & Workflow Chains (Highest Priority)
- **Upgrade Remaining 19 Grade C + 18 Grade B Prompts (Parts 3 & 4)** via domain-authentic hand-crafted edits (no boilerplate):
  - *Lowest 19 Grade C backlog (`47–59/100`):* `social-thread-viral-hook` (47), `b2b-sales-objection-playbook` (47), `edu-ielts-language-coach` (47), `career-star-system-interview-mentor` (47), `design-token-architecture-sync` (48), `council-of-experts-debate` (48), `creative-video-hook-script-engine` (51), `docker-cicd-hardening` (53), `gtm-30day-launch-warroom` (53), `b2b-discovery-call-decoder` (53), `hr-jd-interview-scorecard` (53), `creative-storyboard-audio-director` (53), `amazon-6pager-narrative` (54), `omnichannel-paid-media-brief` (56), `tot-architecture-decision` (57), `excel-financial-model-auditor` (59), `ops-sop-onboarding-306090` (59), `secops-defensive-incident-playbook` (59), `productivity-energy-weekly-os` (59).
  - *Target after Batch 2:* `0` Grade C prompts, `avg >= 90/100`, `Messy-Input Guard >= 95%`, `Self-Verify >= 90%`.
- **Multi-Step Prompt Chains (Workflow Packs):** Link sequential prompts (e.g., `Product Discovery -> PRD 8 Module -> API Contract -> E2E Playwright -> Incident Runbook`) with variable pass-through.

### Batch 3 — Live Empirical LLM Eval Runner & Adversarial Messy-Input Suite
- Add an optional BYOK / local CLI eval harness running representative prompts + messy/typo/contradictory inputs against live models (Gemini, Claude, GPT, DeepSeek) to verify output format compliance and zero-hallucination behavior empirically.

### Batch 4 — Interactive Prompt Diff, A/B Compare & Skill-to-Prompt Cross-Linking
- Side-by-side raw vs. model-adapted diff view in `PlaygroundModal`.
- Cross-link each of the 20 `.agents/skills/` bundles in `SkillsVaultSection` directly to matching PromptAtlas Master Prompts.
