# 나를 소개하는 웹페이지

외부 라이브러리 없이 순수 HTML / CSS / JavaScript로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API로 내 저장소 목록을 불러와 Projects 섹션에 카드로 보여 줍니다.

- **배포 URL**: https://fdyoung6-codyssey.github.io/1-1.portfolio/
- **저장소 URL**: https://github.com/fdyoung6-codyssey/1-1.portfolio

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](images/screenshots/desktop.png) | ![모바일 화면](images/screenshots/mobile.png) | ![다크 모드 화면](images/screenshots/dark.png) |

## 사용 기술

- HTML5 (시맨틱 태그: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리)
- JavaScript ES6+ (화살표 함수, 템플릿 리터럴, 구조분해 할당, `map` / `filter` / `forEach`, `fetch` + `async/await`)
- GitHub REST API, GitHub Pages
- 개발 환경: VS Code + Live Server, Chrome

## 주요 기능

| 기능 | 설명 |
| --- | --- |
| 반응형 레이아웃 | 모바일 퍼스트, 768px(태블릿) / 1024px(데스크톱) 브레이크포인트 |
| 햄버거 메뉴 | 모바일에서 ☰ 클릭 시 메뉴 열기/닫기 (`classList.toggle('active')`) |
| 부드러운 스크롤 | 메뉴 클릭 시 해당 섹션으로 부드럽게 이동 |
| 스크롤 탑 버튼 | 스크롤 300px 이상에서 표시, 클릭 시 맨 위로 이동 |
| 네비게이션 스타일 변경 | 스크롤 60px 이상에서 헤더 배경·그림자 변경 |
| 다크 모드 | 토글 버튼으로 전환, 로컬스토리지에 저장되어 새로고침 후에도 유지 |
| 스크롤 애니메이션 | Intersection Observer로 섹션이 화면에 들어오면 나타남 |
| 문의 폼 검증 | 빈 값 / 이메일 형식 검사, 입력칸 아래 에러 메시지, 제출 시 성공 메시지 |
| GitHub API 연동 | 내 저장소를 카드로 렌더링, 로딩 / 성공 / 에러(재시도) / 빈 상태 UI |
| 프로젝트 필터링 (보너스) | 언어별 버튼으로 카드 거르기 (`array.filter()`), API를 다시 부르지 않고 받아 둔 데이터만 다시 그림 |
| 시스템 다크 모드 감지 (보너스) | 저장된 설정이 없으면 `prefers-color-scheme`으로 컴퓨터 설정(다크/라이트)을 따름, 직접 고른 설정이 우선 |
| Hero 타이핑 효과 (보너스) | 제목이 한 글자씩 나타나고 끝에서 커서가 깜빡임 (`setTimeout`, 120ms 간격) |
| 폼 실제 메일 전송 (보너스) | Formspree로 문의 내용을 실제 이메일로 전송 (`fetch` POST + `FormData`), 보내는 중 / 성공 / 실패 표시 |

## 기준값

| 항목 | 값 |
| --- | --- |
| 스크롤 탑 버튼 표시 | 300px |
| 네비게이션 배경 변경 | 60px |
| Intersection Observer threshold | 0.2 |

## 상태 → 렌더링 흐름

1. **다크 모드**: 토글 클릭 → `currentTheme` 상태 변경 → `<html data-theme>` 변경 → 전체 색상 변경
2. **GitHub API**: 호출 → `projectsState.status`가 loading / success / error / empty로 변경 → Projects 섹션 다시 그리기
3. **문의 폼**: 입력 → 칸별 유효성 상태 변경 → 에러 메시지 표시 / 숨김
4. **필터 (보너스)**: 버튼 클릭 → `currentFilter` 상태 변경 → 고른 언어의 카드만 다시 그리기

## 폴더 구조

```
1-1.portfolio
├── index.html        # 메인 페이지
├── css/style.css     # 스타일시트
├── js/main.js        # 인터랙션, 폼 검증, GitHub API
├── images/           # 프로필 이미지, 스크린샷
└── README.md
```

## 실행 방법

1. 저장소를 클론합니다.
   ```bash
   git clone https://github.com/fdyoung6-codyssey/1-1.portfolio.git
   ```
2. VS Code로 폴더를 열고 `index.html`을 **Live Server**로 실행합니다.

## 참고

- GitHub API는 인증 없이 시간당 60회까지 호출할 수 있습니다. 횟수를 넘기면(403) 에러 화면과 재시도 버튼이 표시됩니다.