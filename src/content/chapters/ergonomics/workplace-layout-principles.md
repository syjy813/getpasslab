---
title: "작업장과 조작장치의 위치·방향·민감도"
slug: workplace-layout-principles
subject_id: 2
order: 4
priority: 출시 필수
status: 완료
group: 시스템 설계
tags: [개념]
summary: "조작부 문제에서는 스위치가 놓이는 위치, 움직임의 기대 방향, 입력과 출력의 크기 관계를 구분함"
questions: ["20220305_034", "20210307_023", "20180304_026", "20180428_035", "20180819_022", "20180304_032", "20180428_028", "20190804_028", "20200822_038", "20220305_039", "20220424_036", "20190804_032"]
related: ["ecrs-principle", "man-machine-system-design"]
examComment: 4원칙에 없는 항목 소거형과 원칙별 역할(위치 vs 배치) 구분형이 반복
---

<p>조작부 문제에서는 스위치가 놓이는 위치, 움직임의 기대 방향, 입력과 출력의 크기 관계를 구분함.</p>

## 설비의 위치와 작업 순서

<p>작업장 구성요소(부품) 배치의 4원칙</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>원칙</th><th>내용</th><th>역할</th></tr></thead><tbody><tr><td><strong>중요성의 원칙</strong></td><td>목표 달성에 중요한 것일수록 좋은 위치에</td><td>위치 결정</td></tr><tr><td><strong>사용빈도의 원칙</strong></td><td>자주 쓰는 것일수록 가까운 위치에</td><td>위치 결정</td></tr><tr><td><strong>기능별 배치의 원칙</strong></td><td>기능적으로 관련된 부품끼리 모아서 배치</td><td>배치(그룹) 결정</td></tr><tr><td><strong>사용순서의 원칙</strong></td><td>사용 순서에 따라 순차적으로 배치</td><td>배치(순서) 결정</td></tr></tbody></table></div>

<p>작업장 배치 유의사항 — 작업 흐름에 따른 배치, 공구·재료는 정위치, 충분한 작업공간(포락면) 확보, 안전 통로 확보</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>용어</th><th>의미</th><th>주의점</th></tr></thead><tbody><tr><td><strong>포락면</strong></td><td>작업 중 신체가 그리는 3차원 공간</td><td>앉은 작업자의 정상·최대 작업역</td></tr><tr><td><strong>정상 작업역</strong></td><td>전완만 뻗어 닿는 범위 (약 34~45cm)</td><td>자주 쓰는 것 배치</td></tr><tr><td><strong>최대 작업역</strong></td><td>팔 전체를 뻗어 닿는 범위 (약 55~65cm)</td><td>가끔 쓰는 것 한계</td></tr></tbody></table></div>

<ul><li><code>신뢰성의 원칙</code>이나 <code>경제성의 원칙</code>을 네 가지 기본 원칙에 포함하지 않음</li><li>중요성·사용빈도를 그룹이나 순서 결정 원칙으로 바꾸어 읽지 않음</li><li>정상 작업역과 최대 작업역의 도달 범위와 배치 대상을 서로 바꾸지 않음</li></ul>

<p>⚠️ <strong>함정 주의</strong>: 원칙의 이름뿐 아니라 <strong>위치 결정인지 배치 결정인지</strong>를 함께 대조함</p>

## 조작과 표시의 기대 방향

<p><strong>양립성(compatibility)</strong>은 사용자가 기대하는 자극과 조작 반응의 관계가 실제 반응과 일치하는 정도임</p>

<p>기대와 실제의 불일치가 작을수록 학습과 반응에 필요한 부담이 줄어듦</p>

<ul><li>개념 양립성은 표시나 기호가 사용자의 의미 해석과 맞는지 봄</li><li>운동 양립성은 조작 방향과 결과 움직임의 방향이 기대와 맞는지 봄</li><li>공간 양립성은 표시장치와 조작장치의 위치 관계가 대응하는지 봄</li><li>양식 양립성은 자극을 제시하는 감각 양식과 응답 방식이 자연스럽게 대응하는지 봄<br>청각적 자극에 음성으로 응답하는 조합이 대표 기출 예시임</li><li>양립성이 높으면 코딩과 반응에 필요한 시간이 짧아지는 방향으로 이해함</li></ul>

<p>양립성이 높을수록 반응 시간이 길어진다는 서술은 방향을 뒤집은 것임<br>양립성은 단순한 장치의 물리적 크기가 아니라 인간의 기대와 자극·반응 관계를 다룸<br>수록 기출의 기본 분류는 개념·운동·공간·양식이며 형태·감성 양립성을 섞은 선지는 오답으로 구분함</p>

## 입력 이동량과 출력 반응량

<p>C/R비(통제표시비) — 조종장치(Control) 이동량과 표시장치(Response·Display) 반응량의 비</p>

