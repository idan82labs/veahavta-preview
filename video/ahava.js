// AHAVA film: sound button, autoplay retry, and no autoplay for people who prefer reduced motion.
(() => {
  if (window.__ahavaFilm) return;
  window.__ahavaFilm = true;
  const film = () => document.querySelector('[data-ahava-film]');
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-ahava-sound]');
    const v = b && film();
    if (!v) return;
    const on = v.muted || v.paused;
    v.muted = !on;
    if (on) v.currentTime = 0;
    v.play().catch(() => {});
    b.textContent = on ? 'Sound off' : 'Sound on';
  });
  const start = () => {
    const v = film();
    if (!v) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.autoplay = false; v.pause(); }
    else if (v.paused) { v.muted = true; v.play().catch(() => {}); }
  };
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
