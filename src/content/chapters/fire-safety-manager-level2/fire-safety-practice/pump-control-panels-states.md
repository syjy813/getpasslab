---
chapter_id: "FSM2-034"
title: "감시·동력제어반의 펌프 자동·수동 판독"
slug: "pump-control-panels-states"
cert_id: "fire-safety-manager-level2"
exam: "written"
subject_id: 2
group: "소방시설 점검"
tags: ["절차"]
summary: "제어반에서 펌프를 어떻게 기동하도록 선택했는지와 표시등이 보여 주는 현재 운전을 따로 읽음"
questions: []
related: ["pump-performance-tests", "fire-pumps-piping-components"]
order: 50
priority: "출시 필수"
status: "완료"
---

<link rel="stylesheet" href="/styles/fire-bulk-visual.css">
<link rel="stylesheet" href="/styles/fire-panel-lessons.css?v=fire-image-copy-20261028">

<p>제어반에서 펌프를 어떻게 기동하도록 선택했는지와 표시등이 보여 주는 현재 운전을 따로 읽음.</p>

## 감시제어반의 명령과 동력제어반의 운전

### 두 제어반은 역할이 다름

<p><strong>감시제어반</strong>은 펌프, 전원, 수위 및 밸브 상태를 감시하고 제어 명령을 내림<br><strong>동력제어반(MCC)</strong>은 전동기에 실제 전원을 공급하고 운전을 제어</p>

<div class="learning-visuals fire-bulk-visuals fire-panel-overview"><figure><figcaption><strong>펌프 제어반의 선택 위치와 운전 상태</strong></figcaption><div class="fire-panel-artwork" style="--panel-ratio:1536/818;--panel-offset:-10.51344743%"><img src="/images/fire-safety-manager-level2/pump-control-full-panel-v2.webp" alt="감시제어반은 연동, 두 펌프의 수동 명령 스위치는 정지. 동력제어반 주펌프는 수동, 충압펌프는 자동 선택이며 두 펌프의 기동 표시는 꺼지고 정지 표시는 켜진 상태" width="1536" height="1024" loading="lazy" decoding="async"></div><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/pump-control-full-panel-v2.webp" data-fire-alt="감시제어반은 연동, 두 펌프의 수동 명령 스위치는 정지. 동력제어반 주펌프는 수동, 충압펌프는 자동 선택이며 두 펌프의 기동 표시는 꺼지고 정지 표시는 켜진 상태" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">전체 판 확대 ↗</button></figure></div>

### 전체 판에서 조작부와 표시등 구분

<p>왼쪽은 감시와 명령, 오른쪽은 펌프별 선택 및 기동·정지 조작을 확인<br>그림은 <strong>주펌프가 수동으로 선택된 판독 사례</strong>이며, 평상시 자동 대기 상태를 그대로 나타낸 그림은 아님</p>

### ①감시제어반의 선택과 명령

<p>상단 선택스위치는 <strong>수동·정지·연동</strong> 중 제어 방식을 선택<br>아래 펌프별 기동·정지 스위치는 수동 명령이며, 그림에서는 두 스위치 모두 정지</p>

### ②동력제어반의 선택과 표시

<p>선택스위치는 <strong>수동·정지·자동</strong> 중 기동 방식을 선택<br>그 아래 기동·정지 표시등은 현재 상태, 맨 아래 기동·정지 버튼은 조작부</p>

### 평상시 대기 상태와 비교

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th scope="col">확인 대상</th><th scope="col">평상시 기준</th></tr></thead><tbody><tr><th scope="row">감시제어반 선택</th><td>연동 또는 자동</td></tr><tr><th scope="row">감시제어반의 펌프별 수동 명령</th><td>주펌프와 충압펌프 모두 정지</td></tr><tr><th scope="row">동력제어반의 펌프별 선택</th><td>주펌프와 충압펌프 모두 자동</td></tr><tr><th scope="row">전원과 운전 표시</th><td>전원 표시는 켜짐<br>펌프가 정지 중이면 기동 표시는 꺼짐</td></tr></tbody></table></div>

<p><strong>수동 명령의 정지</strong>와 <strong>자동기동 차단</strong>은 다름<br>감시제어반의 연동 여부와 동력제어반의 펌프별 선택 위치를 함께 읽음</p>

