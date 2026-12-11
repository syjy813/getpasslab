---
chapter_id: "FSM2-033"
title: "소방펌프의 배관·순환과 압력 기동"
slug: "fire-pumps-piping-components"
cert_id: "fire-safety-manager-level2"
exam: "written"
subject_id: 1
group: "소방시설 구조·기준"
tags: ["개념"]
summary: "소방펌프 문제는 물이 흐르는 경로와 압력이 내려갔을 때 기동 신호를 만드는 장치를 분리해 읽음"
questions: []
related: []
order: 39
priority: "출시 필수"
status: "완료"
---

<link rel="stylesheet" href="/styles/fire-bulk-visual.css">
<link rel="stylesheet" href="/styles/fire-panel-lessons.css?v=fire-image-copy-20261028">
<link rel="stylesheet" href="/styles/fire-original-plan.css">

<p>소방펌프 문제는 물이 흐르는 경로와 압력이 내려갔을 때 기동 신호를 만드는 장치를 분리해 읽음.</p>

## 주펌프·충압펌프와 배관의 역할

### 물을 공급하는 배관과 기동 신호를 구별

<p>주 공급 경로는 <strong>수원 → 흡입배관 → 펌프 → 체크밸브와 개폐밸브 → 소화설비</strong><br>체크밸브는 역류를 막고 개폐밸브는 배관을 열거나 닫는 역할</p>

<div class="learning-visuals fire-bulk-visuals fire-panel-overview"><figure><figcaption><strong>소화수 공급과 압력 검지</strong></figcaption><img src="/images/fire-safety-manager-level2/pump-system-overview-v2.svg" alt="수원에서 펌프, 체크밸브, 개폐밸브를 거쳐 설비로 물을 공급하고 설비측 배관의 압력 변동을 압력스위치에서 검지하는 부분 계통도" width="380" height="620" loading="lazy" decoding="async"><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/pump-system-overview-v2.svg" data-fire-alt="수원에서 펌프, 체크밸브, 개폐밸브를 거쳐 설비로 물을 공급하고 설비측 배관의 압력 변동을 압력스위치에서 검지하는 부분 계통도" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">그림 확대 ↗</button></figure></div>

<p>그림은 주 공급 경로와 압력 검지의 관계만 나타낸 부분 도식이며 계기와 상세 분기 및 펌프별 병렬 연결은 생략</p>

### ①주펌프는 화재 시 필요한 물을 공급

<p>주펌프는 필요한 유량과 압력을 공급하는 주된 펌프<br>예비펌프는 주펌프와 동등 이상의 성능을 갖는 별도 펌프</p>

### ②충압펌프는 작은 압력 저하를 보충

<p>정상적인 작은 누설 등으로 압력이 떨어질 때 보충해 주펌프가 자주 기동하는 것을 줄임<br>충압펌프와 물올림장치를 같은 장치로 읽지 않음</p>

### ③압력 검지는 물 공급과 다른 역할

<p>기동용수압개폐장치는 배관 압력변동을 검지해 기동 신호를 만듦<br>압력 신호가 있다는 사실만으로 실제 펌프 운전까지 정상이라고 판단하지 않음</p>

### 계기와 물올림장치

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th scope="col">장치</th><th scope="col">판별 역할</th></tr></thead><tbody><tr><th scope="row">압력계</th><td>토출측 압력 확인<br>체크밸브 전 펌프 가까이 설치</td></tr><tr><th scope="row">연성계 또는 진공계</th><td>흡입측 상태 확인<br>법정 설치 제외 조건 있음</td></tr><tr><th scope="row">물올림장치</th><td>수원이 펌프보다 낮을 때 흡입측과 펌프에 물 유지</td></tr><tr><th scope="row">기동용수압개폐장치</th><td>압력변동 검지<br>압력챔버 또는 기동용압력스위치 등</td></tr></tbody></table></div>

<p>물올림수조의 유효수량은 <strong>100L 이상</strong>, 급수배관은 <strong>15mm 이상</strong><br>압력챔버 방식의 용적도 100L 이상이지만 목적은 압력 검지</p>

