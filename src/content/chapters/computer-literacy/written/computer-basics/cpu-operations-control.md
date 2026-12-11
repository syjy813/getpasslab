---
chapter_id: "P1-17-01"
title: "CPU의 처리 과정과 기억장치의 계층"
slug: "cpu-operations-control"
cert_id: "computer-literacy"
exam: "written"
subject_id: 1
group: "컴퓨터의 구성과 동작"
tags: ["개념"]
summary: "명령을 실행할 때 CPU 내부에서 쓰는 임시 저장과 CPU가 밖의 기억장치에서 데이터를 가져오는 과정을 구분함"
questions: ["20150307_011", "20150627_018", "20151017_012", "20180303_016", "20160625_014", "20161022_017", "20170304_012", "20180303_013", "20180901_010", "20160305_008", "20160305_013", "20160625_013", "20170902_013", "20170902_020", "20190831_014", "20150627_016", "20200704_016"]
supportingQuestions: [{"id": "20200704_018", "note": "사양표의 Core i5를 CPU와 연결함 · RAM·SSD는 아래 사양표 설명도 함께 확인함 / 사양표에서 DDR4 RAM과 SSD의 역할 구별", "chapter": "storage-devices"}, {"id": "20160625_011", "note": "ROM의 하드웨어 제어 코드를 펌웨어와 연결", "chapter": "boot-failure-causes"}, {"id": "20180901_009", "note": "BIOS 저장 위치를 휘발성 RAM과 구별", "chapter": "boot-failure-causes"}, {"id": "20190302_010", "note": "RAM 부족을 디스크 공간으로 보완하는 가상 메모리와 구별 / 캐시·버퍼를 가상 메모리·연관 메모리·플래시와 구별하는 보기에 적용", "chapter": "virtual-memory"}, {"id": "20200229_006", "note": "EEPROM 계열 비휘발성 저장과 가상 메모리 구별 / 캐시·버퍼를 가상 메모리·연관 메모리·플래시와 구별하는 보기에 적용", "chapter": "virtual-memory"}, {"id": "20150627_012", "note": "캐시·버퍼를 가상 메모리·연관 메모리·플래시와 구별하는 보기에 적용", "chapter": "virtual-memory"}]
related: []
order: 8
priority: "1차"
status: "완료"
---

<p>명령을 실행할 때 CPU 내부에서 쓰는 임시 저장과 CPU가 밖의 기억장치에서 데이터를 가져오는 과정을 구분함.</p>

## CPU 내부의 연산과 제어

### 계산·제어·임시 저장 구별

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>CPU 구성</th><th>역할</th></tr></thead><tbody><tr><td>ALU</td><td>산술·논리 연산</td></tr><tr><td>CU</td><td>명령 해독·각 장치에 제어 신호 전달</td></tr><tr><td>레지스터</td><td>CPU 내부에서 명령·주소·연산 결과 임시 저장</td></tr></tbody></table></div>

<p><code>명령 해독</code>, <code>장치에 지시·감독</code> → <strong>CU의 제어 기능</strong></p>

<p>SSD는 데이터를 장기간 저장하는 보조기억장치이므로 CPU 구성 요소가 아님</p>

### 구성 요소로 역할 판단

<ul><li>계산 결과를 누산기에 보관하는 영역 → 연산 기능</li><li>명령을 해독하고 제어 신호를 내보내는 영역 → 제어 기능</li></ul>

<p>구성도에서 영역 이름이 가려져 있더라도 내부 장치와 신호가 하는 일로 기능 구분</p>

## 레지스터가 저장하는 정보

### 주요 레지스터

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>레지스터</th><th>저장하는 정보</th></tr><tr><td>누산기(AC)</td><td>산술·논리 연산의 중간 결과 또는 결과</td></tr><tr><td>명령 레지스터(IR)</td><td>현재 실행 중인 명령어</td></tr><tr><td>프로그램 카운터(PC)</td><td><strong>다음에 실행할 명령어의 주소</strong></td></tr><tr><td>메모리 주소 레지스터(MAR)</td><td>접근하려는 기억장치의 주소</td></tr><tr><td>메모리 버퍼 레지스터(MBR)</td><td>기억장치와 주고받는 데이터</td></tr></tbody></table></div>

<p>시험에서는 특히 <code>다음 명령어 주소</code>라는 표현이 나오면 <strong>프로그램 카운터</strong>를 선택함</p>

### 레지스터의 위치와 속도

<p>레지스터는 <strong>CPU 내부의 임시기억장치</strong>임</p>

<p>저장 용량은 주기억장치보다 매우 작지만 접근 속도는 더 빠름</p>

<p><code>주기억장치보다 저장 용량이 적고 속도도 느리다</code>는 설명은 <strong>속도가 느리다</strong>는 부분 때문에 틀림</p>

### Windows 레지스트리와 구별

<p>CPU의 Register와 Windows의 Registry는 전혀 다른 개념임</p>

<ul><li>Register → CPU 내부 임시 저장</li><li>Registry → 운영체제와 프로그램의 설정 정보를 저장하는 Windows 데이터베이스</li></ul>

