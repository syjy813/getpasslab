# 외부 자산·원문 대조 체크포인트 (2026-12-12 KST)

기준 main 58a252780424fff96ff6ee09a82702cbd11f413b, PR #366. 직전 185편의 1차 선별 결과 유지. AGENTS.md의 직전 확인 버전 및 ARCHITECTURE.md, CODING_RULES.md의 식별자·단일 정본·검증 원칙 적용. 이번에는 실제 파일을 조회해 고위험 목록 썸네일 4장과 대체 이미지 4장을 육안 확인했다.

## 기업 로고

| slug | 기존 로고 포함 파일 Git blob | 로고 없는 기존 대표 파일 Git blob |
|---|---|---|
| hanfms | d7ab27ce5fdd51bfd31245f01dd5f67f3eb5cac0 | a378228d694d23b3130b7f70c191b2b2b098466c |
| postal-facilities | 56204db8254b1f9c541def275b9024f75f264fc6 | ba0847bf96b79f45a0c9a355dfb7481c27418164 |
| korailtech | acd8e58cda0eefc5917501a2e2b73dbe7bfa7c4b | 882210dcacad511cfd50feee0b10a61717757eba |
| kamcofmc | b04c204b98dd852fd9cef238e185a85e6cb6d317 | d0f009a6bd6c9c054f53d9c2831fe64d258d535d |

4개 목록 이미지는 기업 표장을 포함했다. 공식 사용 허락을 확인하지 못했으므로 독자에게 필수적이지 않은 외부 표장을 보수적으로 제외한다. 침해 여부 또는 상표권 위반의 법률 판단은 아니다.
- src/config/retiredFacilityLogoThumbnails.json에 제외 대상과 기존 대표 이미지 경로 기록.
- FacilityCard.astro의 4개 전용 목록 매핑 제거. 기존 1440×1080 대표 이미지로 fallback. 1536×1024 목록 전용 이미지와 달리 4:3 원본이므로 실제 3:2 카드 크롭/가독성 확인은 남아 있다.
- astro.config.mjs의 build:done에서 로고 파일 4개를 dist에서 제거. 원본 파일은 기존 승인 자산의 복원 가능성과 이력 보호를 위해 저장소에 그대로 유지. 로컬 개발 서버 및 공개 GitHub 원본은 별개다.
- 기존 썸네일 QA는 원본 해시 보존, 해당 빌드 파일 부재와 fallback의 1440×1080 치수, 목록 이미지 경로를 검사하도록 보완. check-public-learning-release.mjs에 빌드 파일 부재, fallback 존재, HTML 참조 부재 및 --production의 HTTP 404 검사를 추가.
- 원격 수정 후 네 slug의 기존 매핑 부재, fallback 경로 및 빌드 제외/검사 코드 존재를 소스에서 재확인. Build/브라우저 실행 결과 아님. 직전 커밋 c8d6b0316ef5d4c470e832ce1d2b61b5a5217657 기준 check-runs 12개, 1개 in_progress 및 11개 queued 조회. 최종 head의 성공 결과를 주장하지 않음.

## 기출 이미지와 공개 범위

- 기준 main Git tree의 src/assets/questions/ 파일 142개: 산업안전 79, 에너지 32, 컴활 31. 전부 기존 omitQuestionImages hook의 문항 ID 추출 정규식에 해당. public/에는 질문 ID/질문 폴더/PDF 이름 패턴에 맞는 파일 0개. 이 결과는 파일명과 소스 설정 확인에 한정하며 최종 dist의 실제 파일 부재를 새로 증명하지 않는다.
- deploy.yml의 SITE_QUESTION_PRACTICE=false, SITE_ADVERTISING=false와 dist/_astro 원본 문항 이미지 검사 확인. 2026-08-09 산업안전 원본 이미지 보완 기록은 PDF 추출 75개 및 권리 미해결을 명시한다.
- 현재 GitHub API 저장소 메타는 visibility=public, private=false. 사이트에서 문제·그림을 제외하더라도 GitHub 원본/이력은 별개 공개 범위다. 사용자 요청의 운영 사이트 범위에 맞춰 원본 기출 파일·저장소 공개 설정·이력은 변경하지 않았다. 저장소 자체의 공개 범위와 권리 문제는 별도의 사용자 결정 필요.
- 실서버 직접 HTTPS 요청은 DNS 실패. 웹 조회의 홈페이지는 4개월 전 캐시였으며 practice-data/industrial-safety.json 및 로고 이미지 URL은 웹 도구에서 접근 불가로 반환됨. HTTP 404나 현행 사이트 상태를 확인했다고 표시하지 않는다. 배포 후 새 환경에서 실제 HTTP 응답 확인 필요.

## 외부 원문 비교

- 하수처리장 후기 no=309413 원문 열람. 기존 원고에서 해당 후기의 작업·냄새 관련 서술을 사용했던 점 확인. 직전 수정 원고는 개인 경험의 구체적 내용과 직접 링크를 삭제하고 업무분장/안전관리 판단으로 전환했다. 남은 일반적 업무 개념과 원문의 표현은 구별한다. no=530078은 접근 실패하여 원문 대조 미완료.
- 다른 매거진·자격증의 외부 원문 전수 대조, 이미지 최초 제작 경위/권리, 기존 티스토리 작성자·권리자 확인, 기타 공개 자산 및 라이선스 최종 검증은 남아 있다.
- 전체 저작권 클리어런스 완료 또는 AdSense 승인 보장 아님. main 병합 및 Production 배포 미수행.
