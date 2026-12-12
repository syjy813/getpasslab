import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { beforePublication } from './fire-mock-authoring/publication.mjs';
const certs=['industrial-safety','energy-management','computer-literacy'];
for(const cert of certs) {
  const source=JSON.parse(await readFile('src/data/questions/'+cert+'.json','utf8'));
  const delivered=JSON.parse(await readFile('dist/practice-data/'+cert+'.json','utf8'));
  assert.equal(source.length,delivered.length);
  const actual=new Map(source.map(q=>[q.id,q]));
  for(const row of delivered) {
    const s=actual.get(row.id);
    assert(s);
    for(const field of ['id','label','number','body','choices','answer']) assert.deepEqual(row[field],s[field],cert+' '+row.id+' '+field);
    assert.deepEqual(Object.keys(row).sort(), ['id','label','number','body','choices','answer'].sort());
  }
  if(cert==='industrial-safety') {
    const cutSet = actual.get('20180304_031');
    assert.match(cutSet.body, /X₁과 X₂를 병렬.+X₃을 직렬.+X₄만/);
    assert.equal(new Set(cutSet.choices).size, 4);
    assert.equal(cutSet.choices[cutSet.answer-1], '{X₁, X₂, X₄}, {X₃, X₄}');
    const scaffold = actual.get('20190427_118');
    assert.match(scaffold.body, /높이 8m 이상인 비계다리에는 \( \)m 이내마다 계단참/);
    assert.equal(scaffold.choices[scaffold.answer-1], '7');
  }
}
console.log('[Instant practice endpoints] 3 static certification JSON datasets match canonical fields exactly');

const repairs = JSON.parse(await readFile('docs/audits/2026-12-12-question-repairs/fire-questions.json', 'utf8'));
const table = JSON.parse(await readFile('docs/drafts/fire-level2-mock-exam/question-table.json', 'utf8'));
const practiceHTML = await readFile('dist/fire-safety-manager-level2/practice/index.html', 'utf8');
const liveQuestions = JSON.parse(practiceHTML.match(/<script[^>]*data-fire-payload[^>]*>([\s\S]*?)<\/script>/)[1]).questions;
const hash = value => createHash('sha256').update(value).digest('hex');
const original = table.map(question => {
  const repair = repairs.corrections[question.id];
  if (!repair) return question;
  assert.equal(hash(JSON.stringify(question)), repair.afterSHA256, question.id);
  const live = liveQuestions.find(row => row.id === question.id);
  for (const field of ['question', 'choices', 'answerNumber', 'explanation']) {
    assert.deepEqual(live[field], question[field], question.id+' '+field);
  }
  beforePublication(question);
  return { ...question, ...repair.before };
});
assert.equal(hash(JSON.stringify(original, null, 2)+'\n'), repairs.previousTableSHA256);
console.log('[Question repairs] industrial text and choices, Fire practice delivery and immutable Fire baseline PASS');
