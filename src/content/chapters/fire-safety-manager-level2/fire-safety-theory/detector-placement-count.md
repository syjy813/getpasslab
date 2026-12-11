---
chapter_id: "FSM2-044"
title: "화재감지기의 선택과 설치 개수"
slug: "detector-placement-count"
cert_id: "fire-safety-manager-level2"
exam: "written"
subject_id: 1
group: "소방시설 구조·기준"
tags: ["계산"]
summary: "감지기의 작동 원리와 부착 높이·구조에 따른 수량 및 배치 기준"
questions: []
related: []
order: 44
priority: "출시 필수"
status: "완료"
---

<link rel="stylesheet" href="/styles/fire-bulk-visual.css">

감지기 문제는 **어떤 변화가 감지기를 작동시키는지**를 먼저 확인하고, 그 감지기를 해당 장소에 설치할 수 있는지 판단한 다음 개수를 계산함. 종류와 종별이 달라지면 같은 면적에서도 적용하는 표의 열이 바뀜

## 작동 신호와 설치 장소

<div class="sample-table-scroll" tabindex="0" role="region" aria-label="학습 비교표">

| 감지기 | 문제에서 확인하는 작동 단서 |
|---|---|
| 차동식 | 온도가 짧은 시간에 급격하게 오르는 변화율 |
| 정온식 | 온도가 정해진 작동점에 도달 |
| 보상식 | 차동 기능 또는 정온 기능으로 작동 |
| 이온화식 | 연기의 유입에 따른 이온전류 변화 |
| 광전식 스포트형 | 연기 입자로 산란된 빛 |
| 광전식 분리형 | 송광부와 수광부 사이에서 연기로 줄어드는 빛 |
| 불꽃감지기 | 불꽃이 내는 자외선·적외선 등 |

</div>

차동식 스포트형에서는 온도가 급하게 올라 감열실의 공기가 팽창하면 막이 움직여 접점이 닫힘. 온도가 서서히 변할 때는 리크구멍으로 압력이 평형되는 점이 판별 단서임. 정온식의 바이메탈 등은 정해진 온도에 도달하면 변형해 작동함. 공기관이나 열전대를 따라 넓은 범위를 다루는 방식은 차동식 **분포형**에 해당함

주방·보일러실처럼 화기를 많이 취급하는 곳은 정온식의 적용 단서이며, 정온식의 작동온도는 평상시 최고 주위온도보다 20℃ 이상 높은 조건을 확인함. 반면 취침·숙박·입원에 쓰이는 거실이나 계단·승강로 등은 연기감지기 설치 조건을 먼저 확인함. 복도는 보행거리를 확인하며, 30m 미만 복도에 대한 제외 조건을 적용하는 문항에서는 20m인 복도를 계단과 같은 항목으로 고르지 않음. 15m 이상 20m 미만처럼 부착 높이가 큰 장소에 낮은 천장용 열감지기의 면적표를 그대로 사용하지 않음

<div class="learning-visuals fire-bulk-visuals"><figure><figcaption><strong>급격한 가열로 공기가 팽창하면 막이 접점을 닫음</strong><span>작동 순간의 개념 단면</span></figcaption><img src="/images/fire-safety-manager-level2/heat-detector-diaphragm-v1.svg" alt="감열실 공기의 팽창이 막을 위로 밀어 접점을 닫는 상태와 옆의 압력 평형용 리크구멍" width="320" height="330" loading="lazy" decoding="async"><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/heat-detector-diaphragm-v1.svg" data-fire-alt="감열실 공기의 팽창이 막을 위로 밀어 접점을 닫는 상태와 옆의 압력 평형용 리크구멍" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">그림 확대 ↗</button></figure></div>

<div class="learning-visuals fire-bulk-visuals"><figure><figcaption><strong>스포트형은 산란, 분리형은 빛의 감쇠를 감지</strong></figcaption><img src="/images/fire-safety-manager-level2/optical-detector-principles-v1.svg" alt="위는 연기 입자에 산란된 빛을 옆 수광부가 감지, 아래는 송광부와 수광부 사이 연기에 의한 감쇠" width="320" height="300" loading="lazy" decoding="async"><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/optical-detector-principles-v1.svg" data-fire-alt="위는 연기 입자에 산란된 빛을 옆 수광부가 감지, 아래는 송광부와 수광부 사이 연기에 의한 감쇠" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">그림 확대 ↗</button></figure></div>

