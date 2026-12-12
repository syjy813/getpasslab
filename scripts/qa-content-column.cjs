const assert = require('node:assert/strict');
const { chromium } = require(process.env.QA_PLAYWRIGHT_MODULE || 'playwright');

const { held, checkHeld, checkHeldHttp } = require('./current-chapter-holds.cjs');
const base = (process.env.QA_BASE_URL || 'http://127.0.0.1:4321').replace(/\/$/, '');
const routes = [
  ['/'],
  ['/certifications/'],
  ['/industrial-safety/'],
  ['/industrial-safety/written/'],
  ['/industrial-safety/written/safety-management/'],
  ['/facility-management/'],
  ['/facility-management/stories/'],
  ['/about/'],
  ['/facility-management/career/what-is-facility-management/', 'body > .facility-main'],
  ['/computer-literacy/written/computer-basics/cpu-operations-control/', 'body > .chapter-wrap'],
];
const white = [255, 255, 255];
const gray = [249, 250, 251];

async function assertPaintedPage(page, route, selector) {
  const points = await page.evaluate(selector => {
    const column = selector && document.querySelector(selector);
    const contentWidth = document.documentElement.clientWidth;
    const headerBottom = document.querySelector('.gnb').getBoundingClientRect().bottom;
    const { left, right, top, bottom } = column?.getBoundingClientRect()
      ?? { left: 0, right: contentWidth, top: headerBottom, bottom: innerHeight };
    const start = Math.max(top, headerBottom);
    const end = Math.min(bottom, innerHeight);
    const samples = [];
    const breadcrumb = column?.querySelector('.breadcrumb').getBoundingClientRect();
    const rows = [start + 2, start + (end - start) * 0.4, start + (end - start) * 0.8];
    if (breadcrumb) rows.push(breadcrumb.top + breadcrumb.height / 2);
    const hasGutters = !!column && window.matchMedia('(min-width: 1201px)').matches;
    for (const row of rows) {
      const y = Math.floor(row);
      if (column) {
        samples.push({ x: Math.ceil(left) + 5, y, gutter: false });
        samples.push({ x: Math.floor(right) - 6, y, gutter: false });
      }
      // The ads-enabled test build can paint preview rails closer to the column.
      if (!column || left > 16) samples.push({ x: 5, y, gutter: hasGutters });
      if (!column || contentWidth - right > 16) samples.push({ x: contentWidth - 6, y, gutter: hasGutters });
    }
    return samples;
  }, selector);
  const screenshot = (await page.screenshot()).toString('base64');
  const colors = await page.evaluate(async ({ screenshot, points }) => {
    const image = new Image();
    image.src = 'data:image/png;base64,' + screenshot;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(image, 0, 0);
    return points.map(({ x, y }) => Array.from(context.getImageData(x, y, 1, 1).data).slice(0, 3));
  }, { screenshot, points });
  for (const [index, point] of points.entries()) {
    assert.deepEqual(colors[index], point.gutter ? gray : white, `${route} at ${point.x},${point.y} (RGB ${colors[index]})`);
  }
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.QA_CHROMIUM_EXECUTABLE || undefined });
  try {
    const page = await browser.newPage();
    await page.route('**/*', route => route.request().url().startsWith(base + '/') ? route.continue() : route.abort());
    for (const width of [320, 390, 768, 1200, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const former='/computer-literacy/written/computer-basics/computer-classification/';
      if(held(former)) await checkHeld(page,base,former);
      for (const [route, selector] of routes) {
        assert.equal((await page.goto(base + route)).status(), 200);
        const layout = await page.evaluate(selector => {
          const column = selector && document.querySelector(selector);
          const footer = document.querySelector('body > .footer');
          const footerAd = document.querySelector('body > .footer-ad:not([hidden])');
          const lastReadingBlock = footerAd ?? column;
          const tokens = getComputedStyle(document.documentElement);
          return {
            background: getComputedStyle(document.body).backgroundColor,
            overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
            hasDiscoveryShell: !!document.querySelector('body > .content-column'),
            readingWidth: column?.offsetWidth,
            maxWidth: parseFloat(tokens.getPropertyValue('--container-max')),
            clientWidth: document.documentElement.clientWidth,
            footerMargin: parseFloat(getComputedStyle(footer).marginTop),
            expectedFooterGap: footerAd ? parseFloat(tokens.getPropertyValue('--space-16')) : 0,
            footerGap: column ? footer.getBoundingClientRect().top - lastReadingBlock.getBoundingClientRect().bottom : null,
          };
        }, selector);
        assert.equal(layout.background, selector && width >= 1201 ? 'rgb(249, 250, 251)' : 'rgb(255, 255, 255)', route);
        assert(!layout.overflow && !layout.hasDiscoveryShell, route);
        if (selector) {
          const column = page.locator(selector);
          assert.equal(await column.locator('.breadcrumb').count(), 1, route);
          assert.equal(await column.locator('article').count(), 1, route);
          assert.equal(layout.readingWidth, Math.min(layout.maxWidth, layout.clientWidth), route);
          assert.equal(layout.footerMargin, layout.expectedFooterGap, route);
          assert(Math.abs(layout.footerGap - layout.expectedFooterGap) < 1, `${route}: footer clearance at ${width}px`);
        }
        await assertPaintedPage(page, route, selector);
      }
      console.log(`Reading gutters PASS at ${width}px — ${routes.length} pages`);
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
