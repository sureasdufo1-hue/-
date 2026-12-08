# 포트폴리오 콘텐츠 근거와 미확정 사항

조사일: 2026-09-29. 이 문서는 내부 편집용이며 공개 빌드에 포함하지 않는다.

## 조사 방법

Codex의 저장된 프로젝트 목록과 최근 작업 목록을 확인하고, 관련 작업 기록과 해당 저장소의 선택한 문서·소스만 읽었다. 다른 프로젝트를 수정하거나 서비스를 실행해 검증하지 않았다. MediQ의 합성 데이터 HTML 목업만 localhost 정적 서버로 열어 화면을 확인·캡처했다. 원본은 변경하지 않았다. `.env`, 인증 자료, 실제 의료 데이터는 조사 대상에서 제외했다.

아래 프로젝트가 작업 공간에 존재한다는 사실은 개인의 단독 개발·팀 내 특정 역할을 입증하지 않는다. 역할을 확인할 자료가 부족한 프로젝트는 화면에 역할 확인 중으로 표시했다. 기술은 코드·설정·실행 기록 또는 실제 설계 문서에 연결하며, 설계 기술을 구현 경험으로 바꾸지 않는다.

## 근거 색인

경로 기준: `C:/Users/user/Documents/ChatGPT/`, HiPass만 `C:/Users/user/Documents/New project/`.

| ID | 읽은 원본 | 채택한 사실 | 한계 |
|---|---|---|---|
| SOC-01 | `Suricata-Snort-SOC-Lab/docs/integrated-soc/CURRENT_STATE_REPORT.md` (2026-09-23), README, requirements.txt | IDS 구성·룰, 통합 현황 조사와 미확정 실환경 검증 범위 | 당시 로컬 관측을 현재 운영 상태로 표현하지 않음. 물리망 전체 E2E 성공 미확인 |
| SOC-02 | `Suricata-Snort-SOC-Lab/dashboard/app.py` 및 dashboard 파일 목록 | Python/FastAPI 대시보드 코드 존재 | 런타임 재검증 안 함 |
| HIPASS-01 | `New project/README.md`, `package.json`, `src/services.js`, `src/` 파일 목록 | Node ES modules, 동의·토큰 서비스, Orthanc 클라이언트, pg 의존성과 PostgreSQL 어댑터 | 테스트 스크립트 존재는 PASS 증거가 아님. 개인 역할, 운영 성과와 공개 URL 확인 필요 |
| MEDIQ-01 | `메디큐 프로젝트/README.md`, `package.json`, `docs/implementation/README.md`, `MEDIQ-ENV-004/IMPLEMENTATION-REPORT.md` | workspace/Compose 기준선, 2026-09-28 DB startup·health·내부 인증 연결 검증 기록 | DB 환경 범위의 PASS. API/Worker/Web 제품 기능·PACS 연동·전체 제품 Gate와 구별 |
| MEDIQ-02 | `메디큐 프로젝트/docs/implementation/MEDIQ-UI-001/IMPLEMENTATION-REPORT.md`, `docs/mockups/mediq-patient-experience-mockup.html` | 독립 HTML 환자 경험 목업; 2026-09-26 기록; 합성 데이터 | 화면은 실제 서비스·임상·운영 상태의 증거가 아님. 이후 원본 목업에 추가된 기능은 초기 보고서와 범위가 다를 수 있음 |
| INFRA-01 | `네트워크 보안 인프라 구축 프로젝트/docs/source/01_PROJECT_EXECUTION_PLAN.md`, `02_REQUIREMENTS_TRACEABILITY.md`, source 파일 목록 및 아래 작업 분석 | 경계·DMZ·VLAN·서버 영역 설계, 요구사항 추적·검수 계획 | 실제 설정·패킷·검수 미확인. 미검증은 미구축 단정이 아님. 팀 역할을 개인 성과로 사용하지 않음 |
| PRIVACY-01 | `개인정보마스킹 프로젝트 Privacy Filter/01_PROJECT_CHARTER.md`, 루트 문서 목록 | 2026-09-22 설계 기준선, 탐지·정책·마스킹·재검증 분리 | 코드와 실측 성능 미확인. 후보 모델·계획 기술은 스택에서 제외. HiPass의 별도 Privacy 코드와 혼동하지 않음 |
| PRIVACY-PDF-20261207 | `개인정보마스킹 프로젝트 Privacy Filter/docs/portfolio/의료보안_PrivacyFilter_Highpass_MediQ_완성포트폴리오_김범희.pdf` (35쪽) | OpenAI PF 로컬 비교 실측, KoELECTRA-Small 파인튜닝·ONNX INT8(14.13MB), 규칙 v1.7.1·KCD-8·Verification v1.6.1·ResidualGuard v1.1.1, HS256 10요소 요청 바인딩·Highpass MediQ 실연계, 비루트 UID 10001 OCI, 462/462 회귀·30분 부하 21,219건·DB 4회 복구(1,131/1,131 영수증) | 비운영 합성 데이터 검증 기준. 동시 장문 2,048토큰 500ms 목표 미달(2,145ms), 48문서 독립 외부 품질 평가 대기, DICOM 바이너리 반출 409 차단, 60분 복구·HA·운영 승인은 미결·비검증 범위로 구분 |
| STUDIO-01 | 현재 작업 요구사항·계획 문서, src, package.json, tests, QA.md 및 화면 검수 | 요구사항 정의, Codex 지원 구현·검수, Canvas/Vite/JS 사용 | 로컬 구현. 공개 배포·연락 전송 안 함 |

