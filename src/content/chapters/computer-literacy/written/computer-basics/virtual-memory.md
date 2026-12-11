---
chapter_id: "P1-18b-03"
title: "가상 메모리로 주기억 용량 보완하기"
slug: "virtual-memory"
cert_id: "computer-literacy"
exam: "written"
subject_id: 1
group: "컴퓨터의 구성과 동작"
tags: ["개념"]
summary: "디스크 일부를 주기억장치처럼 활용해 RAM 부족 보완"
questions: ["20150627_012", "20190302_010", "20200229_006"]
supportingQuestions: [{"id": "20160305_013", "note": "디스크 공간을 활용하는 가상 메모리와 플래시 메모리 구별", "chapter": "cpu-operations-control"}, {"id": "20180901_004", "note": "가상 메모리 조정이 RAM 부족을 보완하는 이유를 확인함 · 다른 Windows 조치의 판단에는 추가 설명이 필요함"}, {"id": "20200704_016", "note": "용량 부족을 보완하는 가상 메모리와 속도 차이를 줄이는 캐시 구별", "chapter": "cpu-operations-control"}]
related: ["cpu-operations-control"]
order: 14
priority: "1차"
status: "완료"
---

## RAM 부족과 디스크 공간 연결

**필요한 기억 공간이 RAM보다 큼 → 디스크 일부 활용 → 주기억 용량 부족 보완**

이 단서가 나오면 **가상 메모리**로 판단

실제 RAM 부품의 용량이 늘어나는 것은 아님

## 다른 메모리와 비교

| 개념 | 구별할 목적 |
|---|---|
| 캐시 | CPU와 주기억장치의 속도 차이 완화 |
| 버퍼 | 장치 사이 처리·전송 속도 차이 완화 |
| 연관 메모리 | 저장된 내용의 일부로 검색 |
| 플래시 메모리 | 전원을 꺼도 유지되는 반도체 저장 |

가상 메모리의 목적은 캐시처럼 CPU의 접근 속도를 높이는 것이 아니라 **기억 공간 부족 보완**

과거 Windows 기출의 `가상 메모리 크기 조정`도 이 목적에 해당하며 현재 Windows의 메뉴 위치나 자동 관리 설정과는 구별
