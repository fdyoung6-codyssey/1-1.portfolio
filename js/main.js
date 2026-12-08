// =========================================
// 1. 사용할 요소 선택하기
// =========================================
const header = document.querySelector('.header');
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.querySelector('.hamburger');
const scrollTopBtn = document.querySelector('.scroll-top');
const anchorLinks = document.querySelectorAll('a[href^="#"]'); // #으로 시작하는 링크 전부

// 기준값 (README에 적어야 함)
const SCROLL_TOP_SHOW = 300; // 이만큼 내려가면 스크롤 탑 버튼 표시
const NAV_CHANGE = 60;       // 이만큼 내려가면 네비 배경 변경

// =========================================
// a. 햄버거 메뉴 토글
// =========================================
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active'); // 있으면 빼고, 없으면 붙이기

  // 메뉴가 열렸으면 ✕, 닫혔으면 ☰ 로 아이콘 바꾸기
  const isOpen = navMenu.classList.contains('active');
  hamburger.textContent = isOpen ? '✕' : '☰';
});

// 메뉴 닫기 (링크를 눌렀을 때 사용)
const closeMenu = () => {
  navMenu.classList.remove('active');
  hamburger.textContent = '☰';
};

// =========================================
// b. 부드러운 스크롤
// =========================================
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault(); // 기본 동작(순간 이동) 막기

    const targetId = link.getAttribute('href');      // 예: "#about"
    const target = document.querySelector(targetId); // id가 about인 섹션

    if (target) {
      target.scrollIntoView({ behavior: 'smooth' }); // 부드럽게 이동
    }
    closeMenu(); // 모바일에서 메뉴를 눌렀으면 메뉴 닫기
  });
});

// =========================================
// c. 스크롤 탑 버튼 + d. 네비게이션 스타일 변경
// =========================================
const handleScroll = () => {
  const scrollY = window.scrollY; // 지금 얼마나 내려왔는지 (px)

  // c. 300px 이상이면 버튼 보이기
  if (scrollY >= SCROLL_TOP_SHOW) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }

  // d. 60px 이상이면 네비 배경 바꾸기
  if (scrollY >= NAV_CHANGE) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
};

window.addEventListener('scroll', handleScroll);
handleScroll(); // 페이지 중간에서 새로고침했을 때도 바로 맞추기

// 스크롤 탑 버튼 클릭 → 맨 위로
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================
// e. 다크 모드 (상태 → 렌더링)
// =========================================
const themeToggle = document.querySelector('.theme-toggle');
const THEME_KEY = 'theme'; // 로컬스토리지에 저장할 이름

// 상태: 지금 테마. 저장된 값이 없으면 'light'
// 보너스: 컴퓨터(시스템)가 다크 모드인지 확인하는 도구
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

// 상태: ① 내가 고른 값 → ② 없으면 시스템 설정 → ③ 그것도 아니면 light
let currentTheme = localStorage.getItem(THEME_KEY) || (systemDark.matches ? 'dark' : 'light');

// 렌더링: 상태에 맞게 화면 바꾸기
const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme); // <html data-theme="dark">
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
};

applyTheme(currentTheme); // 페이지가 열릴 때 저장된 테마 적용

// 이벤트: 버튼 클릭 → 상태 변경 → 저장 → 렌더링
themeToggle.addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, currentTheme);
  applyTheme(currentTheme);
});

// 보너스: 사이트를 열어 둔 채 시스템 설정이 바뀌면 따라가기
// (단, 내가 버튼으로 직접 고른 적이 있으면 내 선택을 우선)
systemDark.addEventListener('change', (event) => {
  if (localStorage.getItem(THEME_KEY)) return;
  currentTheme = event.matches ? 'dark' : 'light';
  applyTheme(currentTheme);
});

// =========================================
// f. 스크롤 애니메이션 (Intersection Observer)
// =========================================
const OBSERVER_THRESHOLD = 0.2; // 섹션이 20% 보이면 실행 (README에 적기)
const sections = document.querySelectorAll('.section');

// JS로 클래스를 붙이면, JS가 안 될 때도 내용은 그대로 보임
sections.forEach((section) => section.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => { // 구조분해 할당
    if (isIntersecting) {
      target.classList.add('visible');
      observer.unobserve(target); // 한 번 나타나면 더 볼 필요 없음
    }
  });
}, { threshold: OBSERVER_THRESHOLD });

