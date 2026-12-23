export function initHeroVideo() {
  const hero = document.querySelector('.hero');
  const video = document.querySelector('.hero__video');
  const button = document.querySelector('.hero__toggle');
  if (!hero || !video || !button) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let desired = !reduce.matches;
  let visible = true;
  let userPaused = false;

  video.muted = true;
  video.playsInline = true;
  button.hidden = false;

  const render = () => {
    button.classList.toggle('is-paused', !desired);
    button.setAttribute('aria-label', desired ? 'Pause background video' : 'Play background video');
  };

  const apply = () => {
    if (desired && visible && !document.hidden) {
      const played = video.play();
      if (played && played.catch) played.catch(() => { desired = false; render(); });
    } else {
      video.pause();
    }
    render();
  };

  button.addEventListener('click', () => {
    desired = video.paused;
    userPaused = !desired;
    apply();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) video.pause();
    else if (desired && visible) apply();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) {
        if (desired && !userPaused) apply();
      } else {
        video.pause();
      }
    }, { threshold: .05 }).observe(hero);
  }

  const onChange = () => {
    if (reduce.matches) {
      desired = false;
      apply();
    } else if (!userPaused) {
      desired = true;
      apply();
    }
  };
  if (reduce.addEventListener) reduce.addEventListener('change', onChange);
  else if (reduce.addListener) reduce.addListener(onChange);

  render();
  apply();
}
