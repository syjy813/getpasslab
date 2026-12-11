---
title: "FTA 작성과 최소 컷셋·패스셋 판별"
slug: fta-procedure
subject_id: 2
order: 2
priority: 출시 필수
status: 완료
group: FTA·시스템 분석
tags: [절차]
summary: "FTA는 톱사상에서 가능한 원인을 아래로 추적한 뒤, 어떤 조합이 사고를 일으키거나 막는지 구하는 분석임"
questions: ["20200606_040", "20190303_039", "20210814_025", "20220424_039", "20190804_031", "20180428_022", "20190427_026", "20220424_028", "20210814_028", "20190804_033", "20180304_031", "20210307_022", "20200606_034", "20200822_037", "20200926_030", "20180819_031", "20190303_024", "20220305_030", "20190427_030", "20200926_028"]
related: ["fta-symbols", "system-analysis-techniques"]
examComment: 재해사례 연구순서 나열형, FTA 특징(연역적·정량적·톱다운) 소거형, 기대효과 소거형이 확인됨
---

<p>FTA는 톱사상에서 가능한 원인을 아래로 추적한 뒤, 어떤 조합이 사고를 일으키거나 막는지 구하는 분석임.</p>

## 톱사상 선정과 분석 순서

<p>FTA(Fault Tree Analysis, 결함수분석) — 정상사상(톱사상)에서 출발해 원인을 논리 게이트로 전개하는 연역적(top-down)·정량적 분석 기법</p>

<p>FTA에 의한 재해사례 연구 순서 4단계</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>단계</th><th>내용</th></tr></thead><tbody><tr><td><strong>1</strong></td><td><strong>정상(톱)사상의 선정</strong></td></tr><tr><td><strong>2</strong></td><td><strong>각 사상마다 재해원인 및 요인 규명</strong></td></tr></tbody></table></div>

<p>FTA의 특징 — 연역적 분석, 정량적 평가 가능(발생확률 계산), 논리기호 사용으로 해석 명확, 컴퓨터 처리 가능, 단기간 훈련으로 사용 가능<br>한계 — 톱사상 선정에 따라 결과가 좌우, 복잡한 시스템은 FT 규모 급증</p>

<p>FTA의 대표 기대효과는 <strong>시스템 결함 진단</strong>, <strong>사고원인 규명의 간편화</strong>, <strong>사고원인 분석의 정량화</strong>로 묶어 판별함</p>

<p>수록 기출에서는 <code>시간에 따른 원인 분석</code>을 FTA의 대표 기대효과와 거리가 먼 항목으로 출제함</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>용어</th><th>의미</th><th>주의점</th></tr></thead><tbody><tr><td><strong>정상사상(Top event)</strong></td><td>분석 대상 재해·고장</td><td>트리의 출발점(최상단)</td></tr><tr><td><strong>연역적</strong></td><td>결과 → 원인 방향 전개</td><td>귀납(FMEA)과 반대</td></tr><tr><td><strong>정량 평가</strong></td><td>기본사상 확률로 톱사상 확률 계산</td><td>컷셋 챕터와 연결</td></tr></tbody></table></div>

<ul><li>FTA를 귀납적 분석으로 분류하지 않음</li><li>원인을 규명하기 전에 FT도를 먼저 작성하는 순서로 바꾸지 않음</li><li>정상사상을 기본 원인이나 트리의 최하단 사상으로 해석하지 않음</li></ul>

<p>⚠️ <strong>함정 주의</strong>: <code>연역적·톱다운</code>과 <code>원인 규명 후 FT도 작성</code> 두 축을 함께 확인함</p>

## 최소 컷셋과 최소 패스셋

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>용어</th><th>정의</th><th>의미</th></tr></thead><tbody><tr><td>컷셋(Cut set)</td><td>그 안의 기본사상이 모두 발생하면 정상사상이 발생하는 기본사상의 집합</td><td>시스템을 “죽이는” 조합</td></tr><tr><td>미니멀 컷셋</td><td>컷셋 중 불필요한 사상을 제거한 최소한의 집합</td><td>시스템의 <strong>위험성</strong> 지표</td></tr><tr><td>패스셋(Path set)</td><td>그 안의 기본사상이 모두 발생하지 않으면 정상사상이 발생하지 않는 집합</td><td>시스템 기능을 살리는 최소 요인의 집합</td></tr><tr><td>미니멀 패스셋</td><td>패스셋 중 최소한의 집합</td><td>시스템의 <strong>신뢰성</strong> 지표</td></tr></tbody></table></div>

