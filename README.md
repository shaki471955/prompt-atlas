# PromptAtlas

A verifiable multi-domain, multi-task, multi-model **Master Prompt & Prompt Template Studio** built with React 19, TypeScript, Tailwind CSS v4, Framer Motion, and real-time Three.js WebGL2 GLSL shaders.

PromptAtlas enables users to express needs in raw, unstructured, diacritic-free, or typo-ridden natural language—automatically normalizing intent, selecting an evidence-backed framework, and compiling an immediately usable prompt tailored for **Universal**, **Gemini**, **Claude**, **GPT**, or **DeepSeek**.

## Key Capabilities (v2.0)

- **86 Curated Prompts across 8 Domains** (`src/data/promptsPart1..5.ts`) with **100% framework coverage** and **100% 1:1 `{{variable}}` parity** (verified on every test run).
- **Intent Compiler Studio** (`src/components/IntentStudioPanel.tsx`, `src/utils/intentMatcher.ts`):
  - Vietnamese diacritic normalization (`đ -> d`, NFD stripping) + Damerau-Levenshtein typo tolerance (`phnog -> phong`, `refctor -> refactor`, `terrafom -> terraform`).
  - Bilingual intent lexicon routing rough requests to optimal frameworks and top matching templates, or compiling directly into the flagship `universal-messy-intent-compiler`.
- **Multi-Model Prompt Adapter** (`src/utils/modelAdapter.ts`):
  - Adapts compiled prompts for **Claude** (Anthropic XML `<prompt_contract>`), **Gemini** (Grounded Studio Markdown), **GPT** (`# Execution Contract`), **DeepSeek** (R1/V3 single user-turn zero-shot), and **Universal** portable Markdown.
- **8-Dimension Verifiable Quality Benchmark** (`src/utils/promptQuality.ts`, `scripts/benchmark-prompts.mjs`):
  - Deterministic 100-point scoring across Role, Structure, Variable Parity, Messy-Input Resilience, Constraints, Methodology, Output Contract, and Self-Verification.
  - Integrated live in `PromptCard` badges, `PlaygroundModal` expandable scorecard, and `ComposeModal` real-time quality audit meter.
- **20 Bundled Vietnamese-Localized AI Agent Skills** (`.agents/skills/`, `scripts/sync-skills-bundle.mjs`) with lazy-loaded JSON explorer and downloadable `.zip` bundles.
- **Productivity & Persistence**: `Ctrl+K` / `Cmd+K` Command Palette, Custom Collections, AND multi-tag filtering, JSON/Markdown Import & Export, and lossless `localStorage` migration (`v5 <- v4 <- v3 <- v2 <- v1`).

## Quick Start & Verification (< 1 minute)

```bash
npm ci
npm test                              # Runs 11 Vitest suites (65 tests)
npm run benchmark -- --min-avg 74     # Runs 8-dimension library quality gate
npm run build                         # Syncs skills bundle, runs tsc -b & vite build
npm run dev                           # Starts local dev server
```

## Quality Status & Roadmap

See [docs/PROMPTATLAS_STATUS.md](docs/PROMPTATLAS_STATUS.md) for the full Batch 0 vs. Batch 1 benchmark tables, 8-dimension audit methodology, and Batch 2–4 roadmap.
