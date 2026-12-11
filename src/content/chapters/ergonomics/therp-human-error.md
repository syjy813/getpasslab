---
title: "작업 오류 유형 판별과 THERP의 정량화"
slug: therp-human-error
subject_id: 2
group: FTA·시스템 분석
tags:
- 개념
summary: "사람이 어떤 오류를 냈는지 정하는 분류와 각 단계에서 오류 확률을 구하는 분석을 순서대로 구별함"
questions: ["20200822_031", "20180428_026", "20210814_021", "20210307_038", "20190804_023", "20200822_022", "20200926_022"]
order: 8
priority: 1차
status: 완료
related: ["system-analysis-techniques", "eta-event-tree", "human-error-by-process"]
---

<p>사람이 어떤 오류를 냈는지 정하는 분류와 각 단계에서 오류 확률을 구하는 분석을 순서대로 구별함.</p>

## 작업 단계의 성공·실패 확률

<p>THERP(Technique for Human Error Rate Prediction)는 작업을 수행하는 사람의 실수 가능성을 정량적으로 추정하는 기법임</p>

<p>작업을 세부 단계로 나누고 각 단계의 성공·실패 확률과 작업 조건, 의존관계를 사용해 인간실수확률(HEP)을 계산함</p>

### 작업을 분해하는 순서

<ol><li>분석할 작업과 성공 기준을 정의함</li><li>작업을 관찰 가능한 인간 행동 단계로 분해함</li><li>각 행동의 성공확률 또는 인간실수확률을 할당함</li><li>단계 사이의 의존성, 작업 조건, 회복 가능성을 반영함</li><li>조합된 결과로 전체 작업의 인간실수확률을 추정함</li></ol>

### 분석 대상의 차이

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>기법</th><th>중심 대상</th><th>접근</th></tr></thead><tbody><tr><td>THERP</td><td>인간 행동과 인간실수확률</td><td>작업 분해와 확률 정량화</td></tr><tr><td>FTA</td><td>사고 톱사상과 그 원인</td><td>톱다운 논리 조합</td></tr><tr><td>ETA</td><td>초기 사건 뒤의 가능한 결과 경로</td><td>사건 진행 분기</td></tr><tr><td>FMEA</td><td>부품·기능의 고장 형태와 영향</td><td>고장 형태별 검토</td></tr></tbody></table></div>

### 확률 계산의 조건

<p>인간신뢰도는 사람이 오류 없이 과업을 수행할 가능성이고, 인간실수확률 HEP는 실패할 가능성임</p>

<p>단순한 성공·실패의 상보 관계를 전제하는 한 단계에서는 <strong>성공확률 = 1 − HEP</strong>임</p>

<p>여러 단계의 전체 확률은 단계 사이의 의존성과 회복 가능성을 반영해 조합함</p>

## 생략·실행·순서·시간·불필요 오류

<p>Swain의 인간실수 분류는 해야 할 작업을 빠뜨렸는지, 잘못 수행했는지, 순서·시간을 어겼는지, 불필요한 행동을 했는지로 오류를 구분함</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th><strong>유형</strong></th><th>의미</th></tr></thead><tbody><tr><td><strong>Omission error</strong></td><td>필요한 작업이나 절차를 수행하지 않음</td></tr><tr><td><strong>Commission error</strong></td><td>필요한 절차 대신 잘못된 행동을 수행함</td></tr><tr><td><strong>Sequential error</strong></td><td>필요한 작업의 순서를 잘못 수행함</td></tr><tr><td><strong>Time error</strong></td><td>작업 시점이나 타이밍이 잘못됨</td></tr><tr><td><strong>Extraneous act</strong></td><td>필요하지 않은 작업이나 절차를 추가로 수행함</td></tr></tbody></table></div>

<p>2019년 8월 시험 23번은 해야 할 단계의 생략을, 2021년 3월 시험 38번은 불필요한 작업을 수행한 경우를 물음</p>

<p>2020년 9월 시험 22번은 가스밸브를 잠그는 것을 잊은 사례를 생략 오류와 연결함</p>

<p>2020년 8월 시험 22번처럼 각 영어 용어의 설명을 비교하는 문제에서는 omission·commission·sequential·extraneous의 정의와 시간 오류를 혼동하지 않음</p>

<p>Swain의 작업 수행 오류와 Slip·Mistake·Lapse·Violation 또는 James Reason의 분류는 서로 다른 체계임</p>

<p>선택지에 인접 개념이 섞여 있으면 문제에서 요구하는 분류 기준을 먼저 확인함</p>

<p>THERP는 인간실수확률을 정량화하는 기법이고 FMEA·FTA·ETA는 다른 분석 목적을 가지므로 이 챕터의 분류와 동일시하지 않음</p>

<p><strong>확정 주의</strong>  “작업을 하지 않음”은 omission, “불필요한 작업을 함”은 extraneous act임<br>순서를 잘못 지킨 경우와 시점을 놓친 경우도 별도로 구분함</p>

<p>이 챕터는 Swain의 omission, commission, sequential, time, extraneous 오류 분류를 다룸<br>THERP 계산, FMEA·FTA·ETA, Rasmussen 등 다른 이론의 상세 설명은 범위에서 제외함</p>

## 학습용 적용 사례

<p>해야 할 확인 단계를 하지 않았으면 생략 오류이고, 확인했지만 해야 할 시점을 놓쳤다면 시간 오류에 해당함. 그 오류가 전체 작업에 미치는 영향을 추정하려면 확인 전후 단계를 따로 나누고 앞선 실패가 뒤 행동을 바꾸는지를 확인함. 단일 단계의 성공확률과 여러 단계가 모두 성공할 확률의 계산 범위도 구별함.</p>
