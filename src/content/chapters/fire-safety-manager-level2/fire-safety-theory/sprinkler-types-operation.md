---
chapter_id: FSM2-037
title: "스프링클러 방식 구별과 습식 시험밸브 판독"
slug: sprinkler-types-operation
cert_id: fire-safety-manager-level2
exam: written
subject_id: 1
group: 소방시설 구조·기준
tags: [개념]
summary: "스프링클러는 헤드와 2차측 배관의 평상시 상태부터 비교하고, 습식 시험에서는 방수와 경보가 각각 확인됐는지 읽음"
questions: []
related: []
order: 40
priority: 출시 필수
status: 완료
---

<link rel="stylesheet" href="/styles/fire-sprinkler-visual.css">
<link rel="stylesheet" href="/styles/fire-bulk-visual.css">
<link rel="stylesheet" href="/styles/fire-panel-lessons.css?v=fire-image-copy-20261028">
<link rel="stylesheet" href="/styles/fire-original-plan.css">
<link rel="stylesheet" href="/styles/fire-practice-phase2.css">

<p>스프링클러는 헤드와 2차측 배관의 평상시 상태부터 비교하고, 습식 시험에서는 방수와 경보가 각각 확인됐는지 읽음.</p>

## 습식·건식·준비작동식·일제살수식

<p>스프링클러 방식은 <strong>2차측 배관의 상태 → 헤드 형태 → 밸브 기동 조건</strong>으로 판별함</p>

<div class="learning-visuals"><figure id="method-wet"><figcaption><strong>① 습식</strong><span>2차측 가압수 · 폐쇄형 헤드</span></figcaption><div class="sprinkler-crop top-left"><img class="sprite" src="/images/fire-safety-manager-level2/sprinkler-standby-v1.png" decoding="async" width="1254" height="1254" alt="습식의 평상시 개념도. 밸브 공급측과 헤드측 모두 물이 차 있으며 헤드는 감열체로 닫혀 있음"></div><button class="zoom-button" data-position="top-left" data-title="습식 평상시 구조" aria-haspopup="dialog" aria-controls="image-dialog">그림 확대 ↗</button></figure><figure id="method-dry"><figcaption><strong>② 건식</strong><span>2차측 압축공기·질소 · 폐쇄형 헤드</span></figcaption><div class="sprinkler-crop top-right"><img class="sprite" src="/images/fire-safety-manager-level2/sprinkler-standby-v1.png" decoding="async" width="1254" height="1254" alt="건식의 평상시 개념도. 밸브 공급측은 물, 헤드측은 압축공기. 공기압축기의 관은 밸브 위 2차측에 연결되며 헤드는 폐쇄형"></div><button class="zoom-button" data-position="top-right" data-title="건식 평상시 구조" aria-haspopup="dialog" aria-controls="image-dialog">그림 확대 ↗</button></figure><figure id="method-preaction"><figcaption><strong>③ 준비작동식</strong><span>2차측 대기압·저압 · 폐쇄형 헤드</span></figcaption><div class="sprinkler-crop bottom-left"><img class="sprite" src="/images/fire-safety-manager-level2/sprinkler-standby-v1.png" decoding="async" width="1254" height="1254" alt="준비작동식의 평상시 개념도. 공급측만 물이 차 있고 헤드측은 대기압 또는 저압의 기체. 감지기 신호로 밸브를 기동하며 헤드는 폐쇄형"></div><button class="zoom-button" data-position="bottom-left" data-title="준비작동식 평상시 구조" aria-haspopup="dialog" aria-controls="image-dialog">그림 확대 ↗</button></figure><figure id="method-deluge"><figcaption><strong>④ 일제살수식</strong><span>2차측 대기압 · 개방형 헤드</span></figcaption><div class="sprinkler-crop bottom-right"><img class="sprite" src="/images/fire-safety-manager-level2/sprinkler-standby-v1.png" decoding="async" width="1254" height="1254" alt="일제살수식의 평상시 개념도. 공급측은 물, 헤드측은 대기압. 감열체 없는 개방형 헤드의 방수구는 이미 열려 있지만 밸브가 물을 차단해 아직 방수되지 않음"></div><button class="zoom-button" data-position="bottom-right" data-title="일제살수식 평상시 구조" aria-haspopup="dialog" aria-controls="image-dialog">그림 확대 ↗</button></figure></div>

