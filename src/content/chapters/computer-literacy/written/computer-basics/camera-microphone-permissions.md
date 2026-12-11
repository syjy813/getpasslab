---
chapter_id: "ADD-14"
title: "카메라·마이크 접근 권한과 예외"
slug: "camera-microphone-permissions"
cert_id: "computer-literacy"
exam: "written"
subject_id: 1
group: "Windows 작업과 관리"
tags: ["개념"]
summary: "장치·앱·웹사이트 권한과 Windows Hello 예외 구별"
questions: []
supportingQuestions: []
related: []
order: 82
priority: "1차"
status: "완료"
---

카메라·마이크 권한은 **장치 전체 접근, 앱 접근, 데스크톱 앱 접근, 웹사이트 권한**을 나누어 확인함

Windows의 접근 허용 설정 하나로 모든 프로그램·사이트를 개별 제어할 수 있다고 판단하지 않음

## Windows의 장치 접근과 앱 접근

현재 Windows 11에서는 카메라·마이크에 대해 다음처럼 여러 단계의 접근 조건이 존재함

- 장치의 카메라·마이크 접근
- 앱이 카메라·마이크에 접근할 수 있는지
- 지원되는 Microsoft Store 앱의 개별 접근
- 데스크톱 앱 접근

따라서 카메라 자체 접근이 꺼져 있으면 일반 앱의 사용에도 영향을 줄 수 있고, 장치 접근이 켜져 있어도 앱에 필요한 권한이 추가로 필요할 수 있음

## 데스크톱 앱의 접근 허용 설정

인터넷에서 설치한 프로그램·브라우저 같은 데스크톱 앱은 Microsoft Store 앱처럼 **각 프로그램의 접근을 항상 개별 설정으로 제어할 수 있는 구조가 아님**

현재 Windows에서는 `데스크톱 앱이 카메라/마이크에 액세스하도록 허용` 같은 설정으로 여러 데스크톱 앱의 접근을 함께 제어함

일부 데스크톱 앱은 Windows의 개인정보 설정만으로 접근을 완전히 차단할 수 없는 경우도 있음

따라서 **앱 목록에 안 보임 = 절대 접근 불가**라고 판단하지 않음

## 웹사이트는 브라우저 권한이 별도로 필요

Windows에서 브라우저가 카메라·마이크를 사용할 수 있게 되어 있어도 웹사이트가 바로 사용할 수 있는 것은 아님

예를 들어 Microsoft Edge에서는 사이트가 카메라·마이크 사용을 요청할 때 해당 **웹사이트의 권한도 별도로 허용**해야 함

따라서 `브라우저의 카메라 사용을 Windows에서 허용함 → 모든 웹사이트가 바로 카메라 사용`은 틀린 판단임

## Windows Hello 예외

Windows Hello 얼굴 로그인을 사용하는 경우에는 앱의 카메라 접근 허용 설정과 별개로 로그인 과정에서 카메라를 사용할 수 있는 예외가 있음

따라서 **앱 카메라 접근 OFF = Windows Hello도 반드시 카메라 사용 불가**로 일반화하지 않음

## 판단 순서

1. 장치 카메라·마이크 접근 확인
2. 앱 접근 허용 확인
3. Store 앱인지 데스크톱 앱인지 확인
4. 브라우저라면 웹사이트 권한까지 확인
5. Windows Hello 같은 예외 여부 확인

## 같은 사이트에서 브라우저를 바꿨을 때

Windows 11에서 카메라 장치 접근과 데스크톱 앱 접근이 켜진 상태임. 같은 사이트가 원래 쓰던 브라우저에서는 작동하지만 새 브라우저에서는 해당 사이트의 카메라 권한이 차단으로 표시됨. 이 경우 새 브라우저에 저장된 사이트 권한을 확인함. 같은 PC와 사이트를 쓰더라도 두 브라우저의 권한은 따로 설정됨

## 공식 도움말

- [Windows 카메라 앱 권한](https://support.microsoft.com/en-us/windows/privacy/manage-app-permissions-for-a-camera-in-windows)
- [Windows 마이크 앱 권한](https://support.microsoft.com/en-us/windows/privacy/turn-on-app-permissions-for-your-microphone-in-windows)
