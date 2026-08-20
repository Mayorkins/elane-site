/**
 * magnetic — CTAs lean toward the pointer, then ease back.
 * Pointer-fine devices only; does nothing under reduced motion.
 */

export function initMagnetic({ gsap, reduced }) {
  if (reduced) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('[data-magnetic]').forEach(el => {
    const strength = parseFloat(el.dataset.magnetic) || 0.28;
    const radius = 90;

    const onMove = e => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      // Only pull once the pointer is genuinely near the control
      const dist = Math.hypot(dx, dy);
      const falloff = Math.min(1, radius / Math.max(dist, 1));

      gsap.to(el, {
        x: dx * strength * falloff,
        y: dy * strength * falloff * 0.6,
        duration: 0.8,
        ease: 'power3.out'
      });
    };

    const reset = () =>
      gsap.to(el, { x: 0, y: 0, duration: 1.1, ease: 'elastic.out(1, 0.55)' });

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', reset);
    el.addEventListener('blur', reset);
  });
}
