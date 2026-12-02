import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { registerHooks } from 'node:module';
import { buildFacilityViewData, buildDailyFacilityViewData } from './facility-page-views.mjs';

function scalar(text,key) {
  const value=new RegExp(`^${key}:\\s*(.*)$`,'m').exec(text)?.[1]?.trim() || '';
  if(value.startsWith('"') && value.endsWith('"')) return JSON.parse(value);
  if(value.startsWith("'") && value.endsWith("'")) return value.slice(1,-1).replaceAll("''", "'");
  return value;
}

async function certificationConfig(root) {
  const url=pathToFileURL(join(root,'src/config/certifications.ts')).href;
  // Astro resolves this existing extensionless import; native Node requires the explicit extension.
  const hook=registerHooks({resolve(specifier,context,next) {
    return next(context.parentURL===url && specifier==='./subjects'
      ? new URL('./subjects.ts',url).href : specifier,context);
  }});
  try { return (await import(url)).CERTIFICATIONS; } finally { hook.deregister(); }
}

export async function publishedCertificateChapters(root) {
  const certifications=await certificationConfig(root);
  const chapters=[];
  async function walk(directory) {
    for (const file of (await readdir(directory,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))) {
      const path=join(directory,file.name);
      if(file.isDirectory()) { await walk(path); continue; }
      if(!file.name.endsWith('.md')) continue;
      const source=await readFile(path,'utf8');
      const frontmatter=/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source)?.[1];
      if(!frontmatter) throw new Error('Published certificate chapter has invalid frontmatter.');
      if(scalar(frontmatter,'status')!=='완료') continue;
      const certId=scalar(frontmatter,'cert_id') || 'industrial-safety';
      const examSlug=scalar(frontmatter,'exam') || 'written';
      const cert=certifications[certId], exam=cert?.exams[examSlug];
      const subject=exam?.subjects[Number(scalar(frontmatter,'subject_id'))];
      const slug=scalar(frontmatter,'slug'), title=scalar(frontmatter,'title');
      if(!subject || !title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
        throw new Error('Published certificate chapter scope is invalid.');
      chapters.push({path:`/${certId}/${examSlug}/${subject.slug}/${slug}/`, title,
        category:certId, certId, certName:cert.name, exam:examSlug, examName:exam.name,
        subject:subject.slug, subjectName:subject.name, publishedAt:null});
    }
  }
  await walk(join(root,'src/content/chapters'));
  if(!chapters.length || new Set(chapters.map(c=>c.path)).size!==chapters.length)
    throw new Error('Published certificate chapters are empty or duplicated.');
  return chapters.sort((a,b)=>a.path.localeCompare(b.path));
}

export function buildCertificateViewData({metadata,report,propertyId,now=new Date()}) {
  const snapshot=buildFacilityViewData({publishedPaths:metadata.map(c=>c.path),report,propertyId,now});
  snapshot.scope='published-certificate-chapters';
  for(const {path,...info} of metadata) Object.assign(snapshot.articles[path],info);
  snapshot.daily=buildDailyFacilityViewData({snapshot,report,metadata});
  return snapshot;
}
