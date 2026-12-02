# 폰트와 의존성

프로젝트 화면의 폰트는 아래 npm 패키지에서 제공한다. 배포용 빌드에는 폰트와 함께 `public/legal/`의 라이선스 고지가 복사된다.

| 폰트 | 패키지 | 라이선스 파일 |
|---|---|---|
| Inter Variable | `@fontsource-variable/inter` | [Inter](./public/legal/Inter-LICENSE.txt) |
| Noto Serif KR | `@fontsource/noto-serif-kr` | [Noto Serif KR](./public/legal/Noto-Serif-KR-LICENSE.txt) |
| Geist Mono Variable | `@fontsource-variable/geist-mono` | [Geist Mono](./public/legal/Geist-Mono-LICENSE.txt) |
| Pretendard Variable | `pretendard` | [Pretendard](./public/legal/Pretendard-LICENSE.txt) |

모두 SIL Open Font License 1.1로 배포되는 폰트다. 앞의 세 고지는 설치 패키지의 LICENSE에서 복사했다. Pretendard는 설치 패키지 CSS의 저작권·Reserved Font Name 고지와 동일한 OFL 1.1 본문을 함께 보관했다.

Vite와 Prettier는 개발 도구다. 정확한 의존성 버전은 `package-lock.json`에 기록되어 있다. 예시 도구 아이콘은 문자 기호이며 공식 브랜드 로고 자산으로 제공하는 것이 아니다.

기준 사이트 캡처는 비교 자료로만 `docs/evidence/`에 보관한다. 배포 자산에 포함하지 않는다. 프로젝트 미리보기는 이번 구현에서 작성한 설명용 도식이며 타인의 실제 프로젝트 이미지를 복제한 것이 아니다.
