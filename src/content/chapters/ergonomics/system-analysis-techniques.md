---
title: "위험분석 상황에서 PHA·FMEA·HAZOP 고르기"
slug: system-analysis-techniques
subject_id: 2
order: 5
priority: 출시 필수
status: 완료
group: FTA·시스템 분석
tags:
- 개념
summary: "기법의 약어를 외우기 전에 문제가 주는 정보가 초기 설계인지, 부품의 고장인지, 공정 변수의 이탈인지 확인함"
questions: ["20190804_030", "20220305_029", "20200926_024", "20200606_033", "20210814_038", "20180428_033", "20190427_025", "20180304_022", "20190303_035", "20210307_037", "20220305_035", "20220424_027", "20200822_034", "20180304_037", "20200926_038"]
related: ["eta-event-tree", "therp-human-error", "fta-procedure"]
---

<p>기법의 약어를 외우기 전에 문제가 주는 정보가 초기 설계인지, 부품의 고장인지, 공정 변수의 이탈인지 확인함.</p>

## 출발점·대상·시점에 따른 선택

### 안전분석의 대상과 방향

<p>시스템 안전분석은 사고의 원인이나 결과를 살펴 위험을 찾는 방법임</p>

<p>분석 기법은 <strong>출발점·분석 대상·적용 시점</strong>에 따라 구분함</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>기법</th><th>분석 대상과 특징</th></tr></thead><tbody><tr><td>PHA<br>예비위험분석</td><td>구상·개발 초기의 위험 식별</td></tr><tr><td>FHA<br>결함위험분석</td><td>서브시스템의 결함과 영향</td></tr><tr><td>FMEA</td><td>부품의 고장형태에서 영향을 검토하는 귀납적 분석</td></tr><tr><td>FTA</td><td>사고인 톱사상에서 원인을 거슬러 찾는 연역적 분석</td></tr><tr><td>ETA</td><td>초기 사상 뒤의 성공·실패에 따른 결과 분기</td></tr><tr><td>HAZOP</td><td>가이드워드로 설계 의도에서 벗어난 이탈 탐색</td></tr><tr><td>THERP</td><td>인간 행동의 실수확률을 정량적으로 추정</td></tr><tr><td>OHA<br>운용위험분석</td><td>저장·이동·운용 중 과업과 활동의 위험</td></tr><tr><td>CA<br>치명도 분석</td><td>고장에 따른 손실·인명 피해의 위험도 평가</td></tr></tbody></table></div>

### 관리까지 포함하는 MORT

<p>MORT는 관리·설계·생산·보전을 포함하는 광범위한 안전을 검토하는 기법임</p>

<p>원자력 산업처럼 상당한 안전이 확보된 분야에서도 관리 체계를 포함해 분석하여 <strong>추가적인 고도의 안전 달성</strong>을 목표로 함</p>

## 초기 단계의 PHA

### 가장 먼저 위험을 식별하는 분석

<p>PHA는 시스템 개발·구상 단계에서 고유한 위험상태를 찾아 예상 재해의 위험수준을 결정하는 <strong>예비위험분석</strong>임</p>

<p>시스템 안전분석의 첫 단계에 적용하며, 서브시스템의 결함을 다루는 FHA와 분석 범위가 다름</p>

### 사고의 심각도 4범주

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>범주</th><th>표현</th></tr></thead><tbody><tr><td>파국적</td><td><ul><li>catastrophic</li><li>파국적 상태</li></ul></td></tr><tr><td>중대</td><td><ul><li>critical</li><li>위기 상태</li></ul></td></tr><tr><td>한계적</td><td>marginal</td></tr><tr><td>무시가능</td><td><ul><li>negligible</li><li>무시가능 상태</li></ul></td></tr></tbody></table></div>

## 요소 고장과 영향의 FMEA

<p>FMEA(Failure Mode and Effects Analysis, 고장형태와 영향분석) — 시스템·서브시스템의 각 요소에 대해 고장 형태를 나열하고 그 영향을 귀납적으로 분석하는 기법</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>특징</th><th>내용</th></tr></thead><tbody><tr><td>접근 방식</td><td>귀납적(bottom-up), 정성적</td></tr><tr><td>장점</td><td>서식이 간단, 특별한 훈련 없이 수행 가능</td></tr><tr><td>한계</td><td>각 요소를 하나씩 분석 — 두 요소 이상의 동시 고장 해석 곤란, 논리성 부족, 인적 요인 반영 어려움</td></tr></tbody></table></div>

<p>고장평점법의 5가지 평가요소</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>#</th><th>요소</th></tr></thead><tbody><tr><td>1</td><td>기능적 고장 영향의 중요도</td></tr><tr><td>2</td><td>영향을 미치는 시스템의 범위</td></tr><tr><td>3</td><td>고장 발생의 빈도</td></tr><tr><td>4</td><td>고장 방지의 가능성</td></tr><tr><td>5</td><td>신규 설계의 정도</td></tr></tbody></table></div>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>용어</th><th>의미</th><th>주의점</th></tr></thead><tbody><tr><td>귀납적</td><td>부품 고장 → 시스템 영향 방향</td><td>FTA(연역)와 반대</td></tr><tr><td>고장형태(Mode)</td><td>고장이 나타나는 방식</td><td>단선·마모·누설 등</td></tr><tr><td>CA</td><td>치명도 분석 — FMEA에 심각도 정량화 결합</td><td>FMECA로 확장</td></tr></tbody></table></div>

<p>⚠️ <strong>함정 주의</strong>: 5요소 목록에 “생산능력의 범위”·“작업자의 숙련도” 등 조업 관련 항목을 끼운 선지가 정답(해당 없음) 단골<br>FTA(연역적·정량적)와 방향이 반대라는 대비도 표준 함정</p>

## 공정 편차와 HAZOP

### 설계 의도에서 벗어난 이탈 찾기

<p>HAZOP는 공정의 변수에 가이드워드를 적용하여 설계 의도에서 벗어난 이탈을 찾는 <strong>정성적 분석</strong>임</p>

<p>여러 관점을 가진 팀이 원인·결과·기존 방호·개선안을 함께 검토함</p>

### 가이드워드의 의미

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>가이드워드</th><th>의미</th></tr></thead><tbody><tr><td>No / Not</td><td>설계 의도의 완전한 부정</td></tr><tr><td>More / Less</td><td>양의 증가 / 감소</td></tr><tr><td>As well as</td><td>성질상의 증가·부가</td></tr><tr><td>Part of</td><td>성질상의 감소·일부만 수행</td></tr><tr><td>Reverse</td><td>설계 의도의 논리적 반대</td></tr><tr><td>Other than</td><td>완전한 대체</td></tr></tbody></table></div>

### 팀 단위 검토의 특성

<p>팀 단위 검토는 다양한 관점을 반영할 수 있다는 장점이 있음</p>

<p>여러 사람이 회의와 기록에 참여하므로 분석에 인력·시간·비용이 필요함</p>

## 학습용 적용 사례

<p>설비 구상 단계에서 위험 목록을 처음 만들라는 요구라면 PHA의 시점이 단서임. 특정 부품이 고장 났을 때 시스템에 어떤 영향이 이어지는지를 묻는 경우에는 FMEA를 비교함. 공정의 설계 조건과 실제 변수가 어긋나는 방향을 가이드워드로 찾는 사례는 HAZOP의 분석 대상임.</p>
