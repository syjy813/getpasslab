---
chapter_id: "FSM2-035"
title: "소방펌프 성능시험 배관과 세 시험점"
slug: "pump-performance-tests"
cert_id: "fire-safety-manager-level2"
exam: "written"
subject_id: 2
group: "소방시설 점검"
tags: ["계산"]
summary: "성능시험의 밸브 상태, 체절·정격·최대유량에서의 압력 판정과 복구 상태"
questions: []
related: ["pump-test-piping-valves", "pump-manual-auto-reading"]
order: 51
priority: "출시 필수"
status: "완료"
---

<link rel="stylesheet" href="/styles/fire-bulk-visual.css">
<link rel="stylesheet" href="/styles/fire-panel-lessons.css?v=fire-image-copy-20261028">
<link rel="stylesheet" href="/styles/fire-practice-phase2.css">

<div class="fire-panel-lesson fire-practice-lesson">

성능시험 문제는 <strong>물이 어느 경로로 흐르는지</strong>와 <strong>어떤 유량에서 토출압력을 비교하는지</strong>를 나누어 읽음
펌프를 돌리는 중에 설비측으로 보내는 길과 성능시험에 쓰는 길을 구별하면, 설비측 밸브가 닫힌 상태에서도 시험 유량을 만들 수 있는 이유를 설명할 수 있음

## 설비측 경로와 시험배관 경로

<div class="learning-visuals fire-bulk-visuals fire-panel-overview"><figure><figcaption><strong>성능시험 배관과 밸브 개폐 상태</strong></figcaption><div class="fire-panel-artwork" style="--panel-ratio:1536/728;--panel-offset:-15.38461538%"><img src="/images/fire-safety-manager-level2/pump-test-system-full-v2.webp" alt="수조에서 펌프로 흡입한 물이 설비측 토출밸브 앞에서 시험배관으로 분기. 1번 닫힘, 2번 열림, 유량계 뒤 3번 조절 후 별도 환수관으로 수조에 돌아가는 학습 계통" width="1536" height="1024" loading="lazy" decoding="async"></div><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/pump-test-system-full-v2.webp" data-fire-alt="수조에서 펌프로 흡입한 물이 설비측 토출밸브 앞에서 시험배관으로 분기. 1번 닫힘, 2번 열림, 유량계 뒤 3번 조절 후 별도 환수관으로 수조에 돌아가는 학습 계통" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">전체 판 확대 ↗</button></figure></div>

<div class="fire-panel-steps">
<section class="fire-panel-step"><h3><span class="fire-panel-number">①</span>시험배관의 분기 위치 확인</h3><p>그림의 시험배관은 <strong>설비측 토출 개폐밸브 앞에서 분기</strong>함<br>따라서 그림의 ①을 닫아도 분기점까지의 경로는 살아 있고, 시험측 ②가 열리면 유량계 방향으로 물을 보낼 수 있음</p></section>
<section class="fire-panel-step"><h3><span class="fire-panel-number">②</span>개폐밸브와 유량조절밸브 구별</h3><p>②는 유량계 앞의 <strong>시험배관 개폐밸브</strong>, ③은 유량계 뒤의 <strong>유량조절밸브</strong>임<br>②는 시험 경로를 열어 주며, ③은 그 경로의 시험 유량을 바꿈</p></section>
</div>
그림은 시험배관을 거친 물이 별도 환수관을 통해 수조로 돌아가는 예이며, 시험과 무관한 일부 배관과 기기는 생략됨

<div class="sample-table-scroll" tabindex="0" role="region" aria-label="체절·정격·최대유량 상태">

| 시험점 | 그림의 시험측 상태 | 확인할 유량 |
|---|---|---|
| 체절 | 시험배관 ② 열림, 유량조절밸브 ③ 닫힘 | 주 토출 유량 0 |
| 정격 | ②를 연 상태에서 ③으로 유량 조절 | 정격토출량의 100% |
| 최대유량 | ②를 연 상태에서 ③으로 목표 유량 조절 | 정격토출량의 150% |

</div>

세 시험점에서 ①의 닫힘과 ②의 열림은 그림의 공통 조건임
체절이 정격이나 최대유량 시험과 다른 이유는 설비측 토출밸브가 닫혀 있기 때문이 아니라 시험측 유량이 0이기 때문임
이때 펌프는 운전 중이며 물을 장시간 정체시키면 온도가 올라갈 수 있음
체절운전 중의 수온 상승을 방지하는 순환배관과 릴리프밸브는 정격이나 최대유량을 설정하는 성능시험배관과 역할이 다름
공개 학습문항의 정격 0.50MPa, 체절 0.66MPa 사례는 체절압력 자체가 상한 0.70MPa 이내임
그러나 그림의 순환 릴리프밸브가 체절압력에 이르기 전 열리지 않았다는 조건이 있으므로, 압력 판정이 적합하더라도 순환장치의 동작 확인은 별도로 판단함

## 성능곡선의 세 시험점 계산

