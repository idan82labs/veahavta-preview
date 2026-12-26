// AHAVA film (silent): autoplay retry, and no autoplay for people who prefer reduced motion.
(() => {
  if (window.__ahavaFilm) return;
  window.__ahavaFilm = true;
  const start = () => {
    const v = document.querySelector('[data-ahava-film]');
    if (!v) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.autoplay = false; v.pause(); }
    else if (v.paused) { v.muted = true; v.play().catch(() => {}); }
  };
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
