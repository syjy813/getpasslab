---
title: "연천인율과 사망만인율 계산"
slug: annual-1000-rate
subject_id: 1
group: 재해통계 공식
tags: [계산]
summary: "재해 통계는 지표 이름, 분자에 넣는 사람의 범위, 환산 기준 인원의 세 곳을 먼저 확인함"
questions: ["20200606_004", "20180819_017", "20190427_001", "20220305_004"]
order: 3
priority: 1차
status: 완료
---

<p>재해 통계는 지표 이름, 분자에 넣는 사람의 범위, 환산 기준 인원의 세 곳을 먼저 확인함.</p>

## 재해자 수로 계산하는 연천인율

<p>연천인율은 일정 기간의 재해자 수를 평균 근로자 수로 나눈 뒤 1,000을 곱한 값임</p>

<p><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>연천인율</mtext><mo>=</mo><mfrac><mtext>연간 재해자 수</mtext><mtext>평균 근로자 수</mtext></mfrac><mo>×</mo><mn>1,000</mn></mrow><annotation encoding="application/x-tex">\text{연천인율} = \frac{\text{연간 재해자 수}}{\text{평균 근로자 수}} \times 1{,}000</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord text"><span class="mord hangul_fallback">연천인율</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:1.2173em;vertical-align:-0.345em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8723em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord hangul_fallback mtight">평균</span><span class="mord mtight"> </span><span class="mord hangul_fallback mtight">근로자</span><span class="mord mtight"> </span><span class="mord hangul_fallback mtight">수</span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord hangul_fallback mtight">연간</span><span class="mord mtight"> </span><span class="mord hangul_fallback mtight">재해자</span><span class="mord mtight"> </span><span class="mord hangul_fallback mtight">수</span></span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.345em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.8389em;vertical-align:-0.1944em;"></span><span class="mord">1</span><span class="mord"><span class="mpunct">,</span></span><span class="mord">000</span></span></span></span></p>

<p>단위는 <code>근로자 1,000명당 연간 재해자 수</code>임</p>

<p>평균 근로자 수와 연간 재해자 수가 같은 기간을 기준으로 하는지 먼저 확인함</p>

### 계산·구분 기준

<ol><li>문제에서 말하는 재해자 수 또는 연간 재해건수를 확인함</li><li>평균 근로자 수를 분모로 둠</li><li>1,000을 곱해 연천인율을 구함</li><li>반대로 연천인율이 주어지고 도수율을 묻는 경우에는 문제에서 정한 연간 근로시간 환산계수를 적용함</li></ol>

<p>재해건수와 재해자 수가 동일하게 취급되는 수록 기출에서는 1인당 연간 근로시간을 2,400시간으로 가정하여 다음과 같이 환산함</p>

- 연천인율 = 도수율 × 2.4
- 도수율 = 연천인율 ÷ 2.4

<p>1인당 연간 근로시간이 달라지면 환산계수도 달라짐</p>

<p>2020년 6월 시험 4번의 도수율 10은 연천인율 24로, 2019년 4월 시험 1번의 연천인율 45는 도수율 18.75로 계산되는 구조임</p>

<p>2018년 8월 시험 17번처럼 근로자 수와 도수율로 연간 재해건수를 묻는 문제도 같은 환산 관계를 확인함</p>

### 다른 재해율과 구분

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>지표</th><th>기준</th></tr></thead><tbody><tr><td>연천인율</td><td>근로자 1,000명당 연간 재해자 수</td></tr><tr><td>도수율</td><td>총근로시간을 기준으로 한 재해 발생 빈도</td></tr><tr><td>강도율</td><td>총근로시간을 기준으로 한 근로손실일수</td></tr><tr><td>사망만인율</td><td>근로자 10,000명당 사망자 수</td></tr></tbody></table></div>

<p>다른 지표의 공식과 계수를 이 챕터의 식에 섞지 않음</p>

<p>문제에서 평균 근로자 수인지 총근로시간인지 확인하는 것이 첫 단계임</p>

### 일반 재해율과의 관계

<p>일반 재해율은 전체 근로자 중 재해자가 차지하는 비율을 백분율(<code>%</code>)로 나타내는 지표임</p>

