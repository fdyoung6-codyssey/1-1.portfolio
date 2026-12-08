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