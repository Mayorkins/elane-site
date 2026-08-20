/**
 * navigation — transparent over the hero, translucent once scrolling, and
 * inverted to dark-on-ivory while an ivory section sits under the bar.
 * Plus the full-screen overlay menu, with focus handling.
 */

export function initNav({ gsap, ScrollTrigger }) {
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__menu');
  const menu = document.querySelector('.menu');
  if (!nav) return;

  /* ---- Solid / transparent -------------------------------------------- */
  ScrollTrigger.create({
    start: 'top -80',
    end: 99999,
    onToggle: self => nav.classList.toggle('is-solid', self.isActive)
  });

  /* ---- Invert over light sections -------------------------------------- */
  const barHeight = () => nav.offsetHeight || 80;

  document.querySelectorAll('[data-nav="light"]').forEach(section => {
    ScrollTrigger.create({
      trigger: section,
      start: () => `top top+=${barHeight() * 0.6}`,
      end: () => `bottom top+=${barHeight() * 0.6}`,
      onToggle: self => nav.classList.toggle('is-inverted', self.isActive)
    });
  });

  /* ---- Active link ------------------------------------------------------ */
  document.querySelectorAll('.nav__link').forEach(link => {
    const id = link.getAttribute('href');
    if (!id?.startsWith('#')) return;
    const target = document.querySelector(id);
    if (!target) return;

    ScrollTrigger.create({
      trigger: target,
      start: 'top center',
      end: 'bottom center',
      onToggle: self => link.setAttribute('aria-current', self.isActive ? 'true' : 'false')
    });
  });

  /* ---- Overlay menu ----------------------------------------------------- */
  if (!toggle || !menu) return;

  let open = false;
  const links = menu.querySelectorAll('.menu__link');

  const setOpen = next => {
    open = next;
    nav.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';

    // Staggered line rise, matching the section headings
    links.forEach((l, i) => {
      l.style.transitionDelay = open ? `${0.12 + i * 0.06}s` : '0s';
    });

    if (open) links[0]?.focus({ preventScroll: true });
    else toggle.focus({ preventScroll: true });
  };

  toggle.addEventListener('click', () => setOpen(!open));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && open) setOpen(false);

    // Trap focus inside the overlay while it is open
    if (e.key === 'Tab' && open) {
      const focusables = menu.querySelectorAll('a, button');
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}
