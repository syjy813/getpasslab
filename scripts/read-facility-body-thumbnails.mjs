import { beforePublicCopyrightEdits } from './read-public-copyright-edits.mjs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { parse } from 'parse5';

export const bodyThumbnailRemovals = JSON.parse(fs.readFileSync('docs/audits/2026-11-24-facility-body-thumbnails.json', 'utf8'));

// Restore the article reviewed when the body thumbnail was removed.
const kamcoRecruitmentUpdate = [
  [
    "updatedAt: '2026-12-12'",
    "updatedAt: '2026-11-19'",
  ],
  [
    "- title: 캠코FMC 2027년 상반기 현장직 채용(공통) 접수 페이지\n  url: https://recruit.incruit.com/kamcofmc/job/2611060013\n  note: 2026-11-24 18:00 접수 마감 · 2026-12-12 확인\n",
    "",
  ],
  [
    "**2027년 상반기 채용 공고(2026년 12월 12일 확인)** — 캠코FMC가 게시한 [2027년 상반기 일반직 및 현장직 채용 공고](https://www.kamcofmc.co.kr/bbs/board.php?bo_table=s4_3&wr_id=252) 가운데 [현장직 공통 모집](https://recruit.incruit.com/kamcofmc/job/2611060013)은 **2026년 11월 24일 오후 6시**에 접수가 마감됐다. 아래 직급·급여·사업소 사례는 **2026년 8월에 마감된 하반기 현장직 2차 공고**를 기준으로 정리했다.",
    "**최신 공고 안내(2026년 11월 19일 확인):** 캠코FMC는 [2027년 상반기 일반직 및 현장직 채용 공고](https://www.kamcofmc.co.kr/bbs/board.php?bo_table=s4_3&wr_id=252)를 별도로 게시했다. 아래의 직급·급여·사업소 사례는 **2026년 8월 종료된 공고 기준**이므로, 신규 공고에 그대로 적용하지 말고 공식 모집표를 확인해야 한다.",
  ],
];

export function beforeBodyThumbnailEditorialEdits(file, bytes) {
  bytes = beforePublicCopyrightEdits(file, bytes);
  if (file !== 'src/content/facility/kamcofmc.md') return bytes;
  let article = bytes.toString('utf8');
  for (const [current, previous] of kamcoRecruitmentUpdate) {
    assert.equal(article.split(current).length, 2, `${file}: exact December 2026 recruitment update`);
    article = article.replace(current, previous);
  }
  return Buffer.from(article);
}

// Reinsert the exact deleted image block for existing source fingerprint checks.
export function beforeBodyThumbnailRemoval(file, bytes) {
  bytes = beforePublicCopyrightEdits(file, bytes);
  const slug = /^src\/content\/facility\/([\w-]+)\.md$/.exec(file)?.[1];
  const row = bodyThumbnailRemovals[slug];
  if (!row) return bytes;
  assert(!bytes.includes(`src="${row.src}"`), `${file}: old cover removed from body`);
  const reviewed = beforeBodyThumbnailEditorialEdits(file, bytes);
  return Buffer.concat([reviewed.subarray(0, row.offset), Buffer.from(row.markup), reviewed.subarray(row.offset)]);
}

const nodes = node => [node, ...(node.childNodes ?? []).flatMap(nodes)];
const attr = (node, name) => node?.attrs?.find(item => item.name === name)?.value;

export function assertBodyThumbnailsRemoved() {
  for (const [slug, row] of Object.entries(bodyThumbnailRemovals)) {
    const file = `src/content/facility/${slug}.md`;
    const original = beforeBodyThumbnailRemoval(file, fs.readFileSync(file));
    assert.equal(createHash('sha256').update(original).digest('hex'), row.beforeSHA256, `${slug}: only the cover block was removed`);

    const page = nodes(parse(fs.readFileSync(`dist${row.route}index.html`, 'utf8')));
    const body = page.find(node => attr(node, 'class')?.split(/\s+/).includes('facility-body'));
    assert(body, `${slug}: article body rendered`);
    assert(!nodes(body).some(node => node.tagName === 'img' && attr(node, 'src') === row.src), `${slug}: old cover absent from rendered body`);
  }
}
