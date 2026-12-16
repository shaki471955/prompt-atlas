# PromptAtlas — Persistent Development & Quality Status Ledger

> **Current Version:** `v2.1 — Batch 2 (150-Prompt Multi-Domain Expansion & Real-World Intent Routing)`
> **Updated:** `2026-12-16` (Branch: `feat/v2.1-expand-150-prompts-batch-2`)
> **Workspace Operating Basis:** Inline mission brief + `GEMINI.md` rules *(Note: No external attached Master Prompt file was present in `/home/antigravity/upload` or the repository).*

---

## 1. Verified Benchmark: Batch 0 Baseline vs. Batch 1 (`v2.0`) vs. Batch 2 (`v2.1`)

All snapshots are evaluated with the deterministic 8-dimension rubric in `src/utils/promptQuality.ts` (`node scripts/benchmark-prompts.mjs`).

| Metric | Batch 0 (`main` · 74 prompts) | Batch 1 (`v2.0` · 86 prompts) | Batch 2 (`v2.1` · 150 prompts) | Batch 2 vs. Batch 1 |
|---|---:|---:|---:|---:|
| **Total Prompts** | 74 | 86 | **150** | **+64 Grade-S prompts** |
| **Average Score** | 54.4 / 100 | 77.7 / 100 | **85.7 / 100** | **+8.0 pts** |
| **Median Score** | 55.0 / 100 | 85.0 / 100 | **93.0 / 100** | **+8.0 pts** |
| **Min / Max Score** | 26 / 80 | 47 / 100 | **47 / 100** | `64/64` new prompts `90–100` (avg `96.38`) |
| **Grade `S` (>= 88)** | 0 | 39 | **103** | **+64 (68.7% of library)** |
| **Grade `A` (75–87)** | 1 | 10 | **10** | — |
| **Grade `B` (60–74)** | 23 | 18 | **18** | — |
| **Grade `C` (< 60)** | 50 | 19 | **19** | Legacy Parts 3–4 backlog (see Sec. 3) |
| **Framework Metadata** | 59.5% | 100.0% | **100.0%** | Preserved at 100% |
| **1:1 Variable Parity** | 98.6% *(1 leak)* | 100.0% | **100.0%** *(0 leaks)* | Exact first-appearance order on Parts 4–9 |
| **Messy-Input Resilience** | 0.0% | 47.7% | **68.0%** | **+20.3%** |
| **Self-Verification Gate** | 12.2% | 46.5% | **69.3%** | **+22.8%** |

### 8-Dimension Rubric Breakdown

| Dimension | Max | Batch 0 Avg | Batch 1 Avg | Batch 2 Avg | Notes |
|---|---:|---:|---:|---:|---|
| `role` (Vai trò & Chuyên môn) | 12 | 11.3 (94%) | 11.9 (99%) | **11.9 (99%)** | Senior role + domain alignment |
| `structure` (Cấu trúc & Input Delimiter) | 14 | 9.9 (71%) | 11.9 (85%) | **12.7 (91%)** | XML headers + triple-quote isolation |
| `variables` (Biến số & Parity 1:1) | 14 | 13.7 (98%) | 13.8 (99%) | **13.9 (99%)** | 100% strict 1:1 parity on all 150 prompts |
| `messy_resilience` (Chống đầu vào sơ sài/sai chính tả) | 14 | 0.3 (2%) | 6.9 (49%) | **9.5 (68%)** | 100% in Parts 1, 2, 5, 6–9 |
| `constraints` (Ràng buộc & Chống bịa đặt) | 14 | 3.3 (24%) | 8.3 (59%) | **10.3 (74%)** | Negative constraints + `[CẦN BỔ SUNG]` / safety disclaimers |
| `methodology` (Phương pháp & Framework) | 10 | 7.1 (71%) | 9.7 (97%) | **9.5 (95%)** | Explicit `framework` metadata on all 150 prompts |
| `output_contract` (Hợp đồng đầu ra dùng ngay) | 12 | 5.7 (48%) | 8.8 (73%) | **10.0 (83%)** | Concrete schemas, Markdown tables, checklists, code |
| `verification` (Cổng tự kiểm định) | 10 | 3.2 (32%) | 6.4 (64%) | **7.9 (79%)** | Self-audit, edge-case checks, rubrics |

