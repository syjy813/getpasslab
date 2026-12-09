const { openFacilityToc } = require('./facility-toc-qa.cjs');
const {chromium}=require(process.env.QA_PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const release=JSON.parse(fs.readFileSync('docs/audits/2026-11-10-hotel-two-parter/manifest.json'));
const base=process.env.QA_BASE_URL||'http://127.0.0.1:4321';
const output='qa-results/hotel-two-parter';fs.mkdirSync(output,{recursive:true});
(async()=>{
 const browser=await chromium.launch();const results=[];
 try{
  for(const width of [320,390,768,1440]){
   const context=await browser.newContext({viewport:{width,height:1000}});
   await context.route('**/*',route=>new URL(route.request().url()).origin===new URL(base).origin?route.continue():route.abort());
   const page=await context.newPage();
   for(const row of release.articles){
    const response=await page.goto(base+row.route);assert.equal(response.status(),200);
    assert.equal(await page.locator('.facility-body img').count(),0,'approved body hero removed');
    const state=await page.evaluate(()=>{

     return {width:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,sources:document.querySelectorAll('.facility-sources').length,tables:[...document.querySelectorAll('.facility-body table')].map(t=>({width:t.getBoundingClientRect().width,scrollWidth:t.scrollWidth})),heads:[...document.querySelectorAll('.facility-body h2')].map(h=>({color:getComputedStyle(h).color,weight:getComputedStyle(h).fontWeight})),dates:[...document.querySelectorAll('.facility-article-meta time')].map(t=>t.dateTime)};
    });
    assert.equal(state.h1,1);assert.equal(state.sources,0);assert(state.scrollWidth<=state.width+1,'no page overflow');

    assert(state.heads.every(h=>h.color==='rgb(20, 92, 62)'&&Number(h.weight)>=700),'heading hierarchy');
    assert(state.dates.every(d=>d===row.publishedAt));
    const toc = await openFacilityToc(page);
    const target = await toc.locator('a').first().getAttribute('href');
    await toc.locator('a').first().click();assert(decodeURIComponent(new URL(page.url()).hash)===decodeURIComponent(target));
    await page.goto(base+row.route);assert.equal(await page.locator('.facility-body img').count(),0,'approved body hero removed');
    await page.screenshot({path:output+'/'+row.slug+'-'+width+'.png',fullPage:true});
    results.push({route:row.route,width,...state});
   }
   await context.close();
  }
  fs.writeFileSync(output+'/results.json',JSON.stringify({base,results},null,2));console.log('Hotel responsive QA PASS: 2 pages × 4 widths');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
