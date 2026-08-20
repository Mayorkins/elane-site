/**
 * horizontalStory — the Wellness sequence.
 *
 * Desktop (>900px): the section pins and the track translates horizontally
 * as the user scrolls vertically. Mobile and reduced-motion get the plain
 * vertical grid defined in CSS — horizontal scrolling is never forced.
 */

export function initHorizontal({ gsap, ScrollTrigger, reduced }) {
  const viewport = document.querySelector('.well__viewport');
  const track = document.querySelector('.well__track');
  const bar = document.querySelector('.well__progress-bar');
  if (!viewport || !track) return;

  const mm = gsap.matchMedia();

  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    const distance = () => Math.max(0, track.scrollWidth - viewport.offsetWidth);
    if (distance() <= 0) return;

    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: viewport,
        start: 'center center',
        end: () => '+=' + distance(),
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: self => {
          if (bar) bar.style.width = (self.progress * 100).toFixed(2) + '%';
        }
      }
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(track, { x: 0 });
      if (bar) bar.style.width = '0%';
    };
  });

  if (reduced) gsap.set(track, { x: 0 });
}
