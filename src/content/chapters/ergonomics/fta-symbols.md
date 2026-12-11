---
title: "FTA 사상기호와 게이트의 판독"
slug: fta-symbols
subject_id: 2
order: 1
priority: 출시 필수
status: 완료
group: FTA·시스템 분석
tags: [개념]
summary: "FTA 그림에서 위쪽에 놓인 사건과 그 사건을 성립시키는 입력 조건을 별개로 판독함"
questions: ["20220424_030", "20210814_033", "20210515_032", "20180304_036", "20210515_039", "20190303_023", "20180428_029", "20220305_037", "20180819_038", "20190804_036", "20200926_021", "20190427_037", "20200606_036"]
related: ["fta-procedure"]
---

<p>FTA 그림에서 위쪽에 놓인 사건과 그 사건을 성립시키는 입력 조건을 별개로 판독함.</p>

## 사상과 논리기호의 역할

### 사상과 게이트의 역할

<p>FTA는 사고인 톱사상에서 원인을 거슬러 찾는 분석임</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>구분</th><th>나타내는 내용</th></tr></thead><tbody><tr><td>사상기호</td><td>고장·결함, 기본 원인, 통상 상태, 전개를 생략한 사건</td></tr><tr><td>게이트 기호</td><td>입력사상과 출력사상 사이의 논리 관계</td></tr></tbody></table></div>

<p>사상의 모양과 의미는 <strong>FTA 사상기호</strong>, 입력·출력 조건은 <strong>FTA 게이트 기호</strong>에서 각각 확인함</p>

### FTA에 쓰는 불대수 기본정리

<p><code>+</code>는 OR, <code>·</code>는 AND, 프라임 기호 <code>'</code>는 NOT을 뜻함</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>법칙</th><th>OR 형태</th><th>AND 형태</th></tr><tr><td>항등</td><td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mo>+</mo><mn>0</mn><mo>=</mo><mi>A</mi></mrow><annotation encoding="application/x-tex">A+0=A</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.7667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.6444em;"></span><span class="mord">0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span></span></span></span></td><td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mo>⋅</mo><mn>1</mn><mo>=</mo><mi>A</mi></mrow><annotation encoding="application/x-tex">A\cdot1=A</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⋅</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.6444em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span></span></span></span></td></tr><tr><td>지배</td><td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mo>+</mo><mn>1</mn><mo>=</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">A+1=1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.7667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.6444em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span></td><td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mo>⋅</mo><mn>0</mn><mo>=</mo><mn>0</mn></mrow><annotation encoding="application/x-tex">A\cdot0=0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⋅</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.6444em;"></span><span class="mord">0</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.6444em;"></span><span class="mord">0</span></span></span></span></td></tr><tr><td>멱등</td><td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mo>+</mo><mi>A</mi><mo>=</mo><mi>A</mi></mrow><annotation encoding="application/x-tex">A+A=A</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.7667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span></span></span></span></td><td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mo>⋅</mo><mi>A</mi><mo>=</mo><mi>A</mi></mrow><annotation encoding="application/x-tex">A\cdot A=A</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⋅</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span></span></span></span></td></tr><tr><td>보수</td><td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mo>+</mo><msup><mi>A</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup><mo>=</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">A+A'=1</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.7667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.7519em;"></span><span class="mord"><span class="mord mathnormal">A</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7519em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.6444em;"></span><span class="mord">1</span></span></span></span></td><td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mo>⋅</mo><msup><mi>A</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup><mo>=</mo><mn>0</mn></mrow><annotation encoding="application/x-tex">A\cdot A'=0</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⋅</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.7519em;"></span><span class="mord"><span class="mord mathnormal">A</span><span class="msupsub"><span class="vlist-t"><span class="vlist-r"><span class="vlist" style="height:0.7519em;"><span style="top:-3.063em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">′</span></span></span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.6444em;"></span><span class="mord">0</span></span></span></span></td></tr><tr><td>교환</td><td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mo>+</mo><mi>B</mi><mo>=</mo><mi>B</mi><mo>+</mo><mi>A</mi></mrow><annotation encoding="application/x-tex">A+B=B+A</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.7667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.7667em;vertical-align:-0.0833em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span></span></span></span></td><td><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mo>⋅</mo><mi>B</mi><mo>=</mo><mi>B</mi><mo>⋅</mo><mi>A</mi></mrow><annotation encoding="application/x-tex">A\cdot B=B\cdot A</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⋅</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.0502em;">B</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">⋅</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal">A</span></span></span></span></td></tr></tbody></table></div>