<p><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>C</mi><mi mathvariant="normal">/</mi><mi>R</mi><mo>=</mo><mfrac><mtext>조종장치의 이동 거리</mtext><mtext>표시장치의 반응(이동) 거리</mtext></mfrac></mrow><annotation encoding="application/x-tex">C/R = \frac{\text{조종장치의 이동 거리}}{\text{표시장치의 반응(이동) 거리}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0715em;">C</span><span class="mord">/</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:1.3923em;vertical-align:-0.52em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:0.8723em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord hangul_fallback mtight">표시장치의</span><span class="mord mtight"> </span><span class="mord hangul_fallback mtight">반응</span><span class="mord mtight">(</span><span class="mord hangul_fallback mtight">이동</span><span class="mord mtight">) </span><span class="mord hangul_fallback mtight">거리</span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.394em;"><span class="pstrut" style="height:3em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord hangul_fallback mtight">조종장치의</span><span class="mord mtight"> </span><span class="mord hangul_fallback mtight">이동</span><span class="mord mtight"> </span><span class="mord hangul_fallback mtight">거리</span></span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.52em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></p>

<p>회전식(노브) 조종장치 — 각도 a(도), 레버 길이 L일 때</p>

<p><span class="katex"><span class="katex-mathml"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>C</mi><mi mathvariant="normal">/</mi><mi>R</mi><mo>=</mo><mfrac><mrow><mo stretchy="false">(</mo><mi>a</mi><mi mathvariant="normal">/</mi><mn>360</mn><mo stretchy="false">)</mo><mo>×</mo><mn>2</mn><mi>π</mi><mi>L</mi></mrow><mtext>표시장치의 이동 거리</mtext></mfrac></mrow><annotation encoding="application/x-tex">C/R = \frac{(a/360) \times 2\pi L}{\text{표시장치의 이동 거리}}</annotation></semantics></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="strut" style="height:1em;vertical-align:-0.25em;"></span><span class="mord mathnormal" style="margin-right:0.0715em;">C</span><span class="mord">/</span><span class="mord mathnormal" style="margin-right:0.0077em;">R</span><span class="mspace" style="margin-right:0.2778em;"></span><span class="mrel">=</span><span class="mspace" style="margin-right:0.2778em;"></span></span><span class="base"><span class="strut" style="height:1.355em;vertical-align:-0.345em;"></span><span class="mord"><span class="mopen nulldelimiter"></span><span class="mfrac"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist" style="height:1.01em;"><span style="top:-2.655em;"><span class="pstrut" style="height:3em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mord text mtight"><span class="mord hangul_fallback mtight">표시장치의</span><span class="mord mtight"> </span><span class="mord hangul_fallback mtight">이동</span><span class="mord mtight"> </span><span class="mord hangul_fallback mtight">거리</span></span></span></span></span><span style="top:-3.23em;"><span class="pstrut" style="height:3em;"></span><span class="frac-line" style="border-bottom-width:0.04em;"></span></span><span style="top:-3.485em;"><span class="pstrut" style="height:3em;"></span><span class="sizing reset-size6 size3 mtight"><span class="mord mtight"><span class="mopen mtight">(</span><span class="mord mathnormal mtight">a</span><span class="mord mtight">/360</span><span class="mclose mtight">)</span><span class="mbin mtight">×</span><span class="mord mtight">2</span><span class="mord mathnormal mtight" style="margin-right:0.0359em;">π</span><span class="mord mathnormal mtight">L</span></span></span></span></span><span class="vlist-s">​</span></span><span class="vlist-r"><span class="vlist" style="height:0.345em;"><span></span></span></span></span></span><span class="mclose nulldelimiter"></span></span></span></span></span></p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>C/R비</th><th>특성</th></tr></thead><tbody><tr><td>작다 (민감)</td><td>조금만 움직여도 크게 반응 — 이동시간 짧음, 미세 조정 어려움</td></tr><tr><td>크다 (둔감)</td><td>많이 움직여야 반응 — 미세 조정 유리, 이동시간 김</td></tr></tbody></table></div>

<p>최적 C/R비는 이동시간과 미세 조정시간의 합이 최소가 되는 지점에서 결정함<br>두 시간 곡선이 만나는 위치와 합계의 최솟값은 반드시 일치하지 않음</p>

### 기호·단위

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>기호</th><th>명칭</th><th>단위</th><th>주의점</th></tr></thead><tbody><tr><td>C</td><td>조종장치 이동량</td><td>cm 등</td><td>분자</td></tr><tr><td>R</td><td>표시장치 반응량</td><td>cm 등</td><td>분모</td></tr><tr><td>a</td><td>노브 회전각</td><td>도(°)</td><td>(a/360)×2πL로 호 길이 환산</td></tr><tr><td>L</td><td>레버(반경) 길이</td><td>cm</td><td>회전식 전용</td></tr></tbody></table></div>

<p>⚠️ <strong>함정 주의</strong>: “C/R비가 클수록 민감하다”로 뒤집은 서술이 대표 오답 — 분자가 조종장치라서 값이 <strong>작을수록</strong> 민감<br>최적값은 “민감할수록 좋다”가 아니라 이동·조정시간의 절충이라는 점도 출제 포인트</p>

## 학습용 적용 사례

<p>자주 사용하는 손잡이를 가까이 놓으면 위치 배치의 문제임. 손잡이를 돌린 방향과 표시가 움직이는 방향이 기대와 일치하는지는 양립성으로 봄. 같은 출력 변위를 얻는 데 손잡이를 얼마나 움직여야 하는지를 숫자로 비교한다면 배치나 방향보다 C/R비의 분자·분모를 먼저 확인함.</p>
