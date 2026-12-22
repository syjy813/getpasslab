if (!process.argv.includes("--legacy-learning")) {
  if (process.argv.includes("--production")) await import("./check-magazine-production.mjs");
  else await import("./check-magazine.mjs");
  process.exit(0);
}
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { assertPublicCopyrightEdits } from './read-public-copyright-edits.mjs';

const readPage = route => readFileSync(join('dist', route, 'index.html'), 'utf8');
const chapterConsolidations = JSON.parse(readFileSync('src/config/chapterConsolidations.json', 'utf8'));
const siteUrl = 'https://getpasslab.co.kr';
const retiredLogoThumbnails = JSON.parse(readFileSync('src/config/retiredFacilityLogoThumbnails.json', 'utf8'));
const retiredLogoPaths = Object.keys(retiredLogoThumbnails).map(slug => `/images/facility-career/list-thumbnails/${slug}.webp`);
const heldRoutes = new Set(JSON.parse(readFileSync('src/config/chapterPublicationHolds.json', 'utf8')));
assert.equal(heldRoutes.size, 212, 'approved temporary hold inventory');
const issue = /data-(?:question-role|deferred-question|instant-practice|practice-src|fire-payload|fire-practice-entry|adfit-(?:unit|floating|responsive)|home-ad|footer-ad|mobile-top-ad)\b|kakaocdn\.net\/kas\/static\/ba\.min\.js|광고 영역 미리보기/;
if (process.argv.includes('--production')) {
  const base = 'https://getpasslab.co.kr';
  for (const route of [
    '/',
    '/facility-management/',
    '/energy-management/written/thermal-equipment/boiler-types-construction/',
    '/industrial-safety/written/safety-management/safety-education-hours/',
    '/fire-safety-manager-level2/practice/',
  ]) {
    const response = await fetch(base + route, { cache: 'no-store' });
    assert.equal(response.status, 200, route);
    const html = await response.text();
    assert(!issue.test(html), `${route} renders a paused feature in production`);
    if (route.includes('boiler-types-construction')) assert(html.includes('27번 모두 나왔어요.'));
  }
  for (const cert of ['industrial-safety', 'energy-management', 'computer-literacy']) {
    const response = await fetch(`${base}/practice-data/${cert}.json`, { cache: 'no-store' });
    assert.equal(response.status, 404, cert);
  }
  for (const path of retiredLogoPaths) {
    const response = await fetch(base + path, { cache: 'no-store' });
    assert.equal(response.status, 404, `${path}: retired branded thumbnail must not be public`);
  }
  for (const file of ['ads.txt', 'robots.txt']) {
    const response = await fetch(`${base}/${file}`);
    assert.equal(response.status, 200, file);
  }
  console.log('[Public learning release] Production pause and learning pages verified.');
  process.exit(0);
}

assertPublicCopyrightEdits();

for (const [slug, fallback] of Object.entries(retiredLogoThumbnails)) {
  assert(!existsSync(join('dist', 'images', 'facility-career', 'list-thumbnails', `${slug}.webp`)), `${slug}: retired branded thumbnail published`);
  assert(existsSync(join('dist', fallback)), `${slug}: existing editorial fallback missing`);
}