<p>분배법칙과 드모르간 법칙은 다음과 같음</p>

<p>시험에서 자주 줄여 쓰는 흡수·정리식은 <code>A+A·B=A</code>, <code>A·(A+B)=A</code>, <code>A+A'·B=A+B</code>임</p>

<p>게이트를 식으로 바꾼 뒤 같은 사상이 반복되면 이 법칙으로 단순화함</p>

## 기본·중간 사상 도형

### 모양과 사상의 의미

<p>사상기호는 <strong>어떤 사건이나 상태를 나타내는지</strong>를 구분하는 기호임</p>

<figure class="chapter-figure">
  <a class="chapter-figure-zoom-target" href="/images/chapters/fta-symbols/fta-event-symbols.svg" target="_blank" rel="noopener" aria-label="FTA 사상기호 그림 크게 보기">
    <img src="/images/chapters/fta-symbols/fta-event-symbols.svg" alt="사각형 결함사상, 원 기본사상, 집 모양 통상사상, 마름모 생략사상을 비교한 그림" width="360" height="340" loading="lazy" decoding="async" />
  </a>
  <figcaption>사각형·원·집 모양·마름모를 사상의 의미와 연결함 <a class="chapter-figure-zoom-link" href="/images/chapters/fta-symbols/fta-event-symbols.svg" target="_blank" rel="noopener">크게 보기</a></figcaption>
</figure>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>모양</th><th>사상</th><th>의미</th></tr></thead><tbody><tr><td>사각형</td><td>결함사상</td><td>고장·결함을 나타내며, 해석 대상인 톱사상이나 중간사상을 표시</td></tr><tr><td>원</td><td>기본사상</td><td>고장 원인이 기본 수준까지 분석되어 더 전개할 필요가 없는 사상</td></tr><tr><td>집 모양</td><td>통상사상</td><td>통상의 작업이나 기계 상태에서 일어날 것으로 기대되는 사상</td></tr><tr><td>마름모</td><td>생략사상<br>미전개사상</td><td>자료 부족 등의 이유로 더 이상 전개하지 않거나 전개를 생략한 사상</td></tr></tbody></table></div>

### 기본사상과 생략사상 구별

<p>두 사상 모두 더 전개하지 않지만 <strong>분석을 멈추는 이유</strong>가 다름</p>

<ul><li><strong>기본사상</strong>: 고장 원인을 기본 수준까지 분석했으므로 추가 분석이 필요 없음</li><li><strong>생략사상</strong>: 자료가 불충분해 결론을 내릴 수 없는 등의 이유로 추가 전개를 생략함</li></ul>

<p><strong>정상(頂上, Top)사상</strong>은 분석의 출발점인 톱사상을 뜻함</p>

<p>정상 운전 중 일어날 것으로 기대되는 <strong>통상사상</strong>과 구분함</p>

## 게이트가 정하는 출력 조건

### 입력과 출력의 관계

<p>게이트 기호는 <strong>입력사상이 어떤 조건으로 출력사상과 연결되는지</strong>를 나타냄</p>

<figure class="chapter-figure">
  <a class="chapter-figure-zoom-target" href="/images/chapters/fta-symbols/fta-logic-gates.svg" target="_blank" rel="noopener" aria-label="FTA AND·OR·억제 게이트 그림 크게 보기">
    <img src="/images/chapters/fta-symbols/fta-logic-gates.svg" alt="두 입력을 연결한 AND와 OR, 한 입력과 옆 조건 P를 가진 육각형 억제 게이트를 비교한 그림" width="360" height="400" loading="lazy" decoding="async" />
  </a>
  <figcaption>AND·OR의 입력 관계와 억제 게이트 옆 조건 P를 비교함 <a class="chapter-figure-zoom-link" href="/images/chapters/fta-symbols/fta-logic-gates.svg" target="_blank" rel="noopener">크게 보기</a></figcaption>
