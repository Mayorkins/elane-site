/**
 * cursorPreview — hovering a text link in the Style index floats the
 * corresponding image alongside the pointer.
 *
 * Desktop pointer-fine only. Images are only fetched on first hover, so the
 * interaction costs nothing to visitors who never trigger it.
 */

export function initCursorPreview({ gsap, reduced }) {
  if (reduced) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const wrap = document.querySelector('.cursor-preview');
  const triggers = document.querySelectorAll('[data-preview]');
  if (!wrap || !triggers.length) return;

  // Build one <img> per source, swapped by opacity
  const images = new Map();
  triggers.forEach(t => {
    const src = t.dataset.preview;
    if (images.has(src)) return;
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = '';
    img.dataset.src = src;
    wrap.appendChild(img);
    images.set(src, img);
  });

  const xTo = gsap.quickTo(wrap, 'x', { duration: 0.75, ease: 'power3' });
  const yTo = gsap.quickTo(wrap, 'y', { duration: 0.75, ease: 'power3' });

  let active = null;
  const offset = { x: 28, y: -40 };

  window.addEventListener(
    'pointermove',
    e => {
      xTo(e.clientX + offset.x);
      yTo(e.clientY + offset.y);
    },
    { passive: true }
  );

  triggers.forEach(t => {
    t.addEventListener('pointerenter', () => {
      const src = t.dataset.preview;
      const img = images.get(src);
      if (!img) return;

      if (!img.src) img.src = img.dataset.src; // lazy: first hover only

      if (active && active !== img) active.classList.remove('is-active');
      img.classList.add('is-active');
      active = img;
      wrap.classList.add('is-visible');
    });

    t.addEventListener('pointerleave', () => {
      wrap.classList.remove('is-visible');
    });
  });
}
