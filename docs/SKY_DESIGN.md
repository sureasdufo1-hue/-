# 맑은 하늘 디자인 적용 — 2026-09-29

콘셉트: 하늘 아래 연결되는 생각과 프로젝트. 이번 사용자 지시가 초기 원본 사이트 재현 우선순위보다 우선한다. 아이보리·명조·여백은 유지하고 하늘·구름·청회색과 청록 강조를 추가했다.

## 자산과 생성 기록

외부 사진은 사용하지 않았다. 내장 image_gen 도구로 신규 생성한 배경이다. imagegen 스킬의 built-in 경로를 사용했으며 API CLI는 사용하지 않았다. 특정 장소의 실사 사진이나 프로젝트 성과 이미지가 아니다. 원본 출력은 Codex generated_images의 `exec-fdc0137e-0a1c-4b5e-b37a-8a621e266dc7.png`다.

프로젝트에 저장한 최종 자산:

- `public/images/clear-sky.webp`: 1536×1024, 26,130 bytes.
- `public/images/clear-sky-small.webp`: 768×512, 8,254 bytes.

사용자 요청에 따라 Pillow로 크기 조정·WebP 압축만 수행했다. 외부 저작물의 라이선스·출처를 임의로 붙이지 않는다. 기존 MediQ 화면의 합성 목업 고지와 프로젝트 데이터는 변경하지 않았다.

최종 생성 프롬프트:

> Use case: photorealistic-natural. Asset type: wide website hero background photograph, landscape 3:2. Create a beautifully clear pale blue daytime sky with a few soft natural white cumulus clouds scattered toward the far left and right edges and lower corners. Broad empty blue sky in the central 55% for dark serif website typography. Upper sky gentle light azure, lower sky almost white with warm atmospheric haze, seamlessly suitable for fading into ivory. Airy, quiet, natural photographic texture, subtle cloud volume, bright diffused daylight. No ground, no horizon line, no sun disk, no flare, no birds, no buildings, no people, no typography, no graphic network, no logo. Clouds occupy only about 20% of the image. Avoid dramatic dark clouds, oversaturation or busy detail. This is a background asset alone, not a website mockup.

## 구현

- `src/sky.css`: 공통 하늘/강조/본문/포커스 토큰과 시각적 보완. 짙은 청회색 제목, 선택 기술·메뉴의 옅은 하늘색, 청록 강조점. 기존 `--red` 참조는 청록 토큰의 별칭으로 연결.
- 히어로는 gradient fallback → 사진 → 아이보리 fade → Canvas → 제목·UI 순서. `pointer-events:none`인 sky-layer는 입력을 가로채지 않는다.
- 이미지는 srcset, 장식용 alt="", 히어로 fetchpriority high, 연락 영역 lazy. 모바일은 24% 위치의 cover crop으로 구름 비율을 보존한다.
- CSS transform만으로 80초 왕복 이동. 큰 이미지의 매 프레임 blur/filter와 별도 RAF는 없음.
- `atmosphere.js`: 각 영역의 IntersectionObserver, visibilitychange, matchMedia에 따라 CSS animation-play-state 제어. 일반 reduced-motion과 ?still에서는 정적. HMR observer/listener 정리.
- 기존 개발용 `?debug=1&motion=preview`에서만 구름과 Canvas의 일반 동작을 함께 검수 가능. production은 해당 override 무시. `?debug=1&sky=missing`도 개발용 실패 재현 전용.
- 연락 영역은 같은 자산을 낮은 opacity로 사용하고 불투명도 높은 흰 폼을 유지한다. 실제 전송 endpoint는 null.
- MediQ 실제 미리보기를 상세 DOM의 맨 앞에 배치했다. 데스크톱은 넓은 화면 다음 2열 설명, 모바일은 화면→목표→역할→구현→확인 결과 순서. 이미지 없는 프로젝트는 텍스트 구성 유지.

## 검수

- 기존 자동 시험 9/9 PASS: mesh·신호 adjacency/분기/감쇠/소멸/상한/현재 좌표·입력 판정·콘텐츠·이메일·번역.
- 최종 build PASS, 3.23초. JS 40.98KB / CSS 257.11KB 비압축. 새 프레임워크·런타임 의존성 없음.
- 1280px 데스크톱과 390px 모바일에서 실제 브라우저로 하늘·제목·돔·프로젝트 화면·연락 폼 시각 확인. 추가 폭 검수는 아래 최종 기록에 기입.
- 신호 누적 도착·분기 관찰, 배경 클릭 burst 0→1, 메뉴·언어 조작에서 전파 없음. Work 이동 후 Canvas running=false 및 hero skyRunning=false.
- 개발 동작 모드의 cloud-drift 80s와 transform 변화 확인. 일반 reduced-motion에서 animation=none. still에서 양쪽 sky paused, Canvas time=0/running=false.
- 개발 실패 재현에서 image hidden=true, skyFallback=true. 영문 제목·본문과 돔은 대체 그라데이션 위에서 정상 표시. 해당 모드의 의도된 404는 정상 페이지 오류와 구분.
- MediQ 상세 첫 자식 actual-preview, 모바일 Enter 펼침·실제 이미지와 DEMO 캡션·설명 순서 확인.
- 연락 폼에 테스트 이메일 입력 후 ‘전송되지 않았습니다’ 표시 확인. 실제 연락 전송·공개 배포 없음.

실제 휴대폰 터치·저사양 FPS·장시간 heap·Safari와 광범위한 대비 자동 분석은 수행하지 않았다. 기존 프로젝트의 본인 역할·실환경 결과·공개 링크 확인 과제는 [CONTENT_SOURCES](./CONTENT_SOURCES.md)에 그대로 남아 있다.

### 최종 빌드 브라우저 확인
360px production에서 가로 넘침 없음, reduced-motion cloud animation=none/skyRunning=false 확인. Canvas 기술 선택에서 실제 관련 프로젝트와 적용 방식 표시. 정상 production 콘솔 오류 없음. 390px 개발 상세·연락, 1280px 히어로도 확인했다.
캡처: [데스크톱](./evidence/2026-09-29/sky-desktop.png), [모바일](./evidence/2026-09-29/sky-mobile.png).
