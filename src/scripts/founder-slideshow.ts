import {reduced} from './motion-core';

export function initFounderSlideshow() {
  const card = document.querySelector<HTMLElement>('#founder-slideshow');
  if (!card) return;
  const photos = card.querySelectorAll('img');
  const toggle = card.querySelector('button')!;
  const icon = toggle.querySelector('use')!;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pagePause = document.getElementById('pause');
  let current = 0;
  let visible = false;
  let timer: number | undefined;
  let paused = false;
  let autoPaused = motion.matches || reduced.matches;

  function advance() {
    const next = (current + 1) % photos.length;
    if (!photos[next].complete || !photos[next].naturalWidth) return;
    photos[current].setAttribute('aria-hidden', 'true');
    photos[next].setAttribute('aria-hidden', 'false');
    current = next;
  }

  function sync() {
    const playing = !paused && !autoPaused;
    const label = playing ? 'Jeda pergantian foto pendiri' : 'Lanjutkan pergantian foto pendiri';
    toggle.hidden = document.documentElement.classList.contains('paused');
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    icon.setAttribute('href', '/sky/icons.svg#' + (playing ? 'Pause' : 'Play'));

    window.clearInterval(timer);
    if (playing && !toggle.hidden && visible && !document.hidden) {
      timer = window.setInterval(advance, 10_000);
    }
  }

  toggle.addEventListener('click', () => {
    paused = !paused && !autoPaused;
    autoPaused = false;
    sync();
  });
  function updatePreference() {
    autoPaused = motion.matches || reduced.matches;
    sync();
  }
  motion.addEventListener('change', updatePreference);
  reduced.addEventListener('change', updatePreference);
  document.addEventListener('visibilitychange', sync);
  if (pagePause) {
    new MutationObserver(sync).observe(pagePause, {attributeFilter: ['aria-pressed']});
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(card);
  sync();
}