### Batch 2 Library Coverage (`150` Total Prompts)
- **By Category (`>= 17` each):** Engineering (`22`), Product & Business (`21`), Office & Slides (`19`), Graphics & 3D (`18`), Research & Data (`18`), AI Agents & Automation (`18`), Writing & Content (`17`), Learning & Career (`17`).
- **By Target Model (`>= 26` each):** Claude (`41`), GPT (`30`), Universal (`27`), DeepSeek (`26`), Gemini (`26`).

---

## 2. Deliverables History

### Batch 2 (`v2.1` — Completed & Verified)
1. **64 New Grade-S Prompt Templates (`src/data/promptsPart6..9.ts`)**:
   - **Part 6 (`16` — Engineering + AI Agents & Automation):** Core Web Vitals doctor, Staff PR code reviewer, React Native/Flutter arch, Node.js memory leak profiler, GraphQL/tRPC realtime, Regex/Cron/Shell smith, Big-O DSA optimizer, MV3 Chrome Extension/CLI, MCP server contract, Prompt chaining, LLM cost/latency router, Google Apps Script automator, Python scraper cleaner, Notion/Obsidian PARA Second Brain, AI Voice/Chatbot designer, Browser E2E RPA flow.
   - **Part 7 (`16` — Graphics & 3D + Writing & Content):** Brand visual identity, Figma component library, SVG icon craft, Data dashboard UX, Mobile onboarding flow, E-commerce product photo pack, CSS Bento editorial grid, WCAG 2.2 AA remediator, Value-first Cold Email/DM sequence, B2B Case Study storyteller, Newsletter curator, Diátaxis README/docs, Podcast/Webinar host, VN–EN transcreation editor, Zero-hype press release, Keynote storytelling.
   - **Part 8 (`16` — Product & Business + Research & Data):** Mom Test startup validator, Lean Canvas + Unit Economics, Anti-scope-creep Freelance proposal, RICE+Kano roadmap, VC fundraising Q&A, Local SME F&B/Retail launch plan, Partnership/Affiliate deal structurer, VoC feedback miner, Frequentist A/B test designer, Python Pandas EDA script, Excel/Google Sheets dynamic formula wizard, Bias-free survey designer, Cohort churn radar, TAM/SAM/SOM estimator, Analytical SQL window/funnel patterns, Systematic benchmark comparison matrix.
   - **Part 9 (`16` — Office & Slides + Learning & Career):** BLUF Executive weekly status report, PMI RAID log, SBI performance review, Difficult workplace conversation script, 1-page Project Charter + RACI, Procurement RFP scorecard, Design Sprint workshop agenda, Clustered Travel/Event logistics planner, Salary Offer negotiation coach, 90-day Career pivot bridge, LinkedIn & ATS cover letter optimizer, Book/Course to 7-day action playbook, Spaced repetition exam study plan, First-principles Math/Physics coach, Sustainable Fitness & Nutrition habit planner *(with explicit non-medical reference disclaimers)*, Steelman critical thinking coach.
   - **Quality Verification:** Every prompt in Parts 6–9 achieves **Grade S (`90–100/100`, avg `96.38/100`)** with strict first-appearance `{{variable}}` ordering.
2. **Expanded Natural-Language Intent Routing (`src/utils/intentMatcher.ts`)**:
   - Added 8 Batch 2 bilingual domain clusters covering CWV/PR/Regex, MCP/Apps Script/Second Brain, Brand/Figma/WCAG, Cold Outreach/VN-EN Translation/Docs, Startup/Freelance/VoC, Excel Formulas/Pandas/A-B Test/TAM-SAM-SOM, Weekly Report/Travel Planner, and Salary Negotiation/Exam Prep/Fitness/Steelman.
