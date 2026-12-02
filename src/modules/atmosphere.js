// CSS transforms move the photographic cloud layer; no per-frame JS or filters.
export function mountAtmosphere() {
  const params = new URLSearchParams(location.search);
  const still = params.has('still');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const preview = import.meta.env.DEV && params.has('debug') && params.get('motion') === 'preview';
  document.documentElement.dataset.still = String(still);
  document.documentElement.dataset.motionPreview = String(preview);
  const layers = [...document.querySelectorAll('[data-atmosphere]')];
  const visible = new Set();
  const sync = () => {
    for (const layer of layers)
      layer.dataset.skyRunning = String(!still && !document.hidden && visible.has(layer));
  };
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    sync();
  });
  for (const layer of layers) {
    observer.observe(layer);
    const img = layer.querySelector('.sky-image');
    img.addEventListener(
      'error',
      () => {
        img.hidden = true;
        layer.dataset.skyFallback = 'true';
      },
      { once: true },
    );
    if (import.meta.env.DEV && params.has('debug') && params.get('sky') === 'missing') {
      img.removeAttribute('srcset');
      img.src = '/__missing-sky-test.webp';
    }
  }
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  sync();
  return () => {
    observer.disconnect();
    reduced.removeEventListener('change', sync);
    document.removeEventListener('visibilitychange', sync);
  };
}
