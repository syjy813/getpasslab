// Current public fire learning QA. Historical chapter/figure specifications
// remain in the original scripts and are not used as the current route inventory.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const yaml=require('js-yaml');
const {chromium}=require(process.env.QA_PLAYWRIGHT_MODULE||'playwright');
const {held,assertHeldRoute,retired,checkRedirect,redirects}=require('./current-chapter-consolidations.cjs');
const base=(process.env.QA_BASE_URL||'http://127.0.0.1:4321').replace(/\/$/,'');
const prefix='/fire-safety-manager-level2/written/';
const root='src/content/chapters/fire-safety-manager-level2';
const out=process.env.QA_OUTPUT_DIR||'qa-results/fire-safety-level2-current-public';
fs.mkdirSync(out,{recursive:true});
const rows=[];
for(const file of fs.readdirSync(root,{recursive:true}).filter(f=>f.endsWith('.md'))){
 const source=fs.readFileSync(path.join(root,file),'utf8');
 const match=source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
 assert(match,file+': frontmatter');
 const fields=yaml.load(match[1],{schema:yaml.FAILSAFE_SCHEMA});
 const route=prefix+file.split(path.sep)[0]+'/'+fields.slug+'/';
 if(fields.status!=='완료'||held(route)||retired(route))continue;
 const body=source.slice(match[0].length);
 // Closed modal placeholders are not reading-surface images; their contents
 // are checked separately after opening the corresponding zoom control.
 const readingBody=body.replace(/<dialog\b[^>]*>[\s\S]*?<\/dialog>/gi,'');
 const images=[...readingBody.matchAll(/<img\b[^>]*\bsrc=["'](\/images\/[^"']+)["'][^>]*>|!\[[^\]]*\]\((\/images\/[^)\s]+)\)/g)].map(m=>m[1]||m[2]);
 const zoomControls=[...readingBody.matchAll(/<button\b[^>]*\baria-controls=["'](?:fire-bulk-image-dialog|image-dialog)["'][^>]*>/g)].length;
 rows.push({route,title:fields.title,subject:file.split(path.sep)[0],order:Number(fields.order),images,zoomControls});
}
assert.equal(rows.length,18,'approved current public fire chapter count');
assert.equal(new Set(rows.map(r=>r.route)).size,rows.length);
const holds=require('../src/config/chapterPublicationHolds.json').filter(r=>r.startsWith(prefix));
const oldRoutes=Object.keys(redirects).filter(r=>r.startsWith(prefix)).map(r=>r+'/');
const report={base,publicChapters:rows.length,held:[],redirects:[],cases:[],errors:[],limitations:['Chromium viewport emulation, not physical devices']};
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  for(const route of holds){await assertHeldRoute(base,route);report.held.push(route);}
  const redirectPage=await browser.newPage();
  for(const route of oldRoutes){await checkRedirect(redirectPage,base,route);report.redirects.push(route);}
  await redirectPage.close();
  for(const width of [320,390,768,1440]){
   const context=await browser.newContext({viewport:{width,height:900}});
   await context.route('**/*',r=>new URL(r.request().url()).origin===new URL(base).origin?r.continue():r.abort());
   const page=await context.newPage();page.setDefaultTimeout(15000);
   page.on('pageerror',e=>report.errors.push(String(e)));
   page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)report.errors.push(r.status()+' '+r.url());});
   for(const subject of ['fire-safety-theory','fire-safety-practice']){
    assert.equal((await page.goto(base+prefix+subject+'/')).status(),200);
    const links=await page.locator('a.card').evaluateAll(es=>es.map(e=>new URL(e.href).pathname));
    assert.deepEqual([...new Set(links)].sort(),rows.filter(r=>r.subject===subject).map(r=>r.route).sort(),subject+': current public catalog');
   }
   for(const row of rows){
    assert.equal((await page.goto(base+row.route)).status(),200,row.route);
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.locator('h1').count(),1,row.route);
    assert.equal(await page.locator('h1').textContent(),row.title,row.route);
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://getpasslab.co.kr'+row.route);
    assert.equal(await page.locator('[data-open],[data-practice-open],[data-fire-practice-entry],[data-fire-payload],.adfit-placement').count(),0,row.route+': paused features');
    console.log('[Fire public case]',width,row.route);
    const imgs=page.locator('article img[src^="/images/"]:not(dialog img)');
    assert.deepEqual(await imgs.evaluateAll(es=>es.map(e=>e.getAttribute('src'))),row.images,row.route+': source image order');
    for(const img of await imgs.all()){
     assert(await img.isVisible(),row.route+': reading image unexpectedly hidden: '+await img.getAttribute('src'));
     await img.scrollIntoViewIfNeeded();
     await img.evaluate(e=>e.decode());
     assert(await img.evaluate(e=>e.naturalWidth>0&&e.naturalHeight>0&&!!e.alt),row.route+': image decoded with alt');
    }
    const controls=page.locator('article button[data-fire-src],article button.zoom-button');
    assert.equal(await controls.count(),row.zoomControls,row.route+': all authored zoom controls present');
    let zoomCount=0;
    for(const button of await controls.all()){
     assert(await button.isVisible(),row.route+': zoom control unexpectedly hidden');
     await button.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
     const expected=await button.evaluate(e=>({src:e.dataset.fireSrc||e.closest('figure').querySelector('img').getAttribute('src'),dialog:e.getAttribute('aria-controls')}));
     const before=await page.evaluate(()=>({x:scrollX,y:scrollY,style:document.body.getAttribute('style')||''}));
     await button.click();
     const dialog=page.locator('dialog[id="'+expected.dialog+'"][open]');
     await dialog.waitFor();
     assert.equal(await page.locator('dialog[open]').count(),1,row.route+': one active dialog');
     const enlarged=dialog.locator('img');
     assert.equal(await enlarged.count(),1,row.route+': enlarged image count');
     assert(await enlarged.isVisible(),row.route+': enlarged image hidden');
     await enlarged.evaluate(e=>e.decode());
     assert.equal(await enlarged.getAttribute('src'),expected.src,row.route+': zoom shows corresponding image');
     assert(await enlarged.evaluate(e=>e.naturalWidth>0&&e.naturalHeight>0&&!!e.alt),row.route+': enlarged image decoded with alt');
     await page.keyboard.press('Escape');
     await dialog.waitFor({state:'hidden'});
     await page.waitForFunction(b=>Math.abs(scrollX-b.x)<=1&&Math.abs(scrollY-b.y)<=1&&(document.body.getAttribute('style')||'')===b.style,before);
     assert(await button.evaluate(e=>e===document.activeElement),row.route+': zoom focus restoration');
     zoomCount++;
    }
    const layout=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:document.documentElement.clientWidth,math:document.querySelectorAll('.katex-error').length,links:[...document.querySelectorAll('main a[href]')].map(e=>new URL(e.href).pathname)}));
    assert(layout.scroll<=layout.width+1,row.route+': horizontal overflow at '+width);
    assert.equal(layout.math,0,row.route+': formula errors');
    assert(!layout.links.some(held),row.route+': links to held route');
    const peers=rows.filter(r=>r.subject===row.subject).sort((a,b)=>a.order-b.order);
    const index=peers.indexOf(row);
    for(const [rel,expected] of [['prev',peers[index-1]],['next',peers[index+1]]]){
     const link=page.locator('.chapter-mobile-link[rel="'+rel+'"]');
     assert.equal(await link.count(),expected?1:0,row.route+': '+rel);
     if(expected)assert.equal(await link.getAttribute('href'),expected.route,row.route+': '+rel+' order');
    }
    report.cases.push({route:row.route,width,images:row.images.length,zoomCount,passed:true});
   }
   await context.close();
  }
  assert.deepEqual(report.errors,[]);
  assert.equal(report.cases.length,72);
  report.result='PASS';
 }catch(e){report.result='FAIL';report.errors.push(String(e));throw e;}
 finally{fs.writeFileSync(out+'/browser-results.json',JSON.stringify(report,null,2)+'\n');await browser.close();}
 console.log('[Current public fire QA]',report.result,report.cases.length,'chapter/viewport cases');
})().catch(e=>{console.error(e);process.exitCode=1});
