// Recover only the exact brand SEO deltas before immutable historical guards.
// All other bytes, original source fingerprints, routes and assets remain checked.
import assert from 'node:assert/strict';
const sourceDeltas = {
  "src/config/site.ts": [
    [
      "  name: 'GetPassLab',",
      "  name: 'GetPassLab',\n  koreanName: '겟패랩',\n  alternateNames: ['겟패랩', '겟패스랩'],"
    ]
  ],
  "src/layouts/BaseLayout.astro": [
    [
      "    name: SITE.name,\n    url: SITE.url,",
      "    name: SITE.name,\n    alternateName: SITE.alternateNames,\n    url: SITE.url,"
    ]
  ],
  "src/pages/index.astro": [
    [
      "title=\"GetPassLab - 시설의 모든 것\"",
      "title=\"겟패랩(GetPassLab) | 자격증·시설관리 정보 플랫폼\""
    ],
    [
      "description={`국가기술자격 필기 기출 ${formatCount(totalQuestionCount)}문항의 출제 이력을 챕터별로 연결해 핵심 개념, 계산 공식, 법령 기준과 반복 출제 포인트를 정리한 학습 서비스입니다.`}",
      "description={`겟패랩(GetPassLab, 겟패스랩)은 국가기술자격 필기 기출 ${formatCount(totalQuestionCount)}문항의 출제 이력을 챕터별로 연결해 핵심 개념, 계산 공식, 법령 기준과 반복 출제 포인트를 정리한 학습 서비스입니다. 시설관리 정보도 제공합니다.`}"
    ],
    [
      "<h2 class=\"gpl-h1\">GetPassLab 학습 방식</h2>",
      "<h2 class=\"gpl-h1\">겟패랩(GetPassLab) 학습 방식</h2>"
    ]
  ],
  "src/pages/about.astro": [
    [
      "name: 'GetPassLab 소개 · 콘텐츠 작성 및 검수 기준'",
      "name: '겟패랩(GetPassLab) 소개 · 콘텐츠 작성 및 검수 기준'"
    ],
    [
      "title=\"GetPassLab 소개 · 콘텐츠 작성 및 검수 기준\"",
      "title=\"겟패랩(GetPassLab) 소개 · 콘텐츠 작성 및 검수 기준\""
    ],
    [
      "description: 'GetPassLab이 기출 데이터를 학습 챕터와 출제 이력으로 연결하고 콘텐츠를 작성·검수하는 기준을 안내합니다.'",
      "description: '겟패랩(GetPassLab, 겟패스랩)이 기출 데이터를 학습 챕터와 출제 이력으로 연결하고 콘텐츠를 작성·검수하는 기준을 안내합니다.'"
    ],
    [
      "description=\"GetPassLab이 기출 데이터를 학습 챕터와 출제 이력으로 연결하고 핵심 개념·공식·법령 콘텐츠를 작성·검수하는 기준을 안내합니다.\"",
      "description=\"겟패랩(GetPassLab, 겟패스랩)이 기출 데이터를 학습 챕터와 출제 이력으로 연결하고 핵심 개념·공식·법령 콘텐츠를 작성·검수하는 기준을 안내합니다.\""
    ],
    [
      "<h1 class=\"gpl-display\">GetPassLab 소개</h1>",
      "<h1 class=\"gpl-display\">겟패랩(GetPassLab) 소개</h1>"
    ],
    [
      "GetPassLab은 국가기술자격",
      "겟패랩(GetPassLab, 겟패스랩)은 자격증 학습과 시설관리 정보를 제공합니다. 자격증 학습에서는 국가기술자격"
    ]
  ],
  "src/components/Footer.astro": [
    [
      "<div class=\"footer-brand\">GetPassLab</div>",
      "<div class=\"footer-brand\">{SITE.name} ({SITE.koreanName})</div>"
    ],
    [
      "<a href={withBase('/about/')}>GetPassLab 소개</a>",
      "<a href={withBase('/about/')}>{SITE.koreanName} 소개</a>"
    ]
  ]
};
function reverseExact(text, current, previous, count, label) {
  assert.equal(text.split(current).length - 1, count, label + ': exact approved brand delta');
  return text.replaceAll(current, previous);
}
export function beforeBrandSeoSource(file, bytes) {
  let text = bytes.toString('utf8');
  if (!sourceDeltas[file]) return bytes;
  for (const [previous, current] of [...sourceDeltas[file]].reverse()) {
    text = reverseExact(text, current, previous, 1, file);
  }
  return Buffer.from(text);
}
export function beforeBrandSeoOutput(file, bytes) {
  if (!file.endsWith('.html')) return bytes;
  let html = bytes.toString('utf8');
  const schemaDelta = '"name":"GetPassLab","alternateName":["겟패랩","겟패스랩"],"url":';
  if (html.includes(schemaDelta)) html = reverseExact(html, schemaDelta, '"name":"GetPassLab","url":', 1, file);
  if (html.includes('>GetPassLab (겟패랩)<')) {
    html = reverseExact(html, '>GetPassLab (겟패랩)<', '>GetPassLab<', 1, file);
    html = reverseExact(html, '>겟패랩 소개</a>', '>GetPassLab 소개</a>', 1, file);
  }
  if (file === 'dist/index.html') {
    html = reverseExact(html, "겟패랩(GetPassLab) | 자격증·시설관리 정보 플랫폼", 'GetPassLab - 시설의 모든 것', 3, file);
    html = reverseExact(html, "겟패랩(GetPassLab, 겟패스랩)은 ", '', 3, file);
    html = reverseExact(html, " 시설관리 정보도 제공합니다.", '', 3, file);
    html = reverseExact(html, '겟패랩(GetPassLab) 학습 방식', 'GetPassLab 학습 방식', 1, file);
  }
  if (file === 'dist/about/index.html') {
    html = reverseExact(html, "겟패랩(GetPassLab) 소개 · 콘텐츠 작성 및 검수 기준", 'GetPassLab 소개 · 콘텐츠 작성 및 검수 기준', 4, file);
    html = reverseExact(html, "겟패랩(GetPassLab, 겟패스랩)이", 'GetPassLab이', 4, file);
    html = reverseExact(html, '>겟패랩(GetPassLab) 소개</h1>', '>GetPassLab 소개</h1>', 1, file);
    html = reverseExact(html, "겟패랩(GetPassLab, 겟패스랩)은 자격증 학습과 시설관리 정보를 제공합니다. 자격증 학습에서는 국가기술자격", 'GetPassLab은 국가기술자격', 1, file);
  }
  return Buffer.from(html);
}
