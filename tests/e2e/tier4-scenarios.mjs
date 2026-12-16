import { CONCEPT_STUDIES, STREAM_PROBES, VIEWPORTS } from './fixtures/catalog-oracle.mjs';
import {
  assert,
  assertEqual,
  assertGreaterThan,
  assertIncludes,
  assertLessThanOrEqual,
} from './lib/assert.mjs';
import { createTrackedContext } from './lib/browser.mjs';
import {
  checkViewportMetrics,
  clickCardPlayPause,
  clickFilterButton,
  getAllVideosPlaybackSummary,
  getBlueprintsSectionInfo,
  getCommercialReelCards,
  waitForPortfolioReady,
  waitForVideoPaused,
  waitForVideoPlaying,
} from './lib/dom-helpers.mjs';

export function registerTier4Tests(registry) {
  registry.add({
    id: 'T4-S1-01',
    tier: 4,
    feature: 'F8:ScenarioHomeToPortfolio',
    name: 'Scenario 1: Visitor watches curated reels on /, verifies single-active pause, and explores /portfolio',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser, { width: 1440, height: 900 });
      try {
        await ctx.page.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        const homeCards = await getCommercialReelCards(ctx.page);
        assertGreaterThan(homeCards.length, 3, 'Homepage shows curated reels');

        // Watch reel 1, switch to reel 2, pause reel 2
        await clickCardPlayPause(ctx.page, homeCards[0]);
        await waitForVideoPlaying(ctx.page, homeCards[0].videoGlobalIndex);

        await clickCardPlayPause(ctx.page, homeCards[1]);
        await waitForVideoPlaying(ctx.page, homeCards[1].videoGlobalIndex);
        await waitForVideoPaused(ctx.page, homeCards[0].videoGlobalIndex);

        await clickCardPlayPause(ctx.page, homeCards[1]);
        await waitForVideoPaused(ctx.page, homeCards[1].videoGlobalIndex);

        // Navigate via CTA to /portfolio
        await ctx.page.locator('a[href="/portfolio"]').first().click();
        await ctx.page.waitForURL('**/portfolio', { timeout: 10000 });
        await waitForPortfolioReady(ctx.page);

        const portfolioCards = await getCommercialReelCards(ctx.page);
        assertEqual(portfolioCards.length, 22, 'Full 22-reel catalog accessible from /');
        assertEqual(ctx.consoleErrors.length, 0, 'Zero console errors');
        assertEqual(ctx.pageErrors.length, 0, 'Zero page errors');
      } finally {
        await ctx.close();
      }
    },
  });

  registry.add({
    id: 'T4-S2-01',
    tier: 4,
    feature: 'F9:ScenarioServicesEvaluation',
    name: 'Scenario 2: Advertiser navigates /services -> Digital Advertising -> Tanishq -> plays reel -> resets',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser, { width: 1440, height: 900 });
      try {
        await ctx.page.goto(`${baseUrl}/services`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        await ctx.page
          .locator('#digital-advertising a[href*="/portfolio"][href*="category="]')
          .first()
          .click();
        await ctx.page.waitForURL(/\/portfolio\?.*category=/i, { timeout: 10000 });
        await waitForPortfolioReady(ctx.page);

        await clickFilterButton(ctx.page, 'Tanishq');
        const tanishqAds = await getCommercialReelCards(ctx.page);
        assertGreaterThan(tanishqAds.length, 0, 'Tanishq Digital Advertising reels present');

        await clickCardPlayPause(ctx.page, tanishqAds[0]);
        const playing = await waitForVideoPlaying(ctx.page, tanishqAds[0].videoGlobalIndex);
        assertEqual(playing.paused, false, 'Selected Tanishq ad reel plays');

        await clickCardPlayPause(ctx.page, tanishqAds[0]);
        await waitForVideoPaused(ctx.page, tanishqAds[0].videoGlobalIndex);

        await clickFilterButton(ctx.page, 'All');
        await clickFilterButton(ctx.page, 'All Brands');
        assertEqual((await getCommercialReelCards(ctx.page)).length, 22, 'All 22 reels restored');
        assertEqual(ctx.consoleErrors.length, 0, 'Zero console errors');
        assertEqual(ctx.pageErrors.length, 0, 'Zero page errors');
      } finally {
        await ctx.close();
      }
    },
  });

  registry.add({
    id: 'T4-S3-01',
    tier: 4,
    feature: 'F2:ScenarioLargeMovAndMp4',
    name: 'Scenario 3: Auditioning >100MB .mov and >100MB .mp4 reels preserves smooth streaming & single-active',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser, { width: 1440, height: 900 });
      try {
        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        const cards = await getCommercialReelCards(ctx.page);
        const largeMov = cards.find((c) => c.driveId === STREAM_PROBES.movLarge);
        const largeMp4 = cards.find((c) => c.driveId === STREAM_PROBES.mp4Large);
        assert(largeMov && largeMp4, 'Both >100MB .mov and .mp4 probe cards exist on /portfolio');

        await clickCardPlayPause(ctx.page, largeMov);
        const movState = await waitForVideoPlaying(ctx.page, largeMov.videoGlobalIndex, 30000);
        assertEqual(movState.paused, false, '>100MB .mov reel plays natively via proxy');

        await clickCardPlayPause(ctx.page, largeMp4);
        const mp4State = await waitForVideoPlaying(ctx.page, largeMp4.videoGlobalIndex, 30000);
        assertEqual(mp4State.paused, false, '>100MB .mp4 reel plays natively via proxy');

        await waitForVideoPaused(ctx.page, largeMov.videoGlobalIndex);
        const summary = await getAllVideosPlaybackSummary(ctx.page);
        assertEqual(summary.playingCount, 1, 'Only >100MB .mp4 remains playing');

        await clickCardPlayPause(ctx.page, largeMp4);
        await waitForVideoPaused(ctx.page, largeMp4.videoGlobalIndex);
        assertEqual(ctx.consoleErrors.length, 0, 'Zero console errors');
        assertEqual(ctx.pageErrors.length, 0, 'Zero page errors');
      } finally {
        await ctx.close();
      }
    },
  });

  registry.add({
    id: 'T4-S4-01',
    tier: 4,
    feature: 'F6:ScenarioBlueprintsJourney',
    name: 'Scenario 4: Visitor explores Commercial Reels, scrolls to Brand Story Blueprints, and reads Kumar Electronics',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser, { width: 1440, height: 900 });
      try {
        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        const bp = await getBlueprintsSectionInfo(ctx.page);
        assert(bp !== null, 'Brand Story Blueprints section present');
        assertEqual(bp.driveIdsFound.length, 0, 'Blueprints separated from Drive video IDs');

        const targetStudy = CONCEPT_STUDIES[0]; // Kumar Electronics
        const studyLink = ctx.page.locator(`a[href*="/portfolio/${targetStudy.slug}"]`).first();
        await studyLink.scrollIntoViewIfNeeded();
        await studyLink.click();
        await ctx.page.waitForURL(`**/portfolio/${targetStudy.slug}`, { timeout: 10000 });
        await waitForPortfolioReady(ctx.page);

        const bodyText = await ctx.page.locator('main').innerText();
        assertIncludes(bodyText, targetStudy.title, 'Case study page shows Kumar Electronics');
        assertIncludes(bodyText.toLowerCase(), 'problem', '5-act story section Problem visible');
        assertIncludes(bodyText.toLowerCase(), 'result', '5-act story section Result visible');

        await ctx.page.goBack({ waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);
        assertEqual((await getCommercialReelCards(ctx.page)).length, 22, '22 reels intact on back');
        assertEqual(ctx.consoleErrors.length, 0, 'Zero console errors');
        assertEqual(ctx.pageErrors.length, 0, 'Zero page errors');
      } finally {
        await ctx.close();
      }
    },
  });

  registry.add({
    id: 'T4-S5-01',
    tier: 4,
    feature: 'F10:4ViewportMatrix',
    name: 'Scenario 5: 4-viewport responsive matrix (320, 375, 768, 1440) across /, /services, /portfolio, /portfolio/[slug]',
    async fn({ browser, baseUrl }) {
      const routes = ['/', '/services', '/portfolio', '/portfolio/bhagalpur-sweets'];

      for (const vp of VIEWPORTS) {
        const ctx = await createTrackedContext(browser, { width: vp.width, height: vp.height });
        try {
          for (const route of routes) {
            ctx.clearErrors();
            const res = await ctx.page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
            assertEqual(res.status(), 200, `${route} at ${vp.width}x${vp.height} HTTP 200`);
            await waitForPortfolioReady(ctx.page);

            const metrics = await checkViewportMetrics(ctx.page);
            assertLessThanOrEqual(
              metrics.scrollWidth,
              metrics.innerWidth,
              `${route} at ${vp.width}x${vp.height} must have zero horizontal overflow (scrollWidth=${metrics.scrollWidth}, innerWidth=${metrics.innerWidth})`,
            );
            assertEqual(
              ctx.consoleErrors.length,
              0,
              `Zero console.error on ${route} at ${vp.width}x${vp.height}: ${ctx.consoleErrors.join('; ')}`,
            );
            assertEqual(
              ctx.pageErrors.length,
              0,
              `Zero pageerror on ${route} at ${vp.width}x${vp.height}: ${ctx.pageErrors.join('; ')}`,
            );
          }

          // At mobile 375x812 and desktop 1440x900, verify interactive filter + Play/Pause on /portfolio
          if (vp.width === 375 || vp.width === 1440) {
            ctx.clearErrors();
            await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
            await waitForPortfolioReady(ctx.page);

            await clickFilterButton(ctx.page, 'Taneira');
            const taneiraCards = await getCommercialReelCards(ctx.page);
            assertEqual(
              taneiraCards.length,
              3,
              `Taneira filter shows 3 cards at ${vp.width}x${vp.height}`,
            );

            await clickCardPlayPause(ctx.page, taneiraCards[0]);
            const playing = await waitForVideoPlaying(
              ctx.page,
              taneiraCards[0].videoGlobalIndex,
            );
            assertEqual(playing.paused, false, `Play works at ${vp.width}x${vp.height}`);

            await clickCardPlayPause(ctx.page, taneiraCards[0]);
            await waitForVideoPaused(ctx.page, taneiraCards[0].videoGlobalIndex);

            const postMetrics = await checkViewportMetrics(ctx.page);
            assertLessThanOrEqual(
              postMetrics.scrollWidth,
              postMetrics.innerWidth,
              `Zero horizontal overflow after interaction at ${vp.width}x${vp.height}`,
            );
            assertEqual(ctx.consoleErrors.length, 0, `Zero console errors post-interaction (${vp.width})`);
            assertEqual(ctx.pageErrors.length, 0, `Zero page errors post-interaction (${vp.width})`);
          }
        } finally {
          await ctx.close();
        }
      }
    },
  });
}
