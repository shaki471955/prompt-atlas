import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const args = { json: false, minAvg: null, strictParity: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--json') {
      args.json = true;
    } else if (arg === '--strict-parity') {
      args.strictParity = true;
    } else if (arg === '--min-avg' && argv[i + 1]) {
      const parsed = Number(argv[i + 1]);
      if (!Number.isFinite(parsed)) {
        throw new Error(`Invalid --min-avg value: ${argv[i + 1]}`);
      }
      args.minAvg = parsed;
      args.strictParity = true;
      i += 1;
    }
  }
  return args;
}

async function loadEvaluatorBundle() {
  const tmpFile = path.join(
    os.tmpdir(),
    `promptatlas-bench-${process.pid}-${Date.now()}.mjs`
  );

  const entrySource = `
    export { SEED_PROMPTS } from ${JSON.stringify(path.join(ROOT, 'src', 'data', 'seedPrompts.ts'))};
    export { benchmarkPromptLibrary } from ${JSON.stringify(path.join(ROOT, 'src', 'utils', 'promptQuality.ts'))};
  `;

  try {
    await build({
      stdin: {
        contents: entrySource,
        resolveDir: ROOT,
        loader: 'ts',
      },
      bundle: true,
      format: 'esm',
      platform: 'node',
      target: 'node22',
      outfile: tmpFile,
      logLevel: 'silent',
    });

    const mod = await import(pathToFileURL(tmpFile).href);
    return mod;
  } finally {
    if (fs.existsSync(tmpFile)) {
      fs.unlinkSync(tmpFile);
    }
  }
}

function padRight(str, len) {
  const s = String(str);
  return s.length >= len ? s : s + ' '.repeat(len - s.length);
}

function padLeft(str, len) {
  const s = String(str);
  return s.length >= len ? s : ' '.repeat(len - s.length) + s;
}

function printHumanSummary(summary, prompts) {
  const titleById = new Map(prompts.map((p) => [p.id, p.title]));
  const sortedDesc = [...summary.reports].sort(
    (a, b) => b.totalScore - a.totalScore || a.promptId.localeCompare(b.promptId)
  );
  const top5 = sortedDesc.slice(0, 5);
  const bottom10 = summary.lowestPrompts.slice(0, 10);

  console.log('');
  console.log('=== PromptAtlas 8-Dimension Quality Benchmark ===');
  console.log(`Total Prompts      : ${summary.totalPrompts}`);
  console.log(
    `Score Stats        : avg=${summary.averageScore}/100 | median=${summary.medianScore} | min=${summary.minScore} | max=${summary.maxScore}`
  );
  console.log(
    `Grade Distribution : S=${summary.gradeCounts.S} | A=${summary.gradeCounts.A} | B=${summary.gradeCounts.B} | C=${summary.gradeCounts.C}`
  );
  console.log(
    `Coverage Metrics   : Framework=${summary.frameworkCoveragePct}% | 1:1 Variable Parity=${summary.variableParityPct}% | Messy-Input Guard=${summary.messyResiliencePct}% | Self-Verify=${summary.selfVerifyPct}%`
  );
  console.log('');
  console.log('--- Dimension Averages ---');
  const maxMap = {
    role: 12,
    structure: 14,
    variables: 14,
    messy_resilience: 14,
    constraints: 14,
    methodology: 10,
    output_contract: 12,
    verification: 10,
  };
  for (const [dim, avg] of Object.entries(summary.dimensionAverages)) {
    const max = maxMap[dim];
    const pct = Math.round((avg / max) * 100);
    console.log(
      `  ${padRight(dim, 18)} ${padLeft(avg.toFixed(1), 5)} / ${padLeft(max, 2)} (${padLeft(pct, 3)}%)`
    );
  }

  console.log('');
  console.log('--- Top 5 Prompts ---');
  for (const r of top5) {
    console.log(
      `  [${r.grade}] ${padLeft(r.totalScore, 3)}/100  ${padRight(r.promptId, 36)}  ${titleById.get(r.promptId) ?? ''}`
    );
  }

  console.log('');
  console.log('--- Lowest 10 Prompts ---');
  for (const item of bottom10) {
    console.log(
      `  [${item.grade}] ${padLeft(item.score, 3)}/100  ${padRight(item.id, 36)}  ${item.title}`
    );
  }

  const parityFailures = summary.reports.filter((r) => !r.variableParityOk);
  if (parityFailures.length > 0) {
    console.log('');
    console.log(`--- Variable Parity Failures (${parityFailures.length}) ---`);
    for (const f of parityFailures) {
      console.log(
        `  ${f.promptId}: undeclared=[${f.undeclaredVariables.join(', ')}] unused=[${f.unusedDeclaredVariables.join(', ')}]`
      );
    }
  }
  console.log('');
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const { SEED_PROMPTS, benchmarkPromptLibrary } = await loadEvaluatorBundle();
  const summary = benchmarkPromptLibrary(SEED_PROMPTS);

  if (args.json) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    printHumanSummary(summary, SEED_PROMPTS);
  }

  const parityFailures = summary.reports.filter((r) => !r.variableParityOk);
  if (args.strictParity && parityFailures.length > 0) {
    console.error(
      `[BENCHMARK FAIL] ${parityFailures.length} prompt(s) failed 1:1 variable parity check.`
    );
    process.exit(1);
  }
  if (args.minAvg !== null && summary.averageScore < args.minAvg) {
    console.error(
      `[BENCHMARK FAIL] Average score ${summary.averageScore} is below required --min-avg ${args.minAvg}.`
    );
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('[benchmark-prompts] Error:', err);
  process.exit(1);
});