## 종류·종별, 부착 높이, 주요구조부 순으로 표 선택

<div class="sample-table-scroll" tabindex="0" role="region" aria-label="학습 비교표">

| 차동식·보상식 스포트형 부착 조건 | 1종의 1개당 면적 | 2종의 1개당 면적 |
|---|---:|---:|
| 4m 미만, 내화구조 | 90㎡ | 70㎡ |
| 4m 미만, 그 밖의 구조 | 50㎡ | 40㎡ |
| 4m 이상 8m 미만, 내화구조 | 45㎡ | 35㎡ |
| 4m 이상 8m 미만, 그 밖의 구조 | 30㎡ | 25㎡ |

</div>

정온식 스포트형 1종은 4m 미만일 때 내화 60㎡ 및 기타 30㎡, 4m 이상 8m 미만일 때 내화 30㎡ 및 기타 15㎡임. 정온식 2종의 4m 이상에는 위 표의 차동식·보상식 값을 대입하지 않음. 연기감지기 1·2종은 4m 미만 150㎡, 4m 이상 20m 미만 75㎡마다 1개 이상을 적용하며 3종은 4m 미만에서 50㎡마다 1개 이상을 적용함

## 240㎡에서 개수와 배치 판단

부착 높이 3m인 내화구조의 한 구획 240㎡에 차동식 스포트형 2종을 적용하는 문제라면 **240 ÷ 70 ≈ 3.43**이므로 4개 이상임. 높이가 정확히 4m로 바뀌면 4m 미만이 아닌 다음 구간의 35㎡를 적용해 7개 이상이 됨. 공간을 80㎡씩 세 구획으로 나눈다면 각 구획에서 올림해 2개씩, 합계 6개를 산정함. 이는 각각 구획을 계산해야 하는 문제에서 전체 면적만 나눠 얻은 4개와 구분할 수 있는 예임

배치에서는 공기유입구에서 1.5m 이상, 연기감지기는 벽이나 보에서 0.6m 이상 이격하는 조건을 확인함. 지하주차장은 보 깊이 30cm 이상이며 보 사이 거리가 천장 높이의 40% 이상일 때 보로 구획된 부분마다 설치하는 조건을 함께 적용함. 지하 전기차 충전구역에서는 아날로그 방식 연기감지기 조건을 따로 확인함

열전대식 차동식 분포형은 열전대부 1개당 내화 구조 22㎡ 또는 기타 18㎡를 사용함. 각각 88㎡·72㎡ 이하 감지구역의 최소 4개 조건과 한 검출부에 원칙상 최대 20개를 연결하는 조건을 구분함. 내화구조 200㎡는 200 ÷ 22를 올림해 10개를 산정함

<div class="learning-visuals fire-bulk-visuals"><figure><figcaption><strong>담당 면적만 계산하지 않고 구획·이격도 확인</strong></figcaption><img src="/images/fire-safety-manager-level2/detector-grid-placement-v1.svg" alt="구획된 평면 안의 감지기 4개, 벽과 감지기의 이격 및 급기구 주변 제외를 확인하는 배치 개념도" width="320" height="280" loading="lazy" decoding="async"><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/detector-grid-placement-v1.svg" data-fire-alt="구획된 평면 안의 감지기 4개, 벽과 감지기의 이격 및 급기구 주변 제외를 확인하는 배치 개념도" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">그림 확대 ↗</button></figure></div>

<p class="fire-source-note">확인 근거 · <a href="https://www.law.go.kr/LSW/flDownload.do?flSeq=161946047" target="_blank" rel="noopener">NFTC 203 국립소방연구원 공고</a></p>

<dialog id="fire-bulk-image-dialog" class="sample-image-layer" aria-labelledby="fire-bulk-image-title"><div class="image-layer-head"><h2 id="fire-bulk-image-title">그림 확대</h2><button data-fire-close autofocus>닫기</button></div><div class="fire-bulk-zoom-scroll" tabindex="0" role="region" aria-label="확대 그림. 가로와 세로 이동 가능"><img width="320" height="320" alt=""></div></dialog>
<script src="/scripts/fire-bulk-zoom.js" defer></script>
