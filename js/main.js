/**
 * ÉLANE — application entry.
 *
 * GSAP, ScrollTrigger and Lenis are vendored locally (assets/vendor) and
 * exposed as globals; every behaviour below lives in its own module.
 */

import { initReveal }        from './modules/reveal.js';
import { initParallax }      from './modules/parallax.js';
import { initMagnetic }      from './modules/magnetic.js';
import { initCursor }        from './modules/cursor.js';
import { initCursorPreview } from './modules/cursorPreview.js';
import { initHorizontal }    from './modules/horizontalStory.js';
import { initNav }           from './modules/nav.js';
import { split }             from './modules/splitText.js';

const { gsap, ScrollTrigger, Lenis } = window;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 0.9 });

/* --------------------------------------------------------------------------
   Smooth scrolling — Lenis drives GSAP's ticker so scrub stays in sync
   -------------------------------------------------------------------------- */
let lenis = null;

if (!reduced && Lenis) {
  lenis = new Lenis({
    duration: 1.15,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    syncTouch: false          // native momentum stays native on touch
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* --------------------------------------------------------------------------
   Anchor navigation, routed through Lenis when it is running
   -------------------------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  const id = a.getAttribute('href');
  if (!id || id === '#' || id.length < 2) return;

  a.addEventListener('click', e => {
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();

    const offset = -(document.querySelector('.nav')?.offsetHeight ?? 80);
    if (lenis) lenis.scrollTo(target, { offset, duration: 1.4 });
    else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  });
});

/* --------------------------------------------------------------------------
   Hero — the page-load sequence
   -------------------------------------------------------------------------- */
function playHero() {
  const heroTitle = document.querySelector('.hero__title');
  const heroImg = document.querySelector('.hero__img');
  const lines = heroTitle ? split(heroTitle) : [];
  const bits = document.querySelectorAll('[data-hero-in]');

  if (reduced) {
    gsap.set([...lines, ...bits], { clearProps: 'all', opacity: 1, y: 0, yPercent: 0 });
    if (heroImg) gsap.set(heroImg, { scale: 1 });
    document.body.classList.add('is-ready');
    return;
  }

  // See reveal.js — y:0 clears the px value GSAP parses from the CSS transform.
  gsap.set(lines, { yPercent: 105, y: 0 });
  gsap.set(bits, { opacity: 0, y: 22 });

  const tl = gsap.timeline({
    defaults: { ease: 'expo.out' },
    onComplete: () => ScrollTrigger.refresh()
  });

  document.body.classList.add('is-ready');

  tl.to(heroImg, { scale: 1, duration: 2.4, ease: 'power2.out' }, 0)
    .to(lines, { yPercent: 0, y: 0, duration: 1.35, stagger: 0.1 }, 0.35)
    .to(bits, { opacity: 1, y: 0, duration: 1.0, stagger: 0.09, ease: 'power3.out' }, 0.75);
}

/* --------------------------------------------------------------------------
   Newsletter — client-side validation with an accessible status message
   -------------------------------------------------------------------------- */
function initNewsletter() {
  const form = document.querySelector('#news-form');
  if (!form) return;

  const input = form.querySelector('input[type="email"]');
  const status = form.querySelector('.news__status');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const value = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

    if (!valid) {
      status.textContent = 'Please enter a valid email address.';
      status.style.color = '#8C3A2B';
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }

    input.removeAttribute('aria-invalid');
    status.style.color = '';
    status.textContent = 'Thank you. Welcome to ÉLANE.';
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
function boot() {
  initNav({ gsap, ScrollTrigger });
  initReveal({ gsap, ScrollTrigger, reduced });
  initParallax({ gsap, ScrollTrigger, reduced });
  initHorizontal({ gsap, ScrollTrigger, reduced });
  initMagnetic({ gsap, reduced });
  initCursor({ gsap, reduced });
  initCursorPreview({ gsap, reduced });
  initNewsletter();
  playHero();

  // Fonts change metrics, which changes where every trigger should fire
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  let last = window.innerWidth;
  window.addEventListener('resize', () => {
    if (Math.abs(window.innerWidth - last) < 60) return;
    last = window.innerWidth;
    ScrollTrigger.refresh();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
