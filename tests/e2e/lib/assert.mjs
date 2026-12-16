export class AssertionError extends Error {
  constructor(message) {
    super(message);
    this.name = 'AssertionError';
  }
}

export function assert(condition, message) {
  if (!condition) {
    throw new AssertionError(message || 'Assertion failed');
  }
}

export function assertEqual(actual, expected, label = 'Values should be equal') {
  if (actual !== expected) {
    throw new AssertionError(
      `${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    );
  }
}

export function assertIncludes(haystack, needle, label = 'Expected value to be included') {
  const found = Array.isArray(haystack)
    ? haystack.includes(needle)
    : String(haystack).includes(String(needle));
  if (!found) {
    throw new AssertionError(
      `${label}: expected ${JSON.stringify(needle)} inside ${JSON.stringify(haystack)}`,
    );
  }
}

export function assertGreaterThan(actual, threshold, label = 'Value too small') {
  if (!(actual > threshold)) {
    throw new AssertionError(`${label}: expected > ${threshold}, got ${actual}`);
  }
}

export function assertLessThanOrEqual(actual, threshold, label = 'Value too large') {
  if (!(actual <= threshold)) {
    throw new AssertionError(`${label}: expected <= ${threshold}, got ${actual}`);
  }
}

export class TestRegistry {
  constructor() {
    this.tests = [];
  }

  add({ id, tier, feature, name, fn }) {
    this.tests.push({ id, tier, feature, name, fn });
  }

  list(tierFilter = null) {
    return tierFilter
      ? this.tests.filter((t) => Number(t.tier) === Number(tierFilter))
      : [...this.tests];
  }

  async run(sharedCtx, { tierFilter = null, json = false } = {}) {
    const selected = this.list(tierFilter);
    const results = [];
    const tierStats = new Map();

    if (!json) {
      console.log(
        `\nRunning ${selected.length} opaque-box E2E test(s) against ${sharedCtx.baseUrl} [browser: ${sharedCtx.executablePath}]\n`,
      );
    }

    for (const t of selected) {
      const start = Date.now();
      let status = 'PASS';
      let errorMsg = null;

      try {
        await t.fn(sharedCtx);
      } catch (err) {
        status = 'FAIL';
        errorMsg = err?.stack || err?.message || String(err);
      }

      const durationMs = Date.now() - start;
      results.push({
        id: t.id,
        tier: t.tier,
        feature: t.feature,
        name: t.name,
        status,
        durationMs,
        error: errorMsg,
      });

      if (!tierStats.has(t.tier)) {
        tierStats.set(t.tier, { passed: 0, failed: 0 });
      }
      const stat = tierStats.get(t.tier);
      if (status === 'PASS') stat.passed += 1;
      else stat.failed += 1;

      if (!json) {
        const badge = status === 'PASS' ? '[PASS]' : '[FAIL]';
        console.log(`${badge} (T${t.tier} | ${t.feature}) ${t.id} — ${t.name} (${durationMs}ms)`);
        if (errorMsg) {
          console.log(`       ${errorMsg.split('\n').slice(0, 4).join('\n       ')}`);
        }
      }
    }

    const totalPassed = results.filter((r) => r.status === 'PASS').length;
    const totalFailed = results.length - totalPassed;

    const summary = {
      baseUrl: sharedCtx.baseUrl,
      browser: sharedCtx.executablePath,
      total: results.length,
      passed: totalPassed,
      failed: totalFailed,
      tiers: Object.fromEntries(
        [...tierStats.entries()].sort((a, b) => a[0] - b[0]).map(([k, v]) => [`tier${k}`, v]),
      ),
      results,
    };

    if (json) {
      console.log(JSON.stringify(summary, null, 2));
    } else {
      console.log('\n--- Tier Summary ---');
      for (const [tierNum, st] of [...tierStats.entries()].sort((a, b) => a[0] - b[0])) {
        console.log(`Tier ${tierNum}: ${st.passed}/${st.passed + st.failed} passed`);
      }
      console.log(`Total : ${totalPassed}/${results.length} passed (${totalFailed} failed)\n`);
    }

    return summary;
  }
}
