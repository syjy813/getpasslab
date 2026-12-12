const fs = require('node:fs');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const review = JSON.parse(fs.readFileSync('docs/audits/2026-10-06-industrial-20190804-full-review/review.json'));
const links = JSON.parse(fs.readFileSync('docs/audits/2026-10-07-industrial-unassigned-links/review.json'));

async function checkCurrentQuestionPayload(base) {
  const assets = 'dist/_astro';
  const loaders = fs.readdirSync(assets).filter(file => /^QuestionHistory\..+\.js$/.test(file));
  assert.equal(loaders.length, 1, 'one current QuestionHistory browser loader');
  const loader = fs.readFileSync(path.join(assets, loaders[0]), 'utf8');
  const references = [...new Set(loader.match(/industrial-safety\.[\w-]+\.js/g))];
  assert.equal(references.length, 1, 'QuestionHistory references one current industrial dataset');
  const file = path.join(assets, references[0]);
  const response = await fetch(base + '/_astro/' + references[0]);
  assert.equal(response.status, 200, 'industrial question module available in the current build');
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), fs.readFileSync(file));
  const built = (await import(pathToFileURL(path.resolve(file)))).default;
  const canonical = JSON.parse(fs.readFileSync('src/data/questions/industrial-safety.json', 'utf8'));
  assert.deepEqual(built, canonical, 'all delivered questions match the current canonical data');
}

module.exports = {
  chapters: rows => rows.map(row => ({ ...row, ...(review.chapters.find(later => later.path === row.path || later.url === row.url) || {}), ...(links.chapters.find(later => later.path === row.path || later.url === row.url) || {}) })),
  checkCurrentQuestionPayload,
};
