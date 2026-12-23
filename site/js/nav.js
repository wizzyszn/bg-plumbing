export function initNav() {
  const header = document.querySelector('.header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (!header || !toggle || !nav) return;
  const setOpen = (open, returnFocus = false) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    if (open && window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(nav.children, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: .3, stagger: .04, clearProps: 'all' });
    }
    if (returnFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false, true);
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target) && nav.classList.contains('is-open')) setOpen(false);
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  matchMedia('(min-width:981px)').addEventListener('change', () => setOpen(false));
  let scrolled = false;
  const update = () => {
    const next = window.scrollY > 25;
    if (next === scrolled) return;
    scrolled = next;
    header.classList.toggle('is-scrolled', next);

  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}