<p>따라서 <code>운영체제의 시스템 정보를 기억하고 관리한다</code>는 설명은 CPU 레지스터의 역할이 아님</p>

## RAM·ROM·플래시의 데이터 유지

### RAM과 ROM

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><tbody><tr><th>구분</th><th>RAM</th><th>ROM 계열</th></tr><tr><td>전원 차단</td><td>내용이 사라지는 휘발성</td><td>내용이 유지되는 비휘발성</td></tr><tr><td>일반적인 역할</td><td>현재 실행 중인 프로그램과 데이터 저장</td><td>펌웨어 등 고정·반고정 정보 저장</td></tr><tr><td>읽기 및 쓰기</td><td>읽기와 쓰기 가능</td><td>종류에 따라 기록·소거 방식이 다름</td></tr></tbody></table></div>

<p>기출에서 <code>현재 사용 중인 응용 프로그램이나 데이터</code>라는 단서가 나오면 <strong>RAM</strong>으로 판단함</p>

### ROM 계열의 기록·소거 방식

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>종류</th><th>판단 단서</th></tr></thead><tbody><tr><td>PROM</td><td>한 번 기록 후 일반적으로 다시 지우지 않음</td></tr><tr><td>EPROM</td><td><strong>자외선</strong>으로 내용을 지운 뒤 다시 기록</td></tr><tr><td>EEPROM</td><td><strong>전기적 방법</strong>으로 내용을 지우고 다시 기록</td></tr><tr><td>Flash Memory</td><td>EEPROM 계열의 비휘발성 메모리로 전기적으로 기록·삭제</td></tr></tbody></table></div>

<p>시험에서는 <code>EPROM = 자외선</code>, <code>EEPROM·Flash = 전기적 방법</code>의 차이를 우선 기억함</p>

### 플래시 메모리

<p>플래시 메모리는 비휘발성이며 전원이 꺼져도 데이터가 유지됨</p>

<p>USB 메모리, 디지털카메라, 휴대전화 등의 저장장치에 사용되는 사례로 출제됨</p>

<p>자기 디스크처럼 <strong>트랙 단위로 저장하는 장치가 아님</strong></p>

<p>따라서 다음은 플래시 메모리의 오답 단서임</p>

<ul><li>CPU와 RAM 사이에서 속도를 높이는 캐시 역할</li><li>디스크 일부를 RAM처럼 사용하는 가상 메모리 역할</li></ul>

## CPU에서 멀어지는 기억 계층

### 위치와 속도 연결

<p>기억장치의 대표적인 접근 속도: <strong>레지스터 &gt; 캐시 &gt; 주기억장치 &gt; 보조기억장치</strong></p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>장치</th><th>위치·용도</th></tr></thead><tbody><tr><td>레지스터</td><td>CPU 내부 임시 저장</td></tr><tr><td>캐시</td><td>CPU와 주기억장치 사이의 속도 차이 완화</td></tr><tr><td>주기억장치(RAM)</td><td>실행 중인 프로그램·데이터 저장</td></tr><tr><td>보조기억장치</td><td>HDD·SSD 등에 장기간 저장</td></tr></tbody></table></div>

<p>CPU에 가까운 기억장치일수록 일반적으로 더 빠르고 용량은 작음</p>

<p><strong>레지스터는 주기억장치보다 용량은 작지만 속도는 빠름</strong></p>

## 캐시와 버퍼의 목적

### 임시 저장의 목적 구별

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>개념</th><th>문제의 핵심 단서</th></tr></thead><tbody><tr><td>캐시</td><td>CPU와 주기억장치 사이의 속도 차이 완화</td></tr><tr><td>버퍼</td><td>장치·처리 단계 사이의 속도 차이 완화</td></tr><tr><td>가상 메모리</td><td>디스크 일부를 이용해 주기억 용량 부족 보완</td></tr><tr><td>연관 메모리</td><td>주소 대신 저장된 내용의 일부로 검색</td></tr><tr><td>플래시 메모리</td><td>EEPROM 계열의 비휘발성 저장</td></tr></tbody></table></div>

<p>캐시는 자주 사용할 가능성이 높은 명령·데이터를 고속 메모리에 임시 저장</p>

<p>버퍼는 보내는 쪽과 받는 쪽의 처리 속도나 전송 단위가 다를 때 데이터를 잠시 모아 두는 공간</p>

<p><code>CPU ↔ RAM의 속도 차이</code> → <strong>캐시</strong>, <code>장치 사이 임시 저장</code> → <strong>버퍼</strong></p>

## 학습용 적용 사례

<p>다음에 가져올 명령의 위치와 계산 결과를 임시로 보관한다는 보기는 CPU 내부 레지스터의 역할을 확인함. 실행 중 여러 번 읽어야 하는 데이터를 가까이 두는 캐시와, 속도가 다른 장치 사이에서 순서를 맞추기 위한 버퍼의 목적도 분리함. 전원을 끈 뒤에도 정보를 유지한다는 단서가 있으면 비휘발성 기억장치를 따로 봄.</p>