### 서로 다른 배관

<p>성능시험배관은 유량과 압력 시험, 순환배관은 체절운전 수온 상승 방지</p>

<p>순환배관과 릴리프밸브 및 압력챔버와 압력스위치에서 위치와 부품을 자세히 확인</p>

<p>직렬 배관은 흐름 경로에 있는 개폐밸브가 모두 열려야 통수 가능<br>밸브 번호 하나만으로 전체 통수 여부를 판단하지 않음</p>

## 순환 유량과 릴리프밸브

### 순환배관은 체절운전 중 과열을 막는 배관

<p><strong>체절운전</strong>은 펌프 토출측 개폐밸브를 닫은 상태에서 펌프를 운전하는 시험 조건<br>물이 설비 쪽으로 나가지 못하는 동안 펌프 안의 수온이 올라갈 수 있음</p>

<div class="learning-visuals fire-bulk-visuals fire-panel-overview"><figure><figcaption><strong>순환배관 분기와 릴리프밸브</strong></figcaption><img src="/images/fire-safety-manager-level2/circulation-relief-section-v1.svg" alt="순환배관은 펌프와 체크밸브 사이에서 분기하고 릴리프밸브를 통해 배수. 아래는 물의 압력과 스프링으로 열리는 밸브의 개념 단면" width="380" height="710" loading="lazy" decoding="async"><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/circulation-relief-section-v1.svg" data-fire-alt="순환배관은 펌프와 체크밸브 사이에서 분기하고 릴리프밸브를 통해 배수. 아래는 물의 압력과 스프링으로 열리는 밸브의 개념 단면" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">그림 확대 ↗</button></figure></div>

<p><strong>순환배관</strong>은 일부 물을 빼내 수온 상승을 막는 경로이며, 유량과 압력을 측정하는 성능시험배관과 역할이 다름</p>

### ①펌프와 체크밸브 사이에서 분기

<p>그림의 순환배관은 펌프 토출측에서 체크밸브보다 앞쪽으로 갈라짐<br>설비측 토출밸브가 닫혀 있어도 이 배관으로 물을 빼낼 수 있는 위치</p>

### ②릴리프밸브는 압력에 따라 개방

<p>아래 단면은 물의 압력이 밸브체를 밀고 스프링이 이를 누르는 관계를 비교한 예시<br>밸브가 열리면 물이 배수 쪽으로 나가며, 실제 밸브의 형상과 설정압력은 해당 기기 자료로 확인</p>

### ③시험 유량을 맞추는 배관과 구별

<p>유량계와 유량조절밸브로 시험 유량을 맞추는 것은 성능시험배관<br>순환배관에서 물이 빠진다는 사실만으로 펌프 성능시험이 적합하다고 판단하지 않음</p>

### 주펌프와 충압펌프의 구별

<p>주펌프의 체절운전 과열 방지와 연결해 판단<br>충압펌프는 순환배관 설치 의무에서 제외되는 조건을 구별</p>

<p>그림은 분기 위치와 밸브 작동 원리를 설명한 부분 도식이며 흡입계통과 성능시험배관은 생략</p>

<p><a href="/fire-safety-manager-level2/written/fire-safety-practice/pump-performance-tests/">체절·정격·최대운전의 판정</a>과 <a href="/fire-safety-manager-level2/written/fire-safety-practice/pump-performance-tests/">성능시험 배관의 밸브 상태</a>는 별도 챕터에서 확인</p>

## 압력챔버와 기동 신호

### 배관 압력으로 펌프 기동 신호를 만드는 장치

<p><strong>기동용수압개폐장치</strong>는 배관의 압력변동을 검지해 펌프를 기동하거나 정지시키는 장치<br>압력챔버 방식과 기동용압력스위치 방식 등을 포함하는 말</p>

