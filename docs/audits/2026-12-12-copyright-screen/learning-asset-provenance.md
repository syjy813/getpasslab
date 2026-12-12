# 학습 이미지 제작 이력 및 외부 원문 집중 검토 (2026-12-12)

기준 main 58a252780424fff96ff6ee09a82702cbd11f413b, PR #366. 공개 185편의 1차 선별 검토는 완료 상태 유지. 이번 검토는 이전 감사의 미확인 우선 대상에 한정. AGENTS.md 및 학습 이미지 디자인 시스템 v1.3 적용.

## 확인한 자산 (10종)

| 파일 | Git blob / 근거 | 판단 |
|---|---|---|
| fta-symbols.svg | 6132c8c8b1be9a6ef1dd0d9a383b37423e326c0b, PR #63, #65 및 2026-10-05 FTA 분리 기록 | 원·사각형·선·path 등 직접 작성 벡터, 외부 래스터 내장 없음 |
| fta-event-symbols.svg | c5f10798680460f3581f95e082b720d54fd093cc, 2026-10-05 분리 기록 | 기존 합본 벡터를 재배치, 표준 사상기호 형태 |
| fta-logic-gates.svg | 554cc73955b826fd97ad1d80ea73f1ab06b1df33, 동일 기록 | 직접 작성 벡터, 외부 래스터 내장 없음 |
| wire-rope-twist-types.svg | PR #63, 원고 자체 제작 캡션 및 벡터 소스 | 직접 작성 선화로 방향 관계 설명; 외부 복제 증거 없음 |
| draft-natural-mobile-v2.svg | b8f3465fc3feb447a17ef19b4d28192b1e4e31b7 | 사용자 PNG를 기술적 참조로 활용한 독자 개념 SVG |
| draft-forced-mobile-v2.svg | 53d7289f90769e68a2f582afd2371301f709c8bb | 동일 |
| draft-induced-mobile-v2.svg | 1fa50467043f0ea859fa6fcfbd1811f01ffe89a4 | 동일 |
| draft-balanced-mobile-v2.svg | a9d392ab187eb47505ca199d25e3cebc0948780c | 동일 |
| pump-control-full-panel-v2.webp | fa67d56388b66230dcd5e3aa56e24ab4b9c1052a, PR #197 | 실제 이미지 열람: 일반화된 학습 제어반, 제조사 로고 없음. 승인 PNG와 RGB 일치 기록. 최초 PNG의 제작/권리 경위 미확인 |
| boiler-feed-pump-cavitation-v2.webp | 27238cc001c4186db343f4a3437518295500b016, PR #100, #347 | 실제 이미지 열람: 학습용 기포 생성·붕괴 도식, 제조사 로고 없음. KSB 기술 설명과 원리 대조. 최초 승인 시안의 제작 경위/외부 도판 표현 유사성 미확인 |

- 위 8종 SVG는 실제 XML 소스에서 도형과 문자로 구성됨을 확인했다. 외부 이미지 또는 base64 래스터 삽입 여부 검사에서 발견 없음(와이어로프는 전체 XML 직접 확인). 제작 기록과 함께 유지 판단의 근거로 사용하며 벡터 형식이라는 사실만으로 저작권을 확정하지 않는다. 원본 ZIP/사용자 PNG 원권리 확인 및 실제 외부 도판 대조는 남아 있다.
- FTA 기출 선택지 복원(2026-10-06)은 별도 기출 PNG이며, CBT PDF 내장 JPEG를 그대로 추출했다는 기록을 확인. 본문 SVG와 구분한다. 문제 비공개 설정과 원본 제외 빌드 규칙 유지. 원본 문항 및 데이터는 이번 변경 대상 아님.
- 캐비테이션 참고: https://www.ksb.com/en-global/centrifugal-pump-lexicon/article/cavitation-1117364 실제 웹 본문 열람. 액체 국부 압력의 증기압 이하 저하 및 압력 회복 시 증기 기포 붕괴, 용존 기체의 석출과 구별이라는 기술적 사실을 확인. 이미지의 원본 권리나 전체 이미지 유사성까지 확인한 것은 아님.
- 티스토리 이전 글 2편(facility-career-start, mechanical-maintainer-grace-period)의 정확한 출처 URL을 열었으나 접근 실패. 현재 원고는 법령/큐넷/협회 근거와 독자적 설명을 포함하지만 원문 대조 및 작성자 동일성 확인은 미완료. 링크 삭제로 권리 문제를 해결하지 않는다.

## 원고 수정 2편

- wire-rope-twist-types: 특정 회차 및 보기 번호를 가리키던 판별 문단을 보통·랭꼬임의 방향, 유연성, 내마모성, 사용 조건을 판단하는 자체 설명으로 변경.
- boiler-auxiliary-equipment: 2015년 기출 수치 사례를 자체 계산 예시로 변경. 1000×6×12/(4500×0.8)=20 PS. 증기 캐비테이션과 기체 석출/외부 공기 유입의 차이를 직접 확인한 KSB 자료를 근거로 추가 설명하고 링크 유지.
- 두 원고 모두 frontmatter(기출 ID 포함)와 이미지 파일/참조는 불변. 소스 원문 일치 검사 후 수정 커밋 fc85f4313b35ffbd753bfa74de48dbd5d167e724, dee8c84e254bb9ca6d8e2e87f052afbf089e6e37. 공개 학습의 정보 보존과 독자적인 설명 목적이며 침해 확정 판정 아님.

## 배포 차단 상태

직전 head e2fb62be132fa8abc705aa140ebb312c7e27cac5의 GitHub check-runs 13개: 성공 3, 실패 9, skipped 1. 실패 로그 확인:
- publication 및 release/verify: sasugoldae.md 과거 승인 원고와 exact approved pending-release delta 불일치.
- review: hobyeongbaekma.md 과거 leading figure 제거만 허용하는 고정 원고 검사 불일치.
- browser-qa / responsive / verify: HTTP 또는 다른 assertion 실패. 특히 eta-event-tree 경로의 HTTP assertion 확인. 다른 브라우저 실패 원인은 오류 주변의 상세 actual/expected 및 실행 코드 추가 대조 필요.
- 빌드 이후 검증 단계에서 실패한 로그가 있으므로 모든 빌드 또는 모든 QA 성공으로 보고하지 않는다. 과거 보호 검사 완화/삭제 없이 의도된 원고 변화와 공개 경로를 반영하는 검증 설계가 필요. 이번 단계에서는 검증 스크립트를 수정하지 않았다.
- 최종 head에 대한 Build, CI 및 브라우저 성공 미확인. main 병합과 Production 배포 금지 상태.

## 누적

185편의 1차 검토는 유지. 이번 2편을 포함한 원고 수정 23편(매거진 18 + 챕터 5), 로고 썸네일 4장 대체 설정, 라이선스 2건. 이번 실제 소스/파일 확인 10종은 이전 141종 참조 인벤토리의 부분집합으로 중복 합산하지 않음. 전체 외부 원문 전수 대조 및 권리 확인 완료 아님. 다음에는 실패한 현재 공개 배포 검사를 우선 수리·검증하고 남은 권리 미확인 항목을 구분한다.
