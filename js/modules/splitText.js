/**
 * splitText — wraps a heading's lines in masked spans so they can rise into place.
 *
 * Words are measured after layout, then grouped by their offsetTop into real
 * visual lines. That means the split always matches how the browser actually
 * wrapped the text, at any viewport, with any font.
 */

const ORIGINAL = new WeakMap();

export function split(el) {
  if (!ORIGINAL.has(el)) ORIGINAL.set(el, el.innerHTML);

  // Honour explicit line breaks authored as <br>
  const chunks = ORIGINAL.get(el).split(/<br\s*\/?>/i);

  el.innerHTML = chunks
    .map(chunk =>
      chunk
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map(w => `<span class="split__w">${w}</span>`)
        .join(' ')
    )
    .join('<br class="split__br">');

  el.classList.add('split');

  // Group words into visual lines by vertical position
  const words = [...el.querySelectorAll('.split__w')];
  const lines = [];
  let top = null;

  words.forEach(w => {
    const t = Math.round(w.offsetTop);
    if (top === null || Math.abs(t - top) > 4) {
      lines.push([]);
      top = t;
    }
    lines[lines.length - 1].push(w.textContent);
  });

  el.innerHTML = lines
    .map(line => `<span class="split__line"><span>${line.join(' ')}</span></span>`)
    .join('');

  return [...el.querySelectorAll('.split__line > span')];
}

export function restore(el) {
  if (ORIGINAL.has(el)) {
    el.innerHTML = ORIGINAL.get(el);
    el.classList.remove('split');
  }
}

/** Split every [data-split] in the document and return the line elements. */
export function splitAll(root = document) {
  const map = new Map();
  root.querySelectorAll('[data-split]').forEach(el => map.set(el, split(el)));
  return map;
}