<p><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>재해율</mtext><mo stretchy="false">(</mo><mi mathvariant="normal">%</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mtext>재해자 수</mtext><mtext>근로자 수</mtext></mfrac><mo>×</mo><mn>100</mn></mrow><annotation encoding="application/x-tex">\text{재해율}(\%) = \frac{\text{재해자 수}}{\text{근로자 수}} \times 100</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord text"><span class="mord hangul_fallback">재해율</span></span><span class="mopen">(</span><span class="mord">%</span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:1.2173em;vertical-align:-0.345em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8723em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord hangul_fallback mtight">근로자</span><span class="mord mtight"> </span><span class="mord hangul_fallback mtight">수</span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord hangul_fallback mtight">재해자</span><span class="mord mtight"> </span><span class="mord hangul_fallback mtight">수</span></span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.345em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.6444em;"></span><span class="mord">100</span></span></span></span></p>

<p>연천인율은 근로자 1,000명당 연간 재해자 수를 나타내는 지표임</p>

<p>동일한 기간, 동일한 재해자 수, 동일한 근로자 수를 기준으로 두 지표를 계산한 경우에만 다음 관계를 사용할 수 있음</p>

<p><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>연천인율</mtext><mo>=</mo><mtext>재해율</mtext><mo>×</mo><mn>10</mn></mrow><annotation encoding="application/x-tex">\text{연천인율} = \text{재해율} \times 10</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord text"><span class="mord hangul_fallback">연천인율</span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.7667em;vertical-align:-0.0833em;"></span><span class="mord text"><span class="mord hangul_fallback">재해율</span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">×</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.6444em;"></span><span class="mord">10</span></span></span></span></p>

<p>분자·분모·기간 기준이 다르면 위 배율을 기계적으로 적용하지 않음</p>

<p>또한 문제 정의를 먼저 확인하지 않고 재해자 수와 재해건수를 같은 값으로 보지 않음</p>

<p>⚠️ <strong>함정 주의</strong>: 연천인율의 분모는 평균 근로자 수임<br>총근로시간을 직접 분모로 사용하지 않으며, 도수율·강도율·사망만인율의 기준과 혼동하지 않음</p>

<ul><li><code>1,000명당</code>과 <code>10,000명당</code>을 구분함</li><li>도수율에서 연천인율로 바꿀 때 문제에서 제시한 연간 근로시간 조건을 확인함</li><li>재해자 수와 재해건수가 문제에서 어떻게 정의되었는지 그대로 읽음</li></ul>

## 사망자 수로 계산하는 사망만인율

<p><strong>사망만인율</strong>은 산재보험 적용 근로자 1만 명을 기준으로 환산한 사망자 수임</p>

$$F=\frac{D}{N}\times10{,}000$$

<p><code>F</code>는 사망만인율, <code>D</code>는 사망자 수, <code>N</code>은 산재보험 적용 근로자 수임</p>

<p>분자는 전체 재해자 수가 아니라 사망자 수이고, 분모는 문제에서 제시한 적용 근로자 수임</p>

<ul><li>근로자 수가 1,000명이고 사망자가 1명이면 <code>1 / 1,000 × 10,000 = 10</code>임</li><li>결과의 기준 단위는 ‘근로자 1만 명당 사망자 수’임</li><li>재해 건수나 재해자 수를 분자에 넣으면 사망만인율이 아니라 다른 재해지표가 됨</li></ul>

<p>1만을 곱하는 것을 잊거나, 근로자 수를 1만 명으로 다시 나누지 않도록 함<br>문제에 사망자와 재해 건수가 함께 제시되면 사망자만 분자에 사용함</p>

## 학습용 적용 사례

<p>학습용 자료에서 연평균 근로자가 2,000명이고 사망자를 포함한 재해자가 12명, 그중 사망자가 1명이라면 연천인율은 12 ÷ 2,000 × 1,000으로 6임. 사망만인율은 1 ÷ 2,000 × 10,000으로 5임. 분모가 같은 자료라도 지표가 바뀌면 분자와 마지막 배수를 함께 바꿈.</p>
