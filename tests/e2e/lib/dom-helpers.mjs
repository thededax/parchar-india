import { ALL_DRIVE_IDS, DRIVE_ID_SET } from '../fixtures/catalog-oracle.mjs';

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function waitForPortfolioReady(page) {
  await page.waitForLoadState('domcontentloaded');
  await page.waitForSelector('main, h1', { timeout: 15000 });
  // Wait briefly for client hydration & reveal animations
  await page.waitForTimeout(400);
}

/**
 * Extracts all commercial reel cards on /portfolio or /, strictly excluding
 * any Blueprints / Concept Studies section.
 */
export async function getCommercialReelCards(page) {
  const knownIds = ALL_DRIVE_IDS;
  return await page.evaluate((idList) => {
    const knownSet = new Set(idList);

    const safeDecode = (s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return s;
      }
    };

    const extractId = (str) => {
      if (!str) return null;
      const decoded = safeDecode(str);
      for (const id of idList) {
        if (decoded.includes(id)) return id;
      }
      const apiMatch = decoded.match(/\/api\/drive-video\/([A-Za-z0-9_-]{20,})/);
      if (apiMatch) return apiMatch[1];
      const dMatch = decoded.match(/\/d\/([A-Za-z0-9_-]{20,})/);
      if (dMatch) return dMatch[1];
      const qMatch = decoded.match(/[?&]id=([A-Za-z0-9_-]{20,})/);
      if (qMatch) return qMatch[1];
      return null;
    };

    const isInsideBlueprints = (el) => {
      if (!el) return false;
      if (el.closest('#blueprints')) return true;
      const sec = el.closest('section');
      if (!sec) return false;
      const aria = (sec.getAttribute('aria-label') || '').toLowerCase();
      if (aria.includes('blueprint') || aria.includes('concept stud')) return true;
      const h2 = sec.querySelector('h2');
      if (h2 && /brand story blueprints|concept studies/i.test(h2.textContent || '')) {
        return true;
      }
      return false;
    };

    const findCardRoot = (startEl) => {
      const explicit = startEl.closest('article, [data-drive-id]');
      if (explicit && !isInsideBlueprints(explicit)) {
        // Ensure explicit element isn't just the <video> itself
        if (explicit.tagName !== 'VIDEO' && explicit.querySelector('button')) {
          return explicit;
        }
      }
      let cur = startEl;
      while (cur && cur.parentElement) {
        const parent = cur.parentElement;
        if (
          parent.tagName === 'SECTION' ||
          parent.tagName === 'MAIN' ||
          parent.tagName === 'BODY'
        ) {
          break;
        }
        if (parent.querySelectorAll('video').length > 1) {
          break;
        }
        if (parent.querySelector('h2')) {
          break;
        }
        if (parent.querySelectorAll('button').length > 4) {
          break;
        }
        cur = parent;
        if (cur.tagName === 'ARTICLE') break;
      }
      return cur;
    };

    const allVideos = Array.from(document.querySelectorAll('video'));
    const allButtons = Array.from(document.querySelectorAll('button'));
    const cardSet = new Set();
    const cards = [];

    const candidateSeeds = [
      ...allVideos,
      ...Array.from(document.querySelectorAll('[data-drive-id]')),
    ];

    for (const seed of candidateSeeds) {
      if (isInsideBlueprints(seed)) continue;
      const root = findCardRoot(seed);
      if (!root || cardSet.has(root)) continue;
      cardSet.add(root);

      const video = root.querySelector('video');
      const imgs = Array.from(root.querySelectorAll('img'));
      const iframes = Array.from(root.querySelectorAll('iframe'));
      const links = Array.from(root.querySelectorAll('a[href]'));

      let driveId =
        extractId(root.getAttribute('data-drive-id')) ||
        (video ? extractId(video.getAttribute('data-drive-id')) : null) ||
        (video ? extractId(video.getAttribute('src') || video.currentSrc) : null) ||
        (video ? extractId(video.getAttribute('poster')) : null);

      if (!driveId && video) {
        for (const source of video.querySelectorAll('source')) {
          driveId = extractId(source.getAttribute('src'));
          if (driveId) break;
        }
      }
      if (!driveId) {
        for (const img of imgs) {
          driveId = extractId(img.getAttribute('src'));
          if (driveId) break;
        }
      }
      if (!driveId) {
        for (const a of links) {
          driveId = extractId(a.getAttribute('href'));
          if (driveId) break;
        }
      }
      if (!driveId) {
        for (const ifr of iframes) {
          driveId = extractId(ifr.getAttribute('src'));
          if (driveId) break;
        }
      }

      const buttons = Array.from(root.querySelectorAll('button'));
      const playBtn =
        buttons.find((b) =>
          /play|pause/i.test(`${b.getAttribute('aria-label') || ''} ${b.textContent || ''}`),
        ) || buttons[0] || null;

      const heading = root.querySelector('h3, h4, h2');
      const mediaEl = video || imgs[0] || root;
      const mediaRect = mediaEl.getBoundingClientRect();
      const cardRect = root.getBoundingClientRect();

      const posterUrls = [];
      if (video && video.getAttribute('poster')) {
        posterUrls.push(video.getAttribute('poster'));
      }
      for (const img of imgs) {
        if (img.getAttribute('src')) {
          posterUrls.push(img.getAttribute('src'));
        }
      }

      cards.push({
        driveId,
        knownId: driveId ? knownSet.has(driveId) : false,
        titleText: (heading ? heading.textContent : '').trim(),
        fullText: (root.textContent || '').replace(/\s+/g, ' ').trim(),
        hasVideo: Boolean(video),
        videoGlobalIndex: video ? allVideos.indexOf(video) : -1,
        videoPaused: video ? video.paused : null,
        videoPreload: video ? video.getAttribute('preload') : null,
        videoSrc: video ? video.getAttribute('src') || video.currentSrc || '' : '',
        videoPoster: video ? video.getAttribute('poster') || '' : '',
        playButtonGlobalIndex: playBtn ? allButtons.indexOf(playBtn) : -1,
        playButtonAriaLabel: playBtn ? playBtn.getAttribute('aria-label') || '' : '',
        playButtonAriaPressed: playBtn ? playBtn.getAttribute('aria-pressed') : null,
        imgCount: imgs.length,
        imgs: imgs.map((im) => ({
          src: im.currentSrc || im.getAttribute('src') || '',
          complete: im.complete,
          naturalWidth: im.naturalWidth,
          naturalHeight: im.naturalHeight,
        })),
        posterUrls,
        hasIframeFallback: iframes.some((f) => /drive\.google\.com\/file\/d\//.test(f.src || '')),
        hasDriveLinkFallback: links.some((a) =>
          /drive\.google\.com\/file\/d\//.test(a.getAttribute('href') || ''),
        ),
        mediaRect: {
          width: mediaRect.width,
          height: mediaRect.height,
        },
        cardRect: {
          width: cardRect.width,
          height: cardRect.height,
        },
      });
    }

    return cards;
  }, knownIds);
}

