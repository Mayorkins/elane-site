/**
 * parallax — transform-only depth. Never animates layout properties.
 *
 *   [data-parallax="0.15"]  fraction of the scroll distance to travel
 *   [data-parallax-x]       horizontal drift (used by the destination section)
 */

export function initParallax({ gsap, ScrollTrigger, reduced }) {
  if (reduced) return;

  document.querySelectorAll('[data-parallax]').forEach(el => {
    const amount = parseFloat(el.dataset.parallax) || 0.12;

    gsap.fromTo(
      el,
      { yPercent: -amount * 100 },
      {
        yPercent: amount * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('[data-parallax-scope]') || el.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  });

  document.querySelectorAll('[data-parallax-x]').forEach(el => {
    const amount = parseFloat(el.dataset.parallaxX) || 0.04;

    gsap.fromTo(
      el,
      { xPercent: -amount * 100 },
      {
        xPercent: amount * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('[data-parallax-scope]') || el.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  });

  // Slow push-in as a section is approached
  document.querySelectorAll('[data-scale-in]').forEach(el => {
    const to = parseFloat(el.dataset.scaleIn) || 1.08;

    gsap.fromTo(
      el,
      { scale: to },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('[data-parallax-scope]') || el.parentElement,
          start: 'top bottom',
          end: 'center center',
          scrub: true
        }
      }
    );
  });
}