<div class="learning-visuals fire-bulk-visuals fire-panel-overview"><figure><figcaption><strong>압력챔버의 계기와 밸브</strong></figcaption><img src="/images/fire-safety-manager-level2/pressure-chamber-parts-v1.svg" alt="압력챔버의 압력계, 압력스위치, 안전밸브, 배수밸브를 번호로 구분한 예시. 압력스위치의 신호와 배관의 물 흐름은 구분" width="380" height="620" loading="lazy" decoding="async"><button class="fire-bulk-zoom" data-fire-src="/images/fire-safety-manager-level2/pressure-chamber-parts-v1.svg" data-fire-alt="압력챔버의 압력계, 압력스위치, 안전밸브, 배수밸브를 번호로 구분한 예시. 압력스위치의 신호와 배관의 물 흐름은 구분" aria-haspopup="dialog" aria-controls="fire-bulk-image-dialog">그림 확대 ↗</button></figure></div>

<p><strong>압력챔버</strong>는 탱크에 압력스위치 등을 붙여 압력을 검지하는 방식이며 소화수를 저장하는 주 수조나 물올림수조와 역할이 다름</p>

### ①압력계는 읽고 압력스위치는 신호를 만듦

<p>① 압력계는 현재 압력을 눈금으로 읽는 계기<br>② 압력스위치는 압력 조건을 검지해 전기 신호를 보내는 부품</p>

### ②안전밸브와 배수밸브는 다른 부품

<p>③ 안전밸브는 과도한 압력으로부터 장치를 보호<br>④ 배수밸브는 물을 빼낼 때 사용하는 부품이며 압력스위치를 대신하지 않음</p>

### ③압력 검지와 실제 펌프 운전을 따로 확인

<p>압력스위치 신호만으로 펌프가 실제 운전 중이라고 단정하지 않음<br>제어반의 선택 위치와 운전 표시를 함께 확인</p>

### 이름이 비슷한 장치 구별

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th scope="col">장치</th><th scope="col">역할</th></tr></thead><tbody><tr><th scope="row">압력챔버</th><td>배관 압력의 검지와 펌프 기동 신호</td></tr><tr><th scope="row">물올림수조</th><td>수원이 펌프보다 낮을 때 흡입측과 펌프에 물 유지</td></tr></tbody></table></div>

<p>압력챔버를 기동용수압개폐장치로 사용하는 경우 용적은 <strong>100L 이상</strong><br>물올림수조도 100L 이상이라는 수치가 나오지만 두 장치의 목적은 다름</p>

<p>그림은 부품을 식별하는 예시이며 배관과 부품의 실제 위치, 압력 설정값은 특정 제품을 재현한 것이 아님</p>

## 학습용 적용 사례

<p>압력이 낮아졌다는 사례라면 압력계가 보여 주는 정보와 압력스위치가 전달하는 기동 신호를 따로 확인함. 펌프가 운전 중인데 토출이 닫힌 상황을 다룬 보기에서는 압력 기동장치와 과열을 줄이려는 순환배관의 역할을 구별함. 주펌프와 충압펌프를 고르는 문제에서도 다른 장치의 구성 부품이 보기로 들어갔는지 확인함.</p>

## 근거와 기준

- <a href="https://www.law.go.kr/admRulLsInfoP.do?admRulId=83615&amp;efYd=0">NFTC 102</a> (순환배관, 압력챔버 및 물올림장치)
- <a href="https://www.law.go.kr/admRulLsInfoP.do?admRulSeq=2100000248748">기동용수압개폐장치의 형식승인 및 제품검사의 기술기준</a> 제2조·제7조·제9조 (통합 이전 원고의 근거)
- <a href="https://www.law.go.kr/lbook/lbInfoR.do?lbookSeq=105439">소방청 화재안전성능기준 목록</a>

<dialog id="fire-bulk-image-dialog" class="sample-image-layer fire-original-dialog" aria-labelledby="fire-bulk-image-title"><div class="image-layer-head"><h2 id="fire-bulk-image-title">그림 확대</h2><button data-fire-close autofocus>닫기</button></div><div class="fire-bulk-zoom-scroll" tabindex="0" role="region" aria-label="확대 그림. 가로와 세로 이동 가능"><img width="380" height="600" alt=""></div></dialog>

<script src="/scripts/fire-bulk-zoom.js" defer></script>