export async function scrollAndVerifyAllPosters(page, cards) {
  const results = [];
  for (let i = 0; i < cards.length; i += 1) {
    const card = cards[i];
    if (card.videoGlobalIndex >= 0) {
      await page.locator('video').nth(card.videoGlobalIndex).scrollIntoViewIfNeeded();
    } else if (card.playButtonGlobalIndex >= 0) {
      await page.locator('button').nth(card.playButtonGlobalIndex).scrollIntoViewIfNeeded();
    }
    await page.waitForTimeout(80);
  }
  await page.waitForTimeout(400);

  const refreshed = await getCommercialReelCards(page);
  for (const card of refreshed) {
    let loadedImg = card.imgs.find((im) => im.complete && im.naturalWidth > 0) || null;
    let posterStatus = null;

    if (!loadedImg && card.videoPoster) {
      const resp = await page.request.get(card.videoPoster);
      posterStatus = resp.status();
      if (resp.ok()) {
        const contentType = resp.headers()['content-type'] || '';
        if (contentType.startsWith('image/')) {
          loadedImg = { src: card.videoPoster, complete: true, naturalWidth: 800, naturalHeight: 1422 };
        }
      }
    }

    results.push({
      driveId: card.driveId,
      loaded: Boolean(loadedImg),
      naturalWidth: loadedImg ? loadedImg.naturalWidth : 0,
      naturalHeight: loadedImg ? loadedImg.naturalHeight : 0,
      posterStatus,
    });
  }
  return results;
}

export async function clickCardPlayPause(page, card) {
  if (card.playButtonGlobalIndex >= 0) {
    const btn = page.locator('button').nth(card.playButtonGlobalIndex);
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    return;
  }
  if (card.videoGlobalIndex >= 0) {
    const vid = page.locator('video').nth(card.videoGlobalIndex);
    await vid.scrollIntoViewIfNeeded();
    await vid.click();
    return;
  }
  throw new Error(`No clickable play/pause target found for card ${card.driveId}`);
}

export async function getVideoState(page, videoGlobalIndex) {
  return await page.evaluate((idx) => {
    const v = document.querySelectorAll('video')[idx];
    if (!v) return null;
    return {
      paused: v.paused,
      currentTime: v.currentTime,
      readyState: v.readyState,
      networkState: v.networkState,
      videoWidth: v.videoWidth,
      videoHeight: v.videoHeight,
      errorCode: v.error ? v.error.code : null,
      errorMessage: v.error ? v.error.message || '' : '',
    };
  }, videoGlobalIndex);
}

