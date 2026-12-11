---
chapter_id: "FSM2-031"
title: "옥내소화전 수원과 수조의 유효수량"
slug: "indoor-hydrant-water-performance"
cert_id: "fire-safety-manager-level2"
exam: "written"
subject_id: 1
group: "소방시설 구조·기준"
tags: ["계산"]
summary: "기본 필요 수원과 겸용수조 유효수량 계산, 옥상수원과 방수 성능 구분"
questions: []
related: []
order: 37
priority: "출시 필수"
status: "완료"
---

<link rel="stylesheet" href="/styles/fire-bulk-visual.css">
<link rel="stylesheet" href="/styles/fire-panel-lessons.css?v=fire-image-copy-20261028">
<link rel="stylesheet" href="/styles/fire-original-plan.css">

<div class="fire-panel-lesson fire-plan-lesson">

옥내소화전 문제는 **저장해야 하는 물의 양**, **수조에서 실제로 사용할 수 있는 양**, **노즐에서 나오는 압력과 유량**을 따로 확인함. 기본 수원량을 충족해도 옥상수원이나 방수 성능이 기준에 맞는지는 별도로 판단함

## 가장 많이 설치된 층부터 수원량 계산

일반 기준의 산정 개수 N은 옥내소화전이 가장 많이 설치된 층을 먼저 고른 뒤 그 층의 설치 개수를 최대 2개까지만 반영함. 기본 수원은 **N × 2.6㎥ 이상**임. 1개당 2.6㎥는 분당 130L를 20분 사용한 2,600L에 해당함

예를 들어 1층에 1개, 2층에 4개, 3층에 3개가 있다면 가장 많은 층은 2층임. 전체 8개를 합산하거나 2층의 4개를 모두 곱하지 않고 N = 2로 계산해 <strong>5.2㎥</strong>를 구함. 반대로 가장 많이 설치한 층에도 1개밖에 없으면 N = 1이므로 2.6㎥가 필요함

## 일반급수 겸용수조에서는 두 흡수구의 높이 확인

<div class="learning-visuals fire-bulk-visuals fire-panel-overview"><figure><figcaption><strong>겸용수조의 소화용 확보 범위</strong></figcaption><img src="/images/fire-safety-manager-level2/hydrant-water-tank-v1.svg" alt="일반급수 흡수구보다 아래이며 소화용 흡수구까지인 범위를 소화용 유효수량으로 판단하는 기존 개념도" width="320" height="310" loading="lazy" decoding="async"><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/hydrant-water-tank-v1.svg" data-fire-alt="겸용수조의 두 흡수구 사이 소화용 유효수량" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">그림 확대 ↗</button></figure></div>

일반급수 흡수구보다 소화용 흡수구가 낮은 직육면체 수조를 가정함. 위쪽 일반급수 흡수구보다 높은 물은 일반급수로 줄어들 수 있고, 아래쪽 소화용 흡수구보다 낮은 물은 그림의 흡수 방식으로 사용할 수 없음. 따라서 이 도식에서는 **두 흡수구의 유효 수위 사이**만 부피에 포함함. 수조 전체 높이 또는 두 흡수구 중 하나에서 바닥까지의 높이를 대입하지 않음

바닥면적 4㎡, 두 흡수구 사이의 유효높이 1.5m이면 유효수량은 <strong>4 × 1.5 = 6㎥</strong>임. 앞에서 산정한 5.2㎥보다 0.8㎥ 많으므로 일반 기준의 기본 필요량을 충족함. 같은 수조에서 유효높이가 1.2m라는 보기로 바뀌면 4 × 1.2 = 4.8㎥로 0.4㎥ 부족함. 외형이 같더라도 흡수에 쓰이는 범위가 바뀌면 결과가 달라짐

<div class="learning-visuals fire-bulk-visuals fire-panel-overview"><figure><figcaption><strong>겸용수조의 소화용 유효수량</strong></figcaption><img src="/images/fire-safety-manager-level2/shared-tank-effective-section-v1.svg" alt="일반급수 흡수구와 소화용 흡수구 사이 높이 1.5m를 소화용 유효높이로 계산하는 겸용수조 예시. 두 흡수구 밖의 부피는 계산에서 제외" width="380" height="570" loading="lazy" decoding="async"><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/shared-tank-effective-section-v1.svg" data-fire-alt="일반급수 흡수구와 소화용 흡수구 사이 높이 1.5m를 소화용 유효높이로 계산하는 겸용수조 예시. 두 흡수구 밖의 부피는 계산에서 제외" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">그림 확대 ↗</button></figure></div>

## 옥상수원과 노즐 성능은 별도 조건

옥상수원은 적용 대상에서 **기본 필요 유효수량의 1/3 이상을 추가로 확보**하는 항목임. 위 예시에서 1/3을 구할 때는 실제 수조의 6㎥가 아니라 법정 산정값인 5.2㎥를 기준으로 5.2 ÷ 3 = 1.733…㎥ 이상을 확인함. 옥상수원의 법정 제외 조건에 해당해도 지상 등에서 확보해야 하는 기본 수원까지 면제되는 것은 아님

<div class="sample-table-scroll" tabindex="0" role="region" aria-label="학습 비교표">

| 문제에 제시된 항목 | 일반 기준에서 확인할 값 |
|---|---|
| 각 노즐선단 방수압력 | 0.17MPa 이상 |
| 각 옥내소화전의 방수량 | 130L/min 이상 |
| 한 개 사용 시 노즐선단 과압 | 0.7MPa 초과이면 호스접결구 인입 측 감압장치 적용 |

</div>

방수량이 135L/min이지만 방수압력이 0.16MPa인 사례는 유량은 충족하나 압력이 부족함. 두 기준을 각각 적용하며 저장 용량 6㎥를 근거로 압력까지 정상이라고 판단하지 않음. 일반 기준에서 소화전 2개를 동시에 쓰는 조건이면 각 소화전에서 130L/min이 필요하므로 합계 최소 유량은 260L/min임. 합계 260L/min을 한 노즐의 방수량으로 옮겨 적지 않음

고층건축물은 산정 개수의 상한을 5개로 보고, 30~49층에 해당하는 고층기준 문제는 N × 5.2㎥와 40분, 50층 이상은 N × 7.8㎥와 60분을 구분함. 창고시설 특별기준 문제에서는 N × 5.2㎥와 40분 조건을 확인함. 층수나 창고시설 조건이 제시되면 일반 기준의 2.6㎥를 그대로 적용하기 전에 어떤 기준을 묻는지 읽음

<p class="fire-source-note">확인 근거 · <a href="https://www.law.go.kr/admRulInfoP.do?admRulSeq=2100000281772" target="_blank" rel="noopener">NFTC 102</a> · <a href="https://www.law.go.kr/admRulInfoP.do?admRulSeq=2100000216280" target="_blank" rel="noopener">NFTC 604</a> · <a href="https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000233386" target="_blank" rel="noopener">NFTC 609</a></p>

</div>

<dialog id="fire-bulk-image-dialog" class="sample-image-layer fire-original-dialog" aria-labelledby="fire-bulk-image-title"><div class="image-layer-head"><h2 id="fire-bulk-image-title">그림 확대</h2><button data-fire-close autofocus>닫기</button></div><div class="fire-bulk-zoom-scroll" tabindex="0" role="region" aria-label="확대 그림. 가로와 세로 이동 가능"><img width="380" height="600" alt=""></div></dialog>
<script src="/scripts/fire-bulk-zoom.js" defer></script>
