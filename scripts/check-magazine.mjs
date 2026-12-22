import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { magazineRoute } from './magazine-output.mjs';
import { facilitySitemapDates } from './facility-sitemap-dates.mjs';

const origin = 'https://getpasslab.co.kr';
const read = path => readFileSync(join('dist',path),'utf8');
const files = readdirSync('dist',{recursive:true});
const pages = files.filter(path => path.endsWith('index.html'));
const xml = read('sitemap-0.xml');
const sitemap = new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]));
const dates = facilitySitemapDates();
const entries = new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([,entry]) => [new URL(entry.match(/<loc>(.*?)<\/loc>/)[1]).pathname, entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]]));
for (const [route,date] of dates) assert.equal(entries.get(route)?.slice(0,10),date,route+' lastmod');
for (const [route,date] of entries) if (!dates.has(route)) assert(!date,route+' must not have a guessed lastmod');
const indexed = pages.filter(file => !read(file).includes('name="robots" content="noindex'));
assert.equal(sitemap.size,indexed.length);
assert.equal(read('ads.txt'),readFileSync('public/ads.txt','utf8'));
assert(read('robots.txt').includes(origin+'/sitemap-index.xml'));
assert(!files.some(path => /\.(?:js|json|mjs)$|^images\/(?!facility-)|^(?:scripts|styles|practice-data)\//.test(path)));
const articles = pages.filter(path => /^facility-management\/[^/]+\/[^/]+\/index.html$/.test(path));
assert(articles.length >= 49);
const categoryPages = pages.filter(path => /^facility-management\/(stories|career)\/(?:page\/\d+\/)?index.html$/.test(path));
const categories = categoryPages.map(file => ({file,html:read(file)}));
const categoryCards = new Map();
for (const {file,html} of categories) {
  const cards = [...html.matchAll(/<a[^>]*class="[^"]*facility-card[^"]*"[^>]*href="([^"]+)"[^>]*>/g)].map(m => m[1]);
  assert(cards.length >= 1 && cards.length <= 10,file+' paginated card count');
  assert(!html.includes('facility-category-subgroup'),file+' no subgroups');
  assert(!html.includes('data-service-link="facility"'),file+' magazine button removed');
  const root = file.replace(/(?:page\/\d+\/)?index.html$/,'');
  const group = categoryCards.get(root) ?? [];
  group.push(...cards);
  categoryCards.set(root,group);
  if (file.includes('/page/')) {
    assert(html.includes('noindex, follow'),file);
    assert(!sitemap.has(origin+'/'+file.replace(/index.html$/,'')),file);
  }
}
for (const [root,cards] of categoryCards) {
  assert.equal(new Set(cards).size,cards.length,root+' no duplicate cards');
  assert.equal(categoryPages.filter(file=>file.startsWith(root)).length,Math.ceil(cards.length/10),root+' page count');
}
const allCards = [...categoryCards.values()].flat();
assert.equal(allCards.length,articles.length);
for (const file of articles) {
  assert(!/<a\b[^>]*href="(?:https?:)?\/\/(?!getpasslab\.co\.kr\/)/i.test(read(file)),file);
  const route = '/'+file.replace(/index.html$/,'');
  assert.equal(allCards.filter(href=>href===route).length,1,file);
}
for (const file of pages) {
  const path = '/'+file.replace(/index.html$/,'');
  const html = read(file);
  const url = origin+path;
  assert(magazineRoute(path) && sitemap.has(url) === indexed.includes(file),path);
  assert(html.includes('rel="canonical" href="'+url+'"'),path);
  assert(!/adsbygoogle|pagead2|kakaocdn\.net\/kas|data-question-role|자격증 학습|practice-data|기출문제/.test(html),path);
  for (const [,href] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const dest = new URL(href,url);
    if (dest.origin !== origin) continue;
    const target = decodeURIComponent(dest.pathname);
    assert(existsSync(join('dist',target,target.endsWith('/')?'index.html':'')),path+' -> '+href);
  }
}
console.log('Magazine release verified:',pages.length,'pages,',articles.length,'articles');
