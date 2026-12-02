import assert from 'node:assert/strict';
import { mkdtemp, mkdir, cp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { publishedCertificateChapters, buildCertificateViewData } from './lib/certificate-page-views.mjs';
const root=await mkdtemp(join(tmpdir(),'ga4-certificates-'));
try {
  await mkdir(join(root,'src/config'),{recursive:true});
  await mkdir(join(root,'src/content/chapters/nested'),{recursive:true});
  for(const name of ['certifications.ts','subjects.ts']) await cp(new URL(`../src/config/${name}`,import.meta.url),join(root,'src/config',name));
  const chapter=(cert,subject,slug,status='완료')=>`---\ntitle: '챕터 ''제목'''\nslug: ${slug}\ncert_id: ${cert}\nexam: written\nsubject_id: ${subject}\nstatus: ${status}\n---\n`;
  const definitions=[['industrial-safety',3,'lathe'],['energy-management',1,'boiler'],['computer-literacy',2,'excel'],['fire-safety-manager-level2',2,'fire-response']];
  for(const [cert,subject,slug] of definitions) await writeFile(join(root,'src/content/chapters/nested',`${slug}.md`),chapter(cert,subject,slug));
  await writeFile(join(root,'src/content/chapters/draft.md'),chapter('industrial-safety',1,'hidden','미시작'));
  await writeFile(join(root,'src/content/chapters/merged.md'),chapter('industrial-safety',1,'old','통합'));
  const metadata=await publishedCertificateChapters(root);
  assert.equal(metadata.length,4);
  assert(metadata.every(c=>c.publishedAt===null && c.title==="챕터 '제목'" && c.subjectName && c.certName));
  assert.equal(metadata.find(c=>c.certId==='industrial-safety').path,'/industrial-safety/written/mechanical/lathe/');
  const path=metadata[0].path;
  const report={endDate:'2026-07-31',timeZone:'Asia/Seoul',views:new Map([[path,3],[path.slice(0,-1),2],['/admin/hidden/',900]]),
    dailyRows:[{date:'2026-07-30',path,views:3},{date:'2026-07-31',path:path.slice(0,-1),views:2},{date:'2026-07-31',path:'/admin/hidden/',views:900}]};
  const snapshot=buildCertificateViewData({metadata,report,propertyId:'547805075',now:new Date('2026-08-01T00:00:00Z')});
  assert.equal(snapshot.scope,'published-certificate-chapters');assert.equal(snapshot.totalArticleViews,5);assert.equal(snapshot.recordedArticleCount,1);
  assert.deepEqual(snapshot.daily.totals,[3,2]);assert.deepEqual(snapshot.daily.articles[path],[3,2]);
  assert(Object.values(snapshot.daily.articles).every(v=>v.every(n=>n!==null)),'No invented chapter publication dates');
  assert.throws(()=>buildCertificateViewData({metadata,report:{...report,views:new Map([[path,7]])},propertyId:'547805075'}),/does not match/);
  await writeFile(join(root,'src/content/chapters/duplicate.md'),chapter(...definitions[0]));
  await assert.rejects(publishedCertificateChapters(root),/duplicated/);
  await rm(join(root,'src/content/chapters/duplicate.md'));
  await writeFile(join(root,'src/content/chapters/invalid.md'),chapter('unknown',1,'unknown'));
  await assert.rejects(publishedCertificateChapters(root),/scope is invalid/);
  console.log('PASS 4 certification scopes from canonical config, recursive published-only routes, metadata/unknown dates, canonical variants, daily totals, draft/admin exclusion, invalid/duplicate rejection');
} finally { await rm(root,{recursive:true,force:true}); }
