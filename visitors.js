// Visitor world map for the home page.
// Counts this visit once a day per browser, then draws every place visitors
// have come from, coloured by continent. The counter is a small Cloudflare
// Worker (see visitor-counter/); set its URL in content.js -> visitors.endpoint.
(function () {
  const cfg = typeof CONTENT !== 'undefined' && CONTENT.visitors;
  const box = document.getElementById('visitors');
  const head = document.getElementById('visitors-h');
  if (!cfg || !cfg.endpoint || !box) return;
  const api = cfg.endpoint.replace(/\/$/, '');

  const CONT = {
    AS: 'Asia', EU: 'Europe', NA: 'North America', SA: 'South America',
    AF: 'Africa', OC: 'Oceania', AN: 'Antarctica'
  };
  const N = 84, W = 1000, H = 391.7, k = W / 360;   // same projection as assets/world-dots.txt
  const xy = (lat, lon) => [(lon + 180) * k, (N - lat) * k];
  const fmt = n => n.toLocaleString('en-US');
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  async function load() {
    const today = new Date().toISOString().slice(0, 10);
    let seen = null; try { seen = localStorage.getItem('visit-day'); } catch (_) {}
    // Every load is a page view; the first one today from this browser is also a visit.
    const res = await fetch(api + '/hit?new=' + (seen !== today ? 1 : 0), { method: 'POST' });
    if (res.ok) try { localStorage.setItem('visit-day', today); } catch (_) {}
    if (!res.ok) throw new Error('visitor counter: ' + res.status);
    const data = await res.json();
    if (data.you) try { localStorage.setItem('visit-you', data.you); } catch (_) {}
    let you = data.you; if (!you) try { you = localStorage.getItem('visit-you'); } catch (_) {}
    const dots = await (await fetch('assets/world-dots.txt')).text();
    draw(data, dots, you);
  }

  function draw(data, dots, you) {
    const places = data.places.filter(p => p.lat != null);
    const byCont = {};
    for (const p of data.places) byCont[p.ct || '??'] = (byCont[p.ct || '??'] || 0) + p.n;
    const countries = new Set(data.places.map(p => p.cc).filter(Boolean)).size;
    const since = new Date(data.since).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
    // On a phone the map is a third of its desktop size; keep the dots findable.
    const grow = Math.min(2.2, Math.max(1, 640 / (box.parentElement.clientWidth || 640)));
    const pins = places.sort((a, b) => b.n - a.n).map(p => {
      const [x, y] = xy(p.lat, p.lon);
      const r = Math.min(13, 3.2 + Math.sqrt(p.n) * 1.4) * grow;
      const mine = p.k === you;
      const where = [p.city, p.cc].filter(Boolean).join(', ') || 'somewhere';
      return `<g class="pin ct-${esc(p.ct)}${mine ? ' you' : ''}" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
        <title>${esc(where)} · ${fmt(p.n)} visit${p.n === 1 ? '' : 's'}${mine ? ' (you)' : ''}</title>
        ${mine ? `<circle class="ring" r="${r + 2}"/>` : ''}<circle class="glow" r="${r * 2.2}"/><circle class="core" r="${r}"/>
      </g>`;
    }).join('');
    const legend = Object.entries(byCont).sort((a, b) => b[1] - a[1]).map(([c, n]) =>
      `<li class="ct-${esc(c)}"><i></i>${CONT[c] || 'Elsewhere'}<b>${fmt(n)}</b></li>`).join('');
    box.innerHTML = `
      <div class="v-stats">
        <div><b>${fmt(data.views || data.total)}</b><span>pageviews</span></div>
        <div><b>${fmt(data.total)}</b><span>visitors</span></div>
        <div><b>${fmt(countries)}</b><span>countries</span></div>
      </div>
      <div class="v-frame">
        <svg class="v-map" viewBox="0 0 ${W} ${H}" role="img" aria-label="World map of where visitors to this site came from">
          <path class="land" d="${dots}"/>
          ${pins}
        </svg>
        <div class="v-zoom">
          <button type="button" data-z="1.6" aria-label="Zoom in">+</button>
          <button type="button" data-z="0.625" aria-label="Zoom out">−</button>
        </div>
      </div>
      <ul class="v-legend">${legend}</ul>
      <p class="v-you">${you ? '<span></span>the ring is you. hi! · ' : ''}counting since ${since}</p>`;
    head.hidden = false;
    box.hidden = false;
    zoomable(box.querySelector('.v-map'), box.querySelector('.v-zoom'));
  }

  // +/- buttons and drag to pan. Dots keep their size as you zoom in.
  function zoomable(svg, ctl) {
    const v = { x: 0, y: 0, z: 1 };
    const pins = [...svg.querySelectorAll('.pin')];
    const land = svg.querySelector('.land');
    function apply() {
      const w = W / v.z, h = H / v.z;
      v.x = Math.max(0, Math.min(W - w, v.x));
      v.y = Math.max(0, Math.min(H - h, v.y));
      svg.setAttribute('viewBox', `${v.x.toFixed(1)} ${v.y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
      land.style.strokeWidth = (3.1 / Math.sqrt(v.z)).toFixed(2);
      pins.forEach(g => g.setAttribute('transform', `translate(${g.dataset.x} ${g.dataset.y}) scale(${(1 / Math.sqrt(v.z)).toFixed(3)})`));
      svg.classList.toggle('zoomed', v.z > 1);
      ctl.querySelector('[data-z="0.625"]').disabled = v.z <= 1;
      ctl.querySelector('[data-z="1.6"]').disabled = v.z >= 8;
    }
    function zoom(f, cx = v.x + W / v.z / 2, cy = v.y + H / v.z / 2) {
      const z = Math.max(1, Math.min(8, v.z * f));
      v.x = cx - W / z / 2; v.y = cy - H / z / 2; v.z = z; apply();
    }
    ctl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) zoom(+b.dataset.z); });
    svg.addEventListener('dblclick', e => {
      const r = svg.getBoundingClientRect(), s = W / v.z / r.width;
      zoom(1.6, v.x + (e.clientX - r.left) * s, v.y + (e.clientY - r.top) * s);
    });
    let drag = null;
    svg.addEventListener('pointerdown', e => {
      if (v.z <= 1) return;
      drag = { px: e.clientX, py: e.clientY, x: v.x, y: v.y };
      svg.setPointerCapture(e.pointerId);
    });
    svg.addEventListener('pointermove', e => {
      if (!drag) return;
      const s = W / v.z / svg.getBoundingClientRect().width;
      v.x = drag.x - (e.clientX - drag.px) * s; v.y = drag.y - (e.clientY - drag.py) * s; apply();
    });
    const end = () => { drag = null; };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    apply();
  }

  // Don't spend anything on the map until someone scrolls near it.
  const start = () => load().catch(e => console.warn(e.message));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: '600px' });
    io.observe(document.getElementById('footer') || box);
  } else start();
})();
