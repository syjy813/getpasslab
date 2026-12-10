const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const redirects = require('../src/config/chapterConsolidations.json');

const targets = new Set(Object.values(redirects));
const targetSlugs = new Set([...targets].map(route => route.split('/').at(-2)));
const repository = path.resolve(__dirname, '..');
const contentRoot = path.join(repository, 'src/content/chapters');
const sources = new Map(fs.readdirSync(contentRoot, { recursive: true })
  .filter(file => file.endsWith('.md') && targetSlugs.has(path.basename(file, '.md')))
  .map(file => [path.basename(file, '.md'), file]));

const retired = route => Object.hasOwn(redirects, route.replace(/\/$/, ''));

function currentQuestions(route, prior) {
  if (!targets.has(route)) return prior;
  const slug = route.split('/').at(-2);
  const source = fs.readFileSync(path.join(contentRoot, sources.get(slug)), 'utf8').split('---', 2)[1];
  const value = name => source.match(new RegExp('^' + name + ': (.+)$', 'm'))?.[1];
  const primary = JSON.parse(value('questions') || '[]');
  const support = JSON.parse(value('supportingQuestions') || '[]').map(row => row.id);
  return { title: JSON.parse(value('title')), primary, support };
}

async function checkRedirect(page, base, source) {
  const destination = redirects[source.replace(/\/$/, '')];
  assert(destination, source);
  const response = await page.goto(base + source, { waitUntil: 'domcontentloaded' });
  const original = response.url() === base + source ? response : await page.request.get(base + source);
  assert.equal(original.status(), 200);
  const html = typeof original.text === 'function' ? await original.text() : (await original.body()).toString();
  assert(html.includes(`content="0;url=${destination}"`), source);
  await page.waitForURL(base + destination);
  assert.equal(await page.locator('main h1').count(), 1, destination);
}

module.exports = { redirects, retired, currentQuestions, checkRedirect };