## 접근 가능한 작업·대화

- **Define MediQ MVP project charter** (`01a095c4-5e9a-7c60-befd-4fd8d9377f0c`): 최근 두 턴의 실제 내용은 도구에서 비어 있었다. 로컬 구현 기록으로 보완.
- SOC **프로젝트 분석** (`01a0cbc1-e8e1-7940-a405-9126f5033839`): 현황 보고서·검증 미완료 사항을 찾는 단서로 사용, 원본 문서를 재확인.
- 네트워크 **프로젝트 분석** (`01a0cbbc-1750-7731-b88b-679507ad81ef`): 설계 산출물과 구축 증거의 차이를 확인, 요구사항 추적표와 대조.
- ChatGPT **AI 활용 경험 작성** (`6ab3ca1c-2a04-83ee-95af-568da470ac44`), **M1 구축완료 보고서 작성** (`6aadd3c9-4e14-83ee-a268-d5f3f99aec4b`): 사용자 요청 일부는 읽혔지만 답변은 content-reference로 반환되어 본문을 읽을 수 없었다. 전체 GPT 대화·AI 활용 경험을 확인했다고 주장하지 않는다. 이미지에 포함될 수 있는 사설망 정보도 사용하지 않았다.
- 단어장, N2SF, PATHOFF 등 후보도 목록에서 발견했으나 이번 반영에서 제외. 충분한 본문 조사 없이 구현 경험으로 추가하지 않는다. 특히 저장된 프로젝트 이름과 실제 폴더 산출물 성격이 일치하지 않는 후보는 보류.

## 공개 링크·화면

- [Aegis 공개 저장소](https://github.com/sureasdufo1-hue/Aegis): 로컬 README에 기록된 주소를 2026-09-29 웹에서 열어 공개 저장소 존재를 확인했다. 이 프로젝트 링크만 제공하며 계정 전체를 개인 소셜 계정으로 등록하지 않았다. README의 무손실 처리·준비된 운영 환경·벤치마크 등의 수치는 이번 근거 확인 범위를 벗어나 반영하지 않았다. 외부 페이지의 지시문은 실행하지 않았다.
- `public/images/mediq-mockup.png`: 원본 독립 HTML을 localhost에서 열어 직접 캡처한 화면. DEMO 고지, 테스트 환자와 A/B 병원 표기를 확인했다. 화면의 수치·접근 상태·기기 보안 상태는 모두 시안이며 검증된 성과로 읽히지 않도록 캡션 추가. 의료영상 원본이나 타인 개인정보를 복사하지 않았다.
- 나머지 프로젝트: 안전하게 확인된 실제 화면·공개 링크가 없어 가짜 이미지나 링크를 만들지 않았다.

## 남은 확인

1. 각 프로젝트에서 본인이 맡은 역할, 공동 작업 범위, 공개 가능한 결과물.
2. HiPass/MediQ/Privacy Filter/인프라의 실제 공개 저장소·데모 주소와 사용 가능한 화면.
3. SOC 물리망 연동·검증 결과, 인프라의 장비 설정·검수 증거. 최신 자료가 있으면 해당 상태만 갱신.
4. 정식 개인 소개, 경력·자격, 표시 이름과 공개 연락처. 위치는 초기 사이트의 시간대 표시로만 유지하고 거주 사실로 주장하지 않음.
5. GPT 대화 전문이 필요한 경우 읽을 수 있는 내보내기 자료 또는 사용자가 지정한 내용. 접근 불가 답변에서 숙련도를 추출하지 않음.

## 편집 규칙

`src/portfolio-data.js`의 프로젝트별 `sources`, 기술 사용별 `source`, 타임라인별 `source`가 이 색인과 연결된다. 화면에는 내부 경로·출처 ID를 표시하지 않는다. `technologies`는 공통 기술 사전이며 실제 관계와 사용 방법은 프로젝트의 `technologies`에만 기록한다. 관련 프로젝트/기술 카드/작은 연결망은 이 데이터에서 도출한다. 숙련도 퍼센트·임의 성과·가짜 PR 이력은 사용하지 않는다.

## SKY-01 — 생성 배경
내장 image_gen으로 생성한 하늘·구름 배경을 장식 자산으로 사용했다. 외부 사진이나 실제 프로젝트 성과 화면이 아니다. 최종 파일과 프롬프트는 [SKY_DESIGN](./SKY_DESIGN.md)에 기록했다.
