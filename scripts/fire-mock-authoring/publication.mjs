// Explicit, content-pinned publication approval. Never infer approval from a key
// match alone. Historical content QA checks use the exact pre-publication row.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {beforeStandardization} from './standardization.mjs';
export const publication = JSON.parse(fs.readFileSync(new URL('../../docs/releases/2026-10-20-fire-practice/publication.json', import.meta.url),'utf8'));
const repairPath = new URL('../../docs/audits/2026-12-12-question-repairs/fire-questions.json', import.meta.url);
const repairs = JSON.parse(fs.readFileSync(repairPath, 'utf8')).corrections;
const rowSHA256 = row => createHash('sha256').update(JSON.stringify(row)).digest('hex');
export const publishedIds = new Set(Object.keys(publication.approved));
export function beforePublication(row) {
  const repair = repairs[row.id];
  if (repair && rowSHA256(row) !== repair.beforeSHA256) {
    assert.equal(rowSHA256(row), repair.afterSHA256, row.id+': exact question repair');
    row = {...row, ...repair.before};
    assert.equal(rowSHA256(row), repair.beforeSHA256, row.id+': previous published question');
  }
  row=beforeStandardization(row);
  const approval=publication.approved[row.id];
  if(!approval) {
    assert.equal(row.reviewStatus,'pending',row.id);
    assert.equal(row.publicationStatus,'unpublished',row.id);
    assert.equal(row.examEligible,false,row.id);
    return row;
  }
  assert.equal(row.reviewStatus,'approved',row.id);
  assert.equal(row.publicationStatus,'published',row.id);
  assert.equal(row.examEligible,true,row.id);
  assert.equal(row.contentStatus,'draft_complete',row.id);
  const before={...row,reviewStatus:'pending',publicationStatus:'unpublished',examEligible:false,contentStatus:approval.beforeContentStatus};
  assert.equal(rowSHA256(before),approval.beforeSHA256,row.id+': exact approved content');
  return before;
}