let pageCount = 0;
let chapterCount = 0;
for (const file of readdirSync('dist', { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  pageCount++;
  const html = readFileSync(join('dist', file), 'utf8');
  if (/<body\b[^>]*class=["'][^"']*\bchapter-page\b/i.test(html)) {
    chapterCount++;
    const header = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>([\s\S]*?)<article\b[^>]*>/i);
    assert(header, `${file}: missing chapter title or article`);
    const headerParagraphs = [...header[1].matchAll(/<p\b[^>]*>/gi)];
    assert(headerParagraphs.length <= 1 && headerParagraphs.every(([tag]) => /\bchapter-exam-frequency\b/.test(tag)),
      `${file}: unexpected summary paragraph after chapter title`);
  }
  assert(!issue.test(html), `${file} still renders a paused feature`);
  for (const path of retiredLogoPaths) assert(!html.includes(path), `${file}: reference to retired branded thumbnail`);
  assert(!/href=["'][^"']*\/fire-safety-manager-level2\/practice\//.test(html)
    || file === 'fire-safety-manager-level2/practice/index.html', `${file} links to the paused exam`);
}
assert.equal(chapterCount, 136, 'approved public chapter count after holds');
assert(pageCount > 300, 'expected the remaining public site to be built');
assert(chapterCount > 0, 'expected chapter pages to be checked for hidden header summaries');
console.log(`[Chapter header] ${chapterCount} chapter pages checked; only exam frequency may appear between title and article.`);
assert(!existsSync('dist/practice-data'), 'question datasets were published');
assert(!existsSync('dist/admin/questions'), 'admin questions were published');
assert(!existsSync('dist/admin/computer-literacy-preview'), 'admin preview questions were published');
assert(!readdirSync('dist/_astro').some(file => /^\d{8}_\d{3}\./.test(file)), 'original question images were published');

const frequencyBeforeArticle = (route, frequency) => {
  const page = readPage(route);
  const title = page.indexOf('<h1');
  const evidence = page.indexOf(frequency);
  assert(title >= 0 && title < evidence && evidence < page.indexOf('<article>', title), route);
};
frequencyBeforeArticle('energy-management/written/thermal-equipment/boiler-types-construction', '27번 모두 나왔어요.');
frequencyBeforeArticle('industrial-safety/written/safety-management/safety-education-hours', '4번 나왔어요.');
assert(!readPage('fire-safety-manager-level2/written/fire-safety-theory/management-target-grades').includes('번 나왔어요.'));
assert(readPage('fire-safety-manager-level2/practice').includes('문제 풀이를 잠시 쉬어갑니다'));
assert(existsSync('dist/ads.txt') && existsSync('dist/robots.txt'));

const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url));
const verifiedTargets = new Set();
for (const [oldRoute, target] of Object.entries(chapterConsolidations)) {
  const formerUrl = siteUrl + oldRoute;
  const redirect = readPage(oldRoute);
  assert(redirect.includes(`content="0;url=${target}"`), `${oldRoute}: redirect destination changed`);
  assert(!redirect.includes('<article'), `${oldRoute}: source article still public`);
  assert(!sitemapUrls.has(formerUrl) && !sitemapUrls.has(formerUrl + '/'),
    `${oldRoute}: redirected URL still in sitemap`);
  if (verifiedTargets.has(target)) continue;
  verifiedTargets.add(target);
  const canonicalUrl = siteUrl + target;
  const chapter = readPage(target);
  assert(chapter.includes('<article>'), `${target}: missing representative article`);
  assert(chapter.includes(`rel="canonical" href="${canonicalUrl}"`), `${target}: incorrect canonical URL`);
  assert(sitemapUrls.has(canonicalUrl), `${target}: representative article missing from sitemap`);
  const subjectRoute = target.slice(0, target.lastIndexOf('/', target.length - 2) + 1);
  assert(readPage(subjectRoute).includes(`href="${target}"`), `${target}: missing from subject catalog`);
}
for (const route of heldRoutes) {
  assert(!existsSync(join('dist', route, 'index.html')), `${route}: held article emitted`);
  assert(!sitemapUrls.has(siteUrl + route) && !sitemapUrls.has(siteUrl + route.slice(0,-1)), `${route}: held URL in sitemap`);
  assert(!Object.hasOwn(chapterConsolidations, route.slice(0,-1)) && !Object.values(chapterConsolidations).includes(route), `${route}: hold overlaps consolidation`);
}
for (const file of readdirSync('dist', { recursive: true }).filter(file => file.endsWith('.html'))) {
  const html = readFileSync(join('dist', file), 'utf8');
  for (const [,href] of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)) {
    const url = new URL(href, siteUrl + '/' + file.replace(/index\.html$/, ''));
    if (url.origin !== siteUrl) continue;
    const route = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
    assert(!heldRoutes.has(route), `${file}: link to held chapter ${route}`);
  }
}
console.log(`[Chapter holds] ${heldRoutes.size} unpublished routes checked; no HTML, sitemap entries or internal anchor links.`);
console.log(`[Chapter consolidation] ${Object.keys(chapterConsolidations).length} redirects verified.`);
console.log(`[Public learning release] ${pageCount} HTML pages checked; no public practice payloads, source question images, or ad placements.`);
