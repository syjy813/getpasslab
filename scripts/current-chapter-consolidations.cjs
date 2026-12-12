const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const yaml = require('js-yaml');
const redirects = require('../src/config/chapterConsolidations.json');
const heldRoutes = new Set(require('../src/config/chapterPublicationHolds.json'));
const held = route => heldRoutes.has(route.replace(/\/$/, '') + '/');
async function assertHeldRoute(base, route) {
  assert(held(route), `${route}: route not in approved hold inventory`);
  assert(!fs.existsSync(path.join('dist', route, 'index.html')), `${route}: held route emitted`);
  const response = await fetch(base + route, {redirect:'manual'});
  assert.equal(response.status, 404, `${route}: held route HTTP`);
}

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
  await page.locator('main h1').waitFor();
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://getpasslab.co.kr' + destination);
}

async function openChapter(page, base, source) {
  const destination = currentRoute(source);
  if (retired(source)) {
    await checkRedirect(page, base, source);
  } else {
    const response = await page.goto(base + destination, { waitUntil: 'domcontentloaded' });
    assert.equal(response.status(), 200, destination);
    await page.locator('main h1').waitFor();
  }
  return destination;
}

module.exports = { redirects, retired, held, assertHeldRoute, currentRoute, currentQuestions, checkRedirect, openChapter };
