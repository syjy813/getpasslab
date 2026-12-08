const assert = require('node:assert/strict');
const { chromium } = require(process.env.QA_PLAYWRIGHT_MODULE || 'playwright');
const { openFacilityToc } = require('./facility-toc-qa.cjs');

const base = (process.env.QA_BASE_URL || 'http://127.0.0.1:4321').replace(/\/$/, '');
const route = '/facility-management/intro/daegonggong/';

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.QA_CHROMIUM_EXECUTABLE || undefined });
  try {
    const page = await browser.newPage();
    await page.route('**/*', request => new URL(request.request().url()).origin === new URL(base).origin
      ? request.continue() : request.abort());
    const errors = [];
    page.on('pageerror', error => errors.push(String(error)));
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 850 });
      assert.equal((await page.goto(base + route)).status(), 200);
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
    for (const other of ['/facility-management/', '/facility-management/intro/', '/computer-literacy/written/computer-basics/computer-classification/']) {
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
