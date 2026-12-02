# 2026-09-29 개선 검수 기록

대상: 현재 프로젝트의 Vite 개발 서버 5173 및 빌드 미리보기 4173. Windows / Codex in-app Chromium, Node.js 24.18.0. 공개 배포·실제 연락 발송 없음.

## 자동 시험과 빌드

- `npm test`: 9/9 PASS (최종 실행 약 0.53초).
- `npm run build`: PASS (최종 실행 4.03초). JS 39.78KB, CSS 253.51KB 비압축 출력. 자체 호스팅 폰트 자산 포함. 빌드의 plugin timing 안내는 오류가 아니다.
- 기하학 finite/unit sphere/Euler, 고정 mesh, 이메일 형식, 번역 fallback, 프로젝트·기술 source 참조 일관성 검증.
- 신호의 실제 adjacency 준수, 최대 hop, 분기, energy 감소, 입력 중단 후 신호·노드 flash 완전 소멸 PASS.
- 움직인 두 노드 좌표에서 head/tail 보간 값 PASS. 위치 이력을 저장하지 않고 현재 프레임 좌표 사용.
- 60fps 기준 36,000 step(가상 10분), 6 frame마다 과밀 주입: capacity 48 유지, peak 48, 동일 seed의 최종 신호·통계 일치. 주입 중단 후 600 step 이내 소멸. flash 배열은 mesh 정점 수로 고정.
- tap 판정: 정상 짧은 입력 허용. scroll/drag/long press/다른 pointer/UI 대상 차단 PASS.

## 실제 브라우저

| 항목 | 관찰 결과 |
|---|---|
| 네트워크 움직임 | 개발 검수 모드에서 선 위의 작은 빛·짧은 꼬리·수신 밝기와 느린 구조 움직임 확인 |
| 분기·상한 | desktop 관측 예: 도착 387, 분기 68, 현재 15, peak 49/72. mobile 관측: 도착 406, 분기 77, peak 48/48. 카운터는 관측 시점 값이며 성능 지표 아님 |
| 배경 클릭 | 캔버스 위 빈 배경 클릭 후 burst 0→1 |
| 일반 UI | KO/EN 조작 후 burst 1 유지. 프로젝트/기술/연락 조작 정상 |
| 화면 밖 | Work/Tools로 이동 후 running=false, time 고정 확인 |
| reduced-motion | 실제 브라우저 설정 reduce=true에서 time=0, running=false 확인. build에도 적용 |
| 고정 검수 | still=true, seed=7319, running=false, time=0. 재현 가능한 신호 snapshot |
| 아코디언 | desktop/mobile 펼침, Enter 열기·닫기, aria-expanded와 inert 전환 확인 |
| 기술 관계 | PostgreSQL 선택→HiPass/MediQ의 서로 다른 사용 방식 표시. MediQ 링크 Enter→해당 패널 열림·toggle-mediq 포커스 |
| 언어 | KO/EN 및 연락 상태 번역, 열린 상세 내용 유지 확인. 이미지 alt도 locale에 맞춰 갱신 |
| 연락 | 잘못된 이메일 오류. preview@example.com과 테스트 문구로 미연결 안내 확인. 실제 요청 전송 없음 |
| 콘텐츠 | 프로젝트 6개·기술 11개, 실제 source ID 연결. 가짜 PR/임의 기술/성과 제거 |
| 실제 이미지 | MediQ HTML 목업을 localhost에서 열어 DEMO/테스트 환자 확인·캡처, 홈페이지 로딩 확인 |
| build 콘솔 | warn/error 로그 없음 |

뷰포트/문서 scrollWidth: 360/345, 390/375, 768/753, 1280/1265, 1440/1425. 스크롤바 제외 폭이며 모두 가로 넘침 없음. 모바일 390px에서 hero·펼친 MediQ 상세·연락 폼, 360px 기술 카드, 768px 서비스/연락 배치, 1440px Work 목록을 시각 확인했다. 영문 연락 화면도 확인했다.

렌더러 pointer listener는 passive이며 preventDefault/pointer capture가 없다. 스크롤은 브라우저 기본 동작이다. 데스크톱 브라우저의 모바일 뷰포트에서 스크롤·클릭을 확인했으며 실제 휴대폰 touch gesture 시험으로 표현하지 않는다.

## 캡처

- [데스크톱 네트워크 정지](./desktop-network-still.png)
- [데스크톱 프로젝트 목록](./desktop-work-1440.png)
- [360px 기술 카드](./mobile-tools-360.png)
- [실제 MediQ 합성 목업 캡처](../../../public/images/mediq-mockup.png)

## 검수 한계와 후속

- 10분 시험은 시뮬레이션의 가상 시간 시험이다. 실제 브라우저 10분 heap 프로파일·FPS 측정·저사양 휴대폰 성능 검수는 수행하지 않았다. bounded collection 검증을 메모리 누수 전면 부재로 확대하지 않는다.
- 실제 iOS/Safari/Android 터치·장시간 실행, 탭 visibility 전환의 별도 반복 계측과 Canvas 비활성 환경 시험은 이번 브라우저 검수에서 미실행. visibilitychange/SVG fallback 경로는 코드로 유지했다.
- OS reduced-motion을 변경하지 않았다. `?debug=1&motion=preview`로 개발 환경에서만 일반 동작을 확인했다. production은 이 override를 무시한다.
- 개인별 역할과 공개 가능한 추가 화면·링크, 실환경 결과는 [콘텐츠 출처·미확정 사항](../../CONTENT_SOURCES.md)을 따른다. 읽을 수 없었던 GPT 답변은 근거로 사용하지 않았다.
- 연락 endpoint는 null, 초안 noindex 유지. 공개 배포·수신 서비스 연결·실제 전송은 후속 요청 범위다.