### 수동 기동은 조작하는 제어반에 따라 구분

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th scope="col">조작하는 곳</th><th scope="col">주펌프를 기동하는 학습 예</th></tr><tr><th scope="row">감시제어반</th><td>동력제어반 주펌프 선택은 자동 유지<br>감시제어반 선택을 수동으로 전환 → 주펌프 기동 명령<br>주펌프만 시험하면 충압펌프 명령은 정지</td></tr><tr><th scope="row">동력제어반</th><td>주펌프 선택을 수동으로 전환 → 주펌프 기동버튼 누름</td></tr></tbody></table></div>

<p>시험 후 조작한 스위치를 연동 및 자동의 평상시 위치로 복구<br>전원 표시가 켜져 있다는 사실만으로 펌프가 운전 중이라고 판단하지 않음</p>

<ul><li><strong>주펌프와 충압펌프의 정지 조건</strong><p>주펌프는 기동 후 자동으로 정지하지 않는 기준을 적용<br>충압펌프는 예외이므로 같은 정지 조건을 적용하지 않음</p></li><li><strong>경보 표시는 별도 단서</strong><p>저수위, 밸브폐쇄 및 고장 표시는 해당 상태를 알리는 단서<br>표시등 이름과 문제의 범례로 판독하고 색상만으로 운전을 단정하지 않음</p></li></ul>

## 펌프별 설정과 현재 표시의 판독

### ①감시제어반은 연동

<p>왼쪽 선택스위치는 <strong>연동</strong><br>이 위치만 보고 두 펌프 모두 자동기동 가능하다고 판단하지 않고 오른쪽 MCC를 확인</p>

### ②주펌프는 수동 선택, 정지 중

<p>MCC 주펌프 선택은 <strong>수동</strong><br>기동 표시는 꺼지고 정지 표시는 켜져 있으므로 <strong>수동으로 선택했지만 현재 정지 중</strong></p>

### ③충압펌프는 자동 선택, 정지 중

<p>MCC 충압펌프 선택은 <strong>자동</strong><br>기동 표시는 꺼지고 정지 표시는 켜져 있으므로 <strong>자동 대기이며 현재 정지 중</strong></p>

<p>전원 표시는 전원 공급 여부를 나타냄<br>맨 아래의 녹색 기동버튼과 적색 정지버튼은 조작부이며 그 위의 표시등과 구분</p>

### 압력이 낮아지면 어떻게 판단하는가

<p>다른 부분은 정상이며 해당 펌프의 자동기동 압력 조건이 충족된다는 전제</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th scope="col">대상</th><th scope="col">현재 상태</th><th scope="col">압력 조건 충족 시</th></tr><tr><th scope="row">주펌프</th><td>수동 선택이며 정지 중</td><td>자동기동 상태가 아님<br>수동 선택만으로 운전이 시작된 것은 아니며 기동 조작과 표시 확인 필요</td></tr><tr><th scope="row">충압펌프</th><td>자동 선택이며 정지 중</td><td>압력 조건에 따른 자동기동이 가능한 상태<br>현재 정지 표시를 고장으로 단정하지 않음</td></tr></tbody></table></div>

<p>그림만으로 압력 설정값, 기동 순서 또는 실제 방수 여부를 추정하지 않음<br>기동 조작과 평상시 복구는 감시제어반과 동력제어반의 조작에서 확인</p>

## 학습용 적용 사례

<p>주펌프 선택스위치는 수동 쪽이고 주펌프 정지등이 켜져 있다고 가정함. 수동으로 설정돼 있다는 사실만으로 현재 운전 중이라고 해석하지 않음. 충압펌프가 자동에 놓여 있고 현재 정지 상태라면 자동 대기 여부와 실제 기동에 필요한 조건을 따로 봄. 조작 버튼과 상태 표시등도 서로 다른 정보로 읽음.</p>

<dialog id="fire-bulk-image-dialog" class="sample-image-layer fire-panel-dialog" aria-labelledby="fire-bulk-image-title"><div class="image-layer-head"><h2 id="fire-bulk-image-title">전체 판 확대</h2><button data-fire-close autofocus>닫기</button></div><div class="fire-bulk-zoom-scroll" tabindex="0" role="region" aria-label="확대 그림. 가로와 세로 이동 가능"><div class="fire-panel-artwork" style="--panel-ratio:1536/818;--panel-offset:-10.51344743%"><img width="1536" height="1024" alt=""></div></div></dialog>

<script src="/scripts/fire-bulk-zoom.js" defer></script>
