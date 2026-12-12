---
title: "작업 에너지 소비와 휴식시간 계산"
slug: oxygen-consumption
subject_id: 2
group: 에너지 소비
tags: [계산]
summary: "에너지 소비 문제에서는 측정량에서 열량을 구하는 계산, 작업 강도의 상대값, 휴식시간을 구하는 입력값이 다름"
questions: ["20210515_036", "20200926_040", "20190804_038", "20220424_023", "20190804_021"]
order: 2
priority: 1차
status: 완료
---

<p>에너지 소비 문제에서는 측정량에서 열량을 구하는 계산, 작업 강도의 상대값, 휴식시간을 구하는 입력값이 다름.</p>

## 산소 소비량의 열량 환산

<p><strong>산소소비량</strong>은 전신의 육체 활동에 필요한 대사 부담을 나타내는 생리학적 지표임</p>

<p>들이마신 공기의 산소량에서 내쉰 공기의 산소량을 보정하여 구함</p>

### 생리학적 부하 측정

<p>작업부하는 한 가지 지표만으로 판단하지 않고 육체활동과 정신활동에 맞는 생리학적 지표를 구분해 측정함</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>측정 대상</th><th>대표 지표</th></tr></thead><tbody><tr><td><strong>육체작업 부하</strong></td><td>맥박수, 폐활량, 산소소비량, 에너지대사율(RMR), 근전도(EMG)</td></tr><tr><td><strong>정신활동 부하</strong></td><td>부정맥점수, 점멸융합주파수, 뇌파도(EEG)</td></tr></tbody></table></div>

<p>정신작업 부하는 심박수 변동·뇌전위·동공반응처럼 중추신경계 활동과 관련된 징후를 활용함</p>

<p>산소소비량은 이 가운데 전신 육체활동의 에너지 부담을 확인하는 대표 지표임</p>

### 계산 방법

<p>2021년 5월 시험 36번은 5분 동안 배기량 90 L, 배기 중 산소 16%, 이산화탄소 4%, 흡기 공기 중 산소 21%, 질소 79%를 제시함</p>

<p>흡기와 배기의 질소량이 같다고 가정하여 흡기량을 보정함</p>

| 계산 단계 | 계산 결과 |
|---|---|
| 배기 질소량 | 90 × (1 − 0.16 − 0.04) = 72 L |
| 흡기량 | 72 ÷ 0.79 ≈ 91.14 L |
| 흡기 산소량 | 91.14 × 0.21 ≈ 19.14 L |
| 배기 산소량 | 90 × 0.16 = 14.40 L |
| 5분 산소소비량 | 19.14 − 14.40 ≈ 4.74 L |
| 분당 산소소비량 | 4.74 ÷ 5 = 0.948 L/min |

<p>따라서 1번 0.948 L/min이 정답임</p>

<p>배기량 90 L에 단순히 산소 차이 5%만 곱하면 질소 보정이 빠짐</p>

<ul><li>전신 육체 활동의 측정법으로 산소소비량 측정을 선택함</li><li>질소량을 기준으로 흡기량을 역산하는 조건을 확인함</li><li>총 산소소비량과 분당 산소소비량의 단위를 구분함</li></ul>

<ul><li>배기량과 흡기량이 같다고 가정하지 않음</li><li>산소소비량과 산소농도를 혼동하지 않음</li><li>분 단위 환산을 누락하지 않음</li></ul>

## 작업 소비량을 사용한 휴식시간

<p>Murrell 방법은 작업 시 에너지소비량과 허용 평균 에너지소비량의 차이를 이용하여 총 작업시간에 포함할 휴식시간을 산정하는 방식임</p>

<p>문항에서 제시한 성별과 산소소비량의 조건을 그대로 사용함</p>

