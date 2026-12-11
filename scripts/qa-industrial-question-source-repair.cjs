const { chromium } = require(process.env.QA_PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { pathToFileURL } = require('node:url');
const { currentQuestions, openChapter } = require('./current-chapter-consolidations.cjs');
const review = JSON.parse(fs.readFileSync('docs/audits/2026-10-06-industrial-question-source-repair/review.json'));
review.questionPayload = require('./current-20190804-review.cjs').questionPayload;
const questions = new Map(JSON.parse(fs.readFileSync('src/data/questions/industrial-safety.json')).map(q => [q.id, q]));
review.chapters = require('./current-20190804-review.cjs').chapters(review.chapters);
const { held, checkHeld, checkHeldHttp } = require('./current-chapter-holds.cjs');
const base = (process.env.QA_BASE_URL || 'http://127.0.0.1:4321').replace(/\/$/, '');
const out = path.resolve('qa-results/industrial-question-source-repair');
fs.mkdirSync(out, { recursive: true });
const result = { base, startedAt: new Date().toISOString(), viewports: [], errors: [] };
const hash = value => createHash('sha256').update(value).digest('hex');
const save = () => fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify(result, null, 2) + '\n');
let browser;
(async () => {
  for (const row of review.chapters) {
    const route = new URL(row.url).pathname;
    if(held(route)){await checkHeldHttp(base,route);continue;}
    const response = await fetch(base + route);
    assert.equal(response.status, 200);
    assert.equal(hash(Buffer.from(await response.arrayBuffer())), hash(fs.readFileSync('dist' + route + 'index.html')));
  }
  const payload = await fetch(base + review.questionPayload.path);
  assert.equal(payload.status, 200); assert.equal(hash(Buffer.from(await payload.arrayBuffer())), review.questionPayload.sha256);
  const built = (await import(pathToFileURL(path.resolve('dist' + review.questionPayload.path)))).default;
  for (const id of ['20190804_117', '20190804_118', '20190804_120']) assert.deepEqual(built.find(q => q.id === id), questions.get(id));
  result.exactHtmlAndThreeQuestionPayloads = true;
  browser = await chromium.launch({ executablePath: process.env.QA_BROWSER_EXECUTABLE });
  for (const width of [320, 390, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 844 }, isMobile: width < 768, hasTouch: width < 768 });
    await context.route('**/*', route => { const url = new URL(route.request().url()); return url.origin === new URL(base).origin || url.hostname === 'cdn.jsdelivr.net' ? route.continue() : route.abort(); });
    const page = await context.newPage(); page.on('pageerror', error => result.errors.push(String(error)));
    page.on('response', response => { if (response.url().startsWith(base) && response.status() >= 400) result.errors.push(`${response.status()} ${response.url()}`); });
    const viewport = { width, pages: [] }; result.viewports.push(viewport);
    for (const row of review.chapters) {
      const original = new URL(row.url).pathname;
      if(held(original)){await checkHeld(page,base,original);viewport.pages.push({slug:row.slug,held404:true});continue;}
      const destination = await openChapter(page, base, original);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('h1').count(), 1);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://getpasslab.co.kr' + destination);
      const assignment = currentQuestions(original, { primary: row.questions, support: [] });
      const ids = [...assignment.primary, ...assignment.support];
      assert.deepEqual(await page.locator('main [data-open]').evaluateAll(els => els.map(e => e.dataset.open)), ids);
      assert(row.questions.every(id => ids.includes(id)), original + ': original question assignments were retained');
      const layout = await page.evaluate(() => ({ viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,mathErrors:document.querySelectorAll('.katex-error').length }));
      assert(layout.scroll <= layout.viewport + 1); assert.equal(layout.mathErrors, 0);
      const record = { slug:row.slug, destination, layout, dialogs:[] }; viewport.pages.push(record);
      const text = await page.locator('article').textContent();
      if (row.slug === 'earth-retaining-components') assert(!text.includes('답안 확인 주의') && !row.questions.includes('20190804_118'));
      if (row.slug === 'soil-test-types') assert(text.includes('투수시험') && text.includes('전단시험에서 제외'));
      if (row.slug === 'steel-frame-work') assert(text.includes('일조권 침해'));
      await page.screenshot({ path:path.join(out,`${width}-${row.slug}.png`),fullPage:true });
      for (const id of row.questions) {
        const question = questions.get(id), dialog = page.locator('#deferred-question-dialog');
        await page.locator(`[data-open="${id}"]`).click(); await dialog.locator('[data-reveal]').waitFor({ state:'visible' });
        assert.equal(await dialog.locator('[data-question-body]').textContent(), question.body);
        assert.deepEqual(await dialog.locator('.q-choices li').evaluateAll(els => els.map(e => [...e.childNodes].filter(n => n.nodeType === Node.TEXT_NODE).map(n => n.textContent).join('').trim())), question.choices.map((choice,index) => `${['①','②','③','④'][index]} ${choice}`));
        assert.equal(await dialog.getAttribute('data-revealed'), 'false'); await dialog.locator('[data-reveal]').click();
        assert.equal(await dialog.locator('.q-choices li').evaluateAll(els => els.findIndex(e => e.classList.contains('is-answer')) + 1), question.answer);
        if (['20190804_117','20190804_118'].includes(id)) await page.screenshot({ path:path.join(out,`${width}-${id}.png`) });
        await dialog.locator('[data-close]').click(); assert.equal(await dialog.isVisible(), false);
        await page.locator(`[data-open="${id}"]`).click(); await dialog.locator('[data-reveal]').waitFor({ state:'visible' });
        assert.equal(await dialog.getAttribute('data-revealed'), 'false'); await page.keyboard.press('Escape'); assert.equal(await dialog.isVisible(), false);
        record.dialogs.push({ id, answer:question.answer, passed:true });
      }
      save();
    }
    await context.close();
  }
  result.passed = !result.errors.length; result.finishedAt = new Date().toISOString(); save(); await browser.close(); assert(result.passed);
})().catch(async error => { result.passed = false; result.errors.push(String(error)); save(); if (browser) await browser.close().catch(() => {}); console.error(error); process.exitCode = 1; });
