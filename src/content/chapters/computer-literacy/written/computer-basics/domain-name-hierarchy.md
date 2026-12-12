---
chapter_id: "P1-43-01"
title: "URL·도메인 이름과 DNS 조회"
slug: "domain-name-hierarchy"
cert_id: "computer-literacy"
exam: "written"
subject_id: 1
group: "네트워크와 인터넷"
tags: ["개념"]
summary: "웹 주소의 각 구성 요소를 읽고, 이름을 조회하는 과정과 웹 내용을 전송하는 과정을 분리함"
questions: ["20150307_015", "20170902_008", "20151017_008", "20150627_006", "20160625_006", "20190302_005", "20200229_005", "20200704_020"]
supportingQuestions: [{"id": "20151017_006", "note": "도메인 이름과 IP 주소가 같은 값이 아니라는 점을 비교 / DNS의 이름 해석과 URL·IP 설정의 역할을 구별", "chapter": "ipv4-ipv6-addresses"}, {"id": "20180303_008", "note": "DNS의 이름 해석과 URL·IP 설정의 역할을 구별 / 웹 자원 주소인 URL과 기반 네트워크인 인터넷을 구별", "chapter": "internet-interconnection"}, {"id": "20200704_005", "note": "DNS의 이름 해석과 URL·IP 설정의 역할을 구별", "chapter": "ipv4-ipv6-addresses"}]
related: []
order: 101
priority: "1차"
status: "완료"
---

<p>웹 주소의 각 구성 요소를 읽고, 이름을 조회하는 과정과 웹 내용을 전송하는 과정을 분리함.</p>

## 도메인 이름에서 계층 읽기

<p>도메인 이름은 <strong>오른쪽으로 갈수록 상위 계층</strong>이 되며, 전체 도메인 이름과 IP 주소는 같은 것이 아님</p>

### 도메인 계층 읽기

<p>예: <code>www.example.co.kr</code></p>

<ul><li><code>kr</code> → 대한민국 국가 최상위 도메인</li><li><code>co</code> → <code>.kr</code> 아래의 중간 단계 분류</li><li><code>example</code> → 등록한 도메인 문자열</li><li><code>www</code> → 호스트·서비스 이름으로 사용할 수 있는 하위 이름</li></ul>

<p>과거 교재식 표현으로 왼쪽에서 오른쪽을 읽으면 <strong>호스트 → 기관 이름 → 기관 종류 → 국가</strong> 방향이 됨</p>

<p>기출의 <code>국가명 → 기관명 → 기관 종류 → 호스트명 순</code> 설명은 반대 방향이므로 틀림</p>

### IP 주소와 도메인 이름

<p>도메인 이름은 사람이 읽기 쉬운 <strong>이름 체계</strong>임</p>

<p>IP 주소는 네트워크 전달에 사용하는 <strong>숫자 주소 체계</strong>임</p>

<p>둘은 서로 대응될 수 있지만 동일한 값이나 동일한 개념이 아님</p>

<p>DNS의 실제 이름→주소 변환은 아래 DNS 설명에서 확인함</p>

### 퀵돔 QuickDom

<p>연결 기출의 <code>퀵돔</code>은 중간 단계 분류를 넣지 않은 짧은 <strong>2단계 영문 <code>.kr</code> 도메인</strong>을 뜻함</p>

<p>예: <code>example.kr</code></p>

<p>현재 KRNIC에서도 <code>영문.kr</code> 2단계 도메인을 <strong>퀵돔</strong>으로 표시하고 있음</p>

<p>따라서 2017년 선택지 ③은 현재도 개념상 확인 가능함</p>

### 교육기관 도메인

<p>2015년 기출의 핵심 대응</p>

<div class="sample-table-scroll" tabindex="0" aria-label="비교 표"><table><thead><tr><th>도메인</th><th>교육기관</th></tr></thead><tbody><tr><td><code>es.kr</code></td><td>초등학교</td></tr><tr><td><code>ms.kr</code></td><td>중학교</td></tr><tr><td><code>hs.kr</code></td><td>고등학교</td></tr><tr><td><code>ac.kr</code></td><td>대학·대학원</td></tr></tbody></table></div>

