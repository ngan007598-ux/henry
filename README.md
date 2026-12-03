# SceneDeal Credit Gift Card — Web Package

## 실행

`index.html`을 최신 Chrome, Edge, Safari 또는 Firefox에서 연다. 별도 서버나 설치가 필요 없는 정적 사이트다.

로컬 파일 보안 정책으로 웹폰트가 차단되면 시스템 기본 글꼴로 표시되지만, 콘텐츠와 기능에는 영향이 없다.

## 구성

- `index.html` — 좌측 목차 / 우측 본문 반응형 웹 문서
- `styles.css` — 데스크톱, 태블릿, 모바일, 인쇄 스타일
- `script.js` — 스크롤 목차, 카드 필터, 이미지 확대, 모바일 메뉴
- `master-plan.md` — 통합 마스터 기획 원문
- `assets/cards` — 최종 카드 8종 ($10/$30/$50/$100 각 2종)
- `assets/originals` — 사용자가 제공한 원본 카드 9장
- `assets/illustrations` — 생태계, 가맹점 QR, 원장·보안 섹션 이미지

## 공개 배포

이 패키지는 GitHub Pages, Cloudflare Pages, Netlify 등 정적 호스팅에 그대로 올릴 수 있다. 현재 파일 자체에는 공개 배포 URL이 포함되어 있지 않다.

## 검수 기준

- 모든 내부 목차 링크가 존재해야 한다.
- 카드 이미지 파일명과 권종이 일치해야 한다.
- 모바일 390px, 태블릿 768px, 데스크톱 1440px에서 가로 스크롤이 없어야 한다.
- 콘솔 오류와 누락된 로컬 자산이 없어야 한다.
