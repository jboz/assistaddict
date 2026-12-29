const stickyNav = document.querySelector('.sticky-top');
const menu = document.getElementById('navbarNav');
const toggle = document.querySelector('.navbar-toggler');
const updateNavHeight = () => {
  document.documentElement.style.setProperty('--nav-height', `${stickyNav.offsetHeight}px`);
};

updateNavHeight();
if ('ResizeObserver' in window) new ResizeObserver(updateNavHeight).observe(stickyNav);

menu.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (
    !link || !toggle.offsetWidth || toggle.getAttribute('aria-expanded') !== 'true' || event.defaultPrevented ||
    event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !window.bootstrap
  ) {
    return;
  }

  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;

  event.preventDefault();
  menu.addEventListener(
    'hidden.bs.collapse',
    () => {
      updateNavHeight();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    },
    { once: true }
  );
  const collapse = window.bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
  if (menu.classList.contains('collapsing')) {
    menu.addEventListener('shown.bs.collapse', () => collapse.hide(), { once: true });
  } else {
    collapse.hide();
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
