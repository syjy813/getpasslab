import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { magazineRoute } from './magazine-output.mjs';

const origin = 'https://getpasslab.co.kr';
const read = path => readFileSync(join('dist',path),'utf8');
const files = readdirSync('dist',{recursive:true});
const pages = files.filter(path => path.endsWith('index.html'));
const sitemap = new Set([...read('sitemap-0.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]));
const indexed = pages.filter(file => !read(file).includes('name="robots" content="noindex'));
assert.equal(sitemap.size,indexed.length);
assert.equal(read('ads.txt'),readFileSync('public/ads.txt','utf8'));
assert(read('robots.txt').includes(origin+'/sitemap-index.xml'));
assert(!files.some(path => /\.(?:js|json|mjs)$|^images\/(?!facility-)|^(?:scripts|styles|practice-data)\//.test(path)));
const articles = pages.filter(path => /^facility-management\/[^/]+\/[^/]+\/index.html$/.test(path));
assert(articles.length >= 49);
const categories = ['stories','career'].map(slug => read('facility-management/'+slug+'/index.html'));
for (const file of articles) {
  assert(!/<a\b[^>]*href="(?:https?:)?\/\/(?!getpasslab\.co\.kr\/)/i.test(read(file)),file);
  const href = 'href="/'+file.replace(/index.html$/,'')+'"';
  assert.equal(categories.filter(html => html.includes(href)).length,1,file);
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
  if (process.argv.includes('--production')) {
    const response = await fetch(url);
    assert.equal(response.status,200,url);
    assert.equal(await response.text() === html,true,url);
  }
}
console.log('Magazine release verified:',pages.length,'pages,',articles.length,'articles');
