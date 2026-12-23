import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const rows = Object.assign({}, ...['a','b','c'].map(part =>
  JSON.parse(fs.readFileSync('docs/audits/2026-12-12-copyright-screen/source-delta-'+part+'.json','utf8')).files));
const blob = bytes => createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');


const referenceRows = JSON.parse(fs.readFileSync('docs/audits/2026-12-22-reference-editorial/source-delta.json','utf8')).files;

// The exact 2026-12-22 source-note edits are reversed only for historical
// assertions, never for rendered output. A separate current-blob check
// below rejects changes outside the user-approved editorial delta.
const followupRows = JSON.parse(fs.readFileSync('docs/audits/2026-12-22-reference-editorial/followup-delta.json','utf8')).files;
// Rewind the exact approved copyediting delta only for historical assertions.
const copyproofRows = JSON.parse(fs.readFileSync('docs/audits/2026-12-23-live-copyproof/source-delta.json','utf8')).files;
function beforeCopyproofEdits(file, bytes) {
  const row = copyproofRows[file];
  if (!row || blob(bytes) !== row.afterBlob) return bytes;
  let previous = bytes;
  for (const edit of [...row.replacements].reverse()) {
    const current = Buffer.from(edit.current, 'utf8');
    assert(previous.subarray(edit.offset, edit.offset + current.length).equals(current), file+': exact copyproof span');
    previous = Buffer.concat([previous.subarray(0, edit.offset), Buffer.from(edit.previous, 'utf8'), previous.subarray(edit.offset + current.length)]);
  }
  assert.equal(blob(previous), row.beforeBlob, file+': exact pre-copyproof source preserved');
  return previous;
}
function beforeFollowupEdits(file, bytes) {
  bytes = beforeCopyproofEdits(file, bytes);
  const row = followupRows[file];
  if (!row || blob(bytes) !== row.afterBlob) return bytes;
  let text = bytes.toString('utf8');
  for (const edit of [...row.replacements].reverse()) {
    assert.equal(text.split(edit.current).length, 2, file+': exact factual follow-up');
    text = text.replace(edit.current, edit.previous);
  }
  const prior = Buffer.from(text,'utf8');
  assert.equal(blob(prior),row.beforeBlob,file+': pre-follow-up exact source preserved');
  return prior;
}
function beforeReferenceEditorialEdits(file, bytes) {
  bytes = beforeFollowupEdits(file, bytes);
  const row = referenceRows[file];
  if (!row || blob(bytes) !== row.afterBlob) return bytes;
  let text = bytes.toString('utf8');
  if (row.kind === 'append') {
    assert(text.endsWith(row.append), file+': exact approved source-note suffix');
    text = text.slice(0, -row.append.length) + row.previousTrailing;
  } else if (row.kind === 'replace') {
    for (const edit of [...row.replacements].reverse()) {
      assert.equal(text.split(edit.current).length, 2, file+': exact approved statutory edit');
      text = text.replace(edit.current, edit.previous);
    }
  } else {
    assert.equal(row.kind, 'heading', file+': known reference edit');
    assert.equal(text.split(row.current).length, 2, file+': exact approved heading');
    text = text.replace(row.current, row.previous);
  }
  const previous = Buffer.from(text, 'utf8');
  assert.equal(blob(previous), row.beforeBlob, file+': pre-reference source preserved');
  return previous;
}

// Only for historical assertions, never for rendering or current content QA.
export function beforePublicCopyrightEdits(file, bytes) {
  bytes = beforeReferenceEditorialEdits(file, bytes);
  const row = rows[file];
  if (!row) return bytes;
  const original = Buffer.from(row.before,'base64');
  assert.equal(blob(original), row.beforeBlob, file+': immutable pre-edit source');
  if (blob(bytes) === row.beforeBlob) return bytes;
  assert.equal(blob(bytes), row.afterBlob, file+': exact reviewed copyright edit');
  return original;
}
export function assertPublicCopyrightEdits() {
  assert.equal(Object.keys(copyproofRows).length, 37);
  for (const [file,row] of Object.entries(copyproofRows)) {
    const current = fs.readFileSync(file);
    assert.equal(blob(current), row.afterBlob, file+': exact approved copyproof source');
    assert.equal(blob(beforeCopyproofEdits(file, current)), row.beforeBlob, file+': pre-copyproof source');
  }
  assert.equal(Object.keys(followupRows).length, 7);
  for (const [file,row] of Object.entries(followupRows)) {
    const current = beforeCopyproofEdits(file, fs.readFileSync(file));
    assert.equal(blob(current),row.afterBlob,file+': exact reviewed follow-up');
    assert.equal(blob(beforeFollowupEdits(file,current)),row.beforeBlob,file+': historical source');
  }
  assert.equal(Object.keys(referenceRows).length, 22);
  for (const [file,row] of Object.entries(referenceRows)) {
    const current = fs.readFileSync(file);
    assert.equal(blob(beforeFollowupEdits(file,current)), row.afterBlob, file+': exact approved reference edit');
    assert.equal(blob(beforeReferenceEditorialEdits(file, current)), row.beforeBlob, file+': pre-reference source preserved');
  }
  assert.equal(Object.keys(rows).length, 23);
  for (const [file,row] of Object.entries(rows)) {
    const bytes=beforeReferenceEditorialEdits(file,fs.readFileSync(file));
    assert.equal(blob(bytes),row.afterBlob,file+': current reviewed source');
    beforePublicCopyrightEdits(file,bytes);
  }
}
