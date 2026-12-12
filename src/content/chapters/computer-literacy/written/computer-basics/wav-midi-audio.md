---
chapter_id: "P1-03b-01"
title: "오디오·영상의 표현·부호화·재생 도구"
slug: "wav-midi-audio"
cert_id: "computer-literacy"
exam: "written"
subject_id: 1
group: "멀티미디어와 표현"
tags: ["개념"]
summary: "오디오와 영상의 원자료, 디지털로 표현한 형식, 재생과 편집에 쓰는 도구를 차례로 구별함"
questions: ["20200229_002", "20170304_001", "20160625_002", "20190302_011", "20150627_017"]
supportingQuestions: [{"id": "20150307_006", "note": "WAV 오디오와 이미지·음성 코덱·재생 도구를 구별", "chapter": "multimedia-integration"}, {"id": "20160305_009", "note": "WAV 오디오와 이미지·음성 코덱·재생 도구를 구별 / 영상·음성 압축과 미디어 재생·파일 형식을 비교", "chapter": "multimedia-integration"}, {"id": "20170902_002", "note": "오디오 처리 용어와 영상 표시 용어를 구별 / 영상·음성 압축과 미디어 재생·파일 형식을 비교", "chapter": "multimedia-boards"}, {"id": "20150627_002", "note": "영상·음성 압축과 미디어 재생·파일 형식을 비교", "chapter": "multimedia-integration"}]
related: []
order: 130
priority: "1차"
status: "완료"
---

<p>오디오와 영상의 원자료, 디지털로 표현한 형식, 재생과 편집에 쓰는 도구를 차례로 구별함.</p>

## 소리 파형과 연주 지시

<p>WAV는 <strong>주로 PCM 파형 데이터를 담는 오디오 파일 형식</strong>, MIDI는 <strong>악기·음높이·길이·세기 등 연주 명령을 기록하는 방식</strong>임</p>

### WAV

<ul><li>샘플링 주파수·비트 수·채널·재생 시간 등에 따라 파일 크기가 달라짐</li><li>실제 오디오 파형 데이터를 저장하는 방식</li></ul>

### MIDI

<ul><li>음높이·음길이·세기·악기 등 연주 이벤트를 기록</li><li>같은 연주라면 파형 녹음보다 데이터량이 작을 수 있음</li><li>재생 음색은 사용 장치·음원에 영향을 받을 수 있음</li></ul>

<p>따라서 <code>WAV에 음높이·음길이·세기 등의 음악 기호가 정의되어 있다</code>는 설명은 MIDI의 성격과 혼동한 것이므로 오답임</p>

<p>MP3는 MPEG-1 Audio Layer III 오디오 압축, AC-3는 다채널 오디오 압축에 쓰이는 코덱임</p>

<p>BMP, GIF, TIFF는 이미지 형식이고 WAV는 오디오 형식임<br>PNG는 무손실 이미지 형식으로, 인덱스 색상 모드는 최대 256색이지만 트루컬러도 지원함</p>

<p>WAV는 Windows Media Player 등 오디오 재생 도구에서 재생 가능<br>WAV 파일이 항상 비압축인 것은 아님</p>

## 샘플링·PCM·시퀀싱

<p>오디오 처리에서는 <strong>샘플링의 일정 간격 측정, PCM의 디지털 부호화, 시퀀싱의 연주 이벤트 편집</strong>을 구별함</p>

### Sampling

<p>아날로그 소리의 진폭을 일정 시간 간격으로 측정함</p>

### PCM

<p>샘플링된 값을 양자화하고 디지털 코드로 표현하는 대표적인 방식임</p>

### Sequencing

<p>MIDI 같은 연주 이벤트를 시간 순서대로 배열·편집하는 작업과 연결됨</p>

### Interlacing과 구별

<p>Interlacing은 영상 표시·주사 방식과 관련된 용어임</p>

<p>따라서 <code>오디오 데이터와 관련 없는 용어</code>를 묻는 기출의 정답은 <strong>Interlacing ②</strong>임</p>

## 영상 규격과 코덱

<p>MPEG는 <strong>동영상·오디오 압축과 멀티미디어 표현을 다루는 표준 계열</strong>, 코덱은 <strong>미디어 데이터를 부호화·복호화하는 구현 기술</strong>, MPEG-7은 <strong>콘텐츠 검색을 위한 설명 정보</strong>에 초점이 있음</p>

### MPEG

<p>Moving Picture Experts Group에서 제안한 비디오·오디오 관련 표준 계열임</p>

<p>기출 단서 <code>동영상 전문가 그룹이 제안한 비디오 또는 오디오 압축 표준</code> → <strong>MPEG</strong></p>

### MPEG-7

<p>영상 자체를 특정 방식으로 압축하는 규격이라기보다 멀티미디어 콘텐츠의 특징·메타데이터를 기술하여 검색·관리하기 위한 표준으로 출제됨</p>

<p><code>특징 추출을 통해 멀티미디어 데이터 검색</code> → <strong>MPEG-7</strong></p>

### Codec

<p>Encoder/Decoder 또는 Compressor/Decompressor의 의미로, 미디어를 저장·전송 가능한 형태로 압축·복원하는 소프트웨어·하드웨어 기술을 가리킴</p>

### DivX와 시대 조건

<p>과거 기출에서는 DivX를 MPEG-4 기반 동영상 코덱의 예로 설명함</p>

<p>현재 동영상 생태계의 대표 코덱을 DivX 하나로 일반화하지 않음</p>

### 멀티미디어 장치의 역할

<p>기출의 MPEG 보드는 압축된 동영상을 복원하고, 비디오 오버레이 보드는 영상과 컴퓨터 화면을 합성해 표시함<br>그래픽 카드는 디지털 그래픽 데이터를 처리해 화면에 출력하므로, CPU의 아날로그 데이터를 디지털로 바꾼다는 보기는 오답임</p>

## 재생 도구와 편집 도구

<p>Windows 7의 Windows Media Player는 <strong>미디어 재생·CD 리핑·음악 CD 굽기</strong>에는 사용할 수 있지만 사진·영상을 편집해 UCC를 제작하는 편집 도구는 아님</p>

### 기출 당시 가능한 작업

<ul><li>오디오·비디오 파일 재생</li><li>오디오 CD에서 디지털 음악 파일 추출</li><li>음악 파일을 이용한 오디오 CD 제작</li></ul>

### 편집 도구와 구별

<p><code>사진과 영상 파일을 편집해 UCC 제작</code> → Windows Media Player의 주 기능이 아님</p>

<p>과거 Windows 환경에서는 Windows Movie Maker 같은 별도 편집 도구와 구별함</p>

### 현재 버전 주의

<p>현재 Windows의 Media Player 앱은 Windows 7의 Windows Media Player와 UI·기능 구성이 달라졌으므로 이 기출을 현재 앱의 메뉴 암기 문제로 바꾸지 않음</p>

## 학습용 적용 사례

<p>연주 내용을 음높이와 길이 지시로 옮기려는 요구와 실제 녹음한 소리의 파형을 저장하려는 요구는 다름. 영상에서 재생기가 파일을 인식하지 못하는 사례라면 단순히 미디어 파일이라는 분류보다 파일을 해석하거나 복원하는 형식을 확인함. 재생하는 용도와 내용을 잘라 새 결과를 만드는 편집의 목적도 분리함.</p>


## 근거와 기준

- [W3C PNG 규격](https://www.w3.org/TR/PNG-Introduction.html) (인덱스 색상과 트루컬러)