<ul><li><strong>1차측</strong>: 밸브로 물이 공급되는 쪽</li><li><strong>2차측</strong>: 밸브를 지나 헤드로 이어지는 쪽</li><li><strong>폐쇄형 헤드</strong>: 감열체로 닫혀 있다가 열을 받으면 개방</li><li><strong>개방형 헤드</strong>: 감열체 없이 방수구가 이미 열린 상태</li></ul>

### 스프링클러 4방식

<p>아래 그림은 <strong>평상시 상태</strong>를 비교함<br>공급측은 가압수가 있는 것으로 가정하고 가압송수장치·상세 트림·시공 치수는 생략</p>

### 작동 순서

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>방식</th><th>작동을 시작하는 단서</th><th>물 공급·방수 흐름</th></tr><tr><td>습식</td><td>헤드가 열에 의해 개방</td><td>준비된 물 방수 → 유수검지장치 작동</td></tr><tr><td>건식</td><td>헤드 개방으로 기체 방출</td><td>2차측 압력 저하 → 1차측 수압으로 밸브 개방 → 물 공급·방수</td></tr><tr><td>준비작동식</td><td>감지기에 따른 밸브 개방</td><td>2차측에 물 공급 + 헤드 열 개방이 모두 충족되면 방수</td></tr><tr><td>일제살수식</td><td>자동감지 또는 수동식 기동</td><td>일제개방밸브 개방 → 담당 구역의 개방형 헤드에서 일제 방수</td></tr></tbody></table></div>

<p>준비작동식은 <strong>밸브 개방으로 물이 공급되는 조건</strong>과 <strong>헤드가 열에 의해 열리는 조건</strong>을 구분함<br>두 조건의 실제 선후는 화재 상황에 따라 달라질 수 있음</p>

<p>수동 기동도 가능하며 자동 기동 시 교차회로의 조건을 함께 확인</p>

### 습식의 경보 신호와 펌프 기동

<p><strong>알람밸브·기동용수압개폐장치</strong>를 사용하는 경우의 작동 예시</p>

<ol><li>열에 의해 폐쇄형 헤드 개방·방수</li><li>1차측 압력에 밀려 알람밸브의 <strong>클래퍼</strong> 개방</li><li>시트링홀로 들어간 물이 <strong>경보용 압력스위치</strong> 작동 → 사이렌·밸브개방 표시</li><li>기동 설정압력까지 압력이 낮아지면 <strong>기동용수압개폐장치</strong> 작동 → 펌프 기동</li></ol>

<p>클래퍼는 알람밸브의 내부 덮개임<br>경보용 압력스위치는 경보 신호를 전달하고, 기동용수압개폐장치는 배관 압력변동을 검지해 펌프를 기동함</p>

<p>현행 기준은 습식·건식의 펌프 기동을 유수검지장치 발신, 기동용수압개폐장치 또는 혼용으로 허용함<br><strong>‘펌프가 항상 마지막’으로 일반화하지 않음</strong></p>

<ul><li>준비작동식은 밸브가 열렸다는 사실만으로 방수된다고 단정하지 않음<br><strong>물 공급과 헤드 열 개방</strong>을 모두 확인</li><li>일제살수식의 평상시 2차측은 대기압 상태임<br><strong>개방형 헤드</strong>라도 밸브가 물을 차단하므로 평상시에는 방수되지 않음</li><li>습식 사이렌의 직접 원인을 감지기 교차회로나 펌프 기동으로 대체하지 않음<br><strong>경보 신호와 펌프 기동</strong>의 역할 구별</li></ul>

## 습식의 시험밸브·배수와 복구

### 시험 중의 물 이동

<p>습식 스프링클러 시험밸브함은 2차측 배관의 물을 배출해 유수검지와 경보를 확인하는 장치<br>그림은 <strong>시험밸브를 열어 물을 배출하는 상태</strong></p>

<div class="learning-visuals fire-bulk-visuals fire-panel-overview"><figure><figcaption><strong>습식 시험밸브함의 시험 상태</strong></figcaption><img src="/images/fire-safety-manager-level2/wet-test-valve-assembly-v2.svg" alt="유수검지장치 2차측에서 시험밸브함으로 연결된 배관. 압력계용 콕밸브와 시험밸브가 열려 있고 시험용 방수구에서 물받이와 배수관으로 물이 흐름. 폐쇄형 헤드는 닫혀 있음" width="640" height="620" loading="lazy" decoding="async"><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/wet-test-valve-assembly-v2.svg" data-fire-alt="유수검지장치 2차측에서 시험밸브함으로 연결된 배관. 압력계용 콕밸브와 시험밸브가 열려 있고 시험용 방수구에서 물받이와 배수관으로 물이 흐름. 폐쇄형 헤드는 닫혀 있음" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">그림 확대 ↗</button></figure></div>