</figure>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>게이트</th><th>출력이 생기는 조건</th></tr><tr><td>AND</td><td>모든 입력이 함께 발생</td></tr><tr><td>OR</td><td>입력 중 하나 이상 발생</td></tr><tr><td>부정(NOT)</td><td>입력과 반대되는 현상이 출력</td></tr><tr><td>억제(Inhibit)</td><td>입력사상과 옆에 표시한 조건사상 P가 함께 성립</td></tr></tbody></table></div>

<p>입력 B₁ 또는 B₂ 중 어느 하나가 발생해 출력 A가 생기는 관계는 <strong>OR</strong>, 두 입력이 모두 필요하면 <strong>AND</strong>임</p>

<p>억제 게이트는 <strong>육각형과 옆 조건 P</strong>를 함께 확인함</p>

<p>입력과 반대되는 현상을 출력하는 <strong>부정 게이트</strong>와 구분함</p>

### 조건이 추가된 게이트

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>게이트</th><th>추가 조건</th></tr></thead><tbody><tr><td>우선적 AND</td><td>모든 입력이 정해진 순서로 발생</td></tr><tr><td>조합 AND</td><td>n개 입력 중 지정된 k개가 발생</td></tr><tr><td>배타적 OR</td><td>입력 중 정확히 하나만 발생</td></tr></tbody></table></div>

<p><strong>3개 입력 중 2개가 발생할 때 출력</strong>이 생기는 조건은 조합 AND임</p>

<p>입력이 발생하는 <strong>순서</strong>를 제한하는 우선적 AND나, <strong>동시 발생 시 출력이 생기지 않는</strong> 배타적 OR과 구분함</p>

## 두 입력이 동시에 성립할 때

<p>배타적 OR(Exclusive OR) 게이트 — 입력 사상 중 <strong>정확히 1개만</strong> 발생했을 때 출력이 생기는 수정게이트<br>OR 게이트이지만 2개 또는 그 이상의 입력이 동시에 존재하면 출력이 생기지 않음</p>

<p>수정게이트 3형제 비교</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>게이트</th><th>출력 조건</th></tr></thead><tbody><tr><td>배타적 OR</td><td>입력 중 어느 하나만 발생 (동시 발생 시 출력 없음)</td></tr><tr><td>우선적 AND</td><td>입력이 정해진 순서대로 발생할 때만</td></tr><tr><td>조합 AND</td><td>n개 입력 중 k개가 발생할 때 (예: 3개 중 2개)</td></tr></tbody></table></div>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>용어</th><th>표기</th><th>주의점</th></tr></thead><tbody><tr><td>수정게이트</td><td>육각형 기호 + 조건 명기</td><td>기본 게이트에 조건 부가</td></tr><tr><td>배타 조건</td><td>”동시 발생 없음”</td><td>게이트 옆에 조건 기재</td></tr><tr><td>XOR</td><td>논리학 표기</td><td>두 입력 중 하나만 참</td></tr></tbody></table></div>

<p>⚠️ <strong>함정 주의</strong>: 일반 OR(하나 이상이면 출력)과의 차이가 유일한 채점 포인트 — “2개 이상 동시에 존재할 때 출력이 생기지 않는” 문구가 보이면 배타적 OR<br>조합 AND(3개 중 2개)와의 교차 배치도 출제 이력</p>

## 학습용 적용 사례

<p>문제의 두 입력 가운데 하나만 성립해도 출력이 나면 일반 OR 후보임. 입력이 둘 다 성립한 경우에 출력이 사라져야 한다면 배타적 OR을 읽음. 도형이 입력의 원인인지 확인하기 위한 표시라면 사상기호를 보며, 도형에 연결된 여러 입력의 성립 조건을 묻는 경우에는 게이트를 확인함.</p>