<p>따라서 <code>sc - 고등학교</code>는 틀림</p>

<p>현재 KRNIC 기준으로도 다음과 같이 구별됨</p>

<ul><li><code>hs</code> → 고등학교·고등기술학교 등</li><li><code>sc</code> → 기타 교육 및 훈련기관</li></ul>

<p>따라서 해당 기출 정답 <strong>③</strong>은 현재 등록 체계와도 충돌하지 않음</p>

### 도메인 이름의 유일성

<p>인터넷에서 <strong>완전한 도메인 이름</strong>(FQDN)은 동일한 DNS 이름 공간 안에서 하나의 이름을 식별함</p>

<p>다만 같은 문자열 자체는 서로 다른 상위 도메인 아래에서 사용할 수 있음</p>

<p>예: <code>example.com</code>과 <code>example.kr</code>은 <code>example</code>이라는 라벨은 같지만 <strong>전체 도메인 이름은 서로 다름</strong></p>

<p>기출의 <code>국가가 다르면 중복된 도메인 네임을 사용할 수 있다</code>는 표현을 <code>완전히 같은 전체 도메인 이름을 중복 등록할 수 있다</code>는 의미로 받아들이면 틀림</p>

## DNS가 변환하는 정보

<p>DNS는 <strong>사람이 사용하는 도메인 이름을 IP 주소 등 DNS 레코드 정보로 찾아 주는 이름 해석 체계</strong>임</p>

### DNS가 담당하는 판단

<ul><li><code>www.example.com</code> 같은 이름으로 접속할 때 필요한 주소 정보를 찾음</li><li>시험에서는 <strong>도메인 네임 → 숫자로 된 IP 주소</strong> 변환을 핵심 역할로 판단함</li><li>URL은 자원의 위치 표현, DHCP는 네트워크 설정 자동 할당, 도메인 등록은 등록기관·등록대행자 영역이므로 DNS의 이름 해석과 구별함</li></ul>

### 오답 구별

<p><code>루트 도메인이 국가를 구별함</code>이나 <code>DNS가 국가 도메인 자체를 등록·관리함</code>처럼 <strong>도메인 계층·등록 정책과 이름 해석을 섞은 설명</strong>을 정답으로 고르지 않음</p>

<p>도메인 계층 및 URL의 구성은 이 챕터의 해당 절에서 구분하며, DHCP는 IP 설정 정보를 자동으로 할당하는 역할임</p>

## HTTP와 웹 주소의 구성

<p>HTTP는 <strong>웹 브라우저와 웹 서버 사이에서 웹 자원을 주고받는 프로토콜</strong>, URL은 <strong>인터넷 자원의 위치를 나타내는 주소 표현</strong>임</p>

### HTTP

<ul><li>웹 서버와 웹 브라우저 사이의 통신</li><li>하이퍼텍스트 문서 전송</li></ul>

<p>FTP는 파일 전송, SMTP는 전자우편 송신에 사용하므로 구별함</p>

### URL 읽기

<p><code>프로토콜://호스트 서버 주소[:포트번호][/파일 경로]</code></p>

<p><code>https://example.com:443/docs/page.html</code></p>

<ul><li><code>https</code> → 프로토콜·스킴</li><li><code>example.com</code> → 호스트</li><li><code>443</code> → 포트</li><li><code>/docs/page.html</code> → 경로</li></ul>

### DNS와 구별

<p>URL은 <strong>어디에 어떻게 접근할지 표현</strong>하고 DNS는 그 안의 도메인 이름을 주소 정보로 해석하는 역할임</p>

## 학습용 적용 사례

<p>예시 주소 https://example.org/study에서 https는 스킴, example.org는 호스트에 해당하고 /study는 경로임. DNS는 경로에 적힌 문서를 가져오는 기능보다 이름을 어떻게 해석하는지에 관한 단서임. 웹 전송 규약을 고르는 문제라면 도메인을 분류하거나 호스트를 조회하는 단계와 따로 판단함.</p>
