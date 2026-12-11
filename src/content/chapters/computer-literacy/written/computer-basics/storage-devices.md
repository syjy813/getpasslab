---
chapter_id: "P1-19"
title: "사양표로 저장장치 교체와 연결 호환성 확인"
slug: "storage-devices"
cert_id: "computer-literacy"
exam: "written"
subject_id: 1
group: "컴퓨터의 구성과 동작"
tags: ["개념"]
summary: "사양표에서 무엇이 부족한지를 먼저 읽고, 교체할 부품과 현재 장치의 연결 조건을 차례로 확인함"
questions: ["20160625_019", "20170304_014", "20180901_008", "20190302_013", "20190831_012", "20200704_018"]
supportingQuestions: [{"id": "20150627_002", "note": "광학매체의 저장 역할을 확인함 · 멀티미디어의 통합·상호작용은 다른 개념으로 판단함"}, {"id": "20150627_016", "note": "보조기억장치와 레지스터·캐시·주기억장치의 속도 비교", "chapter": "cpu-operations-control"}]
related: ["cpu-operations-control"]
order: 11
priority: "1차"
status: "완료"
---

<p>사양표에서 무엇이 부족한지를 먼저 읽고, 교체할 부품과 현재 장치의 연결 조건을 차례로 확인함.</p>

## 저장매체의 기록 방식

### HDD와 SSD

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>구분</th><th>HDD</th><th>SSD</th></tr></thead><tbody><tr><td>저장 원리</td><td>자기 디스크와 기계적 회전</td><td>반도체 메모리</td></tr><tr><td>기계적 구동부</td><td>있음</td><td>없음</td></tr><tr><td>속도</td><td>SSD보다 일반적으로 느림</td><td>HDD보다 일반적으로 빠름</td></tr><tr><td>소음</td><td>회전·구동에 따른 소음 가능</td><td>작동 소음이 적음</td></tr><tr><td>충격</td><td>기계적 구조 때문에 충격에 상대적으로 취약</td><td>기계적 구동부가 없어 상대적으로 유리</td></tr><tr><td>전력</td><td>상대적으로 큼</td><td>상대적으로 적은 편</td></tr></tbody></table></div>

<p>시험에서는 <code>빠름</code>, <code>기계적 지연이 적음</code>, <code>소음이 적음</code>, <code>반도체 사용</code>이 함께 나오면 SSD를 판단함</p>

<p>SSD도 고장이 발생할 수 있으므로 <code>절대 고장이나 불량이 없다</code>고 일반화하지 않음</p>

<p>다만 HDD처럼 회전 자기 디스크의 기계적 충격 취약성을 대표 특성으로 보지는 않음</p>

### 광학 저장장치

<p>CD·DVD·Blu-ray Disc는 레이저를 이용하는 광학 저장매체임</p>

<p>기출에서는 Blu-ray Disc를 <strong>고화질 영상 저장이 가능한 대용량 광학 디스크</strong>로 구별하며 25GB급 단서가 사용됨</p>

<p>ZIP 디스크는 Blu-ray와 같은 광학 디스크가 아님</p>

## SATA와 PATA의 연결

### SATA와 PATA 비교

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>구분</th><th>SATA</th><th>전통적인 PATA</th></tr><tr><td>연결</td><td>점대점</td><td>한 케이블에 복수 장치</td></tr><tr><td>장치 구분</td><td>물리 연결에 Master/Slave 구분 불필요</td><td>Master/Slave 사용</td></tr></tbody></table></div>

<p><strong>Serial ATA → 직렬</strong>이므로 <code>병렬 인터페이스</code>라는 선택지는 틀림</p>

<p>핫 플러그의 실제 동작은 컨트롤러·BIOS/UEFI 설정·운영체제·장치의 지원 조건에 따라 달라짐</p>

### 2019년 8월 12번의 조건

<p>제시 정답은 <strong>① 병렬 인터페이스 방식</strong></p>

<p>③의 <code>CMOS에서 자동으로 Master와 Slave 지정</code>도 SATA의 일반적인 구조와 맞지 않는 표현</p>

<p><strong>①을 제시 정답으로 확인하되, ③을 SATA의 올바른 특징으로 암기하지 않음</strong></p>

<p>공식 정정 여부는 확인되지 않음<br>수록 답안은 ①이지만, ③도 SATA의 일반적인 특징과 맞지 않으므로 함께 주의함</p>

## 부품·용량 단위의 판별

### 사양의 이름과 단위 연결

<p>가상의 노트북 사양을 항목별로 읽는 예시</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>사양표에 적힌 항목</th><th>구분</th></tr><tr><td>Ryzen 5</td><td>프로세서(CPU)</td></tr><tr><td>내장 Radeon 그래픽</td><td>그래픽 장치(GPU)</td></tr><tr><td>DDR5 8GB</td><td>메모리 종류·용량</td></tr><tr><td>NVMe SSD 512GB</td><td>저장장치 종류·용량</td></tr></tbody></table></div>

<p><code>GB</code>는 용량 단위이므로 장치 이름도 함께 확인함. 이 예시에서 메모리는 8GB이고 저장장치는 512GB임</p>

## 개선 목적과 규격 호환

### 목적에 맞는 부품과 호환성 확인

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>개선 목적</th><th>부품</th><th>호환 조건</th></tr><tr><td>작업 중 메모리 부족</td><td>RAM</td><td>메모리 종류·메인보드 지원 규격</td></tr><tr><td>저장 공간 부족</td><td>저장장치</td><td>연결 인터페이스 지원 여부</td></tr><tr><td>CPU 교체</td><td>CPU</td><td>메인보드 소켓·지원 범위</td></tr></tbody></table></div>

<p><strong>무엇이 부족한지 → 어떤 부품이 해결하는지 → 현재 시스템에서 지원하는지</strong> 순서로 판단</p>

<p>저장 공간 부족에 CPU를 교체하는 식으로 목적과 부품 역할을 혼동하지 않음</p>

<p>성능 수치가 높아도 호환되지 않으면 교체 대상으로 선택할 수 없음</p>

## 학습용 적용 사례

<p>사양표에 메모리 8GB와 NVMe SSD 512GB가 함께 표시된 PC를 생각함. 문서를 저장할 공간이 모자란 상황이면 8GB라는 숫자가 더 작다는 이유로 RAM부터 교체 대상으로 고르지 않음. 먼저 부족한 자원을 저장 공간으로 판별하고 저장장치의 종류와 연결 인터페이스를 확인함. 교체하려는 장치의 용량이 더 커도 현재 PC가 지원하는 연결 규격인지 확인해야 교체 후보를 확정할 수 있음</p>
