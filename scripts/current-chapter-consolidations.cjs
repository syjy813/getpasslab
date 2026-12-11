const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const yaml = require('js-yaml');
const redirects = require('../src/config/chapterConsolidations.json');

const targets = new Set(Object.values(redirects));
const targetSlugs = new Set([...targets].map(route => route.split('/').at(-2)));
const repository = path.resolve(__dirname, '..');
const contentRoot = path.join(repository, 'src/content/chapters');
const sources = new Map(fs.readdirSync(contentRoot, { recursive: true })
  .filter(file => file.endsWith('.md') && targetSlugs.has(path.basename(file, '.md')))
  .map(file => [path.basename(file, '.md'), file]));

const retired = route => Object.hasOwn(redirects, route.replace(/\/$/, ''));
const currentRoute = route => redirects[route.replace(/\/$/, '')] ?? route;

function currentQuestions(route, prior) {
  route = currentRoute(route);
  if (!targets.has(route)) return prior;
  const slug = route.split('/').at(-2);
  const source = fs.readFileSync(path.join(contentRoot, sources.get(slug)), 'utf8').split('---', 2)[1];
  const fields = yaml.load(source, { schema: yaml.FAILSAFE_SCHEMA });
  return {
    title: fields.title,
    primary: fields.questions ?? [],
    support: (fields.supportingQuestions ?? []).map(row => row.id),
  };
}

async function checkRedirect(page, base, source) {
  const destination = redirects[source.replace(/\/$/, '')];
  assert(destination, source);
  const original = await page.request.get(base + source, { maxRedirects: 0 });
  assert.equal(original.status(), 200);
  assert((await original.text()).includes(`content="0;url=${destination}"`), source);
  await page.goto(base + source, { waitUntil: 'domcontentloaded' });
  await page.waitForURL(base + destination);
  assert.equal(await page.locator('main h1').count(), 1, destination);
}

module.exports = { redirects, retired, currentRoute, currentQuestions, checkRedirect };
