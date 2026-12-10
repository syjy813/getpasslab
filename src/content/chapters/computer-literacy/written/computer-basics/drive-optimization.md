---
chapter_id: "P1-26-03"
title: "Windows 디스크 상태별 관리 도구"
slug: "drive-optimization"
cert_id: "computer-literacy"
exam: "written"
subject_id: 1
group: "Windows 화면과 조작"
tags: ["개념"]
summary: "저장 공간 정리, 파일 시스템 오류 검사, HDD·SSD 최적화 방법 비교"
questions: ["20150307_007", "20151017_018", "20160305_003", "20180303_018", "20190831_020", "20200229_016"]
supportingQuestions: []
related: []
order: 67
priority: "1차"
status: "완료"
---

디스크 관련 기능을 묻는 문제는 먼저 해결하려는 상태를 읽음
<strong>남은 저장 공간이 부족한 경우</strong>, <strong>파일 시스템에 이상이 있는 경우</strong>, <strong>HDD의 파일 조각이 흩어진 경우</strong>는 사용하는 도구가 다름
과거 기출의 Windows 7 메뉴와 현재 Windows의 저장소 설정은 각각의 문항 조건에 맞춰 읽음

## 저장 공간 확보는 디스크 정리

연결 기출의 디스크 정리 대상에는 임시 인터넷 파일, 휴지통의 파일, 다운로드한 프로그램 파일이 포함됨
여기서 ‘다운로드한 프로그램 파일’은 당시 디스크 정리 창에 표시되는 항목명임
사용자가 저장해 둔 다운로드 폴더의 모든 문서를 뜻한다고 읽으면 적용 범위를 지나치게 넓히게 됨
‘사용하지 않은 글꼴 파일(*.TTF)’은 해당 기출에서 정리 대상이 아닌 보기임

휴지통을 비우면 디스크에서 파일이 차지하던 공간을 확보할 수 있음
기출에서 묻는 RAM 용량은 실행 중 사용하는 메모리의 크기이므로 휴지통을 비워도 RAM 자체의 용량이 늘지 않음
또한 저장 파일 삭제와 바이러스 감염 예방은 목적이 다름
디스크 정리를 정기적으로 한다는 설명을 방화벽이나 백신 업데이트처럼 감염을 예방하는 수단으로 고르지 않음

## 파일 시스템 오류는 오류 검사

파일을 읽을 때 파일 시스템 오류가 의심되는 상황이라면 드라이브의 <strong>오류 검사</strong>를 선택함
수록된 오류 검사 문제의 판단 대상은 파일과 폴더에 관련된 오류 및 디스크의 불량 섹터임
파일이 열리지 않는 이유가 파일 자체의 내용 손상인지, 파일 시스템 오류인지에 따라 복구 가능한 범위는 달라짐
오류 검사가 내용을 항상 원상 복구한다고 일반화하지 않음

기출에서 ‘네트워크 드라이브를 선택해 오류 검사할 수 있다’는 보기는 틀림
Microsoft의 `chkdsk` 역시 로컬 디스크에서 사용하며 네트워크로 연결한 드라이브에는 동작하지 않음
2018년 기출의 정기 검사 관련 보기는 그 문항의 채점 조건에서 읽고, 현행 Windows의 필수 검사 주기로 외우지 않음

## 단편화는 조각 모음과 드라이브 최적화

HDD에서는 한 파일의 조각이 여러 위치에 흩어질 수 있음
과거 기출의 조각 모음은 흩어진 파일 조각을 재정렬하여 HDD의 읽기·쓰기 성능을 개선하는 기능임
‘단편화 제거’, ‘내부 파일 배치 재정렬’이라는 단서가 보이면 이 기능을 선택함
재정렬은 파일을 삭제해 빈 공간을 확보하는 동작도, 손상된 자료를 되살리는 동작도 아님
기출의 ‘최적화 후 디스크 자체 용량이 커진다’는 주장은 그래서 틀림

현재 드라이브 최적화 도구는 저장장치 유형에 따라 작업이 달라짐
HDD는 조각을 모아 읽을 때 이동해야 하는 위치를 줄이고, SSD에는 TRIM을 사용해 더 이상 필요하지 않은 블록 정보를 전달함
최적화 일정을 설정할 수 있어도 과거와 현재 메뉴의 화면이나 이름까지 같다고 판단하지 않음
볼륨의 파일 시스템을 초기화하는 포맷과도 구분함

## 저장소 설정과 Storage Sense

Windows의 저장소 설정에서는 먼저 드라이브 사용량을 확인함
사용량을 살펴보는 기능과 파일을 자동 정리하는 <strong>Storage Sense(저장 공간 센스)</strong>의 동작 범위는 구별함
Storage Sense는 시스템 드라이브를 대상으로 임시 파일이나 휴지통을 정리할 수 있음
다운로드 폴더나 로컬에 내려받은 클라우드 콘텐츠를 정리할지는 사용자가 지정한 설정 등에 따라 달라짐

예를 들어 C 드라이브가 꽉 찬 상황에서 휴지통을 비우면 해당 파일이 차지하던 로컬 공간이 줄어듦
동기화된 클라우드 파일을 온라인 전용으로 바꾸면 기기에 저장된 사본의 공간을 비울 수 있고 계정에 있는 클라우드 원본은 남음
파일을 휴지통에서 영구 삭제하는 선택지와 온라인 전용으로 전환하는 선택지는 보존되는 원본이 서로 다름
보조 드라이브의 사용량도 저장소 설정에서 확인할 수 있지만, 사용량이 표시된다는 이유만으로 모든 드라이브의 파일에 동일한 자동 정리 설정이 적용되는 것은 아님

## 상태가 여럿 제시된 보기 판별

‘HDD가 느리고 휴지통에 파일이 많다’는 문제라면 <strong>무엇을 개선하라고 했는지</strong> 확인함
저장 공간을 확보하려면 정리 대상을 확인하고, 파일 조각이 분산된 상태의 읽기·쓰기를 개선하려면 최적화를 고름
파일 시스템 손상이 핵심이면 오류 검사가 해당하고, 디스크를 어떤 파일 시스템으로 초기화하는지 묻는 경우는 별도의 포맷 문제임
‘PC가 느리다’는 문장 하나만 보고 프로세스를 임의로 끝내거나 파티션을 재설정하는 보기를 우선 선택하지 않음

## 디스크 관리 기능별 학습

공간을 확보하는 [디스크 정리](/computer-literacy/written/computer-basics/disk-cleanup/)와 [저장 공간 센스](/computer-literacy/written/computer-basics/storage-sense/), 파일 시스템의 이상을 확인하는 [디스크 오류 검사](/computer-literacy/written/computer-basics/disk-error-checking/)의 적용 범위를 비교함

## 근거와 기준

- [Microsoft Storage Sense](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/manage-drive-space-with-storage-sense)
- [Microsoft Learn chkdsk](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chkdsk)
- [Microsoft Windows 드라이브 최적화](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/defragment-optimize-your-data-drives-in-windows)