### ①2차측에서 시험배관으로 분기

<p>시험장치는 유수검지장치의 2차측에 연결<br>시험밸브를 열어 헤드 1개 개방에 해당하는 흐름을 만들고 유수검지와 경보를 확인</p>

### ②시험밸브와 압력계용 콕밸브 구별

<p>그림은 시험 중이므로 두 밸브가 모두 열린 상태<br>평상시에는 시험밸브를 닫고 압력계용 콕밸브는 열어 압력을 감시</p>

### ③방수구에서 배수 상태 확인

<p>시험용 방수구는 헤드와 동등한 방수성능을 가진 개방형헤드 또는 오리피스<br>물받이와 배수관으로 물을 배출하며 실제 헤드의 감열체를 파괴하는 시험과 구별</p>

### 시험 결과의 확인

<p>시험밸브 개방 후 유수검지장치와 수신부의 작동 표시 및 경보를 확인<br>배관 압력이 해당 기동 설정까지 내려가면 펌프 기동과 제어반 표시도 확인</p>

<p>물이 배출된다는 이유만으로 경보 신호까지 정상이라고 판단하지 않음<br>경보용 압력스위치와 펌프 기동용 수압개폐장치는 역할이 다름</p>

### 시험 후 복구

<p>시험밸브를 닫고 누수와 압력 회복 확인 → 수신기와 제어반 복구 → 펌프 및 자동기동 상태 확인</p>

<p>압력계용 콕밸브를 닫아 두면 압력 감시를 할 수 없으므로 시험밸브의 복구와 구별<br>배수가 불가능한 상태에서 시험하거나 시험밸브를 열린 채 방치하지 않음</p>

### 시험장치의 배관과 배수

<ul><li>유수검지장치 <strong>2차측</strong>에 시험배관 연결</li><li>시험배관 구경은 <strong>25mm 이상</strong></li><li>끝에 개폐밸브와 개방형헤드 또는 헤드와 동등한 방수성능의 오리피스 설치</li><li>물받이와 배수관 등으로 바닥 유출 방지</li></ul>

<p>경보와 펌프 기동의 순서는 해당 설비의 기동 방식과 압력 설정 조건으로 판단</p>

## 학습용 적용 사례

<p>습식 방식의 학습용 시험 그림에서 물이 시험용 배관으로 빠져나갔다는 사실만으로 경보 표시까지 정상이라고 판단하지 않음. 유수검지와 수신부 표시를 확인하고, 펌프 기동을 묻는 경우에는 기동 조건이 성립하는지 따로 확인함. 시험 중 밸브 위치와 시험을 마친 평상시 밸브 위치도 구별함.</p>

## 근거와 기준

- <a href="https://www.law.go.kr/admRulLsInfoP.do?admRulId=35312&amp;efYd=0">스프링클러설비의 화재안전성능기준</a>

- <a href="https://www.law.go.kr/admRulInfoP.do?admRulSeq=2100000281674">스프링클러설비의 화재안전기술기준</a>

<dialog id="image-dialog" class="sample-image-layer" aria-labelledby="image-dialog-title"><div class="image-layer-head"><h2 id="image-dialog-title">그림 확대</h2><button class="sample-close" data-close-modal autofocus>닫기</button></div><div class="zoom-scroll" tabindex="0" role="region" aria-label="확대 그림. 가로와 세로 이동 가능"><div class="sprinkler-crop zoom-crop top-left"><img class="sprite" src="/images/fire-safety-manager-level2/sprinkler-standby-v1.png" decoding="async" width="1254" height="1254" alt="선택한 스프링클러 방식의 평상시 구조 확대"></div></div><p class="zoom-help">작은 화면에서는 그림 안에서 좌우·위아래 이동</p></dialog>

<dialog id="fire-bulk-image-dialog" class="sample-image-layer fire-practice-dialog" aria-labelledby="fire-bulk-image-title"><div class="image-layer-head"><h2 id="fire-bulk-image-title">그림 확대</h2><button data-fire-close autofocus>닫기</button></div><div class="fire-bulk-zoom-scroll" tabindex="0" role="region" aria-label="확대 그림. 가로와 세로 이동 가능"><img width="640" height="640" alt=""></div></dialog>

<script src="/scripts/fire-sprinkler-zoom.js" defer></script>

<script src="/scripts/fire-bulk-zoom.js" defer></script>