export async function waitForVideoPlaying(page, videoGlobalIndex, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const st = await getVideoState(page, videoGlobalIndex);
    if (!st) throw new Error(`Video element at index ${videoGlobalIndex} disappeared`);
    if (st.errorCode !== null) {
      throw new Error(
        `Video error code ${st.errorCode} (${st.errorMessage}) on video index ${videoGlobalIndex}`,
      );
    }
    if (!st.paused && (st.currentTime > 0 || st.readyState >= 2)) {
      return st;
    }
    await page.waitForTimeout(200);
  }
  const finalState = await getVideoState(page, videoGlobalIndex);
  throw new Error(
    `Timed out waiting for video index ${videoGlobalIndex} to play: ${JSON.stringify(finalState)}`,
  );
}

export async function waitForVideoPaused(page, videoGlobalIndex, timeoutMs = 5000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const st = await getVideoState(page, videoGlobalIndex);
    if (!st) throw new Error(`Video element at index ${videoGlobalIndex} disappeared`);
    if (st.paused) return st;
    await page.waitForTimeout(100);
  }
  const finalState = await getVideoState(page, videoGlobalIndex);
  throw new Error(
    `Timed out waiting for video index ${videoGlobalIndex} to pause: ${JSON.stringify(finalState)}`,
  );
}

export async function getAllVideosPlaybackSummary(page) {
  return await page.evaluate(() => {
    const videos = Array.from(document.querySelectorAll('video'));
    const playingIndices = [];
    videos.forEach((v, idx) => {
      if (!v.paused) playingIndices.push(idx);
    });
    return {
      totalVideos: videos.length,
      playingCount: playingIndices.length,
      playingIndices,
    };
  });
}

/**
 * Clicks a filter button outside #blueprints matching exact label (with optional trailing count).
 */
export async function clickFilterButton(page, label) {
  const pattern = new RegExp(`^${escapeRegex(label)}(?:\\s*\\(?\\d+\\)?)?$`, 'i');
  const idx = await page.evaluate((regexSource) => {
    const re = new RegExp(regexSource, 'i');
    const allBtns = Array.from(document.querySelectorAll('button'));
    for (let i = 0; i < allBtns.length; i += 1) {
      const btn = allBtns[i];
      if (btn.closest('#blueprints')) continue;
      const sec = btn.closest('section');
      const secHeading = sec?.querySelector('h2')?.textContent || '';
      if (/brand story blueprints/i.test(secHeading)) continue;
      const text = (btn.textContent || '').replace(/\s+/g, ' ').trim();
      const aria = (btn.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
      if (re.test(text) || (aria && re.test(aria))) {
        return i;
      }
    }
    return -1;
  }, pattern.source);

  if (idx === -1) {
    // Fallback: check <select> dropdowns
    const selects = page.locator('select');
    const selectCount = await selects.count();
    for (let i = 0; i < selectCount; i += 1) {
      const sel = selects.nth(i);
      const options = await sel.locator('option').allTextContents();
      const match = options.find((opt) => pattern.test(opt.trim()));
      if (match) {
        await sel.selectOption({ label: match.trim() });
        await page.waitForTimeout(200);
        return;
      }
    }
    throw new Error(`Filter button/option "${label}" not found on page`);
  }

  const targetBtn = page.locator('button').nth(idx);
  await targetBtn.scrollIntoViewIfNeeded();
  await targetBtn.click();
  await page.waitForTimeout(250);
}

export async function getBlueprintsSectionInfo(page) {
  const knownIds = ALL_DRIVE_IDS;
  return await page.evaluate((idList) => {
    let section = document.querySelector('#blueprints');
    if (!section) {
      const sections = Array.from(document.querySelectorAll('section'));
      section =
        sections.find((s) =>
          /brand story blueprints/i.test(s.querySelector('h2, h3')?.textContent || s.textContent || ''),
        ) || null;
    }
    if (!section) return null;

    const text = (section.textContent || '').replace(/\s+/g, ' ').trim();
    const links = Array.from(section.querySelectorAll('a[href]')).map((a) => ({
      href: a.getAttribute('href') || '',
      text: (a.textContent || '').replace(/\s+/g, ' ').trim(),
    }));
    const videoCount = section.querySelectorAll('video').length;
    const driveIdsFound = idList.filter((id) => section.innerHTML.includes(id));

    return {
      id: section.id || null,
      text,
      links,
      videoCount,
      driveIdsFound,
    };
  }, knownIds);
}

export async function checkViewportMetrics(page) {
  return await page.evaluate(() => ({
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight,
    scrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
  }));
}

export { DRIVE_ID_SET };