<div class="learning-visuals fire-bulk-visuals fire-panel-overview"><figure><figcaption><strong>체절과 최대유량 시험 결과</strong></figcaption><img src="/images/fire-safety-manager-level2/pump-performance-reading-v2.svg" alt="정격 대비 유량과 압력을 표시한 예시 곡선. 체절 압력 135%는 140% 이하, 정격점 100%, 최대유량 150%에서 압력 61.7%는 65%에 미달" width="640" height="580" loading="lazy" decoding="async"><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/pump-performance-reading-v2.svg" data-fire-alt="정격 대비 유량과 압력을 표시한 예시 곡선. 체절 압력 135%는 140% 이하, 정격점 100%, 최대유량 150%에서 압력 61.7%는 65%에 미달" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">그림 확대 ↗</button></figure></div>

정격토출량 500L/min, 정격토출압력 0.60MPa인 학습용 펌프를 기준으로 비교함
‘150%’는 압력이 아니라 <strong>정격토출량에 대한 시험 유량</strong>이고 ‘140%’와 ‘65%’는 <strong>정격토출압력에 대한 각각의 상한과 하한</strong>임

<div class="sample-table-scroll" tabindex="0" role="region" aria-label="시험점별 압력 계산과 판정">

| 시험점 | 기준 계산 | 예시에서 측정한 값 | 판정 |
|---|---|---|---|
| 체절 | 유량 0에서 0.60 × 1.40 = <strong>0.84MPa 이하</strong> | 0.81MPa | 상한 이내 |
| 정격 | 500L/min에서 <strong>0.60MPa 확보</strong> | 0.60MPa | 정격점 확보 |
| 최대유량 | 500 × 1.50 = <strong>750L/min</strong>에서 0.60 × 0.65 = <strong>0.39MPa 이상</strong> | 0.37MPa | 하한 미달 |

</div>

체절 0.81MPa는 정격압력의 135%이므로 140% 상한 이내임
최대유량에서 0.37MPa는 약 61.7%이므로 65% 하한에 미달함
정격점에서 정격압력을 확보했어도 최대유량 조건에서 필요한 압력을 확보하지 못한 결과를 합격으로 바꿀 수 없음
‘체절 압력이 정격보다 높으니 무조건 불합격’이거나 ‘최대유량 압력이 정격보다 낮으므로 무조건 불합격’이라는 보기는 두 시험점 각각의 비교 기준을 무시한 것임
체절에서는 <strong>과도하게 높은 압력</strong>을, 최대유량에서는 <strong>유량이 증가해도 유지해야 하는 최저 압력</strong>을 확인함

## 유량값을 먼저 확인해야 하는 사례

같은 펌프가 700L/min에서 0.40MPa를 표시한 경우, 압력만 보면 최대유량의 하한인 0.39MPa보다 높음
그러나 이 압력이 나온 유량은 정격 500L/min 대비 140%이고 시험에서 필요한 150%는 750L/min임
따라서 이 한 점만으로는 최대유량 시험 합격 여부를 판정할 수 없음
반대로 750L/min에서 정확히 0.39MPa, 체절에서 정확히 0.84MPa를 확인했다면 각각 ‘이상’과 ‘이하’의 경곗값을 충족함
시험에서 수치가 맞는지 확인하는 순서는 문제에서 요구하는 유량에 도달했는지, 그 유량에서 압력이 기준을 만족하는지 순서임

## 복구와 기동 상태

시험에서 설비측 경로가 닫혀 있었다면 복구 판독에서는 <strong>설비로 다시 물을 보낼 수 있도록 그 경로가 열렸는지</strong> 확인함
펌프 정지, 시험배관 원상복구, 설비측 경로 개방과 자동 기동 상태는 서로 다른 확인 항목임
수동 기동 명령에도 주펌프가 동작하지 않는 그림은 유량계가 0이어도 체절시험 결과로 해석하지 않음
체절의 유량 0은 펌프가 운전 중인 시험점임
운전 불능 상태라면 동력제어반 전원, 운전 선택 위치, 실제 기동회로를 확인하고 체절시험 합격으로 판정하지 않음
실제 시험이나 복구에서 그림의 밸브 번호를 다른 설비에 그대로 적용할 수 없으므로 문제의 계통도, 제조사 절차와 설비별 제어 조건을 따름

## 성능시험 배관 판독 연습

설비측 밸브와 시험배관 밸브의 상태를 구분하는 문제는 [성능시험 배관과 밸브 개폐 판독](/fire-safety-manager-level2/written/fire-safety-practice/pump-test-piping-valves/)에서 확인함

## 근거와 기준

- [옥내소화전설비의 화재안전기술기준 NFTC 102](https://www.law.go.kr/admRulInfoP.do?admRulSeq=2100000281772)

</div>

<dialog id="fire-bulk-image-dialog" class="sample-image-layer fire-practice-dialog" aria-labelledby="fire-bulk-image-title"><div class="image-layer-head"><h2 id="fire-bulk-image-title">그림 확대</h2><button data-fire-close autofocus>닫기</button></div><div class="fire-bulk-zoom-scroll" tabindex="0" role="region" aria-label="확대 그림. 가로와 세로 이동 가능"><img width="640" height="640" alt=""></div></dialog>
<script src="/scripts/fire-bulk-zoom.js" defer></script>
