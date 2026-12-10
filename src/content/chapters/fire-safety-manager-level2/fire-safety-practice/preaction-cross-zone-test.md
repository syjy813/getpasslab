---
chapter_id: "FSM2-040"
title: "준비작동식 스프링클러와 제어반 판독"
slug: "preaction-cross-zone-test"
cert_id: "fire-safety-manager-level2"
exam: "written"
subject_id: 2
group: "소방시설 점검"
tags: ["절차"]
summary: "감지기 A·B와 수동 입력에서 밸브 개방 및 실제 방수까지 상태 구분"
questions: []
related: ["preaction-panel-state-reading", "pump-manual-auto-reading"]
order: 54
priority: "출시 필수"
status: "완료"
---

<link rel="stylesheet" href="/styles/fire-bulk-visual.css">
<link rel="stylesheet" href="/styles/fire-panel-lessons.css?v=fire-image-copy-20261028">
<link rel="stylesheet" href="/styles/fire-practice-phase2.css">

<div class="fire-panel-lesson fire-practice-lesson">

준비작동식 스프링클러를 그림으로 읽을 때는 <strong>감지기 신호 → 밸브 기동 명령 → 밸브 개방 확인 → 헤드에서 방수</strong>를 분리함
교차회로가 적용된 아래 학습 예에서는 감지기 A와 B의 입력으로 밸브의 자동 기동 조건을 만듦
밸브가 열린 뒤에도 폐쇄형 헤드가 닫혀 있고 실제 물이 나오는 경로가 완성되지 않았다면 헤드에서 방수하지 않음

## 물이 어디까지 공급되었는지 확인

<div class="learning-visuals fire-bulk-visuals fire-panel-overview"><figure><figcaption><strong>밸브 개방과 헤드 닫힘</strong></figcaption><img src="/images/fire-safety-manager-level2/preaction-water-supply-v2.svg" alt="서로 다른 A와 B 감지회로가 작동해 준비작동밸브가 열린 예시. 점선은 기동 신호이고 초록 배관은 급수에서 2차측으로의 물 공급 경로. 폐쇄형 헤드는 닫혀 방수하지 않음" width="640" height="625" loading="lazy" decoding="async"><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/preaction-water-supply-v2.svg" data-fire-alt="서로 다른 A와 B 감지회로가 작동해 준비작동밸브가 열린 예시. 점선은 기동 신호이고 초록 배관은 급수에서 2차측으로의 물 공급 경로. 폐쇄형 헤드는 닫혀 방수하지 않음" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">그림 확대 ↗</button></figure></div>

<div class="fire-panel-steps">
<section class="fire-panel-step"><h3><span class="fire-panel-number">①</span>밸브를 기준으로 1차측과 2차측 확인</h3><p>그림에서 준비작동밸브를 기준으로 수원과 연결된 쪽을 1차측, 헤드로 이어지는 쪽을 2차측으로 읽음<br>이 그림은 밸브가 개방되어 2차측으로 물을 공급할 수 있지만 폐쇄형 헤드가 닫혀 있는 상태임</p></section>
<section class="fire-panel-step"><h3><span class="fire-panel-number">②</span>감지기와 헤드의 동작 구분</h3><p>감지기가 작동한 사실과 화재열로 헤드의 감열부가 작동한 사실은 별도 단서임<br>밸브 개방을 알리는 표시만 보고 헤드까지 열렸다고 판단하면 밸브와 헤드 두 장치의 동작을 혼동한 것임</p></section>
</div>

문제에서 시험을 위해 2차측 개폐밸브를 닫았다는 조건이 추가되면 해석 범위가 달라짐
이때는 준비작동밸브의 개방 확인이 들어와도, 차단된 개폐밸브 너머의 헤드측 배관으로 물을 보내는 경로를 확보했다는 뜻까지 포함하지 않음
시험 측 압력 변화나 배수 쪽 상태는 시험 계통이 어떻게 구성됐는지를 보여 주는 단서로 읽음
설비의 정상 상태를 그린 그림과 시험을 위한 격리 상태를 각각 판독함

## 감지기 A와 B, 수동조작함 입력 구별

<div class="learning-visuals fire-bulk-visuals fire-panel-overview"><figure><figcaption><strong>감지기 입력과 밸브 개방 표시</strong></figcaption><div class="fire-panel-artwork" style="--panel-ratio:1536/790;--panel-offset:-14.93670886%"><img src="/images/fire-safety-manager-level2/preaction-full-panel-v2.webp" alt="준비작동식 학습용 감시제어반 전체 판. 감지기 A와 B는 켜지고 SVP 입력은 꺼져 있으며 밸브 기동 명령 있음과 개방 확인이 각각 표시된 상태" width="1536" height="1024" loading="lazy" decoding="async"></div><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/preaction-full-panel-v2.webp" data-fire-alt="준비작동식 학습용 감시제어반 전체 판. 감지기 A와 B는 켜지고 SVP 입력은 꺼져 있으며 밸브 기동 명령 있음과 개방 확인이 각각 표시된 상태" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">전체 판 확대 ↗</button></figure></div>

<div class="sample-table-scroll" tabindex="0" role="region" aria-label="감지기와 수동조작함 입력">

