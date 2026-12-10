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

## 설계 이유

### 1. 모바일 퍼스트로 작성한 이유
- **작은 화면이 가장 까다롭다:** 좁은 화면에서 꼭 필요한 내용만 먼저 배치하고, 화면이 커질 때 `@media (min-width: ...)`로 여유 공간을 활용하는 편이 반대 방향(데스크톱에서 줄이기)보다 덜 깨진다.
- **CSS가 단순해진다:** 기본 스타일은 한 줄(1열) 배치라 규칙이 적고, 큰 화면에서 바뀌는 부분(메뉴 가로 배치, About 좌우 배치, 제목 크기)만 덧붙이면 된다.
- **성능과 접근성:** 모바일 기기는 기본 스타일만 읽고 끝나서 불필요한 덮어쓰기가 줄고, 1열 배치라 화면 낭독기와 키보드 이동 순서가 HTML 순서와 같다.
- **브레이크포인트 768px / 1024px:** 768px은 태블릿 세로 폭으로 메뉴를 가로로 펼칠 여유가 생기는 지점, 1024px은 노트북 폭으로 제목과 사진을 더 크게 보여 줄 수 있는 지점이라 이 두 곳을 기준으로 삼았다.

### 2. Flexbox와 Grid를 나눠 쓴 이유
| 위치 | 선택 | 이유 |
| --- | --- | --- |
| 네비게이션 | Flexbox | 로고와 메뉴를 한 줄(1차원, 가로축)로 놓고 양 끝으로 벌리는 정렬이라 `justify-content: space-between`과 `margin-left: auto`로 충분하다. |
| About | Flexbox | 사진과 글 **두 요소의 방향만** 바꾸면 되므로 `flex-direction: column → row` 한 줄로 모바일·데스크톱을 전환한다. |
| Skills, 필터 버튼 | Flexbox | 태그 길이가 제각각이라 **내용 길이대로** 늘어놓고 `flex-wrap: wrap`으로 다음 줄로 넘기는 게 자연스럽다. |
| Projects 카드 | Grid | 같은 모양의 카드를 **가로·세로 칸(2차원)**에 맞춰 반복 배치해야 한다. `repeat(auto-fit, minmax(250px, 1fr))`로 미디어 쿼리 없이 1~3열이 자동으로 바뀌고, 카드 너비가 줄마다 똑같이 맞는다. |

정리하면 **한 방향으로 줄 세우는 곳은 Flexbox, 행과 열을 함께 맞추는 곳은 Grid**를 썼다. 카드 안쪽(이름 → 설명 → 언어 → 링크)은 다시 한 방향이라 `display: flex; flex-direction: column`이다.

### 3. 상태 관리 방식과 그 이유
모든 화면 변화는 **이벤트 → 상태 변경 → 렌더링 함수** 순서로만 일어나게 했다. 이벤트 처리 코드는 상태 값만 바꾸고, 화면(DOM)은 렌더링 함수만 고친다.

| 상태 | 저장 위치 | 바꾸는 곳 (이벤트) | 그리는 곳 (렌더링) |
| --- | --- | --- | --- |
| 테마 | `currentTheme` (+ localStorage) | 테마 버튼 click, 시스템 설정 change | `applyTheme()` |
| 프로젝트 목록 | `projectsState = { status, repos }` | 페이지 로드, 다시 시도 click | `renderProjects()` |
| 프로젝트 필터 | `currentFilter` | 필터 버튼 click | `renderProjects()` |
| 폼 검증 | 칸별 검사 결과 (`validators`) | input, submit | `showError()` |
| 타이핑 | `typedCount` | `setTimeout` | `typingText.textContent` |

**이렇게 한 이유**
- **값이 한 곳에만 있다(일관성):** 예를 들어 테마는 `currentTheme` 하나만 보고 화면을 그리므로, 페이지를 처음 열 때와 버튼을 누를 때 모두 같은 `applyTheme(currentTheme)` 한 줄로 끝난다. 화면과 실제 값이 어긋날 일이 없다.
- **다시 그리는 범위를 제어한다:** 필터를 바꿀 때는 API를 다시 부르지 않고 `renderProjects()`만 다시 호출해, 이미 받은 데이터로 Projects 영역만 새로 그린다.
- **기능별로 나눈 이유:** 이 페이지는 기능끼리 서로의 상태를 읽지 않는다(테마와 폼이 서로 영향을 주지 않음). 그래서 하나의 큰 객체보다 기능 옆에 상태를 두는 편이 코드를 찾기 쉽다.

**중앙 상태로 확장한다면:** 기능이 늘어 상태끼리 서로 영향을 주게 되면, 아래처럼 하나의 `state` 객체로 모으고 `setState()`로만 바꾸게 할 계획이다. 상태를 어디서 바꿨는지 한 곳에서 추적할 수 있고, 바뀐 뒤 필요한 렌더링 함수를 한 번에 부를 수 있다. 이 방식은 다음 미션에서 배울 React의 `useState`와 같은 생각이다.

```js
const state = { theme: 'light', filter: 'all', projects: { status: 'loading', repos: [] } };

const setState = (changes) => {
  Object.assign(state, changes); // 상태는 여기서만 바뀜
  applyTheme(state.theme);       // 바뀐 상태로 다시 그리기
  renderProjects();
};
```

### 4. 이벤트 리스너 중복 등록을 막는 방법

같은 요소에 리스너가 여러 번 붙으면 한 번 클릭할 때 함수가 여러 번 실행된다. 이 페이지는 아래 세 가지 방법으로 이를 막았다.

- **리스너는 페이지가 열릴 때 한 번만 등록한다**: 모든 `addEventListener`는 `main.js`의 함수 밖(맨 바깥)에서 한 번만 실행된다. `renderProjects()`처럼 여러 번 호출되는 렌더링 함수 안에는 리스너를 등록하는 코드를 넣지 않았다.
- **다시 그려지는 버튼은 부모에 한 번만 건다(이벤트 위임)**: 필터 버튼과 "다시 시도" 버튼은 `innerHTML`로 그릴 때마다 새로 만들어진다. 버튼마다 리스너를 붙이면 그릴 때마다 리스너가 쌓이므로, 사라지지 않는 부모 요소(`.projects-filter`, Projects 영역)에 리스너를 한 번만 걸고 `event.target`으로 어떤 버튼이 눌렸는지 확인한다. 예전 버튼은 `innerHTML`을 바꿀 때 함께 사라지므로 `removeEventListener`로 따로 지울 필요가 없다.
- **처리 중에는 다시 실행되지 않게 막는다(플래그 역할)**: 문의 폼을 보내는 동안 `submitBtn.disabled = true`로 버튼을 잠그고, `finally`에서 다시 푼다. 전송이 끝나기 전에 버튼을 여러 번 눌러도 메일은 한 번만 간다.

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
