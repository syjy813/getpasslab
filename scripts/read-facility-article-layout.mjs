import assert from 'node:assert/strict';

// Restore the exact article layout rules before checking the historical
// publication fingerprints. List, chapter and content changes still fail.
const sourceDeltas = {
  "src/styles/facility.css": [
    [
      ".facility-article{min-width:0}\n.facility-page .facility-article>.breadcrumb{margin-bottom:var(--space-4);overflow-wrap:anywhere}\n.facility-article header{margin:0 0 var(--space-8)}\n.facility-article h1{font-size:var(--fs-display);line-height:1.3;color:var(--gray-900);letter-spacing:-.02em;word-break:keep-all;overflow-wrap:anywhere;margin:0 0 var(--space-4)}\n",
      ".facility-article{max-width:800px;margin-inline:auto}\n.facility-article header{margin:var(--space-8) 0}\n.facility-article h1{font-size:var(--fs-display);line-height:1.3;color:var(--gray-900);letter-spacing:-.02em;word-break:keep-all;overflow-wrap:anywhere;margin:var(--space-3) 0 var(--space-4)}\n",
    ],
    [
      ".facility-article-meta{gap:var(--space-2) var(--space-4)}\n",
      ".facility-article header{margin-top:var(--space-6)}\n.facility-article-meta{gap:var(--space-2) var(--space-4)}\n",
    ],
    [
      ".facility-article>article{padding-bottom:var(--space-6)}\n",
      "/* Keep the breadcrumb and the article on one reading surface. */\n.facility-main:has(> .facility-article){background:var(--white)}\n.facility-article>article{padding-block:var(--space-2) var(--space-6)}\n",
    ],
  ],
  "src/styles/global.css": [
    [
      "body:has(> .chapter-wrap, > .facility-main > .facility-article-layout):not(:has(> .footer-ad:not([hidden]))) > .footer{margin-top:0}\n",
      "",
    ],
    [
      "  body:has(> .chapter-wrap, > .facility-main > .facility-article-layout){background:var(--gray-50)}\n",
      "  body:has(> .chapter-wrap, > .facility-main > .facility-article){background:var(--gray-50)}\n",
    ],
    [
      "  .chapter-page .breadcrumb>.breadcrumb-current-sep,.chapter-page .breadcrumb>.current,\n  .facility-article>.breadcrumb>:is(.sep:has(+ .current),.current){display:none}\n",
      "  .chapter-page .breadcrumb>.breadcrumb-current-sep,.chapter-page .breadcrumb>.current{display:none}\n",
    ],
    [
      "/* ═══ Reading page layout ═══ */\n.chapter-wrap,.facility-main:has(> .facility-article-layout){max-width:var(--container-max);margin:0 auto;padding:var(--page-top-space) var(--space-6) var(--space-8);background:var(--white)}\n.chapter-wrap,.facility-article-layout{display:grid;gap:var(--space-8)}\n.chapter-side,.facility-article-side{display:none}\n",
      "/* ═══ Chapter page layout ═══ */\n.chapter-wrap{max-width:var(--container-max);margin:0 auto;padding:var(--page-top-space) var(--space-6) var(--space-8);display:grid;gap:var(--space-8);background:var(--white)}\n.chapter-side{display:none}\n",
    ],
    [
      "  .chapter-wrap,.facility-article-layout:has(> .facility-article-side){grid-template-columns:240px 1fr}\n  .chapter-side,.facility-article-side{display:block;position:relative}\n  :is(.chapter-side,.facility-article-side)::after{content:'';position:absolute;inset-block:0;inset-inline-end:calc(-1 * var(--space-4));width:1px;background:var(--gray-200)}\n",
      "  .chapter-wrap{grid-template-columns:240px 1fr}\n  .chapter-side{display:block;position:relative}\n  .chapter-side::after{content:'';position:absolute;inset-block:0;inset-inline-end:calc(-1 * var(--space-4));width:1px;background:var(--gray-200)}\n",
    ],
  ],
};
const compiledDeltas = [
  [
    ".facility-article{min-width:0}.facility-page .facility-article>.breadcrumb{margin-bottom:var(--space-4);overflow-wrap:anywhere}.facility-article header{margin:0 0 var(--space-8)}.facility-article h1{font-size:var(--fs-display);color:var(--gray-900);letter-spacing:-.02em;word-break:keep-all;overflow-wrap:anywhere;margin:0 0 var(--space-4);line-height:1.3}",
    ".facility-article{max-width:800px;margin-inline:auto}.facility-article header{margin:var(--space-8) 0}.facility-article h1{font-size:var(--fs-display);color:var(--gray-900);letter-spacing:-.02em;word-break:keep-all;overflow-wrap:anywhere;margin:var(--space-3) 0 var(--space-4);line-height:1.3}",
  ],
  [
    ".facility-article-meta{gap:var(--space-2) var(--space-4)}",
    ".facility-article header{margin-top:var(--space-6)}.facility-article-meta{gap:var(--space-2) var(--space-4)}",
  ],
  [
    ".facility-article>article{padding-bottom:var(--space-6)}",
    ".facility-main:has(>.facility-article){background:var(--white)}.facility-article>article{padding-block:var(--space-2) var(--space-6)}",
  ],
];

function reverseLayout(text, deltas, label) {
  for (const [current, previous] of deltas) {
    assert.equal(text.split(current).length, 2, label + ': exact article layout delta');
    text = text.replace(current, previous);
  }
  return text;
}

export function beforeArticleLayoutSource(file, bytes) {
  const deltas = sourceDeltas[file];
  return deltas ? Buffer.from(reverseLayout(bytes.toString('utf8'), deltas, file)) : bytes;
}

export function beforeArticleLayoutCompiled(css) {
  return reverseLayout(css, compiledDeltas, 'compiled facility CSS');
}
