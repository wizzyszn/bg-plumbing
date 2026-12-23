export function initAnimations() {
  initAccordions();
  initProjectViewer();
  if (!window.gsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const reveal = (items, trigger, stagger = .09) => {
      if (!items.length) return;
      // Never conceal content that a visitor has already scrolled past.
      if (trigger.getBoundingClientRect().top < 0) return;
      gsap.fromTo(items, { autoAlpha: 0, y: 28 }, {
        autoAlpha: 1, y: 0, duration: .85, stagger, ease: 'power3.out',
        clearProps: 'opacity,visibility,transform',
        scrollTrigger: { trigger, start: 'top 92%', once: true }
      });
    };
    const hero = document.querySelector('.hero__copy');
    if (hero && window.scrollY < 100) {
      gsap.fromTo(hero.children, { opacity: 0, y: 26 }, {
        opacity: 1, y: 0, duration: 1, stagger: .14, ease: 'power3.out', clearProps: 'opacity,transform'
      });
      gsap.fromTo('.pipe-mark__art', { scaleX: 0, transformOrigin: 'left center' }, {
        scaleX: 1, duration: .9, delay: .45, ease: 'power3.inOut', clearProps: 'transform,transformOrigin'
      });
      gsap.fromTo('.hero__media', { scale: 1.045 }, { scale: 1, duration: 1.8, ease: 'power2.out', clearProps: 'transform' });
    }
    document.querySelectorAll('.section-heading, .hero__facts-inner, .service-list, .project-grid, .steps, .gallery-grid, .review-cards, .value-rows, .values-home__panel, .area-list').forEach(group => {
      reveal([...group.children], group, group.matches('.gallery-grid') ? .045 : .09);
    });
    document.querySelectorAll('.about-split__copy, .about-split__media, .values-home__copy, .faq-intro, .area-copy, .contact-info, .form, .cta__inner, .page-hero .container').forEach(item => reveal([item], item));
    document.querySelectorAll('.values-home__rule').forEach(rule => {
      gsap.fromTo(rule, { scaleX: 0, transformOrigin: 'left' }, {
        scaleX: 1, duration: 1.1, ease: 'power3.inOut', clearProps: 'transform,transformOrigin',
        scrollTrigger: { trigger: rule, start: 'top 92%', once: true }
      });
    });
  });
}

function initAccordions() {
  document.querySelectorAll('.faq-list details').forEach(details => {
    const summary = details.querySelector('summary');
    let animation;
    let closing = false;
    summary.addEventListener('click', event => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || !details.animate) return;
      event.preventDefault();
      const start = details.getBoundingClientRect().height;
      const open = !details.open || closing;
      animation?.cancel();
      closing = !open;
      details.style.height = '';
      details.open = true;
      const end = open ? details.getBoundingClientRect().height : summary.getBoundingClientRect().height;
      details.style.overflow = 'hidden';
      animation = details.animate({ height: [start + 'px', end + 'px'] }, {
        duration: 340, easing: 'cubic-bezier(.22,1,.36,1)'
      });
      animation.onfinish = () => {
        details.open = open;
        details.style.overflow = '';
        animation = null;
        closing = false;
        window.ScrollTrigger?.refresh();
      };
    });
  });
}

function initProjectViewer() {
  const figures = [...document.querySelectorAll('.gallery-item, .project')].filter(item => item.querySelector('img'));
  if (!figures.length || !window.HTMLDialogElement) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'project-viewer';
  dialog.setAttribute('aria-label', 'Project photos');
  dialog.innerHTML = `<div class="project-viewer__toolbar"><span class="project-viewer__count" aria-live="polite"></span><button type="button" class="project-viewer__close" aria-label="Close project viewer">Close <span aria-hidden="true">×</span></button></div><div class="project-viewer__stage"><button type="button" class="project-viewer__previous" aria-label="Previous photo">←</button><figure><img alt=""><figcaption aria-live="polite"></figcaption></figure><button type="button" class="project-viewer__next" aria-label="Next photo">→</button></div>`;
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  let current = 0;
  let opener;
  let previousOverflow;
  const show = index => {
    current = (index + figures.length) % figures.length;
    const source = figures[current].querySelector('img');
    image.src = source.src;
    image.alt = source.alt;
    dialog.querySelector('figcaption').textContent = figures[current].querySelector('figcaption')?.textContent || source.alt;
    dialog.querySelector('.project-viewer__count').textContent = `${current + 1} / ${figures.length}`;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) image.animate([{ opacity: .25, transform: 'scale(.985)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 280, easing: 'ease-out' });
  };
  figures.forEach((figure, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'project-zoom';
    button.innerHTML = '<span aria-hidden="true">↗</span>';
    button.setAttribute('aria-label', `Enlarge photo: ${figure.querySelector('img').alt}`);
    figure.append(button);
    button.addEventListener('click', () => {
      opener = button;
      show(index);
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      dialog.showModal();
      dialog.querySelector('.project-viewer__close').focus();
    });
  });
  dialog.querySelector('.project-viewer__close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.project-viewer__previous').addEventListener('click', () => show(current - 1));
  dialog.querySelector('.project-viewer__next').addEventListener('click', () => show(current + 1));
  let touchStart;
  dialog.querySelector('figure').addEventListener('touchstart', event => {
    if (event.touches.length === 1) touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    else touchStart = null;
  }, { passive: true });
  dialog.querySelector('figure').addEventListener('touchend', event => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
    touchStart = null;
  }, { passive: true });
  dialog.querySelector('figure').addEventListener('touchcancel', () => { touchStart = null; }, { passive: true });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    opener?.focus({ preventScroll: true });
  });
}
