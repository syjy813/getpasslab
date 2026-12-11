const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const yaml = require('js-yaml');
const { INDUSTRIAL_SAFETY_SUBJECTS, ENERGY_MANAGEMENT_SUBJECTS, COMPUTER_LITERACY_SUBJECTS, FIRE_SAFETY_LEVEL2_SUBJECTS } = require('../src/config/subjects.ts');
const { retired, currentRoute } = require('./current-chapter-consolidations.cjs');
const { held } = require('./current-chapter-holds.cjs');
const subjectMaps = {'industrial-safety': INDUSTRIAL_SAFETY_SUBJECTS, 'energy-management': ENERGY_MANAGEMENT_SUBJECTS, 'computer-literacy': COMPUTER_LITERACY_SUBJECTS, 'fire-safety-manager-level2': FIRE_SAFETY_LEVEL2_SUBJECTS};
const root = path.resolve(__dirname, '../src/content/chapters');
const dataRoot = path.resolve(__dirname, '../src/data/questions');
const inventory = new Map();
const questionData = new Map();
for (const file of fs.readdirSync(root, {recursive:true}).filter(file => file.endsWith('.md'))) {
  const fields = yaml.load(fs.readFileSync(path.join(root,file),'utf8').split('---',2)[1], {schema:yaml.FAILSAFE_SCHEMA});
  if (fields.status !== '완료') continue;
  const cert = fields.cert_id || 'industrial-safety', exam = fields.exam || 'written';
  const subject = subjectMaps[cert]?.[fields.subject_id];
  assert(subject, 'unknown source subject: '+file);
  const route = '/'+cert+'/'+exam+'/'+subject.slug+'/'+fields.slug+'/';
  if (held(route)) continue;
  assert(!retired(route) && !inventory.has(route), 'duplicate or retired public source: '+route);
  inventory.set(route,{route,certification:cert,fields});
}
function currentPublishedChapters() {
  return [...inventory.values()].sort((a,b)=>a.route.localeCompare(b.route));
}
function expectedQuestionIds(route) {
  const current = currentRoute(route);
  const row = inventory.get(current);
  assert(row, 'missing published source: '+current);
  if (row.certification === 'fire-safety-manager-level2') return [];
  if (!questionData.has(row.certification)) {
    const rows = JSON.parse(fs.readFileSync(path.join(dataRoot,row.certification+'.json'),'utf8'));
    questionData.set(row.certification,new Map(rows.map(q=>[q.id,q])));
  }
  const questions = questionData.get(row.certification);
  const primary = [...new Set(row.fields.questions || [])].filter(id=>{
    const q = questions.get(id);
    return q && q.review !== 'jpg 확필' && Array.isArray(q.choices) && q.choices.length===4 && q.choices.every(c=>typeof c==='string'&&c.trim());
  });
  const support = (row.fields.supportingQuestions || []).map(q=>q.id);
  return [...primary,...support];
}
module.exports = {currentPublishedChapters, expectedQuestionIds};
