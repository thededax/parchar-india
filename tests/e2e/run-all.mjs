#!/usr/bin/env node
import { TestRegistry } from './lib/assert.mjs';
import { BASE_URL, launchBrowser } from './lib/browser.mjs';
import { registerTier1Tests } from './tier1-features.mjs';
import { registerTier2Tests } from './tier2-boundaries.mjs';
import { registerTier3Tests } from './tier3-combinations.mjs';
import { registerTier4Tests } from './tier4-scenarios.mjs';

function printHelp() {
  console.log(`
Parchar India — Opaque-Box Playwright E2E Suite (Tiers 1–4)

Usage:
  node tests/e2e/run-all.mjs [options]

Options:
  --tier <1|2|3|4>   Run only a specific tier
  --list             List all registered tests without launching a browser
  --json             Output structured JSON report
  -h, --help         Show this help message

Environment Variables:
  BASE_URL           Target server URL (default: http://localhost:3000)
  CHROME_BIN         Path to Chrome/Chromium binary (auto-detects /usr/bin/google-chrome;
                     set CHROME_BIN=playwright to force Playwright's bundled Chromium)
`);
}

function parseArgs(argv) {
  const opts = { tier: null, list: false, json: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      opts.help = true;
    } else if (arg === '--list') {
      opts.list = true;
    } else if (arg === '--json') {
      opts.json = true;
    } else if (arg === '--tier') {
      const next = argv[i + 1];
      if (!next || !['1', '2', '3', '4'].includes(next)) {
        throw new Error(`Invalid --tier value: ${next || '(missing)'}`);
      }
      opts.tier = Number(next);
      i += 1;
    } else if (arg.startsWith('--tier=')) {
      const val = arg.slice('--tier='.length);
      if (!['1', '2', '3', '4'].includes(val)) {
        throw new Error(`Invalid --tier value: ${val}`);
      }
      opts.tier = Number(val);
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }
  return opts;
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    printHelp();
    process.exit(2);
  }

  if (opts.help) {
    printHelp();
    process.exit(0);
  }

  const registry = new TestRegistry();
  registerTier1Tests(registry);
  registerTier2Tests(registry);
  registerTier3Tests(registry);
  registerTier4Tests(registry);

  if (opts.list) {
    const selected = registry.list(opts.tier);
    if (opts.json) {
      console.log(
        JSON.stringify(
          selected.map(({ id, tier, feature, name }) => ({ id, tier, feature, name })),
          null,
          2,
        ),
      );
    } else {
      console.log(`Registered E2E tests (${selected.length}):`);
      for (const t of selected) {
        console.log(`  [Tier ${t.tier}] ${t.id} (${t.feature}) — ${t.name}`);
      }
    }
    process.exit(0);
  }

  const { browser, executablePath } = await launchBrowser();
  try {
    const summary = await registry.run(
      { browser, baseUrl: BASE_URL, executablePath },
      { tierFilter: opts.tier, json: opts.json },
    );
    process.exit(summary.failed > 0 ? 1 : 0);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error('Fatal runner error:', err);
  process.exit(1);
});
