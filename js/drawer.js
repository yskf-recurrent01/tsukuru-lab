const menuBtn = document.querySelector('#menu-btn');
const bodyElm = document.querySelector('body');
const navMenu = document.querySelector('#nav-menu');

const mql = window.matchMedia('(width > 1200px)');

menuBtn.addEventListener('click', () => {
  if (menuBtn.ariaExpanded === 'false') {
    openMenu();
  } else {
    closeMenu();
  }
});

navMenu.addEventListener('click', (e) => {
  if (e.target.href) {
    closeMenu();
  }
});

mql.addEventListener('change', (e) => {
  if (e.matches) closeMenu();
});

function openMenu() {
  bodyElm.classList.add('is-open');
  menuBtn.ariaExpanded = true;
}
function closeMenu() {
  bodyElm.classList.remove('is-open');
  menuBtn.ariaExpanded = false;
}