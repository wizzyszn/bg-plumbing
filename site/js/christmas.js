const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const snowToggle = document.querySelector('[data-snow-toggle]');
const snow = document.createElement('div');
snow.className = 'christmas-snow';
snow.setAttribute('aria-hidden', 'true');
document.body.append(snow);

for (let index = 0; index < 28; index += 1) {
  const flake = document.createElement('span');
  flake.className = 'christmas-snow__flake';
  flake.textContent = index % 5 === 0 ? '❄' : '•';
  flake.style.cssText = `--x:${(index * 37) % 100}%;--size:${index % 5 === 0 ? 13 : 5}px;--duration:${14 + index % 13}s;--delay:-${index * 1.7}s;--drift:${(index % 2 ? 1 : -1) * (20 + index * 2)}px;--opacity:${0.2 + index % 4 * 0.12}`;
  snow.append(flake);
}

let snowEnabled = true;
try { snowEnabled = localStorage.getItem('bg-christmas-snow') !== 'off'; } catch {}

function updateSnow() {
  const active = snowEnabled && !reducedMotion.matches;
  snow.hidden = !active;
  if (!snowToggle) return;
  snowToggle.setAttribute('aria-pressed', String(active));
  snowToggle.textContent = reducedMotion.matches ? 'Snow paused' : `Snow: ${active ? 'on' : 'off'}`;
  snowToggle.disabled = reducedMotion.matches;
  snowToggle.title = reducedMotion.matches ? 'Snow is paused to respect your reduced-motion preference.' : 'Turn decorative snowfall on or off';
}

snowToggle?.addEventListener('click', () => {
  snowEnabled = !snowEnabled;
  try { localStorage.setItem('bg-christmas-snow', snowEnabled ? 'on' : 'off'); } catch {}
  updateSnow();
});
reducedMotion.addEventListener('change', updateSnow);
updateSnow();
