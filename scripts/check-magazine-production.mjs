import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { magazineRoute } from './magazine-output.mjs';
import { facilitySitemapDates } from './facility-sitemap-dates.mjs';

const origin = 'https://getpasslab.co.kr';
async function check(path, status = 200) {
  const response = await fetch(origin + path, {redirect:'manual', cache:'no-store'});
  assert.equal(response.status,status,path);
  const body = await response.text();
  if (status === 200 && path.endsWith('/')) {
    assert(body.includes('rel="canonical" href="'+origin+path+'"'),path);
    assert(!/adsbygoogle|pagead2|kakaocdn\.net\/kas|data-question-role|자격증 학습|practice-data/.test(body),path);
  }
  return body;
}
assert.equal(await check('/ads.txt'),readFileSync('public/ads.txt','utf8'));
assert((await check('/robots.txt')).includes(origin+'/sitemap-index.xml'));
assert((await check('/sitemap-index.xml')).includes(origin+'/sitemap-0.xml'));
const xml = await check('/sitemap-0.xml');
const dates = facilitySitemapDates();
const entries = new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([,entry]) => [new URL(entry.match(/<loc>(.*?)<\/loc>/)[1]).pathname, entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]]));
for (const [route,date] of dates) assert.equal(entries.get(route)?.slice(0,10),date,route+' lastmod');
for (const [route,date] of entries) if (!dates.has(route)) assert(!date,route+' must not have a guessed lastmod');
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([,loc]) => {
  const url = new URL(loc);
  assert(url.origin === origin && magazineRoute(url.pathname),loc);
  return url.pathname;
});
assert(paths.includes('/') && paths.includes('/facility-management/'));
assert(paths.filter(p => /^\/facility-management\/[^/]+\/[^/]+\/$/.test(p)).length >= 49);
for (const path of paths) await check(path);
const allCards = [];
for (const slug of ['stories','career']) {
  const root = '/facility-management/'+slug+'/';
  const start = await check(root);
  const pageLinks = [...new Set([...start.matchAll(new RegExp('href="('+root+'page/\\d+/)"','g'))].map(m=>m[1]))];
  for (const page of [root,...pageLinks]) {
    const body = page===root ? start : await check(page);
    const cards = [...body.matchAll(/<a[^>]*class="[^"]*facility-card[^"]*"[^>]*href="([^"]+)"[^>]*>/g)].map(m=>m[1]);
    assert(cards.length>=1 && cards.length<=10,page);
    assert(!body.includes('facility-category-subgroup') && !body.includes('data-service-link="facility"'),page);
    if (page!==root) {
      assert(body.includes('noindex, follow'),page);
      assert(!paths.includes(page),page);
    }
    allCards.push(...cards);
  }
}
const articlePaths=paths.filter(p=>/^\/facility-management\/[^/]+\/[^/]+\/$/.test(p));
assert.deepEqual(allCards.sort(),articlePaths.sort());

for (const slug of ['intro','practice','qualifications','jobs']) {
  assert((await check('/facility-management/'+slug+'/')).includes('noindex, follow'));
}
for (const path of ['/certifications/','/industrial-safety/','/energy-management/written/','/computer-literacy/written/computer-basics/','/fire-safety-manager-level2/practice/','/industrial-safety/written/safety-management/safety-education-hours/','/practice-data/industrial-safety.json','/scripts/fire-bulk-zoom.js']) await check(path,404);
console.log('Verified live magazine and retired routes');
