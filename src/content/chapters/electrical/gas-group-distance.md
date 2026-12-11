---
title: "내압방폭의 화염일주 시험과 설치 이격"
slug: gas-group-distance
subject_id: 4
order: 5
priority: 출시 필수
status: 완료
group: 방폭 구조
tags: [개념, 법령]
summary: "내압방폭 문제는 분류를 위해 표준용기에서 측정하는 조건과, 실제 장치에서 개구부 주위에 두는 이격 조건을 구별함"
questions: ["20220305_080", "20210307_079", "20200606_074", "20180819_067", "20190427_066"]
related: ["explosion-proof-code", "explosion-proof-types"]
examComment: 그룹 하나를 지정하고 수치를 고르는 단답 계산형 · IIB 30mm 출제가 연속 2회 확인됨
---

<p>내압방폭 문제는 분류를 위해 표준용기에서 측정하는 조건과, 실제 장치에서 개구부 주위에 두는 이격 조건을 구별함.</p>

## 장치 개구부 주위의 설치 판단

<p>내압방폭구조 “d” 기기의 플랜지 개구부에서 장애물(벽·배관 등)까지 확보해야 하는 최소 거리</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>가스 그룹</th><th>최소 이격거리</th></tr></tbody></table></div>

### 이격거리 기준

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>항목</th><th>값</th><th>단위</th><th>주의점</th></tr></thead><tbody><tr><td>IIA (프로판급)</td><td>10</td><td>mm</td><td>최솟값</td></tr><tr><td>IIB (에틸렌급)</td><td>30</td><td>mm</td><td>10→30 간격이 가장 큼</td></tr><tr><td>IIC (수소·아세틸렌급)</td><td>40</td><td>mm</td><td>최댓값</td></tr></tbody></table></div>

### 설치 판단 의미

<p>내압방폭 기기 내부에서 폭발이 발생하면 고온 가스가 플랜지 틈새를 지나 외부로 분출됨</p>

<p>개구부 바로 앞에 벽이나 배관 같은 장애물이 있으면 가스가 반사·정체되어 외부 폭발성 분위기를 착화할 위험이 커질 수 있음</p>

<p>이격거리는 분출 가스가 냉각될 공간을 확보하기 위한 기준임</p>

<p>가스 그룹의 화염 전파 위험이 커지는 <code>IIA → IIB → IIC</code> 순서에 따라 필요한 거리도 <code>10 → 30 → 40mm</code>로 증가함</p>

<p>문제에서는 가스 그룹과 거리뿐 아니라 플랜지 개구부에서 장애물까지의 거리인지 확인함</p>

<p>⚠️ <strong>함정 주의</strong>: 선지가 10·20·30·40으로 구성되는 패턴 — 존재하지 않는 20mm가 미끼<br>그룹 위험도(A→B→C)가 오를수록 거리도 10→30→40으로 증가한다는 방향성으로 기억</p>

<p>실제 설비에서는 이 표만으로 적합성을 판정하지 않고, 적용되는 방폭기기 규격과 설치 환경, 제조사 지침을 함께 확인함</p>

## 표준용기의 시험 목적과 조건

<p>표준용기 — 폭발등급(가스 그룹) 측정에 사용하는 시험 용기</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>항목</th><th>규격</th></tr></thead><tbody><tr><td>내용적</td><td>8 L (8,000 cm³)</td></tr><tr><td>반구상 플랜지 접합면 안길이</td><td>25 mm</td></tr></tbody></table></div>

<p>화염일주한계(최대안전틈새, MESG) — 용기 내부에서 폭발이 일어났을 때, 접합면 틈새를 통해 화염이 외부로 전파되는 것을 저지할 수 있는 틈새의 최대 간격</p>

<p>측정 결과에 따른 분류 — IIA 0.9mm 이상 / IIB 0.5mm 초과 0.9mm 미만 / IIC 0.5mm 이하</p>

### 방폭기기 선정에 연결되는 위험특성

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>특성</th><th>무엇을 나타내는가</th><th>위험 방향</th></tr><tr><td><strong>발화온도</strong></td><td>가스·증기가 외부 불꽃 없이 발화할 수 있는 온도 조건</td><td>낮을수록 낮은 표면온도에서도 발화 가능</td></tr><tr><td><strong>화염일주한계(MESG)</strong></td><td>틈새를 통한 화염 전파를 막을 수 있는 최대 간격</td><td>작을수록 좁은 틈도 통과해 화염 전파 위험이 큼</td></tr><tr><td><strong>최소점화전류(MIC)</strong></td><td>기준 시험에서 가스·증기를 점화시키는 데 필요한 최소 전류 성질</td><td>작을수록 더 작은 전기적 점화원에도 민감</td></tr></tbody></table></div>

<p><code>발화온도·화염일주한계·최소점화전류</code>는 서로 같은 수치가 아님</p>

<p>MESG는 내압방폭의 가스 그룹, 발화온도는 온도등급, 최소점화전류는 전기적 점화 민감도를 판단하는 성질로 구분함</p>

### 최대폭발압력의 영향 인자

<p>밀폐된 용기 안의 가연성 가스가 폭발할 때 최대폭발압력에 영향을 주는 대표 조건은 <strong>가스 농도(몰분율)·초기온도·초기압력</strong>임</p>

<p>세 조건은 문제에서 주어진 상태를 함께 비교해야 하며, MESG처럼 가스 그룹을 정하는 틈새 수치로 바꾸어 읽지 않음</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>기호</th><th>명칭</th><th>값·단위</th><th>주의점</th></tr><tr><td>MESG</td><td>최대안전틈새(화염일주한계)</td><td>mm</td><td>표준용기 조건에서만 정의됨</td></tr><tr><td>내용적</td><td>표준용기 부피</td><td>8 L</td><td>8,000 cm³ 표기로도 출제</td></tr><tr><td>안길이</td><td>접합면 깊이</td><td>25 mm</td><td>틈새 “폭”이 아닌 “깊이”</td></tr></tbody></table></div>

<p>⚠️ <strong>함정 주의</strong>: 화염일주한계는 “화염이 전파되는 최소 틈새”가 아니라 “전파를 <strong>저지</strong>할 수 있는 <strong>최대</strong> 틈새”<br>정의 문장의 방향을 뒤집은 선지가 반복 출제<br>내압방폭에서 안전간극(safe gap)을 작게 하는 이유 = 폭발 화염이 외부로 전파되지 않도록 하기 위함</p>

## 학습용 적용 사례

<p>문항에서 표준용기의 형상이나 측정 기준을 묻는다면 시험 기구의 수치를 비교함. 실제 장치 플랜지의 개구부와 외부 장애물이 제시되면 장애물과의 거리 기준을 검토함. 가스그룹이 공통으로 등장하더라도 시험을 위해 두는 치수와 설치 구역의 이격값을 한 수치로 판단하지 않음.</p>
