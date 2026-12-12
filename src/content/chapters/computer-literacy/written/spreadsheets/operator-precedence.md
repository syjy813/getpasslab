---
title: "Excel 수식의 참조·함수 인수·계산 순서"
slug: "operator-precedence"
cert_id: "computer-literacy"
exam: "written"
subject_id: 2
group: "수식과 함수"
tags: ["계산"]
summary: "수식은 이름이 가리키는 범위, 함수에 넣는 인수, 가장 안쪽의 계산부터 순서대로 확인함"
questions: ["20151017_031", "20150307_037"]
supportingQuestions: []
related: []
order: 1
priority: "1차"
status: "완료"
---

<p>수식은 이름이 가리키는 범위, 함수에 넣는 인수, 가장 안쪽의 계산부터 순서대로 확인함.</p>

## 괄호와 연산자 우선순위

<p>괄호로 묶인 부분을 먼저 처리한 뒤 아래 순서 적용</p>

<ol><li>음수 부호 <code>-</code> → 백분율 <code>%</code> → 거듭제곱 <code>^</code></li><li>곱셈·나눗셈 <code>*</code> · <code>/</code> → 덧셈·뺄셈 <code>+</code> · <code>-</code></li><li>텍스트 결합 <code>&amp;</code> → 비교 <code>=</code> · <code>&lt;&gt;</code> · <code>&lt;</code> · <code>&gt;</code> · <code>&lt;=</code> · <code>&gt;=</code></li></ol>

<p>맨 앞 <code>=</code>는 수식 입력 표시, 수식 안의 <code>=</code>는 값 비교<br>
함수 괄호 안의 쉼표는 인수 구분자로도 사용</p>

### 계산 예시

<p>학습용 수식의 중간값을 차례로 대입</p>

<ul><li><code>=8+3*4</code> → <code>8+12</code> → <strong>20</strong></li><li><code>=(8+3)*4</code> → <code>11*4</code> → <strong>44</strong></li><li><code>=18/3*2</code> → <code>6*2</code> → <strong>12</strong> — 같은 순위는 왼쪽부터</li><li><code>=200*10%</code> → <code>200*0.1</code> → <strong>20</strong></li><li><code>="합계 "&amp;2+3</code> → <code>"합계 "&amp;5</code> → <strong>합계 5</strong></li><li><code>=2+3=5</code> → <code>5=5</code> → <strong>TRUE</strong> — 비교 결과는 TRUE·FALSE</li></ul>

### 음수 부호와 뺄셈

<p>Excel에서는 <strong>음수 부호가 거듭제곱보다 우선</strong></p>

<ul><li><code>=-2^2</code> → <code>(-2)^2</code> → <strong>4</strong></li><li><code>=0-2^2</code> → <code>0-4</code> → <strong>-4</strong></li></ul>

<p>첫 수식의 <code>-</code>는 음수 지정, 둘째 수식의 <code>-</code>는 뺄셈</p>

## 함수의 인수와 중첩

### 함수와 인수

<p>학습 예시 <code>=SUM(A1:A3,10)</code></p>

<ul><li><code>SUM</code>: 합계 함수<br>괄호 안: 인수<br>쉼표: 인수 구분</li><li><code>A1:A3</code>과 <code>10</code>: <strong>인수 2개</strong> — 범위의 셀 3개와 인수 개수는 별개</li></ul>

<p>인수로 숫자·텍스트·셀 참조·범위·계산식·다른 함수의 결과 사용 가능</p>

### 중첩 계산

<p><code>=SUM(2,SUM(3,4))</code>의 안쪽부터 계산</p>

<ol><li>안쪽 <code>SUM(3,4)</code> → <strong>7</strong></li><li>바깥 <code>SUM(2,7)</code> → <strong>9</strong></li></ol>

<p><code>=SUM(SUM(1,2),SUM(3,4))</code>는 함수가 3개여도 <strong>중첩 2수준</strong><br>
가장 깊은 경로의 함수 단계를 세며, Excel 2021의 한도는 <strong>64수준</strong></p>

<p>‘함수를 다른 함수의 인수로 사용’은 맞지만 <strong>‘최대 3수준’은 오답</strong></p>

### 함수 입력