sections.forEach((section) => observer.observe(section));

// =========================================
// 6. 문의 폼 유효성 검사
// =========================================
const contactForm = document.querySelector('.contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const formSuccess = document.querySelector('.form-success');
const formInputs = [nameInput, emailInput, messageInput];

// 이메일 형식: "글자@글자.글자"
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 검사 규칙: 값을 받아서 에러 문구를 돌려줌 (문제없으면 빈 문자열 '')
const validators = {
  name: (value) => (value === '' ? '이름을 입력해 주세요.' : ''),
  email: (value) => {
    if (value === '') return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value)) return '이메일 형식이 올바르지 않습니다. (예: name@example.com)';
    return '';
  },
  message: (value) => (value === '' ? '메시지를 입력해 주세요.' : ''),
};

// 렌더링: 에러 문구를 입력칸 아래에 표시하거나 지우기
const showError = (input, errorMessage) => {
  const group = input.closest('.form-group');
  const errorEl = group.querySelector('.error-message');
  errorEl.textContent = errorMessage;

  if (errorMessage) {
    group.classList.add('invalid');
  } else {
    group.classList.remove('invalid');
  }
};

// 입력칸 하나 검사 → 통과하면 true
const validateField = (input) => {
  const value = input.value.trim();
  const errorMessage = validators[input.name](value);
  showError(input, errorMessage);
  return errorMessage === '';
};

// input 이벤트: 글자를 입력할 때마다 바로 검사
formInputs.forEach((input) => {
  input.addEventListener('input', () => {
    validateField(input);
    formSuccess.textContent = '';
  });
});

// submit 이벤트: Send 버튼을 눌렀을 때
// 보너스: Formspree로 실제 메일 보내기
const FORM_ENDPOINT = 'https://formspree.io/f/maejnldy';
const submitBtn = contactForm.querySelector('button[type="submit"]');

// 결과 문구 표시 (성공은 초록, 실패는 빨강)
const showFormResult = (message, isError) => {
  formSuccess.textContent = message;
  formSuccess.classList.toggle('is-error', isError);
};

// submit 이벤트: Send 버튼을 눌렀을 때
contactForm.addEventListener('submit', async (event) => {
  event.preventDefault(); // 새로고침 막기

  // 1) 먼저 내가 만든 검사부터
  const results = formInputs.map((input) => validateField(input));
  const isValid = results.every((result) => result === true);
  if (!isValid) {
    showFormResult('', false);
    return;
  }

  // 2) 상태: 보내는 중 (버튼 잠그기)
  submitBtn.disabled = true;
  submitBtn.textContent = '보내는 중...';
  showFormResult('', false);

  try {
    // 3) Formspree로 보내기
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      body: new FormData(contactForm),          // 이름·이메일·메시지를 한 번에 담기
      headers: { Accept: 'application/json' },  // 다른 페이지로 넘어가지 않고 결과만 받기
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    // 4) 성공
    showFormResult('메시지가 전송되었습니다. 감사합니다!', false);
    contactForm.reset();
  } catch (error) {
    // 5) 실패
    console.error('메일 전송 실패:', error);
    showFormResult('전송에 실패했습니다. 잠시 후 다시 시도해 주세요.', true);
  } finally {
    // 6) 성공이든 실패든 버튼 되돌리기
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send';
  }
});

// =========================================
// 7. GitHub API 연동 (상태 → 렌더링)
// =========================================
const GITHUB_USER = 'fdyoung6-codyssey';
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated`;

const projectsStatus = document.querySelector('.projects-status');
const projectsGrid = document.querySelector('.projects-grid');

// 상태: status는 'loading' | 'success' | 'error' | 'empty' 중 하나
let projectsState = { status: 'loading', repos: [] };

// 보너스: 필터 상태 ('all' = 전체)
let currentFilter = 'all';
const projectsFilter = document.querySelector('.projects-filter');

// 저장소 1개 → 카드 HTML 1개 (구조분해 할당 + 템플릿 리터럴)
const createCard = ({ name, description, html_url, language, stargazers_count }) => `
  <article class="project-card">
    <h3 class="project-name">${name}</h3>
    <p class="project-desc">${description ?? '설명이 없습니다.'}</p>
    <div class="project-meta">
      <span>${language ?? '기타'}</span>
      <span>⭐ ${stargazers_count}</span>
    </div>
    <a href="${html_url}" class="project-link" target="_blank" rel="noopener">GitHub에서 보기 →</a>
  </article>
