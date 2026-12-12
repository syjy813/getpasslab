import { bodyThumbnailRemovals } from './read-facility-body-thumbnails.mjs';
import {seriesOutputAdditions,seriesRelease,beforePendingOutput} from './read-pending-release.mjs';
import {sasugoldaeOutputAdditions} from './read-sasugoldae-release.mjs';
import {hotelRelease, assertHotelRelease} from './read-hotel-two-parter-release.mjs';
assertHotelRelease();
import { episode00Release, assertEpisode00Release } from './read-hobyeongbaekma-publication.mjs';
import {beforeIntegratedStyles} from './hobyeongbaekma-integrated-images.mjs';
import {beforeFacilityListCompiled} from './read-facility-list-layout.mjs';
assertEpisode00Release();
import {bulkVisuals,beforeBulkVisuals,assertBulkVisuals,bulkOutput} from './read-facility-bulk-visuals.mjs';
import { beforeBrandSeoOutput } from './before-brand-seo.mjs';
import fs from 'node:fs';
const hospitalRelease=JSON.parse(fs.readFileSync('docs/audits/2026-11-11-hospital-two-parter/manifest.json'));
const hospitalOutputAdditions=hospitalRelease.articles.flatMap(row=>['dist'+row.route+'index.html',row.image.replace(/^public/,'dist')]);
const departmentStoreRelease=JSON.parse(fs.readFileSync('docs/audits/2026-11-12-department-store-two-parter/manifest.json'));
const departmentStoreOutputAdditions=departmentStoreRelease.articles.flatMap(row=>['dist'+row.route+'index.html',row.image.replace(/^public/,'dist')]);
const martRelease=JSON.parse(fs.readFileSync('docs/audits/2026-11-12-mart-two-parter/manifest.json'));
const martOutputAdditions=martRelease.articles.flatMap(row=>['dist'+row.route+'index.html',row.image.replace(/^public/,'dist')]);
const hospitalExtraRelease=JSON.parse(fs.readFileSync('docs/audits/2026-11-13-hospital-ep2-3/manifest.json'));
const hospitalExtraOutputAdditions=hospitalExtraRelease.articles.flatMap(row=>['dist'+row.route+'index.html',row.image.replace(/^public/,'dist')]);
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {parse} from 'parse5';
import {thumbnailOutputFiles, assertHobyeongbaekmaListThumbnails} from './read-hobyeongbaekma-list-thumbnails.mjs';
import {careerThumbnailOutputFiles, communityReleaseArticles, assertFacilityCareerThumbnails} from './read-facility-career-thumbnails.mjs';
import {storyThumbnail3x2OutputFiles, assertStoryThumbnails3x2} from './read-story-thumbnails-3x2.mjs';
import {electricOutputAdditions, assertElectricRelease} from './read-electric-release.mjs';
import {publicSectorVisuals,assertPublicSectorVisuals,visualOutput} from './read-public-sector-visuals.mjs';

assertPublicSectorVisuals();
assertBulkVisuals();
await assertHobyeongbaekmaListThumbnails();
await assertFacilityCareerThumbnails();
await assertStoryThumbnails3x2();
assertElectricRelease();

