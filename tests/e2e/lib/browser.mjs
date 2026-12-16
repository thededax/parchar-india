import fs from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const CACHED_PLAYWRIGHT_ENTRY =
  '/home/thededax/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';
const CACHED_PLAYWRIGHT_CJS =
  '/home/thededax/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.js';
const DEFAULT_CHROME_BIN = '/usr/bin/google-chrome';

export const BASE_URL = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/+$/, '');

export async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    if (fs.existsSync(CACHED_PLAYWRIGHT_ENTRY)) {
      return await import(pathToFileURL(CACHED_PLAYWRIGHT_ENTRY).href);
    }
    if (fs.existsSync(CACHED_PLAYWRIGHT_CJS)) {
      const require = createRequire(import.meta.url);
      return require(CACHED_PLAYWRIGHT_CJS);
    }
    throw new Error(
      `Playwright package not found locally or at cached path (${CACHED_PLAYWRIGHT_ENTRY}).`,
    );
  }
}

export function resolveChromeExecutable() {
  const override = process.env.CHROME_BIN;
  if (override) {
    if (override.toLowerCase() === 'playwright') return undefined;
    if (fs.existsSync(override)) return override;
    throw new Error(`CHROME_BIN path does not exist: ${override}`);
  }
  if (fs.existsSync(DEFAULT_CHROME_BIN)) {
    return DEFAULT_CHROME_BIN;
  }
  return undefined;
}

export async function launchBrowser() {
  const pw = await loadPlaywright();
  const executablePath = resolveChromeExecutable();
  const launchOpts = {
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  };
  if (executablePath) {
    launchOpts.executablePath = executablePath;
  }
  const browser = await pw.chromium.launch(launchOpts);
  return {
    browser,
    executablePath: executablePath || 'playwright-bundled-chromium',
  };
}

export async function createTrackedContext(browser, viewport = { width: 1440, height: 900 }) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err?.message || String(err));
  });

  return {
    context,
    page,
    consoleErrors,
    pageErrors,
    clearErrors() {
      consoleErrors.length = 0;
      pageErrors.length = 0;
    },
    async close() {
      await context.close();
    },
  };
}
