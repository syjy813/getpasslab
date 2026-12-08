import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const readPage = route => readFileSync(join('dist', route, 'index.html'), 'utf8');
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
  for (const file of ['ads.txt', 'robots.txt']) {
    const response = await fetch(`${base}/${file}`);
    assert.equal(response.status, 200, file);
  }
  console.log('[Public learning release] Production pause and learning pages verified.');
  process.exit(0);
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
  assert(!/href=["'][^"']*\/fire-safety-manager-level2\/practice\//.test(html)
    || file === 'fire-safety-manager-level2/practice/index.html', `${file} links to the paused exam`);
}
assert(pageCount > 500, 'expected the full public site to be built');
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
console.log(`[Public learning release] ${pageCount} HTML pages checked; no public practice payloads, source question images, or ad placements.`);
