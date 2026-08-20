/**
 * cursor — a small dot that expands over interactive elements and can carry
 * a word. Desktop pointer-fine only; never initialised on touch.
 *
 *   [data-cursor="view"]      shows VIEW
 *   [data-cursor="explore"]   shows EXPLORE
 *   any a/button              expands without a label
 */

export function initCursor({ gsap, reduced }) {
  if (reduced) return null;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return null;

  const dot = document.querySelector('.cursor');
  const label = dot?.querySelector('.cursor__label');
  if (!dot) return null;

  document.documentElement.classList.add('has-cursor');

  const pos = { x: innerWidth / 2, y: innerHeight / 2 };
  const target = { ...pos };

  const xTo = gsap.quickTo(dot, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(dot, 'y', { duration: 0.35, ease: 'power3' });

  window.addEventListener(
    'pointermove',
    e => {
      target.x = e.clientX;
      target.y = e.clientY;
      xTo(target.x);
      yTo(target.y);
    },
    { passive: true }
  );

  // Hide when the pointer leaves the window
  document.addEventListener('mouseleave', () => gsap.to(dot, { opacity: 0, duration: 0.3 }));
  document.addEventListener('mouseenter', () => gsap.to(dot, { opacity: 1, duration: 0.3 }));

  const SELECTOR = 'a, button, input, [data-cursor]';

  document.addEventListener('pointerover', e => {
    const hit = e.target.closest(SELECTOR);
    if (!hit) return;

    const word = hit.dataset.cursor;
    if (word && word !== 'true') {
      label.textContent = word;
      dot.classList.add('is-labelled');
      dot.classList.remove('is-hover');
    } else {
      dot.classList.add('is-hover');
    }
  });

  document.addEventListener('pointerout', e => {
    const hit = e.target.closest(SELECTOR);
    if (!hit) return;
    if (e.relatedTarget && hit.contains(e.relatedTarget)) return;
    dot.classList.remove('is-hover', 'is-labelled');
  });

  return { pos: target };
}
