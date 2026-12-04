// Keyboard diagrams for guide chapters. A section may carry `keyboards`: a list of groups,
// each { title?, wide?, range?: ["C3","B4"], items: [{ label, sub?, rh?: [...], lh?: [...],
// fingers?: {"C4": 1}, accent?: [...], labelAll?: true, range? }] }. Notes look like C4, F#3, Bb4.
(() => {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const PC = {C:0, D:2, E:4, F:5, G:7, A:9, B:11};
  const WHITE = new Set([0, 2, 4, 5, 7, 9, 11]);
  const SHARP = ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
  const FLAT = ['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
  const W = 20, H = 82, BW = 12, BH = 52;

  function parse(note) {
    const m = /^([A-G])([#b]?)(-?\d)$/.exec(String(note).trim());
    if (!m) return null;
    const midi = 12 * (Number(m[3]) + 1) + PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    return { midi, name: m[1] + (m[2] === '#' ? '♯' : m[2] === 'b' ? '♭' : '') };
  }
  const isWhite = midi => WHITE.has(((midi % 12) + 12) % 12);

  function autoRange(midis) {
    const lo = Math.min(...midis), hi = Math.max(...midis);
    return [lo - (((lo % 12) + 12) % 12), hi + 11 - (((hi % 12) + 12) % 12)];
  }

  function keyboard(item, groupRange) {
    const pressed = new Map();
    for (const [hand, list] of [['lh', item.lh], ['rh', item.rh]]) {
      for (const n of list || []) { const p = parse(n); if (p) pressed.set(p.midi, { hand, name: p.name, raw: n }); }
    }
    const fingers = new Map(Object.entries(item.fingers || {}).map(([n, f]) => [parse(n)?.midi, f]));
    const accents = new Set((item.accent || []).map(n => parse(n)?.midi));
    const range = (item.range || groupRange || []).map(n => parse(n)?.midi);
    let [lo, hi] = range.length === 2 && range.every(Number.isFinite) ? range
      : autoRange(pressed.size ? [...pressed.keys()] : [60]);
    if (!isWhite(lo)) lo--;
    if (!isWhite(hi)) hi++;

    const whites = [], blacks = [];
    let x = 0;
    for (let m = lo; m <= hi; m++) {
      if (isWhite(m)) { whites.push({ m, x }); x += W; }
      else blacks.push({ m, x: x - BW / 2 });
    }
    const width = x, total = H + 16;
    const label = (k, cx, y, size, color) =>
      '<text x="' + cx + '" y="' + y + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle">' + esc(k) + '</text>';
    let svg = '';
    for (const k of whites) {
      const p = pressed.get(k.m), cx = k.x + W / 2;
      svg += '<rect class="kw' + (p ? ' ' + p.hand : '') + (accents.has(k.m) ? ' accent' : '') + '" x="' + k.x + '" y="0" width="' + W + '" height="' + H + '" rx="2"/>';
      if (p) {
        svg += label(p.name, cx, H - 8, 10, '#fff');
        if (fingers.has(k.m)) svg += '<circle cx="' + cx + '" cy="' + (H - 27) + '" r="6.5" fill="#fff"/>' + label(fingers.get(k.m), cx, H - 24, 9, '#2c3a2e');
      } else if (item.labelAll) svg += label(FLAT[((k.m % 12) + 12) % 12], cx, H - 8, 9, '#6b7266');
      if (k.m % 12 === 0) svg += label('C' + (Math.floor(k.m / 12) - 1), cx, H + 12, 8, k.m === 60 ? '#99482e' : '#7d8478');
    }
    for (const k of blacks) {
      const p = pressed.get(k.m), cx = k.x + BW / 2, pc = ((k.m % 12) + 12) % 12;
      svg += '<rect class="kb' + (p ? ' ' + p.hand : '') + (accents.has(k.m) ? ' accent' : '') + '" x="' + k.x + '" y="0" width="' + BW + '" height="' + BH + '" rx="1.5"/>';
      if (p) {
        svg += label(p.name, cx, BH - 6, 7, '#fff');
        if (fingers.has(k.m)) svg += '<circle cx="' + cx + '" cy="' + (BH - 20) + '" r="5" fill="#fff"/>' + label(fingers.get(k.m), cx, BH - 17.5, 7, '#2c3a2e');
      } else if (item.labelAll) svg += label(SHARP[pc], cx, BH - 16, 6, '#e8e6dc') + label(FLAT[pc], cx, BH - 7, 6, '#e8e6dc');
    }
    const describe = (hand, list) => list && list.length ? hand + ' ' + list.join(' ') : '';
    const aria = [item.label, describe('right hand', item.rh), describe('left hand', item.lh)].filter(Boolean).join('; ');
    return '<figure class="keys"><svg viewBox="-1 -1 ' + (width + 2) + ' ' + (total + 2) + '" role="img" aria-label="' + esc(aria) + '">' + svg + '</svg>' +
      (item.label || item.sub ? '<figcaption>' + (item.label ? '<strong>' + esc(item.label) + '</strong>' : '') + (item.sub ? '<span>' + esc(item.sub) + '</span>' : '') + '</figcaption>' : '') + '</figure>';
  }

  window.renderKeyboards = groups => (Array.isArray(groups) ? groups : []).map(group => {
    const items = group.items || [];
    const hands = new Set(items.flatMap(i => [i.rh && i.rh.length ? 'rh' : '', i.lh && i.lh.length ? 'lh' : '']).filter(Boolean));
    const legend = hands.size ? '<div class="keys-legend">' + (hands.has('rh') ? '<span class="rh">Right hand</span>' : '') +
      (hands.has('lh') ? '<span class="lh">Left hand</span>' : '') + (items.some(i => i.fingers && Object.keys(i.fingers).length) ? '<span class="finger">finger number</span>' : '') + '</div>' : '';
    const span = item => {
      const r = (item.range || group.range || []).map(n => parse(n)?.midi);
      const notes = [...(item.rh || []), ...(item.lh || [])].map(n => parse(n)?.midi).filter(Number.isFinite);
      const [lo, hi] = r.length === 2 && r.every(Number.isFinite) ? r : autoRange(notes.length ? notes : [60]);
      let whites = 0; for (let m = lo; m <= hi; m++) if (isWhite(m)) whites++;
      return whites;
    };
    const broad = !group.wide && items.some(i => span(i) > 15);
    return '<div class="keys-group' + (group.wide ? ' wide' : broad ? ' broad' : '') + '">' + (group.title ? '<h3>' + esc(group.title) + '</h3>' : '') +
      '<div class="keys-grid">' + items.map(i => keyboard(i, group.range)).join('') + '</div>' + legend + '</div>';
  }).join('');
})();
