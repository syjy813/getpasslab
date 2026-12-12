# 공개 콘텐츠 저작권 위험 검토 · 2차 체크포인트 (2026-12-12 KST)

기준 main: `58a252780424fff96ff6ee09a82702cbd11f413b`. 작업 PR #366, 브랜치 `fix/public-copyright-risk-20261212`. 이전 1차는 호병백마·사수골대 19편의 후기 관련 문단·출처 검토 및 15편 재집필. 이번 작업은 공개 학습 챕터의 그림 참조와 제작 기록 검토이며 법률상 침해 여부의 확정이나 외부 원문 유사도 전수검사가 아니다.

## 범위와 방법

- `AGENTS.md`, `CHAPTER_WRITING_GUIDE.md`(직전 단계), 학습 이미지 디자인 시스템 v1.3 §§1–5의 원본/파생본·제작 근거 확인 규칙을 적용. 챕터 holds 212개와 consolidation 182개, 현재 공개 검사 기준 136편 확인.
- 아래 두 자격증의 35개 원고에서 완료 상태, hold/consolidation 제외 여부(파일 slug 기반 선별), 이미지 경로 및 출처/교재/원본/인용 관련 문구를 조회. 원본 이미지 파일의 픽셀 육안 확인, 외부 원본과의 유사도 비교, 실제 dist 및 브라우저 검증은 하지 않았다.
- 동일 이미지 반복 표시 및 스크립트는 자산 수에 포함하지 않음. 확인한 소스 참조는 소방 28종(14편), 에너지 24종(7편). 나머지 14편은 이번 패턴에서 이미지 참조가 없었다.
- 학습용 SVG/생성 이미지 제작 기록은 유지 판단의 근거이지만, 승인 여부와 원저작물 이용 권리는 별개다. 자료의 출처를 숨기거나 이용 허락을 추정하지 않는다.

## 소방안전관리자 2급 (18편)

| 챕터 slug | 참조 이미지 파일명 | 확인 수준 |
|---|---|---|
| fire-emergency-plan-contents | — | 소스 |
| gas-system-pretest-safety | gas-discharge-methods-v2.svg, gas-pretest-safety-stages-v1.svg, gas-actuation-feedback-v1.svg | 세부 제작 이력 추가 대조 |
| p-receiver-indicators-switches | receiver-normal-major-v2.svg, receiver-operation-full-panel-v2.webp, receiver-transmitter-full-panel-v2.webp | WebP 두 장 생성/편집 기록, SVG 개별 이력 추가 |
| preaction-cross-zone-test | preaction-water-supply-v2.svg, preaction-full-panel-v2.webp | WebP 생성 기록, SVG 개별 이력 추가 |
| pump-control-panels-states | pump-control-full-panel-v2.webp | 사용자 승인 PNG→WebP 동일 픽셀 기록. 최초 PNG의 권리/생성 경위 추가 확인 |
| pump-performance-tests | pump-test-system-full-v2.webp, pump-performance-reading-v2.svg | WebP 생성 기록, SVG 개별 이력 추가 |
| vulnerable-evacuees-assistance | apartment-evacuation-decision-v1.svg | bulk 브리프 파일명 일치 |
| building-area-height-floors | — | 소스 |
| combustion-elements | combustion-triangle-v1.svg, flammability-range-v1.svg, gas-detector-heights-v1.svg | bulk 브리프 파일명 일치. 교재 측정 조건 표기는 사실 검증 대상으로 보존 |
| detector-placement-count | heat-detector-diaphragm-v1.svg, optical-detector-principles-v1.svg, detector-grid-placement-v1.svg | bulk 브리프 파일명 일치 |
| fire-pumps-piping-components | pump-system-overview-v2.svg, circulation-relief-section-v1.svg, pressure-chamber-parts-v1.svg | 세부 제작 이력 추가 대조 |
| indoor-hydrant-water-performance | hydrant-water-tank-v1.svg, shared-tank-effective-section-v1.svg | 전자 bulk 브리프 일치, 후자 개별 이력 추가 |
| management-target-grades | appointment-timeline-v1.svg | bulk 브리프 파일명 일치 |
| manager-duties-owner-responsibility | — | 소스 |
| penalties-administrative-fines | — | 소스 |
| self-inspection-types-schedule | inspection-report-timeline-v1.svg | bulk 브리프 파일명 일치 |
| sprinkler-types-operation | sprinkler-standby-v1.png, wet-test-valve-assembly-v2.svg | PNG 최초 공개 감사의 승인 생성 원본 기록 확인, SVG 개별 이력 추가 |
| stored-pressure-extinguisher-gauge | extinguisher-pressure-gauge-v1.svg | bulk 브리프 파일명 일치 |

기록: [bulk 그림 브리프](2026-10-14-fire-safety-level2-bulk/image-briefs.json), [원본 참고 그림 재사용 판단](2026-10-14-fire-safety-level2-bulk/reference-image-assessment.json), [최초 공개](2026-10-14-fire-safety-level2-launch/README.md), [전체 판 3장](2026-10-27-fire-full-panels/README.md), [후속 신규 4장](2026-10-27-fire-five-full-panels/README.md), [교재 대조 그림 브리프](2026-10-18-fire-level2-textbook-corrections/image-briefs.md). 28종 중 bulk 브리프와 정확한 파일명 일치 11종. 이외 기록의 범위와 파일 버전을 구분한다.

## 에너지관리기능사 (17편)

