const assert = require('node:assert/strict');
const { chromium } = require(process.env.QA_PLAYWRIGHT_MODULE || 'playwright');

const base = (process.env.QA_BASE_URL || 'http://127.0.0.1:4321').replace(/\/$/, '');
const routes = [
  '/',
  '/certifications/',
  '/industrial-safety/',
  '/industrial-safety/written/',
  '/industrial-safety/written/safety-management/',
  '/facility-management/',
  '/facility-management/stories/',
];
const white = [255, 255, 255];
const gray = [249, 250, 251];

async function assertPaintedColumn(page, route) {
  const points = await page.locator('.content-column').evaluate(column => {
    const { left, right, top, bottom } = column.getBoundingClientRect();
    const contentWidth = document.documentElement.clientWidth;
    const start = Math.max(top, document.querySelector('.gnb').getBoundingClientRect().bottom);
    const end = Math.min(bottom, innerHeight);
    const samples = [];
    for (const ratio of [0.07, 0.4, 0.8]) {
      const y = Math.floor(start + (end - start) * ratio);
      samples.push({ x: Math.ceil(left) + 5, y, gutter: false });
      samples.push({ x: Math.floor(right) - 6, y, gutter: false });
      // The ads-enabled test build can paint preview rails closer to the column.
      if (left > 16) samples.push({ x: 5, y, gutter: true });
      if (contentWidth - right > 16) {
        samples.push({ x: contentWidth - 6, y, gutter: true });
      }
    }
    return samples;
  });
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
    for (const width of [390, 768, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        assert.equal((await page.goto(base + route)).status(), 200);
        const column = page.locator('body > .content-column');
        assert.equal(await column.count(), 1, route);
        assert.equal(await column.locator('h1').count(), 1, route);
        assert.equal(await column.locator('.footer').count(), 0, route);
        const dimensions = await column.evaluate(el => ({
          width: el.offsetWidth,
          limit: parseFloat(getComputedStyle(el).maxWidth),
          viewport: document.documentElement.clientWidth,
          documentWidth: document.documentElement.scrollWidth,
        }));
        assert.equal(dimensions.width, Math.min(dimensions.limit, dimensions.viewport), route);
        assert.equal(dimensions.documentWidth, dimensions.viewport, route);
        await assertPaintedColumn(page, route);
        if (route === '/facility-management/') {
          await page.locator('.facility-home-group').first().evaluate(el => el.scrollIntoView());
          await assertPaintedColumn(page, route + ' lists');
        }
      }
      console.log(`Content column PASS at ${width}px — ${routes.length} pages`);
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
