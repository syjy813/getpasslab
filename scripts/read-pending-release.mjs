import { beforePublicCopyrightEdits } from './read-public-copyright-edits.mjs';
import { beforeBodyThumbnailRemoval } from './read-facility-body-thumbnails.mjs';
// Exact, approved November 18 deltas; older audit records remain immutable.
import fs from 'node:fs';
import {inflateSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
export const seriesRelease=JSON.parse(fs.readFileSync('docs/audits/2026-11-18-pending-release/manifest.json'));
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
export const seriesSourceAdditions=seriesRelease.articles.flatMap(r=>[r.source,r.image]);
export const seriesOutputAdditions=seriesRelease.articles.flatMap(r=>['dist'+r.route+'index.html',r.image.replace(/^public/,'dist')]);
export function beforePendingRelease(file,bytes){
 bytes=beforePublicCopyrightEdits(file,bytes);
 const row=seriesRelease.changes[file];
 if(!row)return bytes;
 bytes=beforeBodyThumbnailRemoval(file, bytes);
 // Only the reviewed image reference and intrinsic dimensions may change.
 if(file==="src/content/chapters/energy-management/thermal-equipment/boiler-auxiliary-equipment.md"){
  const current=bytes.toString('utf8');
  const previous="src=\"/images/energy-management/boiler-feed-pump-cavitation-v1.svg\" width=\"390\" height=\"380\"", replacement="src=\"/images/energy-management/boiler-feed-pump-cavitation-v2.webp\" width=\"1448\" height=\"1086\"";
  if(current.includes(replacement)){
   assert.equal(current.split(replacement).length,2,file+': exact replacement image reference');
   const caption = "임펠러 입구의 저압과 기포 붕괴 위치를 구분한 개념도 (실제 내부 유로 생략)</span>";
   const originalCaption = "임펠러 입구의 저압과 기포 붕괴 위치를 구분</span>";
   assert.equal(current.split(caption).length,2,file+': exact concept diagram caption');
   bytes=Buffer.from(current.replace(replacement,previous).replace(caption,originalCaption));
  }
 }
 if(file==='src/layouts/ChapterLayout.astro'){
  const current=bytes.toString('utf8');
  const mathImport="---\nimport 'katex/dist/katex.min.css';\n";
  if(current.startsWith(mathImport))bytes=Buffer.from('---\n'+current.slice(mathImport.length));
 }
 if(hash(bytes)===row.beforeSha256)return bytes;
 // Accept the exact approved frequency summary and its information callout.
 const isLearningHeader=file==='src/layouts/ChapterLayout.astro'
  && [
   'f3c2104fbc70984817094c379e61b352f78713de5271be61b45dddd1b6cbe99b',
   '05804f44cb6f87ca732410ff22b5d14b248c9837d0487ab540f3e315352a8427',
   // 2026-12-08: remove only visible chapter header summary; retain SEO metadata.
   'a7f9d49a76ae5ae6b485957cccd07b09b28bcf462c102462bf9eccf6c244efaf',
   '1c46b515e455f3b6122345fe612259b93cfb8870869c7a5948a695210589f026', // 2026-12-09: add reading share
  ].includes(hash(bytes));
 const isArticleNavigation=file==='src/layouts/FacilityArticleLayout.astro'
  && [
   '60ae9cc52acb41f6666a9df29c2b7a87189333ef4acc5ec8b7ce6d99c9dc0787',
   'd042702c9bd4e72cc54c5f8ba3d98439fed7074d0f05179ac849c6fa11bf3b10', // 2026-12-09: align article layout with chapters
   '71300bb75900705b356710f6a81ec70b0402c4aa1ab651a6ad5d6a2e7763217d', // 2026-12-09: add reading share
  ].includes(hash(bytes));
 if(!isLearningHeader&&!isArticleNavigation)assert.equal(hash(bytes),row.sha256,file+': exact approved pending-release delta');
 const original=Buffer.from(row.before,'base64');
 assert.equal(hash(original),row.beforeSha256,file+': immutable predecessor');
 return original;
}
export function beforePendingOutput(file,bytes){
 const direct=seriesRelease.generatedChanges[file] || (file===seriesRelease.compiledStyle.path?seriesRelease.compiledStyle:null);
 if(direct){
  assert.equal(hash(bytes),direct.sha256,file+': exact approved compiled output');
  const original=inflateSync(Buffer.from(direct.before,'base64'));
  assert.equal(hash(original),direct.beforeSha256,file+': original compiled output');return original;
 }
 if(!file.endsWith('.html'))return bytes;
 let text=bytes.toString('utf8');
 for(const pair of seriesRelease.inlineScripts){
  if(!text.includes(pair.current))continue;
  assert.equal(text.split(pair.current).length,2,file+': exactly one approved script');text=text.replace(pair.current,pair.before);
 }
 const style=seriesRelease.compiledStyle;
 const current=style.path.replace(/^dist/,'');const previous=style.beforePath.replace(/^dist/,'');
 if(text.includes(current)){assert.equal(text.split(current).length,2,file+': exactly one approved stylesheet');text=text.replace(current,previous);}
 return Buffer.from(text);
}