3. **Lossless `v6` Storage Migration & UI Hardening**:
   - `src/utils/storageMigration.ts`: Bumped to `promptatlas_prompts_v6` migrating custom user prompts cleanly across `v5 > v4 > v3 > v2 > v1`.
   - `src/components/PlaygroundModal.tsx`: Added `role="dialog"`, `aria-modal="true"`, and descriptive `aria-label`.
   - `vite.config.ts`: Split prompt bundles into `prompts-core` (`promptsPart1..4`) and `prompts-extended` (`promptsPart5..9` + `seedPrompts`) keeping all chunks `< 500 kB`.
4. **Automated Verification (`v2.1`)**:
   - `npm test`: **11 test files, 66 tests passed** (Vitest).
   - `npm run benchmark -- --min-avg 84`: **Passed** (`avg=85.7/100`, `100%` parity, `100%` framework).

### Batch 1 (`v2.0` — Merged to `main`)
1. **8-Dimension Quality Evaluator & CLI Gate** (`src/utils/promptQuality.ts`, `scripts/benchmark-prompts.mjs`).
2. **Natural-Language & Typo-Resilient Intent Router** (`src/utils/intentMatcher.ts`, `src/utils/commandPalette.ts`).
3. **Multi-Model Prompt Adapter** (`src/utils/modelAdapter.ts` for Universal, Claude, Gemini, GPT, DeepSeek).
4. **Part 5 Studio Master Prompts (`12` prompts), Upgraded Parts 1–2 (`30` prompts), & 6 Part 3 Upgrades**.
5. **Interactive Studio UI**: `IntentStudioPanel`, `PlaygroundModal` scorecard/adapter, `PromptCard` & `ComposeModal` Grade pills.

---

## 3. Remaining Backlog & Roadmap

### Batch 3 — Upgrade Legacy 19 Grade C + 18 Grade B Prompts (Parts 3 & 4)
- Elevate the remaining 37 older prompts from Parts 3 & 4 (`47–74/100`) to `>= 85` via domain-authentic messy-input handling, `[CẦN BỔ SUNG]` / anti-hallucination constraints, and `<verification>` gates.
  - *Lowest 19 Grade C backlog (`47–59/100`):* `social-thread-viral-hook` (47), `b2b-sales-objection-playbook` (47), `edu-ielts-language-coach` (47), `career-star-system-interview-mentor` (47), `design-token-architecture-sync` (48), `council-of-experts-debate` (48), `creative-video-hook-script-engine` (51), `docker-cicd-hardening` (53), `gtm-30day-launch-warroom` (53), `b2b-discovery-call-decoder` (53), `hr-jd-interview-scorecard` (53), `creative-storyboard-audio-director` (53), `amazon-6pager-narrative` (54), `omnichannel-paid-media-brief` (56), `tot-architecture-decision` (57), `excel-financial-model-auditor` (59), `ops-sop-onboarding-306090` (59), `secops-defensive-incident-playbook` (59), `productivity-energy-weekly-os` (59).
  - *Target after Batch 3:* `0` Grade C prompts, library `avg >= 93/100`, `Messy-Input Guard >= 95%`, `Self-Verify >= 95%`.
- **Multi-Step Prompt Chains (Workflow Packs):** Link sequential prompts with variable pass-through (`Product Discovery -> PRD -> API Contract -> E2E Playwright -> Incident Runbook`).

### Batch 4 — Live Empirical LLM Eval Harness & Skill-to-Prompt Cross-Linking
- Optional BYOK/CLI eval harness running representative prompts + messy/typo/contradictory inputs against Gemini, Claude, GPT, and DeepSeek.
- Side-by-side raw vs. model-adapted diff view in `PlaygroundModal` and direct links from the 20 `.agents/skills/` bundles in `SkillsVaultSection`.
