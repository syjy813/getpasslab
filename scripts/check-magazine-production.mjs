import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { magazineRoute } from './magazine-output.mjs';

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
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([,loc]) => {
  const url = new URL(loc);
  assert(url.origin === origin && magazineRoute(url.pathname),loc);
  return url.pathname;
});
assert(paths.includes('/') && paths.includes('/facility-management/'));
assert(paths.filter(p => /^\/facility-management\/[^/]+\/[^/]+\/$/.test(p)).length >= 49);
for (const path of paths) await check(path);
for (const slug of ['intro','practice','qualifications','jobs']) {
  assert((await check('/facility-management/'+slug+'/')).includes('noindex, follow'));
}
for (const path of ['/certifications/','/industrial-safety/','/energy-management/written/','/computer-literacy/written/computer-basics/','/fire-safety-manager-level2/practice/','/industrial-safety/written/safety-management/safety-education-hours/','/practice-data/industrial-safety.json','/scripts/fire-bulk-zoom.js']) await check(path,404);
console.log('Verified live magazine and retired routes');