<p>Fussell 알고리즘 — 톱사상부터 AND는 가로(같은 행에 병기), OR은 세로(행 분리)로 전개해 행렬을 만들고, 중복·포함 행을 제거하면 미니멀 컷셋</p>

<figure class="chapter-figure chapter-figure-wide">
  <img
    src="/images/chapters/cutset-pathset/cutset-pathset.svg"
    alt="톱사상 T를 AND와 OR 게이트로 전개하여 미니멀 컷셋 AB와 AC를 구하는 과정"
    width="1000"
    height="620"
    loading="lazy"
    decoding="async"
  />
  <figcaption>GetPassLab 자체 제작 · AND·OR 전개 규칙을 설명하기 위한 예시 FT도</figcaption>
</figure>

<p>정상사상 발생확률 — 미니멀 컷셋이 {q₁q₂}, {q₁q₃}일 때</p>

<p><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>T</mi><mo>=</mo><mn>1</mn><mo>−</mo><mo stretchy="false">(</mo><mn>1</mn><mo>−</mo><msub><mi>q</mi><mn>1</mn></msub><msub><mi>q</mi><mn>2</mn></msub><mo stretchy="false">)</mo><mo stretchy="false">(</mo><mn>1</mn><mo>−</mo><msub><mi>q</mi><mn>1</mn></msub><msub><mi>q</mi><mn>3</mn></msub><mo stretchy="false">)</mo><mo>=</mo><msub><mi>q</mi><mn>1</mn></msub><msub><mi>q</mi><mn>2</mn></msub><mo>+</mo><msub><mi>q</mi><mn>1</mn></msub><msub><mi>q</mi><mn>3</mn></msub><mo>−</mo><msub><mi>q</mi><mn>1</mn></msub><msub><mi>q</mi><mn>2</mn></msub><msub><mi>q</mi><mn>3</mn></msub></mrow><annotation encoding="application/x-tex">T = 1 - (1 - q_1 q_2)(1 - q_1 q_3) = q_1 q_2 + q_1 q_3 - q_1 q_2 q_3</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.1389em;">T</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.7278em;vertical-align:-0.0833em;"></span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mopen">(</span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose">)</span><span class="mopen">(</span><span class="mord">1</span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mclose">)</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.7778em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">+</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.7778em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2222em;"></span><span class="mbin">−</span><span class="mspace" style="margin-right:0.2222em;"></span></span><span class="base"><span class="strut" style="height:0.625em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight">1</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight">2</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">q</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3011em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight">3</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span></p>

### 기호·단위

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>용어</th><th>연산</th><th>주의점</th></tr></thead><tbody><tr><td>AND 게이트</td><td>사상을 곱(한 행에 나열)</td><td>확률은 곱셈</td></tr><tr><td>OR 게이트</td><td>행을 분리</td><td>확률은 1−Π(1−q)</td></tr><tr><td>포함 제거</td><td>{A}가 있으면 {A,B} 제거</td><td>미니멀화의 핵심</td></tr></tbody></table></div>

<p>⚠️ <strong>함정 주의</strong>: 컷셋과 패스셋의 정의 교차가 표준 함정 — “기능을 살리는 최소 요인의 집합”은 미니멀 패스셋<br>미니멀 컷셋이 많을수록 위험(재해 경로가 많음), 미니멀 패스셋이 많을수록 신뢰(생존 경로가 많음)</p>

## 학습용 적용 사례

<p>연습용 트리에서 사고가 A의 고장과 B 또는 C의 고장이 함께 발생할 때 일어난다고 가정함. A만 고장 나거나 B와 C만 고장 나면 톱사상은 일어나지 않음. 따라서 최소 컷셋은 A·B와 A·C 두 개임. 반대로 A가 정상이거나 B와 C가 모두 정상이면 사고 경로가 끊김. 앞의 목록은 사고가 일어나는 고장 조합이고, 뒤의 목록은 정상으로 남아 있어야 하는 조합임</p>
