---
title: "혼합가스 연소범위와 상대 위험도 계산"
slug: lechatelier-law
subject_id: 5
group: 폭발 범위
tags: [계산]
summary: "혼합가스의 한계를 구하는 문제와 구해진 상·하한으로 위험도를 계산하는 문제는 사용하는 값이 다름"
questions: ["20180428_100", "20210307_099", "20210515_090", "20200606_094", "20180304_089", "20220424_091", "20210814_085", "20210307_097", "20200926_091", "20180304_097", "20180428_090", "20190427_099", "20220305_083", "20220424_099", "20210515_085", "20200606_099", "20200822_098", "20180819_097", "20190303_087", "20190427_081", "20190804_099", "20220305_084"]
order: 1
priority: 출시 필수
status: 완료
---

<p>혼합가스의 한계를 구하는 문제와 구해진 상·하한으로 위험도를 계산하는 문제는 사용하는 값이 다름.</p>

## 성분별 비율에서 혼합 하한 구하기

<p>혼합가스의 폭발 하한계는 각 성분의 부피분율과 성분별 폭발 하한계를 사용하여 르샤틀리에 관계식으로 계산함</p>

<p><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>L</mi><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">i</mi><mi mathvariant="normal">x</mi></mrow></msub><mo>=</mo><mfrac><mn>100</mn><mrow><msub><mo>∑</mo><mi>i</mi></msub><msub><mi>y</mi><mi>i</mi></msub><mi mathvariant="normal">/</mi><msub><mi>L</mi><mi>i</mi></msub></mrow></mfrac></mrow><annotation encoding="application/x-tex">L_{\mathrm{mix}} = \frac{100}{\sum_i y_i/L_i}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">L</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3175em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight"><span class="mord mathrm mtight">mix</span></span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:1.4151em;vertical-align:-0.57em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8451em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mop mtight"><span class="mop op-symbol small-op mtight" style="position:relative;top:0em;">∑</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.1496em;"><span style="top:-2.1786em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="sizing reset-size3 size1 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.3214em;"><span></span></span></span></span></span></span><span class="mspace mtight" style="margin-right:0.1952em;"></span><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.0359em;">y</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3281em;"><span style="top:-2.357em;margin-left:-0.0359em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="sizing reset-size3 size1 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.143em;"><span></span></span></span></span></span></span><span class="mord mtight">/</span><span class="mord mtight"><span class="mord mathnormal mtight">L</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3281em;"><span style="top:-2.357em;margin-left:0em;margin-right:0.0714em;"><span class="pstrut" style="height:2.5em;"></span><span class="sizing reset-size3 size1 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.143em;"><span></span></span></span></span></span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mtight">100</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.57em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></p>

<p><code>yᵢ</code>는 혼합가스 성분의 vol%, <code>Lᵢ</code>는 해당 성분의 폭발 하한계 vol%임</p>

<p>모든 값의 단위를 일치시킨 뒤 계산함</p>

### 핵심 검산

<p>2018년 4월 시험 100번의 혼합비와 하한계는 다음과 같음</p>

<p>성분별 하한계의 단순 평균이나 가장 작은 하한계만 선택하지 않음</p>

<ul><li>분율과 하한계의 단위를 모두 vol%로 맞춤</li><li>각 성분의 <code>yᵢ/Lᵢ</code>를 먼저 더한 뒤 100으로 나눔</li><li>혼합가스의 하한계와 상한계를 혼동하지 않음</li><li>문제에서 제시한 성분비와 하한계를 우선 사용함</li></ul>

<ul><li><code>Σ(yᵢ/Lᵢ)</code>와 <code>Σ(yᵢ×Lᵢ)</code>를 바꾸지 않음</li><li>분모의 합을 계산한 뒤 다시 역수를 취하는 순서를 지킴</li><li>vol%와 소수 분율을 혼용하지 않음</li></ul>

## 상·하한으로 상대 위험도 계산

### 범위 폭을 하한으로 나누기

<p>연결 기출의 위험도 H는 연소범위의 상한 U와 하한 L로 계산함</p>

<p>분자는 연소 가능한 농도 구간의 폭이며, 분모는 <strong>하한 L</strong>임</p>

### 계산 예

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>연소범위<br>vol%</th><th>대입</th><th>위험도 H</th></tr><tr><td>4~75</td><td>(75 − 4) ÷ 4</td><td>17.75</td></tr><tr><td>2.2~9.5</td><td>(9.5 − 2.2) ÷ 2.2</td><td>약 3.32</td></tr><tr><td>12.5~74</td><td>(74 − 12.5) ÷ 12.5</td><td>4.92</td></tr></tbody></table></div>

<p>위험도는 범위 폭 <strong>U − L</strong>과 하한 <strong>L</strong>의 비율로 결정됨</p>

<p>H는 같은 농도 단위를 나눈 값이며 vol% 단위를 붙이지 않음</p>

## 연소범위 해석

### 연소할 수 있는 농도 구간

<p>연소범위·폭발범위는 공기 중 가연성 가스·증기의 농도가 <strong>하한 L과 상한 U 사이</strong>에 있는 구간임</p>

<ul><li>하한 아래: 연료가 부족함</li><li>상한 위: 공기가 부족하여 화염이 전파되기 어려움</li><li>범위 폭: <strong>U − L</strong>로 비교함</li></ul>

<p>가장 낮은 하한, 가장 넓은 범위, 가장 큰 위험도는 서로 다른 비교 기준임</p>

