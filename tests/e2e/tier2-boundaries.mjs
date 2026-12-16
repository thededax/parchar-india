import { STREAM_PROBES } from './fixtures/catalog-oracle.mjs';
import {
  assert,
  assertEqual,
  assertGreaterThan,
  assertIncludes,
  assertLessThanOrEqual,
} from './lib/assert.mjs';
import { createTrackedContext } from './lib/browser.mjs';
import {
  clickCardPlayPause,
  clickFilterButton,
  getAllVideosPlaybackSummary,
  getCommercialReelCards,
  waitForPortfolioReady,
  waitForVideoPaused,
  waitForVideoPlaying,
} from './lib/dom-helpers.mjs';

export function registerTier2Tests(registry) {
  registry.add({
    id: 'T2-B1-01',
    tier: 2,
    feature: 'F5:BoundaryEmptyState',
    name: 'Zero-match filter combination shows graceful empty state and Reset restores all 22 reels',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        // Mia by Tanishq has only Showroom & Customer + Model & Presenter -> 0 Product Showcase
        await clickFilterButton(ctx.page, 'Mia by Tanishq');
        await clickFilterButton(ctx.page, 'Product Showcase');

        const emptyCards = await getCommercialReelCards(ctx.page);
        assertEqual(emptyCards.length, 0, 'Mia by Tanishq x Product Showcase should match 0 reels');

        // Verify graceful empty-state message + reset button exist outside #blueprints
        const resetBtnIdx = await ctx.page.evaluate(() => {
          const btns = Array.from(document.querySelectorAll('button'));
          for (let i = 0; i < btns.length; i += 1) {
            const b = btns[i];
            if (b.closest('#blueprints')) continue;
            if (/reset|clear|show all/i.test(b.textContent || '')) return i;
          }
          return -1;
        });
        assertGreaterThan(resetBtnIdx, -1, 'Reset / Clear filters button visible in empty state');

        await ctx.page.locator('button').nth(resetBtnIdx).click();
        await ctx.page.waitForTimeout(250);

        const restoredCards = await getCommercialReelCards(ctx.page);
        assertEqual(restoredCards.length, 22, 'Reset button restores all 22 reels');
        assertEqual(ctx.consoleErrors.length, 0, 'Console errors on empty-state reset');
        assertEqual(ctx.pageErrors.length, 0, 'Page errors on empty-state reset');
      } finally {
        await ctx.close();
      }
    },
  });

  registry.add({
    id: 'T2-B2-01',
    tier: 2,
    feature: 'F5:BoundaryQueryParams',
    name: 'Invalid query params degrade gracefully to All (22 reels); valid variants normalize cleanly',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        const res = await ctx.page.goto(
          `${baseUrl}/portfolio?category=invalid&brand=unknown&format=bogus`,
          { waitUntil: 'domcontentloaded' },
        );
        assertEqual(res.status(), 200, 'Invalid query params still return HTTP 200');
        await waitForPortfolioReady(ctx.page);

        const cards = await getCommercialReelCards(ctx.page);
        assertEqual(cards.length, 22, 'Invalid query params gracefully degrade to showing all 22 reels');
        assertEqual(ctx.consoleErrors.length, 0, 'Zero console errors with invalid query params');
        assertEqual(ctx.pageErrors.length, 0, 'Zero page errors with invalid query params');

        // Check uppercase/space-encoded variant normalization
        await ctx.page.goto(`${baseUrl}/portfolio?category=CONTENT+CREATION`, {
          waitUntil: 'domcontentloaded',
        });
        await waitForPortfolioReady(ctx.page);
        const ccCards = await getCommercialReelCards(ctx.page);
        assertGreaterThan(ccCards.length, 0, 'Case-insensitive CONTENT+CREATION renders reels');
        assertLessThanOrEqual(ccCards.length, 20, 'Case-insensitive CONTENT+CREATION filters out DA-only');
      } finally {
        await ctx.close();
      }
    },
  });

  registry.add({
    id: 'T2-B3-01',
    tier: 2,
    feature: 'F2:BoundaryInvalidId',
    name: 'Non-allowlisted, malformed, and off-by-one Drive IDs return HTTP 404 on /api/drive-video/[id]',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        const badIds = [
          'not-a-valid-id',
          '12345',
          '1JcmTwlCP40iwT_LoS3mA3exPFsz6GLxX', // 1 char altered from valid #1
          '..%2F..%2Fetc%2Fpasswd',
        ];

        for (const badId of badIds) {
          const resp = await ctx.page.request.get(`${baseUrl}/api/drive-video/${badId}`);
          assertEqual(resp.status(), 404, `Invalid Drive ID "${badId}" must return HTTP 404`);

          const headResp = await ctx.page.request.head(`${baseUrl}/api/drive-video/${badId}`);
          assertEqual(headResp.status(), 404, `HEAD on invalid Drive ID "${badId}" must return 404`);
        }
      } finally {
        await ctx.close();
      }
    },
  });

  registry.add({
    id: 'T2-B4-01',
    tier: 2,
    feature: 'F2:BoundaryRangeSeek',
    name: '1-byte Range and near-EOF moov atom Range requests return HTTP 206 accurately',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        const targetId = STREAM_PROBES.movSmall; // 25,556,381 bytes, moov at EOF
        const headResp = await ctx.page.request.head(`${baseUrl}/api/drive-video/${targetId}`);
        assertEqual(headResp.status(), 200, 'HEAD on movSmall returns 200');
        const totalSize = Number(headResp.headers()['content-length'] || '0');
        assertGreaterThan(totalSize, 1000000, 'Total content-length > 1MB');

        // 1-byte boundary Range at start
        const oneByteResp = await ctx.page.request.get(`${baseUrl}/api/drive-video/${targetId}`, {
          headers: { Range: 'bytes=0-0' },
        });
        assertEqual(oneByteResp.status(), 206, '1-byte Range returns HTTP 206');
        assertEqual(
          oneByteResp.headers()['content-range'],
          `bytes 0-0/${totalSize}`,
          '1-byte Content-Range header',
        );
        const oneByteBuf = await oneByteResp.body();
        assertEqual(oneByteBuf.length, 1, '1-byte Range body length');

        // Near-EOF Range (last 64KB containing moov atom)
        const eofStart = totalSize - 65536;
        const eofEnd = totalSize - 1;
        const eofResp = await ctx.page.request.get(`${baseUrl}/api/drive-video/${targetId}`, {
          headers: { Range: `bytes=${eofStart}-${eofEnd}` },
        });
        assertEqual(eofResp.status(), 206, 'Near-EOF moov seek returns HTTP 206');
        assertIncludes(
          eofResp.headers()['content-range'] || '',
          `bytes ${eofStart}-${eofEnd}/${totalSize}`,
          'Near-EOF Content-Range header',
        );
        const eofBuf = await eofResp.body();
        assertEqual(eofBuf.length, 65536, 'Near-EOF 64KB chunk size');
        assert(eofBuf.includes(Buffer.from('moov', 'ascii')), 'Near-EOF chunk contains moov box');
      } finally {
        await ctx.close();
      }
    },
  });

  registry.add({
    id: 'T2-B5-01',
    tier: 2,
    feature: 'F4:BoundaryRapidSwitch',
    name: 'Rapid Play/Pause toggles and 3-card switching preserve single-active-video invariant',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        const cards = await getCommercialReelCards(ctx.page);
        assertGreaterThan(cards.length, 3, 'Need >= 3 cards for 3-card switch test');

        const c0 = cards[0];
        const c1 = cards[1];
        const c2 = cards[2];

        // Rapid 4x toggle on card 0 (Play -> Pause -> Play -> Pause)
        for (let i = 0; i < 4; i += 1) {
          await clickCardPlayPause(ctx.page, c0);
          await ctx.page.waitForTimeout(120);
        }
        let summary = await getAllVideosPlaybackSummary(ctx.page);
        assertLessThanOrEqual(
          summary.playingCount,
          1,
          'Rapid toggles must never leave >1 video playing',
        );

        // Sequential switching across 3 cards: c0 -> c1 -> c2
        await clickCardPlayPause(ctx.page, c0);
        await waitForVideoPlaying(ctx.page, c0.videoGlobalIndex);
        summary = await getAllVideosPlaybackSummary(ctx.page);
        assertEqual(summary.playingCount, 1, '1 playing after starting card 0');

        await clickCardPlayPause(ctx.page, c1);
        await waitForVideoPlaying(ctx.page, c1.videoGlobalIndex);
        await waitForVideoPaused(ctx.page, c0.videoGlobalIndex);
        summary = await getAllVideosPlaybackSummary(ctx.page);
        assertEqual(summary.playingCount, 1, '1 playing after switching to card 1');

        await clickCardPlayPause(ctx.page, c2);
        await waitForVideoPlaying(ctx.page, c2.videoGlobalIndex);
        await waitForVideoPaused(ctx.page, c1.videoGlobalIndex);
        summary = await getAllVideosPlaybackSummary(ctx.page);
        assertEqual(summary.playingCount, 1, '1 playing after switching to card 2');

        // Clean pause
        await clickCardPlayPause(ctx.page, c2);
        await waitForVideoPaused(ctx.page, c2.videoGlobalIndex);

        assertEqual(ctx.consoleErrors.length, 0, 'Zero console errors during rapid/3-card switch');
        assertEqual(ctx.pageErrors.length, 0, 'Zero page errors during rapid/3-card switch');
      } finally {
        await ctx.close();
      }
    },
  });

  registry.add({
    id: 'T2-B6-01',
    tier: 2,
    feature: 'F4:BoundaryVideoFallback',
    name: 'Video stream failure triggers graceful Drive preview iframe or direct Drive fallback link',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      const targetId = STREAM_PROBES.movSmall;

      try {
        // Inject deterministic network failure ONLY for targetId video stream
        await ctx.page.route(`**/api/drive-video/${targetId}**`, async (route) => {
          await route.abort('failed');
        });

        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        const cards = await getCommercialReelCards(ctx.page);
        const targetCard = cards.find((c) => c.driveId === targetId);
        assert(targetCard, `Target card ${targetId} must exist on /portfolio`);

        await clickCardPlayPause(ctx.page, targetCard);
        await ctx.page.waitForTimeout(1500);

        const refreshed = await getCommercialReelCards(ctx.page);
        const updatedCard = refreshed.find((c) => c.driveId === targetId);
        assert(
          updatedCard && (updatedCard.hasIframeFallback || updatedCard.hasDriveLinkFallback),
          `Card ${targetId} must render Drive /preview iframe or direct Drive link fallback on video error`,
        );

        await ctx.page.unroute(`**/api/drive-video/${targetId}**`);
      } finally {
        await ctx.close();
      }
    },
  });
}
