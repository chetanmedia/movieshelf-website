// Shelf label and divider maker. Everything runs in the browser; sizes are real millimetres.
// Divider heights: DVD case 190 mm and Blu-ray/4K case 171.5 mm tall, 135 mm deep (same figures as
// /tools/case-dimensions/), plus a 15 mm tab that stands above the cases.
const root = document.getElementById('sl');
if (root) {
  const T = {
    edge: { name: 'Shelf-edge strips', sub: '5 × 1 in (127 × 25 mm)', w: 127, h: 25, m: 8, s: 3.4 },
    small: { name: 'Small strips', sub: '3 × ¾ in (76 × 19 mm)', w: 76, h: 19, m: 6.2, s: 2.8 },
    box: { name: 'Box and bin labels', sub: '4 × 2 in (102 × 51 mm)', w: 102, h: 51, m: 13, s: 4.6 },
    dvd: { name: 'DVD dividers', sub: 'card that stands between cases', w: 135, h: 205, div: true },
    bd: { name: 'Blu-ray / 4K dividers', sub: 'card that stands between cases', w: 135, h: 186.5, div: true },
  };
  const PAPER = { letter: [215.9, 279.4], a4: [210, 297] };
  const COLORS = ['#3d7bff', '#e0453a', '#1f9d55', '#f2a516', '#7a4fd6', '#15171d'];
  const PRESETS = {
    az: '# – B\nC – E\nF – H\nI – L\nM – O\nP – R\nS – T\nU – Z',
    genres: 'Action | & adventure\nComedy\nDrama\nHorror\nSci-fi | & fantasy\nThriller | & mystery\nAnimation\nDocumentary\nWestern\nMusicals',
    formats: '4K UHD\nBlu-ray\nDVD\nSteelbooks\nBox sets\nTV series',
    labels: 'Criterion Collection | spine order\nArrow Video\nShout! Factory\nVinegar Syndrome\nKino Lorber\nSecond Sight',
  };
  const DEFAULT = 'Horror | A – M\nHorror | N – Z\nSci-fi\nCriterion | 1 – 400\nWatchlist | not watched yet\nOn loan';
  const MM = 96 / 25.4;
  const q = new URLSearchParams(location.search);
  const s = { type: T[q.get('type')] ? q.get('type') : 'edge', color: COLORS[0], look: 'band', font: 'display', upper: false,
    paper: (navigator.language || 'en-US').toLowerCase() === 'en-us' || (navigator.language || '').toLowerCase() === 'en-ca' ? 'letter' : 'a4' };
  const $ = sel => root.querySelector(sel);
  const ta = $('[data-text]');
  ta.value = DEFAULT;
  const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let used = false;
  const track = () => { if (!used) { used = true; try { window.plausible?.('Tool used', { props: { tool: 'shelf-labels' } }); } catch (e) {} } };

  // type buttons
  $('[data-types]').innerHTML = Object.entries(T).map(([k, t]) => `<button type="button" data-type="${k}" aria-pressed="false"><b>${t.name}</b><small>${t.sub}</small></button>`).join('');
  $('[data-colors]').innerHTML = COLORS.map(c => `<button type="button" data-color="${c}" style="--c:${c}" aria-label="Colour ${c}" aria-pressed="false"></button>`).join('');

  const labels = () => ta.value.split('\n').map(l => l.trim()).filter(Boolean).slice(0, 200).map(l => {
    const [m, ...rest] = l.split('|');
    return { m: m.trim(), s: rest.join('|').trim() };
  });

  // shrink long text so it stays on one line: roughly 0.56 em per character for a bold sans
  const fit = (txt, base, room) => Math.max(base * 0.45, Math.min(base, room / (Math.max(txt.length, 1) * (s.font === 'mono' ? 0.62 : 0.56))));

  function sheets(k = 0) {
    const tf = k ? `;transform:scale(${k})` : '';
    const t = T[s.type], [pw, ph] = PAPER[s.paper], list = labels();
    const cls = `sl-f-${s.font}${s.upper ? ' sl-up' : ''}`;
    const out = [];
    if (t.div) {
      list.forEach((l, i) => {
        const x = (pw - t.w) / 2, y = (ph - t.h) / 2, pos = ['2%', '27%', '52%'][i % 3];
        out.push(`<div class="sl-sheet ${cls}" style="width:${pw}mm;height:${ph}mm${tf}"><div class="sl-lab sl-div ${s.look}" style="left:${x}mm;top:${y}mm;width:${t.w}mm;height:${t.h}mm;--lc:${s.color};--tab:15mm">
          <div class="tab" style="left:${pos}"><span class="m" style="font-size:${fit(l.m, 5.2, 56)}mm">${esc(l.m)}</span></div>
          <div class="body"><div class="m" style="font-size:${Math.max(7, Math.min(13, 230 / Math.max(l.m.length, 1)))}mm">${esc(l.m)}</div>${l.s ? `<div class="s">${esc(l.s)}</div>` : ''}</div></div></div>`);
      });
      return out;
    }
    const mg = 10, cols = Math.floor((pw - 2 * mg) / t.w), rows = Math.floor((ph - 2 * mg) / t.h), per = cols * rows;
    const ox = (pw - cols * t.w) / 2, oy = mg;
    for (let p = 0; p * per < list.length; p++) {
      const items = list.slice(p * per, (p + 1) * per).map((l, i) => {
        const c = i % cols, r = Math.floor(i / cols), room = t.w - 13;
        const mSize = l.s ? t.m * 0.9 : t.m;
        return `<div class="sl-lab sl-strip ${s.look}" style="left:${ox + c * t.w}mm;top:${oy + r * t.h}mm;width:${t.w}mm;height:${t.h}mm;--lc:${s.color}"><div class="m" style="font-size:${fit(l.m, mSize, room)}mm">${esc(l.m)}</div>${l.s ? `<div class="s" style="font-size:${t.s}mm">${esc(l.s)}</div>` : ''}</div>`;
      }).join('');
      out.push(`<div class="sl-sheet ${cls}" style="width:${pw}mm;height:${ph}mm${tf}">${items}</div>`);
    }
    return out;
  }

  function render() {
    root.querySelectorAll('[data-type]').forEach(b => b.setAttribute('aria-pressed', b.dataset.type === s.type));
    root.querySelectorAll('[data-color]').forEach(b => b.setAttribute('aria-pressed', b.dataset.color === s.color));
    root.querySelectorAll('.sl-seg').forEach(g => g.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', s[g.dataset.k] === b.dataset.v)));
    $('[data-k="upper"]').checked = s.upper;
    const [pw, ph] = PAPER[s.paper], n = labels().length;
    const prev = $('[data-prev]'), avail = Math.max(200, prev.clientWidth - 12), k = Math.min(1, avail / (pw * MM));
    const list = sheets(k);
    prev.innerHTML = list.length ? list.map(h => `<div class="sl-scale" style="width:${pw * MM * k}px;height:${ph * MM * k}px">${h}</div>`).join('')
      : '<p class="sl-note">Type at least one label on the left.</p>';
    $('[data-summary]').textContent = `${n} label${n === 1 ? '' : 's'} · ${list.length} page${list.length === 1 ? '' : 's'} · ${s.paper === 'a4' ? 'A4' : 'US Letter'}`;
  }

  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.type) s.type = b.dataset.type;
    else if (b.dataset.color) s.color = b.dataset.color;
    else if (b.dataset.v && b.parentElement.dataset.k) s[b.parentElement.dataset.k] = b.dataset.v;
    else if (b.dataset.preset) ta.value = PRESETS[b.dataset.preset];
    else if (b.hasAttribute('data-print')) return print();
    else return;
    track(); render();
  });
  $('[data-k="upper"]').addEventListener('change', e => { s.upper = e.target.checked; track(); render(); });
  let tmr; ta.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(() => { track(); render(); }, 150); });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(render, 150); });

  function print() {
    track();
    try { window.plausible?.('Shelf labels printed', { props: { type: s.type } }); } catch (e) {}
    const [pw, ph] = PAPER[s.paper];
    let pr = document.getElementById('sl-print-root');
    if (!pr) { pr = document.createElement('div'); pr.id = 'sl-print-root'; document.body.appendChild(pr); }
    pr.innerHTML = sheets().join('');
    let st = document.getElementById('sl-page-size');
    if (!st) { st = document.createElement('style'); st.id = 'sl-page-size'; document.head.appendChild(st); }
    st.textContent = `@page { size: ${pw}mm ${ph}mm; margin: 0 }`;
    document.documentElement.classList.add('sl-printing');
    const done = () => { document.documentElement.classList.remove('sl-printing'); removeEventListener('afterprint', done); };
    addEventListener('afterprint', done);
    window.print();
    setTimeout(done, 1500);
  }

  render();
}