| 챕터 slug | 참조 이미지 파일명 | 확인 수준 |
|---|---|---|
| boiler-auxiliary-equipment | boiler-feed-pump-cavitation-v2.webp | PR #347 승인 그림 교체 기록. 최초 원본 경위 추가 |
| boiler-control-systems | — | 소스 |
| boiler-efficiency-heat-balance | — | 소스 |
| boiler-installation-combustion | — | 소스 |
| boiler-operation-basics | — | 소스 |
| boiler-operation-maintenance | — | 소스 |
| boiler-piping-insulation | pipe-expansion-{loop,sleeve,bellows,swivel}-illustrated-v1.webp | 새 생성 원본 PNG 4개→WebP 기록 |
| boiler-protection-devices | — | 소스 |
| boiler-types-construction | boiler-shell-{flue,fire-tubes,combined}-illustrated-v2.webp, boiler-water-{natural,forced,once-through}-illustrated-v2.webp | 생성 일러스트 및 6장 후속 교정 기록 |
| boiler-water-treatment | — | 소스 |
| boiler-work-safety | — | 소스 |
| burners-furnaces-atomization | draft-{natural,forced,induced,balanced}-mobile-v2.svg | 사용자 PNG 참조→독자적 개념 SVG 경위와 후속 모바일 생성 커밋 확인. 개별 파일의 최초 참조 자료 권리 추가 |
| energy-laws-and-inspection | — | 소스 |
| heating-load-radiators | heating-load-paths-v1.svg, radiator-mean-temperature-v1.svg, radiator-sections-v1.svg | 학습용 SVG 3개 신규 제작 기록 |
| heating-systems | heating-expansion-{open,diaphragm}-illustrated-v2.webp | 기존 SVG 기반 생성 교정 기록 |
| insulation-materials | — | 소스 |
| steam-traps-condensate | steam-trap-{float,bucket,bimetal,disc}-illustrated-v1.webp | 생성 도안의 기술 근거 및 수정 기록 |

기록: [통풍](2026-09-28-energy-draft-image-baseline.md), [보일러 생성 그림](2026-09-29-boiler-illustration-review.md), [보일러 교정](2026-09-30-boiler-flow-correction.md), [신축이음](2026-09-30-piping-expansion-visuals.md), [팽창탱크](2026-09-30-heating-expansion-image-refresh.md), [방열기](2026-09-30-heating-load-radiators-visuals.md), [증기트랩](2026-09-30-steam-trap-visuals.md).

## 이번 변경: 재배포 라이선스 보존

- public/fonts/PretendardVariable.woff2가 저장소에서 제공되나 별도의 라이선스 고지 파일을 트리에서 찾지 못했다. upstream Pretendard v1.3.9 LICENSE (blob c0592ca0072da4537bdc064eb935d88e9bb4361d)를 `public/fonts/Pretendard-LICENSE.txt`에 원문 그대로 추가. 출처 https://github.com/orioncactus/pretendard/blob/v1.3.9/LICENSE . 실제 배포 폰트 버전과 내장 저작권/라이선스 메타데이터는 바이너리 대조가 필요하다.
- package-lock의 KaTeX 0.16.47 MIT 확인, 정확한 태그의 LICENSE (blob 37c6433e3bedca7a97e08fe35d98582a5f7bac0c)를 `public/licenses/KaTeX-LICENSE.txt`에 추가. 출처 https://github.com/KaTeX/KaTeX/blob/v0.16.47/LICENSE . 수식 글꼴에 적용되는 별도 조건/내장 OFL 메타데이터도 확인해야 하므로 이 파일 추가만으로 모든 폰트의 라이선스 검토가 완료된 것은 아니다.
- 폰트 바이너리 및 UI 변경 없음. 위 두 파일은 정적 빌드에 포함될 예정이지만 현재 빌드/HTTP 응답 미검증. 원문 고지는 삭제 대상이 아니다.

## 기출 이미지 격리

- [산업안전 기출 이미지 보완 기록](2026-08-09-industrial-safety-question-image-remediation.md)은 PDF에서 75개 PNG를 추출했으며 권리 위험을 미해결로 명시. 공개 원고와 구별.
- 기준 main의 `scripts/check-public-learning-release.mjs`는 dist에서 원본 문항 이미지의 파일명 패턴 및 문제 데이터 미생성을 검사한다. `astro.config.mjs`의 omitQuestionImages는 비공개 설정일 때 원본 문항 ID 자산을 제거한다. 기존 배포 기록은 PASS였으나 이번에 실제 dist/Production을 재실행하지 않았다.
- public/ 트리 232개 파일의 이름을 조회했으며 질문 원본 이미지나 PDF라는 이름의 파일은 확인되지 않았다. 이름만으로 원본 여부를 확정할 수 없고, 직접 URL 접근 가능한 다른 public 정적 자산의 권리 검토는 남아 있다. 공개 중단 원고 및 기출 데이터는 이번 사용자 범위에서 수정하지 않는다.

## 남은 작업 / 재개 기준

- 1차 시리즈 19편 + 이번 챕터 35편 = 54/185편의 제한적 선별 검토. 나머지 매거진 30편과 자격증 101편(산업안전기사·컴활 2급 등) 우선 조회, 정확한 public route 목록과 대조.
- 전체 이미지 실제 파일 및 원본/라이선스 대조, 외부 교재·기사·후기 표현 및 구성 유사도 검증, 공식 출처별 실제 사용 범위 검토, 파일 노출 경로 검사 미완료. 전체 권리 클리어런스 완료로 표시 금지.
- 이번 2차에서 명백한 외부 도판 복제로 확정된 학습 이미지는 찾지 못했으므로 챕터 원고/그림을 임의 삭제하지 않았다. 확인되지 않은 이미지에 대해서는 교체 후보로 관리하고, 검증된 독자 그림 또는 동일 판단 정보의 원고 대체안을 적용한다.
- 기존 PR #366의 15편 수정은 유지한다. 빌드·CI·브라우저 및 Production 검증 미수행, 병합/배포하지 않음.
