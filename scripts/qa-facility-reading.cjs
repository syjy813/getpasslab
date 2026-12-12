const assert = require('node:assert/strict');
const { chromium } = require(process.env.QA_PLAYWRIGHT_MODULE || 'playwright');
const { openFacilityToc } = require('./facility-toc-qa.cjs');

const { held, checkHeld } = require('./current-chapter-holds.cjs');
const base = (process.env.QA_BASE_URL || 'http://127.0.0.1:4321').replace(/\/$/, '');
const route = '/facility-management/intro/daegonggong/';
const formerChapterRoute = '/computer-literacy/written/computer-basics/computer-classification/';
const chapterRoute = held(formerChapterRoute) ? '/computer-literacy/written/computer-basics/cpu-operations-control/' : formerChapterRoute;
const isPrivatePreview = process.env.QA_FACILITY_PREVIEW === '1';

async function measureLayout(page, sideSelector) {
  return page.evaluate(sideSelector => {
    const breadcrumb = document.querySelector('main .breadcrumb');
    const breadcrumbStyle = getComputedStyle(breadcrumb);
    const { x, y, width } = breadcrumb.getBoundingClientRect();
    const title = document.querySelector('main .reading-title-row');
    const { x: titleX } = title.querySelector('h1').getBoundingClientRect();
    const { width: titleRowWidth } = title.getBoundingClientRect();
    const side = document.querySelector(sideSelector);
    const sideBounds = side.getBoundingClientRect();
    const divider = getComputedStyle(side, '::after');
    const visible = getComputedStyle(side).display !== 'none';
    return {
      breadcrumb: { x, y, width, font: breadcrumbStyle.fontSize, gap: breadcrumbStyle.gap, color: breadcrumbStyle.color },
      titleRow: { x: titleX, width: titleRowWidth },
      side: visible ? {
        x: sideBounds.x, y: sideBounds.y, width: sideBounds.width,
        divider: [divider.content, divider.right, divider.width, divider.backgroundColor, divider.top, divider.bottom],
      } : null,
    };
  }, sideSelector);
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.QA_CHROMIUM_EXECUTABLE || undefined });
  try {
    const context = await browser.newContext();
    await context.route('**/*', request => new URL(request.request().url()).origin === new URL(base).origin
      ? request.continue() : request.abort());
    const page = await context.newPage();
    const chapter = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(String(error)));
    for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 850 });
      await chapter.setViewportSize({ width, height: 850 });
      if(held(formerChapterRoute)) await checkHeld(chapter,base,formerChapterRoute);
      const [articleResponse, chapterResponse] = await Promise.all([page.goto(base + route), chapter.goto(base + chapterRoute)]);
      assert.equal(articleResponse.status(), 200);
      assert.equal(chapterResponse.status(), 200);
      const facilityLayout = await measureLayout(page, '.facility-article-side');
      const chapterLayout = await measureLayout(chapter, '.chapter-side');
      assert.deepEqual(facilityLayout, chapterLayout, `Reading layout at ${width}px`);
      const share = page.getByRole('button', { name: '공유하기', exact: true });
      if (!isPrivatePreview) await share.waitFor();
      assert.equal(await share.count(), isPrivatePreview ? 0 : 1);
      assert.equal(await page.locator('.facility-article header .card-label').count(), 0);
      assert.equal(await page.locator('.breadcrumb a[href="/facility-management/intro/"]').count(), 1);
      assert.equal(await page.locator('.facility-toc-sidebar').isVisible(), width >= 1024);
      assert.equal(await page.locator('.facility-toc').isVisible(), width < 1024);

      const bar = page.locator('.facility-reading-progress');
      await page.waitForFunction(() => document.querySelector('.facility-reading-progress').style.getPropertyValue('--reading-progress') === '0');
      const measure = await bar.evaluate(el => {
        const rect = el.getBoundingClientRect();
        const gnb = document.querySelector('.gnb').getBoundingClientRect();
        return { gap: rect.top - gnb.bottom, height: rect.height, width: rect.width, viewport: document.documentElement.clientWidth };
      });
      assert(Math.abs(measure.gap) < 1, 'progress sits immediately below GNB');
      assert.equal(measure.height, 3);
      assert.equal(measure.width, measure.viewport);

      const toc = await openFacilityToc(page);
      const first = toc.locator('a').first();
      const target = await first.getAttribute('href');
      await first.focus();
      await first.press('Enter');
      await page.waitForFunction(target => decodeURIComponent(location.hash) === target, target);
      await page.waitForFunction(target => [...document.querySelectorAll('[data-facility-toc] [aria-current="location"]')]
        .some(link => link.getAttribute('href') === target), target);
      const firstProgress = Number(await bar.evaluate(el => el.style.getPropertyValue('--reading-progress')));
      assert(firstProgress > 0 && firstProgress < 1);

      const second = toc.locator('a').nth(1);
      const secondTarget = await second.getAttribute('href');
      await page.evaluate(id => document.getElementById(id).scrollIntoView(), secondTarget.slice(1));
      await page.waitForFunction(target => [...document.querySelectorAll('[data-facility-toc] [aria-current="location"]')]
        .some(link => link.getAttribute('href') === target), secondTarget);
      assert.equal(await first.getAttribute('aria-current'), null);
      const nextProgress = Number(await bar.evaluate(el => el.style.getPropertyValue('--reading-progress')));
      assert(nextProgress > firstProgress);
      if (width >= 1024) {
        const sidebar = await toc.boundingBox();
        assert(sidebar && sidebar.y >= 64 && sidebar.y < 110, 'desktop TOC remains pinned during reading');
        const dividerY = await page.locator('.facility-article-side').evaluate(node => node.getBoundingClientRect().top);
        assert(dividerY < sidebar.y, 'the divider stays attached to the article grid while the TOC is pinned');
        assert(await second.evaluate(link => link.getBoundingClientRect().right < document.querySelector('.facility-article > article').getBoundingClientRect().left));
      }
      await page.evaluate(() => {
        const article = document.querySelector('.facility-article > article');
        window.scrollTo(0, window.scrollY + article.getBoundingClientRect().bottom - window.innerHeight + 4);
      });
      await page.waitForFunction(() => document.querySelector('.facility-reading-progress').style.getPropertyValue('--reading-progress') === '1');
      assert(await page.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth));
      console.log(`Facility reading PASS at ${width}px`);
    }
    for (const other of ['/facility-management/', '/facility-management/intro/', chapterRoute]) {
      assert.equal((await page.goto(base + other)).status(), 200);
      assert.equal(await page.locator('.facility-reading-progress, .facility-toc-sidebar').count(), 0, other);
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