const audit='docs/audits/2026-11-05-facility-publication/';
// The audited 2026-11-19 editorial updates retain the original fact-review dates.
const approvedEditorialUpdatedAt={kamcofmc:'2026-11-19','mechanical-career-records':'2026-11-19'};
const release=JSON.parse(fs.readFileSync(audit+'manifest.json'));
const original=JSON.parse(fs.readFileSync('docs/audits/2026-11-04-facility-drafts/draft-manifest.json'));
const articles=Object.values(JSON.parse(fs.readFileSync('docs/audits/2026-11-04-facility-drafts/site-article-map.json')));
const preview=process.env.FACILITY_DRAFT_PREVIEW==='1';
const hash=b=>createHash('sha256').update(b).digest('hex');
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(dir+'/'+e.name):[dir+'/'+e.name]);
const nodes=n=>[n,...(n.childNodes||[]).flatMap(nodes)];
const attr=(n,k)=>n?.attrs?.find(a=>a.name===k)?.value;
const text=n=>n?.nodeName==='#text'?n.value:(n?.childNodes||[]).map(text).join('');
const beforeSearchBranding=(file,bytes)=>{
 if(!file.endsWith('.html'))return bytes;
 let html=bytes.toString('utf8');
 const approvedFavicon='<link rel="icon" href="/favicon-approved-v1.png?v=20261115" type="image/png" sizes="96x96">';
 const baselineFavicon='<link rel="icon" href="/favicon.svg" type="image/svg+xml">';
 if(html.includes(approvedFavicon))html=html.replace(approvedFavicon,baselineFavicon);
 if(file==='dist/index.html'){
  const currentTitle='GetPassLab - 시설의 모든 것';
  const baselineTitle='GetPassLab 시설의 모든것';
  assert.equal(html.split(currentTitle).length-1,3,file+': approved home title signals');
  html=html.replaceAll(currentTitle,baselineTitle);
 }
 return Buffer.from(html);
};
// Historical publication hashes predate the approved certification breadcrumbs.
// Recover the exact previous breadcrumb markup only on those index URLs; all
// other rendered bytes remain protected by the original publication baseline.
const beforeSeoBreadcrumbs=(file,bytes)=>{
 const match=file.match(/^dist\/(computer-literacy|fire-safety-manager-level2|industrial-safety|energy-management)\/written\/(?:index\.html|[^/]+\/index\.html)$/);
 if(!match)return bytes;
 const certification=match[1];
 let html=bytes.toString('utf8');
 const current=html.match(/<nav class="breadcrumb"[^>]*>[\s\S]*?<\/nav>/)?.[0];
 assert(current,`${file}: certification breadcrumb`);
 const modern=`<a href="/${certification}/">`;
 assert.equal(current.split(modern).length,2,`${file}: approved certification overview link`);
 let original=current.replace(new RegExp(`<a href="/${certification}/">([^<]+)<\\/a>`),(_,label)=>`<span>${label}</span>`);
 if(file==='dist/energy-management/written/thermal-equipment/index.html'){
  const singleSubject=/\s+<a href="\/energy-management\/written\/">필기<\/a><span class="sep">\/<\/span> <span class="current">[^<]+<\/span>\s+(?=<\/nav>)/;
  assert(singleSubject.test(original),`${file}: approved single-subject exam link`);
  original=original.replace(singleSubject,' <span class="current">필기</span> ');
 }
 html=html.replace(current,original);
 return Buffer.from(html);
};
assert.equal(Object.keys(release.source).length,8);
assert.deepEqual(Object.keys(release.source).sort(),Object.keys(original.source).sort(),'same eight reviewed article identities');
assert.deepEqual(release.assets,original.assets,'all forty reviewed image bytes remain unchanged');
for(const [file,sha] of Object.entries({...release.source,...release.assets}))assert.equal(hash(beforeBulkVisuals(file,beforePendingOutput(file,fs.readFileSync(file)))),sha,file);
const sitemap=walk('dist').filter(f=>f.endsWith('.xml')).map(f=>fs.readFileSync(f,'utf8')).join('');
assert.equal(sitemap.includes('<loc>https://getpasslab.co.kr/facility-management/qualifications/</loc>'),!preview,'new populated category is searchable only in publication mode');
let links=0;
for(const article of articles){
 const source=fs.readFileSync('src/content/facility/'+article.slug+'.md','utf8');
 assert.match(source,/^status: published$/m);
 for(const field of ['publishedAt','updatedAt','reviewedAt']){
  const expected=field==='updatedAt'?(approvedEditorialUpdatedAt[article.slug]??release.plannedPublicationDate):release.plannedPublicationDate;
  assert(source.includes(field+": '"+expected+"'"),article.slug+': '+field);
 }
 const list=nodes(parse(fs.readFileSync('dist'+article.path+'index.html','utf8')));
 const meta=name=>attr(list.find(n=>n.tagName==='meta'&&attr(n,'name')===name),'content');
 assert.equal(meta('robots'),preview?'noindex, nofollow':'index, follow');
 assert.equal(list.filter(n=>n.tagName==='h1').length,1);
 assert.equal(attr(list.find(n=>n.tagName==='link'&&attr(n,'rel')==='canonical'),'href'),'https://getpasslab.co.kr'+article.path);
 assert(!/검토용 초안|공개 전 자료 확인 중|법령·선임 기준 확인 중/.test(text(list.find(n=>n.tagName==='main'))));
 assert(!list.some(n=>n.nodeName==='#text'&&n.value.includes('**')));
 assert(!list.some(n=>n.tagName==='del'));
 const body=list.find(n=>(attr(n,'class')||'').split(/\s+/).includes('facility-body'));
 const images=nodes(body).filter(n=>n.tagName==='img'&&attr(n,'src')?.includes('/images/facility-drafts/'));
 const approvedImageCount=bulkVisuals.source['src/content/facility/'+article.slug+'.md']?.images??5;
 assert.equal(images.length,approvedImageCount-Number(Object.hasOwn(bodyThumbnailRemovals,article.slug)));
 for(const image of images)assert(attr(image,'alt')&&attr(image,'width')&&attr(image,'height'));
 const data=list.filter(n=>n.tagName==='script'&&attr(n,'type')==='application/ld+json').flatMap(n=>{const d=JSON.parse(text(n));return Array.isArray(d)?d:[d]}).filter(d=>d['@type']==='Article');
 assert.equal(data.length,preview?0:1);
 if(!preview){assert.equal(data[0].datePublished,release.plannedPublicationDate);assert.equal(data[0].dateModified,approvedEditorialUpdatedAt[article.slug]??release.plannedPublicationDate);assert(data[0].citation.length>0)}
 assert.equal(sitemap.includes('<loc>https://getpasslab.co.kr'+article.path+'</loc>'),!preview);
 for(const n of list){const href=n.tagName==='a'?attr(n,'href'):null;if(href?.startsWith('/facility-management/')){assert(fs.existsSync('dist'+href.replace(/\/$/,'')+'/index.html'),href);links++}}
}
assert(!fs.readFileSync('src/content/facility/boiler-inspection-manager.md','utf8').includes('제31조의27의2'));
assert(fs.readFileSync('src/content/facility/statutory-appointments.md','utf8').includes('| A현장 |'));
const addedImages=Object.keys(release.assets).map(f=>f.replace('facility-assets/','dist/images/facility-drafts/'));
for(const [source,sha] of Object.entries(release.assets))assert.equal(hash(fs.readFileSync(source.replace('facility-assets/','dist/images/facility-drafts/'))),bulkVisuals.images.find(r=>r.publicPath===source.replace('facility-assets/','/images/facility-drafts/'))?.sha256??sha);
const baseline=JSON.parse(fs.readFileSync('docs/audits/2026-11-04-facility-drafts/public-baseline.json')).files;
// The all-article heading rollout replaces exactly one content-hashed facility
// stylesheet. Preserve the historical baseline and pin both old and new bytes.
const headingCSS=JSON.parse(fs.readFileSync('docs/audits/2026-11-05-facility-heading-rollout/css-bundle.json'));
assert.equal(baseline[headingCSS.previousPath],headingCSS.previousSHA256,'original facility CSS fingerprint');
assert(!fs.existsSync(headingCSS.previousPath),'obsolete facility CSS bundle removed');
// The integration adds only three scoped rules to the same stylesheet. Locate
// its new content-hashed name, then recover and hash the exact previous bundle.
const facilityCSS=walk('dist/_astro').filter(file=>file.endsWith('.css')&&fs.readFileSync(file,'utf8').includes('.facility-overview-figure'));
assert.equal(facilityCSS.length,1,'one complete-sheet stylesheet');
const currentFacilityCSS=facilityCSS[0],compiledCSS=beforeFacilityListCompiled(fs.readFileSync(currentFacilityCSS,'utf8'));
assert(!fs.existsSync(headingCSS.currentPath),'previous content-hashed bundle replaced');
// Remove only the two user-approved employment-types borderless rules from
// compiled CSS before comparing the full historical bundle fingerprint.
const borderlessHeroPath='/03/01-employment-types-hero.webp';
const approvedHeroRules=[...compiledCSS.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
  .filter(match=>match[0].includes(borderlessHeroPath));
assert(approvedHeroRules.length>=1&&approvedHeroRules.length<=2,'only one or two approved compiled hero blocks');
const seenSelectors=[];
for(const match of approvedHeroRules){
  const decls=match[2].split(';').map(s=>s.replace(/\s+/g,'')).filter(Boolean).sort();
  assert.deepEqual(decls,['border:0','border-radius:0'].sort(),'exact approved borderless declarations');
  seenSelectors.push(...match[1].split(',').map(s=>s.replace(/\s+/g,'').replace(/['"]/g,'')));
}
assert.deepEqual(seenSelectors.sort(),[
  '.facility-bodyimg[src$='+borderlessHeroPath+']',
  '.facility-card-cover:has(>img[src$='+borderlessHeroPath+'])'
].sort(),'exactly two scoped hero image selectors');
let originalCompiledCSS=compiledCSS;
for(const match of approvedHeroRules.reverse()){
  originalCompiledCSS=originalCompiledCSS.slice(0,match.index)+originalCompiledCSS.slice(match.index+match[0].length);
}
assert.equal(hash(beforeIntegratedStyles(originalCompiledCSS)),headingCSS.currentSHA256,'all pre-existing compiled CSS bytes are unchanged');
// The learning release changes shared HTML and removes original question assets.
// Keep the full URL and stable file inventory; current HTML is checked above
// and by the public learning, SEO and facility browser checks.
const learningRelease=fs.existsSync('src/config/publicFeatures.ts');
const keepStablePath=file=>!learningRelease||!file.startsWith('dist/_astro/');
// The public learning check asserts the three old datasets are absent.
// Preserve the complete historical inventory except the explicitly approved
// chapter holds. Never exempt any facility route or unrelated asset.
const holdFile = 'src/config/chapterPublicationHolds.json';
const heldOutput = new Set(fs.existsSync(holdFile) ? JSON.parse(fs.readFileSync(holdFile,'utf8')).map(route => 'dist'+route+'index.html') : []);
for (const file of heldOutput) assert(!fs.existsSync(file),file+': held chapter must not be emitted');
const retainedBaselinePath=file=>keepStablePath(file)&&(!learningRelease||!file.startsWith('dist/practice-data/'))&&!heldOutput.has(file);
const files=walk('dist').filter(f=>!f.split('/').some(p=>p.startsWith('.'))&&keepStablePath(f)).sort();
const addedVisualImages=publicSectorVisuals.images.filter(r=>!r.existing).map(visualOutput);
for(const row of publicSectorVisuals.images)assert.equal(hash(fs.readFileSync(visualOutput(row))),row.sha256,'approved public-sector output: '+row.publicPath);
// Five-category IA adds two listing URLs; every old article and /jobs/ URL stays.
const facilityIANewListings = ['dist/facility-management/intro/index.html', 'dist/facility-management/stories/index.html'];
const communityOutputAdditions = communityReleaseArticles.map(({route}) => `dist${route}index.html`);
// The candidate learning image is independently hash-checked, without changing the historic inventory.
const cavitationOutput='dist/images/energy-management/boiler-feed-pump-cavitation-v2.webp';
const cavitationOutputAdditions=fs.existsSync('public/images/energy-management/boiler-feed-pump-cavitation-v2.webp')?[cavitationOutput]:[];
for(const file of cavitationOutputAdditions)assert.equal(hash(fs.readFileSync(file)), '9927a6bcebd898245b8589d6287b79f4812b28cef94e9a747891bd23b906b54c', 'exact reviewed cavitation output');
assert.deepEqual(files,[...cavitationOutputAdditions,...electricOutputAdditions,...seriesOutputAdditions,...thumbnailOutputFiles,...careerThumbnailOutputFiles,...storyThumbnail3x2OutputFiles,...facilityIANewListings,...sasugoldaeOutputAdditions,...hotelRelease.outputAdditions,...episode00Release.outputAdditions,...hospitalOutputAdditions,...departmentStoreOutputAdditions,...martOutputAdditions,...hospitalExtraOutputAdditions,...communityOutputAdditions,...Object.keys(baseline),...articles.map(a=>'dist'+a.path+'index.html'),...['dist/facility-management/intro/gaeawigong/index.html','dist/facility-management/intro/gamdan-work/index.html','dist/facility-management/intro/musugi/index.html','dist/facility-management/career/facility-career-start/index.html','dist/facility-management/qualifications/mechanical-maintainer-grace-period/index.html','dist/facility-management/qualifications/refrigeration-safety-manager/index.html','dist/facility-management/qualifications/statutory-appointment-overlap/index.html'],...addedImages,...addedVisualImages,...bulkVisuals.images.filter(r=>!r.existing).map(bulkOutput)].map(f=>f===seriesRelease.compiledStyle.beforePath?seriesRelease.compiledStyle.path:f===headingCSS.previousPath?currentFacilityCSS:f).filter(retainedBaselinePath).sort(),'same approved routes and images plus three community articles and thumbnails');
let unchanged=0;
const approvedRenders=new Set([...publicSectorVisuals.images.filter(r=>r.existing).map(visualOutput),...bulkVisuals.images.map(bulkOutput)]);
for(const [file,sha] of Object.entries(baseline)){
 if(learningRelease&&(!retainedBaselinePath(file)||file.endsWith('.html')))continue;
 if(file===seriesRelease.compiledStyle.beforePath){assert.equal(hash(beforePendingOutput(seriesRelease.compiledStyle.path,fs.readFileSync(seriesRelease.compiledStyle.path))),sha,'approved table CSS predecessor');continue;}
 if(file===headingCSS.previousPath)continue; // Replacement is hash-pinned above.
 if(file==='dist/favicon-approved-v1.png'){
  assert.equal(hash(fs.readFileSync(file)),'b78bfddaa9386745375ae07c5f1f18df6c9312643bd85caad72857c361c3a2c0','approved navy-brand PNG');
  continue;
 }
 // Facility lists/related links and XML reflect the reviewed release. Native
 // guard separately pins old source files and the three PR245 SVG renders.
 if(file.startsWith('dist/facility-management/')||file.endsWith('.xml')||approvedRenders.has(file))continue;
 if(file==='dist/styles/fire-panel-lessons.css'){
  const css=fs.readFileSync(file);
  const marker='\n/* Consolidated lessons keep figures as standalone blocks instead of legacy lesson wrappers. */';
  const index=css.indexOf(marker);
  if(index>=0){
   const pins=JSON.parse(fs.readFileSync('docs/audits/2026-12-11-chapter-content-integrity/source-blobs.json','utf8'));
   const source='public/styles/fire-panel-lessons.css';
   const gitBlob=createHash('sha1').update('blob '+css.length+'\0').update(css).digest('hex');
   assert.equal(gitBlob,pins[source],file+': reviewed chapter style bytes');
   assert.equal(hash(css.subarray(0,index)),sha,file+': historical stylesheet prefix');
   unchanged++;
   continue;
  }
 }
 const protectedBytes=beforeSeoBreadcrumbs(file,beforeSearchBranding(file,beforeBulkVisuals(file,beforePendingOutput(file,beforeBrandSeoOutput(file,fs.readFileSync(file))))));
 assert.equal(hash(protectedBytes),sha,file+': existing public bytes protected');unchanged++;
}
console.log('[Facility release] PASS',JSON.stringify({articles:8,images:40,links,mode:preview?'private-preview':'publication-candidate',publicFiles:files.length,unchangedPublicFiles:unchanged,date:release.plannedPublicationDate}));
