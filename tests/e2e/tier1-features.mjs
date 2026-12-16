import {
  ALL_DRIVE_IDS,
  BRANDS,
  CATEGORIES,
  CONCEPT_STUDIES,
  DRIVE_ID_SET,
  EXPECTED_BRAND_COUNTS,
  FORMATS,
  STREAM_PROBES,
  VIDEO_BY_ID,
} from './fixtures/catalog-oracle.mjs';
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
  getBlueprintsSectionInfo,
  getCommercialReelCards,
  scrollAndVerifyAllPosters,
  waitForPortfolioReady,
  waitForVideoPaused,
  waitForVideoPlaying,
} from './lib/dom-helpers.mjs';

export function registerTier1Tests(registry) {
  // ---------------------------------------------------------------------------
  // F1: 22-Video Catalog Data & Presence on /portfolio (>= 5 checks)
  // ---------------------------------------------------------------------------
  registry.add({
    id: 'T1-F1-01',
    tier: 1,
    feature: 'F1:Catalog',
    name: 'All 22 Drive IDs appear once each on /portfolio with zero duplicates and clean metadata',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        const res = await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
        assertEqual(res.status(), 200, 'GET /portfolio HTTP status');
        await waitForPortfolioReady(ctx.page);

        const cards = await getCommercialReelCards(ctx.page);
        // Check 1: Exact count === 22
        assertEqual(cards.length, 22, 'Total commercial reel cards on /portfolio');

        // Check 2: Zero missing & zero duplicate Drive IDs
        const seenIds = new Set();
        for (const card of cards) {
          assert(card.driveId, `Card "${card.titleText}" must expose a valid Drive ID`);
          assert(DRIVE_ID_SET.has(card.driveId), `Unexpected Drive ID "${card.driveId}"`);
          assert(!seenIds.has(card.driveId), `Duplicate Drive ID "${card.driveId}"`);
          seenIds.add(card.driveId);
        }
        assertEqual(seenIds.size, 22, 'Unique Drive ID count');
        for (const expectedId of ALL_DRIVE_IDS) {
          assert(seenIds.has(expectedId), `Missing Drive ID from ORIGINAL_REQUEST: ${expectedId}`);
        }

        // Check 3: Human-readable titles (not raw .mov/.mp4 filenames)
        for (const card of cards) {
          const title = card.titleText || '';
          assertGreaterThan(title.length, 2, `Card ${card.driveId} should have a readable title`);
          assert(
            !/\.(mov|mp4)$/i.test(title),
            `Card ${card.driveId} title "${title}" must be human-readable, not raw filename`,
          );
        }

        // Check 4: Brand, category, and format metadata visible on cards
        for (const card of cards) {
          const meta = VIDEO_BY_ID.get(card.driveId);
          assertIncludes(
            card.fullText.toLowerCase(),
            meta.brand.toLowerCase(),
            `Card ${card.driveId} should display brand "${meta.brand}"`,
          );
          const hasAnyCat = meta.categories.some((c) =>
            card.fullText.toLowerCase().includes(c.toLowerCase()),
          );
          assert(hasAnyCat, `Card ${card.driveId} should display category label`);
        }

        // Check 5: 9:16 vertical reel framing (height > width, portrait proportion)
        for (const card of cards) {
          assertGreaterThan(card.mediaRect.width, 100, `Card ${card.driveId} rendered width`);
          assertGreaterThan(
            card.mediaRect.height,
            card.mediaRect.width,
            `Card ${card.driveId} must be portrait 9:16 (height > width)`,
          );
          const ratio = card.mediaRect.width / card.mediaRect.height;
          assert(
            ratio >= 0.45 && ratio <= 0.68,
            `Card ${card.driveId} aspect ratio (${ratio.toFixed(3)}) should match 9:16 (~0.5625)`,
          );
        }

        assertEqual(ctx.consoleErrors.length, 0, 'Console errors on /portfolio');
        assertEqual(ctx.pageErrors.length, 0, 'Uncaught page errors on /portfolio');
      } finally {
        await ctx.close();
      }
    },
  });

  // ---------------------------------------------------------------------------
  // F2: Same-Origin Drive HTTP 206 Range Streaming Proxy (>= 5 checks)
  // ---------------------------------------------------------------------------
  registry.add({
    id: 'T1-F2-01',
    tier: 1,
    feature: 'F2:RangeProxy',
    name: 'HTTP 206 Range streaming works for .mov <100MB, .mov >100MB, .mp4 <100MB, and .mp4 >100MB',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        const targets = [
          { label: '.mov <100MB', id: STREAM_PROBES.movSmall },
          { label: '.mov >100MB', id: STREAM_PROBES.movLarge },
          { label: '.mp4 <100MB', id: STREAM_PROBES.mp4Small },
          { label: '.mp4 >100MB', id: STREAM_PROBES.mp4Large },
        ];

        for (const target of targets) {
          const resp = await ctx.page.request.get(`${baseUrl}/api/drive-video/${target.id}`, {
            headers: { Range: 'bytes=0-1048575' },
          });
          assertEqual(resp.status(), 206, `${target.label} (${target.id}) HTTP 206 Range status`);

          const headers = resp.headers();
          assertEqual(
            (headers['content-type'] || '').split(';')[0].trim().toLowerCase(),
            'video/mp4',
            `${target.label} Content-Type`,
          );
          assertEqual(
            (headers['accept-ranges'] || '').toLowerCase(),
            'bytes',
            `${target.label} Accept-Ranges`,
          );
          assertIncludes(
            headers['content-range'] || '',
            'bytes 0-1048575/',
            `${target.label} Content-Range`,
          );
          assert(
            !(headers['content-disposition'] || '').toLowerCase().includes('attachment'),
            `${target.label} must NOT send Content-Disposition: attachment`,
          );
          assert(
            (headers['cross-origin-resource-policy'] || '').toLowerCase() !== 'same-site',
            `${target.label} must NOT expose CORP: same-site`,
          );

          const buf = await resp.body();
          assertEqual(buf.length, 1048576, `${target.label} exact 1MB Range payload length`);
          // Verify valid ISOBMFF header (ftyp box at offset 4..8), not HTML virus warning
          const boxType = buf.subarray(4, 8).toString('ascii');
          assertEqual(boxType, 'ftyp', `${target.label} ISOBMFF ftyp signature`);
        }

        // Check 5: HEAD request on allowlisted ID returns 200 + video/mp4 + Accept-Ranges
        const headResp = await ctx.page.request.head(
          `${baseUrl}/api/drive-video/${STREAM_PROBES.movLarge}`,
        );
        assertEqual(headResp.status(), 200, 'HEAD on allowlisted Drive ID');
        const headHeaders = headResp.headers();
        assertEqual(
          (headHeaders['content-type'] || '').split(';')[0].trim().toLowerCase(),
          'video/mp4',
          'HEAD Content-Type',
        );
        assertEqual((headHeaders['accept-ranges'] || '').toLowerCase(), 'bytes', 'HEAD Accept-Ranges');
      } finally {
        await ctx.close();
      }
    },
  });

  // ---------------------------------------------------------------------------
  // F3: Verified 9:16 Poster Thumbnails & Zero-Preload Initial Load (>= 5 checks)
  // ---------------------------------------------------------------------------
  registry.add({
    id: 'T1-F3-01',
    tier: 1,
    feature: 'F3:Posters',
    name: 'All 22 poster images load cleanly (naturalWidth > 0) and trigger 0 video streams on load',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      const videoRequests = [];
      ctx.page.on('request', (req) => {
        if (req.url().includes('/api/drive-video/')) {
          videoRequests.push(req.url());
        }
      });

      try {
        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'networkidle' });
        await waitForPortfolioReady(ctx.page);

        // Check 1: Zero /api/drive-video/ requests fired automatically on initial load
        assertEqual(
          videoRequests.length,
          0,
          'Initial /portfolio load must not trigger eager video Range streams',
        );

        const cards = await getCommercialReelCards(ctx.page);
        assertEqual(cards.length, 22, '22 cards present for poster verification');

        // Check 2: Every video element uses preload="none" (or metadata if lazy-mounted)
        for (const card of cards) {
          if (card.hasVideo) {
            assertEqual(
              card.videoPreload,
              'none',
              `Video ${card.driveId} should have preload="none" to prevent 22 concurrent streams`,
            );
          }
        }

        // Check 3-5: Scroll all 22 cards into view, verify every poster loads with naturalWidth > 0 & portrait ratio
        const posterResults = await scrollAndVerifyAllPosters(ctx.page, cards);
        assertEqual(posterResults.length, 22, 'Poster check results count');
        for (const pr of posterResults) {
          assert(pr.loaded, `Poster image for ${pr.driveId} failed to load`);
          assertGreaterThan(pr.naturalWidth, 0, `Poster naturalWidth for ${pr.driveId}`);
          assertGreaterThan(
            pr.naturalHeight,
            pr.naturalWidth,
            `Poster for ${pr.driveId} should be portrait (${pr.naturalWidth}x${pr.naturalHeight})`,
          );
        }

        assertEqual(ctx.consoleErrors.length, 0, 'Console errors during poster load');
        assertEqual(ctx.pageErrors.length, 0, 'Page errors during poster load');
      } finally {
        await ctx.close();
      }
    },
  });

  // ---------------------------------------------------------------------------
  // F4: Click Play/Pause, Single-Active-Video Invariant (>= 5 checks)
  // ---------------------------------------------------------------------------
  registry.add({
    id: 'T1-F4-01',
    tier: 1,
    feature: 'F4:Playback',
    name: 'Videos start paused, Play/Pause toggles playback, and starting a second video pauses the first',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        const cards = await getCommercialReelCards(ctx.page);
        assertGreaterThan(cards.length, 2, 'Need >= 2 cards to verify single-active behavior');

        // Check 1: All videos start paused on load
        for (const card of cards) {
          assert(card.hasVideo, `Card ${card.driveId} should render a <video> element`);
          assertEqual(card.videoPaused, true, `Video ${card.driveId} must start paused`);
          assert(
            card.playButtonGlobalIndex >= 0,
            `Card ${card.driveId} must expose an accessible Play/Pause button`,
          );
        }

        // Pick one .mov card and one .mp4 card for real playback verification
        const firstCard =
          cards.find((c) => c.driveId === STREAM_PROBES.movSmall) || cards[0];
        const secondCard =
          cards.find((c) => c.driveId === STREAM_PROBES.mp4Small) || cards[1];

        // Check 2: Click Play on first card -> starts playback
        await clickCardPlayPause(ctx.page, firstCard);
        const playing1 = await waitForVideoPlaying(ctx.page, firstCard.videoGlobalIndex);
        assertEqual(playing1.paused, false, 'First video should be playing after Play click');
        assert(
          playing1.currentTime > 0 || playing1.readyState >= 2,
          'First video should have currentTime > 0 or readyState >= 2',
        );

        // Check 3: Click Pause on first card -> pauses
        await clickCardPlayPause(ctx.page, firstCard);
        const paused1 = await waitForVideoPaused(ctx.page, firstCard.videoGlobalIndex);
        assertEqual(paused1.paused, true, 'First video should pause when Pause is clicked');

        // Check 4: Play first card again, then play second card -> first pauses automatically
        await clickCardPlayPause(ctx.page, firstCard);
        await waitForVideoPlaying(ctx.page, firstCard.videoGlobalIndex);

        await clickCardPlayPause(ctx.page, secondCard);
        const playing2 = await waitForVideoPlaying(ctx.page, secondCard.videoGlobalIndex);
        assertEqual(playing2.paused, false, 'Second video should be playing');

        const firstAfterSwitch = await waitForVideoPaused(ctx.page, firstCard.videoGlobalIndex);
        assertEqual(
          firstAfterSwitch.paused,
          true,
          'First video must automatically pause when second video plays',
        );

        // Check 5: Global playback invariant (only 1 playing video)
        const summary = await getAllVideosPlaybackSummary(ctx.page);
        assertEqual(summary.playingCount, 1, 'Exactly 1 video should be playing at a time');

        assertEqual(ctx.consoleErrors.length, 0, 'Console errors during video playback');
        assertEqual(ctx.pageErrors.length, 0, 'Page errors during video playback');
      } finally {
        await ctx.close();
      }
    },
  });

  // ---------------------------------------------------------------------------
  // F5: Categorized /portfolio Reels & Multi-Axis Filters (>= 5 checks)
  // ---------------------------------------------------------------------------
  registry.add({
    id: 'T1-F5-01',
    tier: 1,
    feature: 'F5:Filters',
    name: 'Category, Brand, and Format filters update visible reels accurately and reset cleanly',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        // Check 1: Content Creation excludes Digital-Advertising-only videos (#19, #20)
        await clickFilterButton(ctx.page, 'Content Creation');
        let cards = await getCommercialReelCards(ctx.page);
        assertGreaterThan(cards.length, 0, 'Content Creation should show matching reels');
        assertLessThanOrEqual(cards.length, 20, 'Content Creation should exclude DA-only reels');
        for (const c of cards) {
          const meta = VIDEO_BY_ID.get(c.driveId);
          assertIncludes(
            meta.categories,
            'Content Creation',
            `Reel ${c.driveId} under Content Creation filter must belong to Content Creation`,
          );
        }

        // Check 2: Digital Advertising excludes Content-Creation-only videos (#5, #7, #10, #11, #13, #16)
        await clickFilterButton(ctx.page, 'Digital Advertising');
        cards = await getCommercialReelCards(ctx.page);
        assertGreaterThan(cards.length, 0, 'Digital Advertising should show matching reels');
        assertLessThanOrEqual(cards.length, 16, 'Digital Advertising should exclude CC-only reels');
        for (const c of cards) {
          const meta = VIDEO_BY_ID.get(c.driveId);
          assertIncludes(
            meta.categories,
            'Digital Advertising',
            `Reel ${c.driveId} under Digital Advertising filter must belong to Digital Advertising`,
          );
        }

        // Reset category to All
        await clickFilterButton(ctx.page, 'All');
        cards = await getCommercialReelCards(ctx.page);
        assertEqual(cards.length, 22, 'Resetting category to All restores 22 reels');

        // Check 3: All 5 Brand filters show exact counts (8, 6, 3, 2, 3)
        for (const brand of BRANDS) {
          await clickFilterButton(ctx.page, brand);
          const brandCards = await getCommercialReelCards(ctx.page);
          assertEqual(
            brandCards.length,
            EXPECTED_BRAND_COUNTS[brand],
            `Brand "${brand}" filtered count`,
          );
          for (const bc of brandCards) {
            assertEqual(
              VIDEO_BY_ID.get(bc.driveId).brand,
              brand,
              `Filtered reel ${bc.driveId} brand`,
            );
          }
        }
        await clickFilterButton(ctx.page, 'All Brands');

        // Check 4: All 3 Format filters partition the 22 reels accurately
        let formatSum = 0;
        const formatSeenIds = new Set();
        for (const fmt of FORMATS) {
          await clickFilterButton(ctx.page, fmt);
          const fmtCards = await getCommercialReelCards(ctx.page);
          assertGreaterThan(fmtCards.length, 0, `Format "${fmt}" should have >0 reels`);
          formatSum += fmtCards.length;
          for (const fc of fmtCards) {
            formatSeenIds.add(fc.driveId);
            const allowedFormats = VIDEO_BY_ID.get(fc.driveId).formats;
            assertIncludes(
              allowedFormats,
              fmt,
              `Reel ${fc.driveId} under format "${fmt}" must match format`,
            );
          }
        }
        assertEqual(formatSum, 22, 'Sum of reels across 3 exclusive formats');
        assertEqual(formatSeenIds.size, 22, 'All 22 unique reels covered across formats');

        // Check 5: Resetting format to All Formats restores 22 reels
        await clickFilterButton(ctx.page, 'All Formats');
        const restored = await getCommercialReelCards(ctx.page);
        assertEqual(restored.length, 22, 'All Formats restores 22 reels');
      } finally {
        await ctx.close();
      }
    },
  });

  // ---------------------------------------------------------------------------
  // F6: Separation of 5 Bihar Concept Studies ("Brand Story Blueprints") (>= 5 checks)
  // ---------------------------------------------------------------------------
  registry.add({
    id: 'T1-F6-01',
    tier: 1,
    feature: 'F6:ConceptStudiesSeparation',
    name: '5 Bihar Concept Studies remain cleanly separated under Brand Story Blueprints on /portfolio',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);

        // Check 1: Brand Story Blueprints section exists
        const bp = await getBlueprintsSectionInfo(ctx.page);
        assert(bp !== null, 'Brand Story Blueprints section must exist on /portfolio');
        assertIncludes(
          bp.text.toLowerCase(),
          'brand story blueprints',
          'Section heading must clearly say Brand Story Blueprints',
        );

        // Check 2: Zero video elements or Google Drive IDs inside Brand Story Blueprints
        assertEqual(bp.videoCount, 0, 'Brand Story Blueprints must contain 0 <video> elements');
        assertEqual(
          bp.driveIdsFound.length,
          0,
          'Brand Story Blueprints must contain 0 Google Drive reel IDs',
        );

        // Check 3: All 5 Bihar Concept Studies & their /portfolio/[slug] links appear in Blueprints
        for (const cs of CONCEPT_STUDIES) {
          assertIncludes(bp.text, cs.title, `Concept Study "${cs.title}" present in Blueprints`);
          const hasLink = bp.links.some((l) => l.href.includes(`/portfolio/${cs.slug}`));
          assert(hasLink, `Concept Study link /portfolio/${cs.slug} present in Blueprints`);
        }

        // Check 4: Zero Concept Study titles inside Commercial Reels cards
        const reelCards = await getCommercialReelCards(ctx.page);
        for (const rc of reelCards) {
          for (const cs of CONCEPT_STUDIES) {
            assert(
              !rc.titleText.toLowerCase().includes(cs.title.toLowerCase()),
              `Concept study "${cs.title}" must not appear in Commercial Reels grid`,
            );
          }
        }

        // Check 5: Filtering Commercial Reels keeps Blueprints intact & clicking a Blueprint opens detail page
        await clickFilterButton(ctx.page, 'Mia by Tanishq');
        const bpAfterFilter = await getBlueprintsSectionInfo(ctx.page);
        assert(bpAfterFilter !== null, 'Blueprints section remains visible when reels filtered');
        for (const cs of CONCEPT_STUDIES) {
          assertIncludes(
            bpAfterFilter.text,
            cs.title,
            `Concept Study "${cs.title}" stays intact after reel filter`,
          );
        }

        await ctx.page.locator(`a[href*="/portfolio/${CONCEPT_STUDIES[0].slug}"]`).first().click();
        await ctx.page.waitForURL(`**/portfolio/${CONCEPT_STUDIES[0].slug}`, { timeout: 10000 });
        const detailText = await ctx.page.locator('main').innerText();
        assertIncludes(detailText, CONCEPT_STUDIES[0].title, 'Detail page shows study title');
      } finally {
        await ctx.close();
      }
    },
  });

  // ---------------------------------------------------------------------------
  // F7: Uncluttered Vintage Parcharak Editorial Tokens (>= 5 checks)
  // ---------------------------------------------------------------------------
  registry.add({
    id: 'T1-F7-01',
    tier: 1,
    feature: 'F7:DesignTokens',
    name: 'Vintage Parcharak palette, typography, and non-overlapping sticky controls render cleanly',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        await ctx.page.goto(`${baseUrl}/portfolio`, { waitUntil: 'networkidle' });
        await waitForPortfolioReady(ctx.page);

        const designAudit = await ctx.page.evaluate(() => {
          const bodyStyle = getComputedStyle(document.body);
          const h1 = document.querySelector('h1');
          const h1Style = h1 ? getComputedStyle(h1) : null;
          const nav = document.querySelector('header, nav');
          const navRect = nav ? nav.getBoundingClientRect() : null;
          const sticky = Array.from(document.querySelectorAll('section')).find((s) =>
            getComputedStyle(s).position === 'sticky',
          );
          const stickyRect = sticky ? sticky.getBoundingClientRect() : null;
          const brokenImgs = Array.from(document.querySelectorAll('img')).filter(
            (img) => img.complete && img.naturalWidth === 0,
          ).length;

          return {
            bodyBg: bodyStyle.backgroundColor,
            bodyFont: bodyStyle.fontFamily,
            h1Color: h1Style ? h1Style.color : '',
            h1Font: h1Style ? h1Style.fontFamily : '',
            navHeight: navRect ? navRect.height : 0,
            stickyTop: stickyRect ? stickyRect.top : null,
            brokenImgs,
            fontsLoaded: document.fonts ? document.fonts.size : 0,
          };
        });

        // Check 1: Vintage cream background rgb(245, 235, 208) = #F5EBD0
        assertEqual(designAudit.bodyBg, 'rgb(245, 235, 208)', 'Body vintage-cream background');
        // Check 2: Vintage maroon heading rgb(122, 30, 30) = #7A1E1E
        assertEqual(designAudit.h1Color, 'rgb(122, 30, 30)', 'H1 vintage-maroon color');
        // Check 3: Editorial typography loaded (Cinzel on H1, Lato on body)
        assertIncludes(designAudit.h1Font.toLowerCase(), 'cinzel', 'H1 Cinzel font');
        assertIncludes(designAudit.bodyFont.toLowerCase(), 'lato', 'Body Lato font');
        // Check 4: Zero broken images anywhere on page
        assertEqual(designAudit.brokenImgs, 0, 'Zero broken images');
        // Check 5: Sticky filter bar clears fixed header without overlapping
        if (designAudit.stickyTop !== null && designAudit.navHeight > 0) {
          assertGreaterThan(
            designAudit.stickyTop,
            designAudit.navHeight - 2,
            'Sticky filter section clears top navbar',
          );
        }
      } finally {
        await ctx.close();
      }
    },
  });

  // ---------------------------------------------------------------------------
  // F8: Curated Commercial Reels on Homepage (/) (>= 5 checks)
  // ---------------------------------------------------------------------------
  registry.add({
    id: 'T1-F8-01',
    tier: 1,
    feature: 'F8:HomeReels',
    name: 'Homepage renders curated commercial reels with Play/Pause, single-active behavior & distinct Blueprints',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      const videoRequests = [];
      ctx.page.on('request', (req) => {
        if (req.url().includes('/api/drive-video/')) videoRequests.push(req.url());
      });

      try {
        const res = await ctx.page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
        assertEqual(res.status(), 200, 'GET / HTTP status');
        await waitForPortfolioReady(ctx.page);

        // Check 1: Zero eager video streams on initial homepage load
        assertEqual(videoRequests.length, 0, 'Homepage triggers 0 video Range requests on load');

        // Check 2: Curated commercial reels (4 to 6 unique valid Drive IDs)
        const homeCards = await getCommercialReelCards(ctx.page);
        assert(
          homeCards.length >= 4 && homeCards.length <= 6,
          `Homepage should showcase 4-6 curated reels (found ${homeCards.length})`,
        );
        const homeIds = new Set(homeCards.map((c) => c.driveId).filter(Boolean));
        assertEqual(homeIds.size, homeCards.length, 'Homepage curated reel Drive IDs must be unique');
        for (const id of homeIds) {
          assert(DRIVE_ID_SET.has(id), `Homepage Drive ID ${id} must belong to the 22-video catalog`);
        }

        // Check 3: All homepage posters load cleanly & videos start paused
        for (const card of homeCards) {
          assertEqual(card.videoPaused, true, `Homepage reel ${card.driveId} starts paused`);
        }
        const posterChecks = await scrollAndVerifyAllPosters(ctx.page, homeCards);
        for (const p of posterChecks) {
          assert(p.loaded && p.naturalWidth > 0, `Homepage poster ${p.driveId} failed to load`);
        }

        // Check 4: Play/Pause + single-active-video behavior on homepage
        await clickCardPlayPause(ctx.page, homeCards[0]);
        const p1 = await waitForVideoPlaying(ctx.page, homeCards[0].videoGlobalIndex);
        assertEqual(p1.paused, false, 'Homepage reel 1 plays on click');

        await clickCardPlayPause(ctx.page, homeCards[1]);
        const p2 = await waitForVideoPlaying(ctx.page, homeCards[1].videoGlobalIndex);
        assertEqual(p2.paused, false, 'Homepage reel 2 plays on click');
        const p1After = await waitForVideoPaused(ctx.page, homeCards[0].videoGlobalIndex);
        assertEqual(p1After.paused, true, 'Homepage reel 1 pauses when reel 2 starts');

        // Pause reel 2 cleanly
        await clickCardPlayPause(ctx.page, homeCards[1]);
        await waitForVideoPaused(ctx.page, homeCards[1].videoGlobalIndex);

        // Check 5: Homepage links to /portfolio and retains Concept Studies distinction
        const portfolioCtaCount = await ctx.page.locator('a[href="/portfolio"]').count();
        assertGreaterThan(portfolioCtaCount, 0, 'Homepage has CTA link to /portfolio');
        const homeBody = await ctx.page.locator('main').innerText();
        assertIncludes(homeBody.toLowerCase(), 'concept studies', 'Homepage labels Concept Studies');

        assertEqual(ctx.consoleErrors.length, 0, 'Console errors on /');
        assertEqual(ctx.pageErrors.length, 0, 'Page errors on /');
      } finally {
        await ctx.close();
      }
    },
  });

  // ---------------------------------------------------------------------------
  // F9: /services Cross-Links to Filtered /portfolio (>= 5 checks)
  // ---------------------------------------------------------------------------
  registry.add({
    id: 'T1-F9-01',
    tier: 1,
    feature: 'F9:ServicesCrossLinks',
    name: '/services links Content Creation and Digital Advertising directly to pre-filtered /portfolio',
    async fn({ browser, baseUrl }) {
      const ctx = await createTrackedContext(browser);
      try {
        const res = await ctx.page.goto(`${baseUrl}/services`, { waitUntil: 'domcontentloaded' });
        assertEqual(res.status(), 200, 'GET /services HTTP status');
        await waitForPortfolioReady(ctx.page);

        // Check 1 & 2: #content-creation and #digital-advertising have /portfolio?category=... links
        const ccLink = ctx.page
          .locator('#content-creation a[href*="/portfolio"][href*="category="]')
          .first();
        const daLink = ctx.page
          .locator('#digital-advertising a[href*="/portfolio"][href*="category="]')
          .first();

        assertEqual(await ccLink.count(), 1, '#content-creation must link to /portfolio?category=...');
        assertEqual(await daLink.count(), 1, '#digital-advertising must link to /portfolio?category=...');

        const ccHref = (await ccLink.getAttribute('href')) || '';
        const daHref = (await daLink.getAttribute('href')) || '';
        assert(
          /content[-+\s%20]*creation/i.test(decodeURIComponent(ccHref)),
          `Content Creation link "${ccHref}" must target Content Creation category`,
        );
        assert(
          /digital[-+\s%20]*advertising/i.test(decodeURIComponent(daHref)),
          `Digital Advertising link "${daHref}" must target Digital Advertising category`,
        );

        // Check 3: Clicking Content Creation link navigates to pre-filtered /portfolio
        await ccLink.click();
        await ctx.page.waitForURL(/\/portfolio\?.*category=/i, { timeout: 10000 });
        await waitForPortfolioReady(ctx.page);
        let cards = await getCommercialReelCards(ctx.page);
        assertGreaterThan(cards.length, 0, 'Pre-filtered Content Creation shows >0 reels');
        assertLessThanOrEqual(cards.length, 20, 'Pre-filtered Content Creation excludes DA-only');
        for (const c of cards) {
          assertIncludes(
            VIDEO_BY_ID.get(c.driveId).categories,
            'Content Creation',
            `Pre-filtered reel ${c.driveId} belongs to Content Creation`,
          );
        }

        // Check 4: Navigate back to /services and click Digital Advertising link
        await ctx.page.goto(`${baseUrl}/services`, { waitUntil: 'domcontentloaded' });
        await waitForPortfolioReady(ctx.page);
        await ctx.page
          .locator('#digital-advertising a[href*="/portfolio"][href*="category="]')
          .first()
          .click();
        await ctx.page.waitForURL(/\/portfolio\?.*category=/i, { timeout: 10000 });
        await waitForPortfolioReady(ctx.page);
        cards = await getCommercialReelCards(ctx.page);
        assertGreaterThan(cards.length, 0, 'Pre-filtered Digital Advertising shows >0 reels');
        assertLessThanOrEqual(cards.length, 16, 'Pre-filtered Digital Advertising excludes CC-only');
        for (const c of cards) {
          assertIncludes(
            VIDEO_BY_ID.get(c.driveId).categories,
            'Digital Advertising',
            `Pre-filtered reel ${c.driveId} belongs to Digital Advertising`,
          );
        }

        // Check 5: Cold load of /portfolio?category=content-creation works cleanly
        await ctx.page.goto(`${baseUrl}/portfolio?category=content-creation`, {
          waitUntil: 'domcontentloaded',
        });
        await waitForPortfolioReady(ctx.page);
        const coldCards = await getCommercialReelCards(ctx.page);
        assertGreaterThan(coldCards.length, 0, 'Cold load ?category=content-creation renders reels');
        assertLessThanOrEqual(coldCards.length, 20, 'Cold load excludes DA-only reels');
        assertEqual(ctx.consoleErrors.length, 0, 'Console errors across /services -> /portfolio');
        assertEqual(ctx.pageErrors.length, 0, 'Page errors across /services -> /portfolio');
      } finally {
        await ctx.close();
      }
    },
  });

  // Extra check: ensure all Category/Brand/Format label constants are exported cleanly
  assertEqual(CATEGORIES.length, 2, 'Oracle categories count');
  assertEqual(BRANDS.length, 5, 'Oracle brands count');
  assertEqual(FORMATS.length, 3, 'Oracle formats count');
}