`;

// 렌더링: 지금 상태에 맞는 화면 그리기
// 보너스: 저장소 언어 목록 → 필터 버튼 HTML
const createFilterButtons = (repos) => {
  const languages = repos.map((repo) => repo.language ?? '기타');
  const uniqueLanguages = ['all', ...new Set(languages)]; // 중복 제거
  return uniqueLanguages
    .map((lang) => `
      <button type="button" class="filter-btn ${lang === currentFilter ? 'active' : ''}" data-lang="${lang}">
        ${lang === 'all' ? 'All' : lang}
      </button>
    `)
    .join('');
};

// 보너스: 지금 필터에 맞는 저장소만 고르기
const getVisibleRepos = (repos) => {
  if (currentFilter === 'all') return repos;
  return repos.filter((repo) => (repo.language ?? '기타') === currentFilter);
};

// 렌더링: 지금 상태에 맞는 화면 그리기
const renderProjects = () => {
  const { status, repos } = projectsState;
  projectsGrid.innerHTML = '';
  projectsFilter.innerHTML = '';

  if (status === 'loading') {
    projectsStatus.innerHTML = '<div class="spinner"></div><p>로딩 중...</p>';
    return;
  }

  if (status === 'error') {
    projectsStatus.innerHTML = `
      <p>프로젝트를 불러올 수 없습니다.</p>
      <button type="button" class="btn btn-secondary retry-btn">다시 시도</button>
    `;
    return;
  }

  if (status === 'empty') {
    projectsStatus.innerHTML = '<p>표시할 프로젝트가 없습니다.</p>';
    return;
  }

  // success: 필터 버튼 + 필터에 맞는 카드만
  projectsStatus.innerHTML = '';
  projectsFilter.innerHTML = createFilterButtons(repos);
  projectsGrid.innerHTML = getVisibleRepos(repos).map(createCard).join('');
};

// 데이터 가져오기: 상태 바꾸고 → 렌더링
const fetchProjects = async () => {
  projectsState = { status: 'loading', repos: [] };
  renderProjects();

  try {
    const response = await fetch(API_URL);

    // 404(아이디 틀림), 403(요청 횟수 초과) 등은 에러로 처리
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const repos = data.filter((repo) => !repo.fork); // 내가 만든 저장소만

    projectsState = {
      status: repos.length === 0 ? 'empty' : 'success',
      repos,
    };
  } catch (error) {
    console.error('프로젝트 불러오기 실패:', error);
    projectsState = { status: 'error', repos: [] };
  }

  renderProjects();
};

// 다시 시도 버튼은 나중에 생기는 요소라서, 부모에 이벤트를 걸어 둠
projectsStatus.addEventListener('click', (event) => {
  if (event.target.classList.contains('retry-btn')) {
    fetchProjects();
  }
});

fetchProjects(); // 페이지가 열리면 바로 실행

// 보너스: 필터 버튼 클릭 → 필터 상태 변경 → 다시 그리기
projectsFilter.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return; // 버튼이 아닌 빈 곳을 눌렀으면 무시

  currentFilter = button.dataset.lang; // 상태 변경
  renderProjects();                    // 렌더링
});

// =========================================
// 보너스: Hero 타이핑 효과
// =========================================
const heroTitle = document.querySelector('.hero-title');
const TYPING_SPEED = 120;                 // 한 글자에 걸리는 시간 (ms)
const fullText = heroTitle.textContent;   // HTML에 적힌 원래 문장: "I am 승주."

// 화면 낭독기는 처음부터 문장 전체를 읽도록
heroTitle.setAttribute('aria-label', fullText);

// 제목 안을 "글자 자리 + 커서"로 바꾸기
heroTitle.innerHTML = '<span class="typing-text"></span><span class="typing-cursor"></span>';
const typingText = heroTitle.querySelector('.typing-text');

// 상태: 지금까지 몇 글자를 보여 줬는지
let typedCount = 0;

const typeNext = () => {
  typedCount += 1;                                        // 상태 변경
  typingText.textContent = fullText.slice(0, typedCount); // 렌더링

  if (typedCount < fullText.length) {
    setTimeout(typeNext, TYPING_SPEED); // 120ms 뒤에 다음 글자
  }
};

typeNext(); // 시작