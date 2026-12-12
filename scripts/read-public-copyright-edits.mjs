import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const rows = Object.assign({}, ...['a','b','c'].map(part =>
  JSON.parse(fs.readFileSync('docs/audits/2026-12-12-copyright-screen/source-delta-'+part+'.json','utf8')).files));
const blob = bytes => createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');

// Only for historical assertions, never for rendering or current content QA.
export function beforePublicCopyrightEdits(file, bytes) {
  const row = rows[file];
  if (!row) return bytes;
  const original = Buffer.from(row.before,'base64');
  assert.equal(blob(original), row.beforeBlob, file+': immutable pre-edit source');
  if (blob(bytes) === row.beforeBlob) return bytes;
  assert.equal(blob(bytes), row.afterBlob, file+': exact reviewed copyright edit');
  return original;
}
export function assertPublicCopyrightEdits() {
  assert.equal(Object.keys(rows).length, 23);
  for (const [file,row] of Object.entries(rows)) {
    const bytes=fs.readFileSync(file);
    assert.equal(blob(bytes),row.afterBlob,file+': current reviewed source');
    beforePublicCopyrightEdits(file,bytes);
  }
}
