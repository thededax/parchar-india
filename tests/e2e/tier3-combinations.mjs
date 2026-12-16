import { VIDEO_BY_ID } from './fixtures/catalog-oracle.mjs';
import {
  assert,
  assertEqual,
  assertGreaterThan,
  assertIncludes,
} from './lib/assert.mjs';
import { createTrackedContext } from './lib/browser.mjs';
import {
  clickCardPlayPause,
  clickFilterButton,
  getBlueprintsSectionInfo,
  getCommercialReelCards,
  waitForPortfolioReady,
  waitForVideoPaused,
  waitForVideoPlaying,
} from './lib/dom-helpers.mjs';

export function registerTier3Tests(registry) {
  registry.add({
    id: 'T3-C1-01',
    tier: 3,
    feature: 'F5:PairwiseCategoryBrand',
    name: 'Pairwise Category x Brand filter combinations show accurate intersections',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        const pairs = [
          { category: 'Content Creation', brand: 'Tanishq' },
          { category: 'Content Creation', brand: 'Helios' },
          { category: 'Content Creation', brand: 'Taneira' },
          { category: 'Digital Advertising', brand: 'Tanishq' },
          { category: 'Digital Advertising', brand: 'Helios' },
          { category: 'Digital Advertising', brand: 'Titan Eye+' },
          { category: 'Digital Advertising', brand: 'Mia by Tanishq' },
        ];

        for (const { category, brand } of pairs) {
          await clickFilterButton(ctx.page, category);
          await clickFilterButton(ctx.page, brand);
          const cards = await getCommercialReelCards(ctx.page);
          assertGreaterThan(
            cards.length,
            0,
            `${category} x ${brand} must match at least 1 commercial reel`,
          );
          for (const c of cards) {
            const meta = VIDEO_BY_ID.get(c.driveId);
            assertEqual(meta.brand, brand, `${category} x ${brand} card brand`);
            assertIncludes(meta.categories, category, `${category} x ${brand} card category`);
          }
        }

        await clickFilterButton(ctx.page, 'All');
        await clickFilterButton(ctx.page, 'All Brands');
        assertEqual((await getCommercialReelCards(ctx.page)).length, 22, 'Reset restores 22 reels');
      } finally {
        await ctx.close();
      }
    },
  });

  registry.add({
    id: 'T3-C2-01',
    tier: 3,
    feature: 'F5:PairwiseCategoryFormat',
    name: 'Pairwise Category x Format filter combinations show accurate intersections',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        const pairs = [
          { category: 'Content Creation', format: 'Product Showcase' },
          { category: 'Content Creation', format: 'Model & Presenter' },
          { category: 'Digital Advertising', format: 'Showroom & Customer' },
          { category: 'Digital Advertising', format: 'Model & Presenter' },
        ];

        for (const { category, format } of pairs) {
          await clickFilterButton(ctx.page, category);
          await clickFilterButton(ctx.page, format);
          const cards = await getCommercialReelCards(ctx.page);
          assertGreaterThan(cards.length, 0, `${category} x ${format} matches >0 reels`);
          for (const c of cards) {
            const meta = VIDEO_BY_ID.get(c.driveId);
            assertIncludes(meta.categories, category, `${category} x ${format} card category`);
            assertIncludes(meta.formats, format, `${category} x ${format} card format`);
          }
        }
      } finally {
        await ctx.close();
      }
    },
  });

  registry.add({
    id: 'T3-C3-01',
    tier: 3,
    feature: 'F5:PairwiseBrandFormat',
    name: 'Pairwise Brand x Format filter combinations and 3-way filter + playback work seamlessly',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        const pairs = [
          { brand: 'Tanishq', format: 'Product Showcase', minCount: 3 },
          { brand: 'Helios', format: 'Product Showcase', minCount: 3 },
          { brand: 'Taneira', format: 'Model & Presenter', minCount: 2 },
          { brand: 'Titan Eye+', format: 'Showroom & Customer', minCount: 1 },
        ];

        for (const { brand, format, minCount } of pairs) {
          await clickFilterButton(ctx.page, brand);
          await clickFilterButton(ctx.page, format);
          const cards = await getCommercialReelCards(ctx.page);
          assert(
            cards.length >= minCount,
            `${brand} x ${format} expected >= ${minCount}, got ${cards.length}`,
          );
          for (const c of cards) {
            const meta = VIDEO_BY_ID.get(c.driveId);
            assertEqual(meta.brand, brand, `${brand} x ${format} card brand`);
            assertIncludes(meta.formats, format, `${brand} x ${format} card format`);
          }
        }

        // 3-way filter: Digital Advertising x Tanishq x Model & Presenter -> play first result
        await clickFilterButton(ctx.page, 'Digital Advertising');
        await clickFilterButton(ctx.page, 'Tanishq');
        await clickFilterButton(ctx.page, 'Model & Presenter');
        const threeWay = await getCommercialReelCards(ctx.page);
        assertGreaterThan(threeWay.length, 0, '3-way intersection has >=1 reel');
        await clickCardPlayPause(ctx.page, threeWay[0]);
        const playing = await waitForVideoPlaying(ctx.page, threeWay[0].videoGlobalIndex);
        assertEqual(playing.paused, false, '3-way filtered reel plays cleanly');
        await clickCardPlayPause(ctx.page, threeWay[0]);
        await waitForVideoPaused(ctx.page, threeWay[0].videoGlobalIndex);

        const bp = await getBlueprintsSectionInfo(ctx.page);
        assert(bp !== null, 'Brand Story Blueprints stays visible alongside 3-way filter');
      } finally {
        await ctx.close();
      }
    },
  });

  registry.add({
    id: 'T3-C4-01',
    tier: 3,
    feature: 'F9:DeepLinkChain',
    name: 'Deep-link from /services (Content Creation & Digital Advertising) chains Brand filter + playback',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        // Chain 1: /services #content-creation -> /portfolio?category=... -> Helios -> Play
        await ctx.page.goto(`${baseUrl}/services`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);
        await ctx.page
          .locator('#content-creation a[href*="/portfolio"][href*="category="]')
          .first()
          .click();
        await ctx.page.waitForURL(/\/portfolio\?.*category=/i, { timeout: 10000 });
        await waitForPortfolioReady(ctx.page);

        await clickFilterButton(ctx.page, 'Helios');
        const ccHelios = await getCommercialReelCards(ctx.page);
        assertGreaterThan(ccHelios.length, 0, 'Content Creation + Helios yields reels');
        for (const c of ccHelios) {
          const meta = VIDEO_BY_ID.get(c.driveId);
          assertEqual(meta.brand, 'Helios', 'Chained Helios brand');
          assertIncludes(meta.categories, 'Content Creation', 'Chained Content Creation category');
        }
        await clickCardPlayPause(ctx.page, ccHelios[0]);
        const p1 = await waitForVideoPlaying(ctx.page, ccHelios[0].videoGlobalIndex);
        assertEqual(p1.paused, false, 'Chained Content Creation Helios reel plays');
        await clickCardPlayPause(ctx.page, ccHelios[0]);
        await waitForVideoPaused(ctx.page, ccHelios[0].videoGlobalIndex);

        // Chain 2: /services #digital-advertising -> /portfolio?category=... -> Titan Eye+ -> Play
        await ctx.page.goto(`${baseUrl}/services`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);
        await ctx.page
          .locator('#digital-advertising a[href*="/portfolio"][href*="category="]')
          .first()
          .click();
        await ctx.page.waitForURL(/\/portfolio\?.*category=/i, { timeout: 10000 });
        await waitForPortfolioReady(ctx.page);

        await clickFilterButton(ctx.page, 'Titan Eye+');
        const daTitan = await getCommercialReelCards(ctx.page);
        assertGreaterThan(daTitan.length, 0, 'Digital Advertising + Titan Eye+ yields reels');
        for (const c of daTitan) {
          const meta = VIDEO_BY_ID.get(c.driveId);
          assertEqual(meta.brand, 'Titan Eye+', 'Chained Titan Eye+ brand');
          assertIncludes(
            meta.categories,
            'Digital Advertising',
            'Chained Digital Advertising category',
          );
        }
        await clickCardPlayPause(ctx.page, daTitan[0]);
        const p2 = await waitForVideoPlaying(ctx.page, daTitan[0].videoGlobalIndex);
        assertEqual(p2.paused, false, 'Chained Digital Advertising Titan Eye+ reel plays');
        await clickCardPlayPause(ctx.page, daTitan[0]);
        await waitForVideoPaused(ctx.page, daTitan[0].videoGlobalIndex);

        assertEqual(ctx.consoleErrors.length, 0, 'Zero console errors across chained journeys');
        assertEqual(ctx.pageErrors.length, 0, 'Zero page errors across chained journeys');
      } finally {
        await ctx.close();
      }
    },
  });
}