### 연결 기출의 물질과 값

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>물질·조건</th><th>기출의 판별 값</th></tr><tr><td>디에틸에테르의 연소범위</td><td>1.9~48vol%</td></tr><tr><td>가솔린의 연소범위</td><td>1.4~7.6vol%</td></tr><tr><td>벤젠의 폭발하한</td><td>연결 기출의 선택지는 1.5vol%</td></tr><tr><td>메탄·부탄·톨루엔·아세틸렌 중 가장 넓은 범위</td><td>아세틸렌</td></tr></tbody></table></div>

<p>2022년 연결 기출의 인화성 가스 정의는 <strong>하한 13% 이하 또는 상한과 하한의 차 12% 이상</strong>으로 구분함</p>

### 조건이 변할 때의 범위

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>조건 변화</th><th>판별 방향</th></tr></thead><tbody><tr><td>온도 상승</td><td>일반적으로 범위 확대</td></tr><tr><td>불활성가스 주입</td><td>범위 축소</td></tr><tr><td>산소 중</td><td>공기 중보다 범위 확대</td></tr></tbody></table></div>

<p>폭발범위는 압력의 영향도 받으며, 상한과 하한의 변화 양상은 서로 다를 수 있음</p>

<p>위험도 H와 혼합가스 한계의 계산은 각각 별도 챕터에서 적용함</p>

## 혼합물의 조성 기준 맞추기

### 조성비로 가중한 역수 계산

<p>혼합가스의 각 가연성 성분 조성비를 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>y</mi><mi>i</mi></msub></mrow><annotation encoding="application/x-tex">y_i</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.625em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">y</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span>, 성분별 폭발하한을 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>L</mi><mi>i</mi></msub></mrow><annotation encoding="application/x-tex">L_i</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">L</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span>라고 하면 Le Chatelier 식을 적용함</p>

<p><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>y</mi><mi>i</mi></msub></mrow><annotation encoding="application/x-tex">y_i</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.625em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.0359em;">y</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:-0.0359em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span>는 가연성 성분끼리의 비율을 합계 <strong>1</strong>로 맞춘 값임</p>

<p>백분율 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>p</mi><mi>i</mi></msub></mrow><annotation encoding="application/x-tex">p_i</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.625em;vertical-align:-0.1944em;"></span><span class="mord"><span class="mord mathnormal">p</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span>를 합계 100으로 사용한다면 다음 식으로 계산함</p>

<p>혼합가스의 상한은 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>L</mi><mi>i</mi></msub></mrow><annotation encoding="application/x-tex">L_i</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal">L</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:0em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span> 대신 각 성분의 상한 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mi>i</mi></msub></mrow><annotation encoding="application/x-tex">U_i</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.8333em;vertical-align:-0.15em;"></span><span class="mord"><span class="mord mathnormal" style="margin-right:0.109em;">U</span><span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.3117em;"><span style="top:-2.55em;margin-left:-0.109em;margin-right:0.05em;"><span class="pstrut" style="height:2.7em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mathnormal mtight">i</span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.15em;"><span></span></span></span></span></span></span></span></span></span>를 넣어 같은 방식으로 계산함</p>

### 프로판·메탄 3:1 예

<p>체적비가 3:1이면 조성비는 0.75·0.25임</p>

<p>하한이 2.5vol%·5.0vol%이면 다음과 같음</p>

<p>계산 결과는 약 <strong>2.9vol%</strong>임</p>

<p>디에틸에테르·에틸알코올이 3:1이고 하한이 1.9·4.3vol%이면 같은 식의 결과는 약 <strong>2.2vol%</strong>임</p>

### 공기가 포함된 혼합물

<p>메탄 1vol%·헥산 2vol%·에틸렌 2vol%·공기 95vol%라면 가연성 성분의 합은 5vol%임</p>

<p>공기를 분모의 성분으로 넣지 않고 가연성 성분 비율을 <strong>1/5·2/5·2/5</strong>로 다시 맞춤</p>

<ul><li>메탄: 0.2 ÷ 5.0 = 0.04</li><li>헥산: 0.4 ÷ 1.1 ≈ 0.3636</li><li>에틸렌: 0.4 ÷ 2.7 ≈ 0.1481</li></ul>

<p>합계 약 0.5518의 역수를 취함</p>

<p>계산 결과는 약 <strong>1.8vol%</strong>임</p>

<p>헥산 1·메탄 2·에틸렌 2vol%이면 비율도 바뀌므로 결과는 약 <strong>2.44vol%</strong>임</p>

### 혼합물끼리 비교하는 순서

<ol><li>각 성분의 조성과 하한을 확인함</li><li>조성비의 합계를 1 또는 100으로 맞춤</li><li>조성비를 성분별 하한으로 나누어 합함</li><li>역수를 취하여 혼합가스 하한을 구함</li></ol>

<p>혼합가스의 하한과 상한은 성분별 한계값과 조성비를 사용해 각각 계산함</p>

## 학습용 적용 사례

<p>문항에 성분별 비율과 하한이 나와 있다면 혼합가스 하한을 먼저 계산함. 계산한 하한만으로는 상한을 포함하는 위험도까지 결정할 수 없으므로 상한이 따로 주어지는지 확인함. 비율의 합이 어떤 기준으로 표현되어 있는지와, 하한과 상한을 같은 기준에서 비교 중인지도 함께 확인함.</p>
