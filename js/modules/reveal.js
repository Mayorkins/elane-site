/**
 * reveal — one scroll-in system for every kind of content.
 *
 *   [data-split]   headings whose lines rise out of a mask
 *   .img-reveal    images that wipe in behind a clip-path
 *   .reveal        everything else: a short fade and rise
 *   [data-stagger] a container whose .reveal children come in sequence
 */

import { split } from './splitText.js';

export function initReveal({ gsap, ScrollTrigger, reduced }) {
  // Reduced motion: paint the final state and register nothing.
  if (reduced) {
    document.querySelectorAll('.reveal').forEach(el => {
      el.style.opacity = 1;
      el.style.transform = 'none';
    });
    document.querySelectorAll('.img-reveal').forEach(el => el.classList.add('is-revealed'));
    return;
  }

  /* ---- Masked heading lines ------------------------------------------- */
  document.querySelectorAll('[data-split]').forEach(el => {
    const lines = split(el);
    if (!lines.length) return;

    // y:0 is required. The stylesheet's translateY(105%) is read back from the
    // computed matrix as a *pixel* y, and yPercent would stack on top of it.
    gsap.set(lines, { yPercent: 105, y: 0 });

    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () =>
        gsap.to(lines, {
          yPercent: 0,
          y: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.085,
          delay: parseFloat(el.dataset.delay || 0)
        })
    });
  });

  /* ---- Image mask wipes ------------------------------------------------ */
  document.querySelectorAll('.img-reveal').forEach(el => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        const d = parseFloat(el.dataset.delay || 0) * 1000;
        setTimeout(() => el.classList.add('is-revealed'), d);
      }
    });
  });

  /* ---- Generic content ------------------------------------------------- */
  document.querySelectorAll('[data-stagger]').forEach(group => {
    const items = group.querySelectorAll('.reveal');
    if (!items.length) return;

    ScrollTrigger.create({
      trigger: group,
      start: 'top 86%',
      once: true,
      onEnter: () =>
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: 'power3.out',
          stagger: parseFloat(group.dataset.stagger) || 0.09
        })
    });
  });

  // Standalone .reveal elements not inside a [data-stagger] group
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.closest('[data-stagger]')) return;

    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () =>
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: 'power3.out',
          delay: parseFloat(el.dataset.delay || 0)
        })
    });
  });
}