<ul><li><strong>함수 삽입:</strong> 수식 탭의 함수 삽입 또는 수식 입력줄의 <code>fx</code></li><li><strong>함수 라이브러리:</strong> 범주에서 함수 선택 후 인수 지정</li><li><strong>함수 자동 완성:</strong> 기능이 켜진 상태에서 이름의 앞부분 입력 → 일치하는 함수 후보 선택</li></ul>

## 이름 정의와 실제 참조 범위

### 범위 치환과 함수 계산

<p>학습 예시: <code>첫범위</code>는 A1:A2, <code>둘째범위</code>는 B1:B2이며 모두 숫자</p>

<div class="learning-visuals">
<figure>
<figcaption><strong>SUMPRODUCT</strong><span>이름을 범위로 바꾸고 같은 위치끼리 곱하기</span></figcaption>
<img src="/images/computer-literacy/named-range-products.svg" width="480" height="360" alt="첫범위 A1:A2의 값 2와 4, 둘째범위 B1:B2의 값 3과 5 — 첫 위치 2×3=6, 둘째 위치 4×5=20을 더해 SUMPRODUCT 결과 26" />
</figure>
</div>

<div class="learning-visuals">
<figure>
<figcaption><strong>INDEX</strong><span>시트 번호가 아닌 지정 범위 안에서 행·열 세기</span></figcaption>
<img src="/images/computer-literacy/named-range-index.svg" width="480" height="360" alt="성적 B2:D4의 값은 첫째 행 70·80·90, 둘째 행 60·85·95, 셋째 행 75·88·100 — INDEX(성적,2,1)은 범위 안의 두 번째 행과 첫 번째 열이 만나는 B3의 60" />
</figure>
</div>

<ul><li><code>COUNT(첫범위,둘째범위)</code> → 숫자 셀 <strong>4개</strong></li><li><code>SUM(첫범위,둘째범위)</code> → 2+4+3+5 = <strong>14</strong></li><li><code>AVERAGE(첫범위,둘째범위)</code> → 14÷4 = <strong>3.5</strong></li></ul>

<p>SUMPRODUCT는 <strong>각 범위의 합을 곱하는 (2+4)×(3+5)와 구별</strong></p>

### 범위 덧셈과 전체 합계

<p><code>=첫범위+둘째범위</code>는 <strong>두 범위 전체를 더하는 SUM이 아님</strong><br>
대응 값은 2+3과 4+5이므로, 전체 합계 14라는 설명은 오답</p>

<p>2015년 3월 기출의 A1:A2는 1과 3, B1:B2는 2와 4임<br>COUNT는 4, AVERAGE는 2.5이고 SUMPRODUCT는 1×2 + 3×4 = 14임. <code>=범위1+범위2</code>에서 대응값은 3과 7이며, 전체 합계인 10이 바로 나오는 식은 아님</p>

<p>실제 표시값은 Excel 버전·수식 입력 위치·배열 입력 방식에 따라 차이<br>
동적 배열로 빈 영역에 펼치면 5와 9, 이전 방식의 같은 행 교차라면 해당 행의 값만 계산</p>

### INDEX의 상대 위치

<p>학습 예시: <code>성적</code>은 B2:D4</p>

<p><code>=AVERAGE(INDEX(성적,2,1),MAX(성적))</code></p>

<ol><li><code>INDEX(성적,2,1)</code> → <strong>60</strong></li><li><code>MAX(성적)</code> → 범위의 최댓값 <strong>100</strong></li><li><code>AVERAGE(60,100)</code> → 두 값의 평균 <strong>80</strong></li></ol>

## 학습용 적용 사례

<p>첫범위의 값이 2와 4이고, 둘째범위의 값이 3과 5라고 가정함. =SUM(첫범위,SUM(둘째범위))*2+1은 안쪽 SUM이 8, 바깥 SUM이 14임. 그다음 곱하기를 하고 1을 더하므로 결과는 29임. 끝부분을 *(2+1)로 바꾸면 괄호를 먼저 계산해 결과는 42임. 두 식은 이름이 가리키는 범위와 함수의 중첩이 같고, 괄호가 바꾼 연산 순서만 다름</p>

## 근거와 기준

- <a href="https://support.microsoft.com/en-us/excel/calculation-operators-and-precedence-in-excel">Microsoft Excel 연산자 우선순위</a>
- [Microsoft Excel 사양 및 제한](https://support.microsoft.com/en-us/excel/excel-specifications-and-limits) (함수 중첩 64수준)