| 예시의 입력 | 확인할 내용 |
|---|---|
| A회로만 감지 | 화재 표시와 경보가 작동할 수 있으나 자동 교차회로 조건은 미충족 |
| A회로의 감지기 두 개가 감지 | 감지기 수는 두 개지만 감지회로는 여전히 한 개 |
| A와 B가 각각 감지 | 서로 다른 회로에서 입력되어 자동 기동 조건 충족 |
| 수동조작함(SVP) 입력 | 감지회로 두 개의 성립을 기다리는 자동 경로와 별도로 수동 기동 |

</div>

교차 조건을 묻는 문제는 작동한 감지기가 몇 개인지가 아니라 <strong>어느 회로에서 입력했는지</strong>를 확인함
그림의 회로 표시가 A 하나뿐이라면, 경보가 울리고 감지기가 두 개 작동했더라도 B회로 입력이 확인되기 전에는 자동 기동 조건에 도달하지 않음
반면 수동조작함 표시가 있다면 해당 설비에서 수동 기동을 입력한 경로를 먼저 읽음
모든 준비작동식 설비가 이 예시와 같은 입력 구성이라는 뜻은 아니므로, 적용 제외 조건이나 다른 회로가 문제에 명시되면 제시된 계통도를 따름

## 표시등이 증명하는 범위

<div class="sample-table-scroll" tabindex="0" role="region" aria-label="제어반 표시별 확인 범위">

| 확인한 정보 | 그 정보로 확인할 수 있는 범위 |
|---|---|
| A·B 입력 표시 | 어떤 감지회로에서 신호가 들어왔는지 |
| 밸브 기동 명령 표시 | 자동 조건이나 수동 조작에 따라 밸브를 여는 명령이 나갔는지 |
| 밸브 개방 확인 | 제어반에 해당 밸브의 개방 상태 신호가 들어왔는지 |
| 펌프 운전 표시 | 펌프가 실제 운전 중인지 판독하는 별도 표시 |
| 폐쇄형 헤드 개방과 물 공급 상태 | 방수 경로가 확보되어 헤드에서 물이 나오는지 판단할 조건 |

</div>

예를 들어 A와 B 표시 및 기동 명령은 켜졌지만 개방 확인 표시가 없다면, 자동 조건과 명령까지 판독할 수 있음
그 정보만으로 실제 개방이 확인되었다고 판단할 수 없고, 개방 확인이 빠졌다는 사실만으로 원인까지 단정할 수도 없음
개방 확인이 들어왔더라도 펌프 운전 표시가 없으면 감지기 두 회로의 표시를 펌프 운전 근거로 바꾸어 읽지 않음
감지기 작동과 함께 확인하는 항목을 묻는 문항에서, 경계구역별 단선을 따로 찾아내는 회로도통시험 결과는 이 상태 판독과 구분함
감시제어반에 표시된 동작 정보로도 밸브가 열리게 한 입력과 회로 배선의 건전성 전체를 같은 것으로 판단할 수 없음

## 점검 상태와 복구 상태를 따로 판독

수록 학습용 점검 예에서는 관계자 통보와 경보·연동 상태 확인을 전제로, <strong>2차측 차단과 배수</strong>가 이루어진 상태에서 감지기 입력과 밸브 표시를 비교함
한 회로와 두 회로 시험을 분리하면 어느 조건에서 경보만 나타나고 어느 조건에서 밸브 기동과 개방 확인이 추가되는지 비교할 수 있음
수동 기동 경로 역시 자동 입력 조합과 따로 판단함

복구 문제는 수신기의 전기적 표시와 유수검지장치의 기계적 상태를 별도로 확인하는 문제임
표시가 초기화되었다는 설명만으로 밸브 복귀, 누설 여부, 2차측 수로와 펌프 자동 상태까지 확인된 것으로 읽지 않음
수록된 복구 순서 문제는 1차측 차단과 배수 상태 확인, 수신기 및 솔레노이드 복귀, 밸브의 재설정과 누설 확인, 2차측 개방 및 펌프 자동 상태 확인을 구별해 읽음
밸브의 재설정 방식은 설비 형식에 따라 달라지므로 문제에 제시된 계통과 복구 조건을 함께 확인함

## 감시제어반 판독 연습

입력 표시, 기동 명령, 개방 확인을 구별하는 문제는 [준비작동식 감시제어반 상태 판독](/fire-safety-manager-level2/written/fire-safety-practice/preaction-panel-state-reading/)에서 그림과 함께 다시 확인함

## 근거와 기준

- [스프링클러설비의 화재안전기술기준 NFTC 103](https://www.law.go.kr/admRulInfoP.do?admRulSeq=2100000281674)

</div>

<dialog id="fire-bulk-image-dialog" class="sample-image-layer fire-practice-dialog" aria-labelledby="fire-bulk-image-title"><div class="image-layer-head"><h2 id="fire-bulk-image-title">그림 확대</h2><button data-fire-close autofocus>닫기</button></div><div class="fire-bulk-zoom-scroll" tabindex="0" role="region" aria-label="확대 그림. 가로와 세로 이동 가능"><img width="640" height="640" alt=""></div></dialog>
<script src="/scripts/fire-bulk-zoom.js" defer></script>