<p><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi><mo>=</mo><mfrac><mrow><mi>T</mi><mo stretchy="false">(</mo><mi>E</mi><mo>−</mo><mi>S</mi><mo stretchy="false">)</mo></mrow><mrow><mi>E</mi><mo>−</mo><mn>1.5</mn></mrow></mfrac></mrow><annotation encoding="application/x-tex">R = \frac{T(E-S)}{E-1.5}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.6833em;"></span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:1.4133em;vertical-align:-0.4033em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.01em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.0576em;">E</span><span class="mbin mtight">−</span><span class="mord mtight">1.5</span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.485em;"><span class="pstrut" style="height:3em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord mathnormal mtight" style="margin-right:0.1389em;">T</span><span class="mopen mtight">(</span><span class="mord mathnormal mtight" style="margin-right:0.0576em;">E</span><span class="mbin mtight">−</span><span class="mord mathnormal mtight" style="margin-right:0.0576em;">S</span><span class="mclose mtight">)</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.4033em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></p>

<ul><li><strong>(R)</strong>: 휴식시간(분)</li><li><strong>(T)</strong>: 전체 작업시간(분)</li><li><strong>(E)</strong>: 작업 시 에너지 소비량</li><li><strong>(S)</strong>: 허용 평균 에너지소비량(kcal/min)</li></ul>

<p>기출문항은 8시간 근무와 산소소비량 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1.3</mn><mtext> L/min</mtext></mrow><annotation encoding="application/x-tex">1.3\ \text{L/min}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord">1.3</span><span class="mspace"> </span><span class="mord text"><span class="mord">L/min</span></span></span></span></span>을 주고 남성 작업자의 Murrell 계산 결과를 물음</p>

<p>2019년 8월 38번은 산소 1L당 약 5kcal, 남성의 허용 평균 5kcal/min, 휴식 시 소비량 1.5kcal/min을 적용함</p>

- 전체 시간: 8 × 60 = 480분
- 작업 시 소비량: 1.3 × 5 = 6.5kcal/min
- 허용 평균 소비량: 5kcal/min

$$R=\frac{480(6.5-5)}{6.5-1.5}=144\ \mathrm{min}$$

<p>따라서 3번 144분이 정답임</p>

<p>분모 (E-1.5)를 (E+1.5)로 바꾸거나 전체 작업시간을 시간 그대로 대입하지 않음<br>산소소비량(L/min)은 문제에 맞는 열량 환산 기준으로 kcal/min으로 변환한 후 식에 대입함</p>

## 상대 대사율의 분자와 분모

<p><strong>RMR(Relative Metabolic Rate)</strong>은 작업의 상대적인 에너지 대사율임</p>

<p>작업 시 대사량과 안정 시 대사량의 차이를 기초대사량으로 나눈 상대 지표로, 작업 강도를 비교하는 데 사용함</p>

$$RMR=\frac{M-M_0}{B}$$

<ul><li><strong>(M)</strong>: 작업 시 대사량</li><li><strong>(M_0)</strong>: 안정 시 대사량</li><li><strong>(B)</strong>: 기초대사량</li></ul>

<p>기출문항에서는 작업 강도를 RMR 구간으로 분류하며 중작업(보통작업)을 <span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>2</mn><mo>∼</mo><mn>4</mn></mrow><annotation encoding="application/x-tex">2\sim4</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:0.6444em;"></span><span class="mord">2</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">∼</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:0.6444em;"></span><span class="mord">4</span></span></span></span> RMR로 제시함</p>

<p>숫자 구간을 다른 작업 단계와 바꾸지 않음</p>

<p>RMR은 절대적인 산소소비량 자체가 아니라 기준 대사량에 대한 상대값임<br>작업 시 대사량 (M)만으로 RMR이라고 부르지 않음</p>

## 학습용 적용 사례

<p>같은 작업 기록에 산소소비량과 안정 시·기초 대사량이 함께 주어져도 묻는 결과에 따라 꺼내는 값이 달라짐. 산소 소비량에서 열량을 구하라는 경우에는 그 소비량과 환산 기준을 사용함. 작업 강도를 비율로 나타내라는 경우에는 작업 시와 안정 시의 차이를 기초 대사량과 비교함. 휴식시간 식의 작업 소비열량 자리에 상대 대사율의 숫자를 그대로 넣으면 단위가 달라지므로 다시 입력값을 확인함</p>
