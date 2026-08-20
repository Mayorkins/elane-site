# ÉLANE — The Art of Living Well

A premium lifestyle brand site: fourteen sections, each with its own composition,
built as a real responsive interactive site rather than a mockup.

**Live:** served on port 4000 (see the preview panel)
**Stack:** semantic HTML, layered CSS, ES modules. GSAP + ScrollTrigger + Lenis, vendored locally.
**Weight:** ~1.7 MB transferred across the entire page, 462 DOM nodes.

---

## Architecture

```
index.html
css/
  tokens.css       colour, type scale, grid, spacing, easing — the only place values are declared
  base.css         reset, type primitives, .grid / .shell, reduced-motion resolution
  components.css   Button · MagneticButton · ImageReveal · SectionLabel · EditorialMetadata
                   ArticlePreview · GlassPanel · SplitText · Cursor · Navigation · Menu
  sections.css     the fourteen section compositions
js/
  main.js          boot, Lenis, hero load timeline, newsletter
  modules/
    splitText.js       measures real line breaks, wraps them in masks
    reveal.js          one scroll-in system: split lines, image wipes, staggered content
    parallax.js        [data-parallax] / [data-parallax-x] / [data-scale-in]
    magnetic.js        MagneticButton
    cursor.js          custom cursor with VIEW / EXPLORE states
    cursorPreview.js   cursor-following image preview
    horizontalStory.js pinned horizontal Wellness sequence
    nav.js             scroll state, ivory inversion, overlay menu + focus trap
assets/              13 photographs × 2 widths (WebP) + vendor/
```

Every component is implemented once. The image-reveal in the Journal is the same
`.img-reveal` as the one in Architecture; the CTA in the hero is the same `.btn` as
the one in the footer.

## Design system

Colour is exactly the seven brand tokens plus alpha tints of them — no new hues
were introduced. Type is Bodoni Moda (high-contrast editorial serif) against Inter,
on a `clamp()` scale that runs from a 375px floor to a 1440px ceiling. The hero
reaches ~10.5vw on large screens.

The grid is 12 columns at desktop, 8 at tablet, 4 at mobile, driven by a single
`--grid-cols` token that every section places against.

## Motion

Long, weighted easing (0.6–1.4s, custom cubic-béziers). Page-load hero timeline,
split-line reveals, clip-path image wipes, transform-only parallax, a pinned
horizontal sequence, magnetic CTAs, and a cursor that expands and takes a label.

`prefers-reduced-motion` is a real branch, not a nicety: Lenis never initialises,
the custom cursor never mounts, ScrollTrigger registers nothing, and every element
paints in its final state.

## Verified in headless Chromium

Tested at 1440 / 1280 / 1024 / 834 / 768 / 430 / 390 / 375px:

- No horizontal scroll at any width · no console or page errors
- Body copy 15.7–16.8:1, hero eyebrow 8.6:1 — all well past WCAG AA
- 9/9 tabbable elements show a visible focus ring; menu traps focus, closes on Escape,
  and reports `aria-expanded` / `aria-hidden` correctly
- Reduced motion: 0 hidden elements, 0 unrisen lines, 0 unrevealed images, cursor off
- Mobile Wellness: renders as a grid with no transform and no horizontal overflow
- Smallest type on mobile is 12px; 26 content images, all with alt text

The four images reported without `alt` and with zero natural width are the
cursor-preview placeholders — decorative (`alt=""` is correct) and deliberately
unloaded until first hover.

## On the photography

Ten images were generated for this build, then processed into thirteen: the object
still lifes were shot as wide split frames and cropped into individual pieces, and
the lounge chair was cropped from the architecture interior. Everything was
converted to WebP at two widths for `srcset` — **30.8 MB → 2.09 MB (93% smaller)**.

Some images are reused across sections with different crops and ratios — the villa
opens the site and returns for the Experience panel, the Amalfi frame closes it.
That bookending is intentional, but it is also a constraint: a real commission would
shoot each section separately, and the Wellness "Movement" and "Rest" panels in
particular are standing in with adjacent imagery rather than purpose-shot frames.

## Running it

```bash
cd elane && python3 -m http.server 4000
```

`js/main.js` is an ES module, so it needs to be served over HTTP — opening
`index.html` from the filesystem will not execute it.
