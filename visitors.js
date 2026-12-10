// Visitor world map for the home page.
// Every load is a page view; the first load of the day from a browser is also
// a visit. The map is drawn as continent blocks with cream borders. Red dots
// are visitors, the green one is you. Hover a dot for the city, a continent for
// its total. While the map is on screen it refreshes, so new visitors pop in.
// The counter is a small Cloudflare Worker (see visitor-counter/); its URL goes
// in content.js -> visitors.endpoint.
(function () {
  const cfg = typeof CONTENT !== 'undefined' && CONTENT.visitors;
  const box = document.getElementById('visitors');
  const head = document.getElementById('visitors-h');
  if (!box) return;
  const api = cfg && cfg.endpoint ? cfg.endpoint.replace(/\/$/, '') : '';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CONT = { AS: 'Asia', EU: 'Europe', NA: 'North America', SA: 'South America', AF: 'Africa', OC: 'Oceania' };
  const N = 84, W = 1000, H = 391.7, k = W / 360;   // same projection as assets/world-continents.json
  const xy = (lat, lon) => [(lon + 180) * k, (N - lat) * k];
  const fmt = n => n.toLocaleString('en-US');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let names; try { names = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (_) {}
  const country = cc => { try { return (cc && names && names.of(cc)) || cc || ''; } catch (_) { return cc || ''; } };

  let you = null, shapes = null, svg, pinLayer, tip, zoomer, known = new Map(), first = true;

  // Until the counter is live, the map still shows, with "you" placed from the
  // browser's time zone. Nothing leaves the browser for that.
  const TZ = {
    'Asia/Dhaka': [23.81, 90.41, 'Dhaka', 'BD', 'AS'], 'Asia/Kolkata': [28.61, 77.21, 'New Delhi', 'IN', 'AS'], 'Asia/Calcutta': [28.61, 77.21, 'New Delhi', 'IN', 'AS'],
    'Asia/Karachi': [24.86, 67.01, 'Karachi', 'PK', 'AS'], 'Asia/Kathmandu': [27.71, 85.32, 'Kathmandu', 'NP', 'AS'], 'Asia/Colombo': [6.93, 79.86, 'Colombo', 'LK', 'AS'],
    'Asia/Dubai': [25.2, 55.27, 'Dubai', 'AE', 'AS'], 'Asia/Riyadh': [24.71, 46.68, 'Riyadh', 'SA', 'AS'], 'Asia/Qatar': [25.29, 51.53, 'Doha', 'QA', 'AS'],
    'Asia/Tehran': [35.69, 51.39, 'Tehran', 'IR', 'AS'], 'Asia/Jerusalem': [31.77, 35.21, 'Jerusalem', 'IL', 'AS'], 'Europe/Istanbul': [41.01, 28.98, 'Istanbul', 'TR', 'AS'],
    'Asia/Singapore': [1.35, 103.82, 'Singapore', 'SG', 'AS'], 'Asia/Kuala_Lumpur': [3.14, 101.69, 'Kuala Lumpur', 'MY', 'AS'], 'Asia/Bangkok': [13.76, 100.5, 'Bangkok', 'TH', 'AS'],
    'Asia/Jakarta': [-6.21, 106.85, 'Jakarta', 'ID', 'AS'], 'Asia/Manila': [14.6, 120.98, 'Manila', 'PH', 'AS'], 'Asia/Ho_Chi_Minh': [10.82, 106.63, 'Ho Chi Minh City', 'VN', 'AS'],
    'Asia/Shanghai': [31.23, 121.47, 'Shanghai', 'CN', 'AS'], 'Asia/Hong_Kong': [22.32, 114.17, 'Hong Kong', 'HK', 'AS'], 'Asia/Taipei': [25.03, 121.57, 'Taipei', 'TW', 'AS'],
    'Asia/Seoul': [37.57, 126.98, 'Seoul', 'KR', 'AS'], 'Asia/Tokyo': [35.68, 139.69, 'Tokyo', 'JP', 'AS'],
    'Europe/London': [51.51, -0.13, 'London', 'GB', 'EU'], 'Europe/Dublin': [53.35, -6.26, 'Dublin', 'IE', 'EU'], 'Europe/Paris': [48.86, 2.35, 'Paris', 'FR', 'EU'],
    'Europe/Berlin': [52.52, 13.4, 'Berlin', 'DE', 'EU'], 'Europe/Amsterdam': [52.37, 4.9, 'Amsterdam', 'NL', 'EU'], 'Europe/Brussels': [50.85, 4.35, 'Brussels', 'BE', 'EU'],
    'Europe/Madrid': [40.42, -3.7, 'Madrid', 'ES', 'EU'], 'Europe/Lisbon': [38.72, -9.14, 'Lisbon', 'PT', 'EU'], 'Europe/Rome': [41.9, 12.5, 'Rome', 'IT', 'EU'],
    'Europe/Zurich': [47.38, 8.54, 'Zurich', 'CH', 'EU'], 'Europe/Vienna': [48.21, 16.37, 'Vienna', 'AT', 'EU'], 'Europe/Stockholm': [59.33, 18.07, 'Stockholm', 'SE', 'EU'],
    'Europe/Oslo': [59.91, 10.75, 'Oslo', 'NO', 'EU'], 'Europe/Copenhagen': [55.68, 12.57, 'Copenhagen', 'DK', 'EU'], 'Europe/Helsinki': [60.17, 24.94, 'Helsinki', 'FI', 'EU'],
    'Europe/Warsaw': [52.23, 21.01, 'Warsaw', 'PL', 'EU'], 'Europe/Prague': [50.08, 14.44, 'Prague', 'CZ', 'EU'], 'Europe/Athens': [37.98, 23.73, 'Athens', 'GR', 'EU'],
    'Europe/Kyiv': [50.45, 30.52, 'Kyiv', 'UA', 'EU'], 'Europe/Kiev': [50.45, 30.52, 'Kyiv', 'UA', 'EU'], 'Europe/Moscow': [55.76, 37.62, 'Moscow', 'RU', 'EU'],
    'America/New_York': [40.71, -74.01, 'New York', 'US', 'NA'], 'America/Detroit': [42.33, -83.05, 'Detroit', 'US', 'NA'], 'America/Chicago': [41.88, -87.63, 'Chicago', 'US', 'NA'],
    'America/Denver': [39.74, -104.99, 'Denver', 'US', 'NA'], 'America/Phoenix': [33.45, -112.07, 'Phoenix', 'US', 'NA'], 'America/Los_Angeles': [34.05, -118.24, 'Los Angeles', 'US', 'NA'],
    'America/Anchorage': [61.22, -149.9, 'Anchorage', 'US', 'NA'], 'Pacific/Honolulu': [21.31, -157.86, 'Honolulu', 'US', 'OC'], 'America/Toronto': [43.65, -79.38, 'Toronto', 'CA', 'NA'],
    'America/Vancouver': [49.28, -123.12, 'Vancouver', 'CA', 'NA'], 'America/Edmonton': [53.55, -113.49, 'Edmonton', 'CA', 'NA'], 'America/Halifax': [44.65, -63.57, 'Halifax', 'CA', 'NA'],
    'America/Mexico_City': [19.43, -99.13, 'Mexico City', 'MX', 'NA'], 'America/Bogota': [4.71, -74.07, 'Bogotá', 'CO', 'SA'], 'America/Lima': [-12.05, -77.04, 'Lima', 'PE', 'SA'],
    'America/Santiago': [-33.45, -70.67, 'Santiago', 'CL', 'SA'], 'America/Sao_Paulo': [-23.55, -46.63, 'São Paulo', 'BR', 'SA'], 'America/Argentina/Buenos_Aires': [-34.6, -58.38, 'Buenos Aires', 'AR', 'SA'],
    'Africa/Cairo': [30.04, 31.24, 'Cairo', 'EG', 'AF'], 'Africa/Lagos': [6.52, 3.38, 'Lagos', 'NG', 'AF'], 'Africa/Nairobi': [-1.29, 36.82, 'Nairobi', 'KE', 'AF'],
    'Africa/Johannesburg': [-26.2, 28.05, 'Johannesburg', 'ZA', 'AF'], 'Africa/Casablanca': [33.57, -7.59, 'Casablanca', 'MA', 'AF'], 'Africa/Accra': [5.6, -0.19, 'Accra', 'GH', 'AF'],
    'Africa/Addis_Ababa': [9.03, 38.74, 'Addis Ababa', 'ET', 'AF'], 'Australia/Sydney': [-33.87, 151.21, 'Sydney', 'AU', 'OC'], 'Australia/Melbourne': [-37.81, 144.96, 'Melbourne', 'AU', 'OC'],
    'Australia/Brisbane': [-27.47, 153.03, 'Brisbane', 'AU', 'OC'], 'Australia/Perth': [-31.95, 115.86, 'Perth', 'AU', 'OC'], 'Australia/Adelaide': [-34.93, 138.6, 'Adelaide', 'AU', 'OC'],
    'Pacific/Auckland': [-36.85, 174.76, 'Auckland', 'NZ', 'OC']
  };
  async function offline() {
    shapes = shapes || await fetch('assets/world-continents.json').then(r => r.json());
    let z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (_) {}
    const t = TZ[z];
    you = 'you';
    if (!svg) build();
    update({ offline: true, views: 0, total: 0, places: t ? [{ k: 'you', lat: t[0], lon: t[1], city: t[2], cc: t[3], ct: t[4], n: 1 }] : [] });
  }

  async function load() {
    if (!api) return offline();
    const today = new Date().toISOString().slice(0, 10);
    let seen = null; try { seen = localStorage.getItem('visit-day'); you = localStorage.getItem('visit-you'); } catch (_) {}
    const [res, geo] = await Promise.all([
      fetch(api + '/hit?new=' + (seen !== today ? 1 : 0), { method: 'POST' }),
      fetch('assets/world-continents.json').then(r => r.json())
    ]);
    if (!res.ok) throw new Error('visitor counter: ' + res.status);
    shapes = geo;
    try { localStorage.setItem('visit-day', today); } catch (_) {}
    const data = await res.json();
    if (data.you) { you = data.you; try { localStorage.setItem('visit-you', you); } catch (_) {} }
    shapes = geo;
    build();
    update(data);
    live();
  }

  function build() {
    box.innerHTML = `
      <div class="v-stats" id="v-stats"></div>
      <div class="v-frame">
        <svg class="v-map" viewBox="0 0 ${W} ${H}" role="img" aria-label="World map of where visitors to this site came from">
          <g class="v-land">${Object.keys(CONT).map(c => shapes[c] ? `<path class="cont" data-ct="${c}" d="${shapes[c]}"/>` : '').join('')}
            <path class="borders" d="${shapes.borders}"/></g>
          <g class="v-pins"></g>
        </svg>
        <div class="v-tip" role="status"></div>
        <div class="v-zoom">
          <button type="button" data-z="1.6" aria-label="Zoom in">+</button>
          <button type="button" data-z="0.625" aria-label="Zoom out">−</button>
        </div>
      </div>
      <ul class="v-legend" id="v-legend"></ul>
      <p class="v-key"><span class="k-them"></span>a visitor <span class="k-you"></span>you <span class="v-since" id="v-since"></span></p>`;
    svg = box.querySelector('.v-map');
    pinLayer = svg.querySelector('.v-pins');
    tip = box.querySelector('.v-tip');
    head.hidden = false;
    box.hidden = false;
    zoomer = zoomable(svg, box.querySelector('.v-zoom'));
    hover();
  }

  let last = null;
  function update(data) {
    last = data;
    const places = data.places.filter(p => p.lat != null);
    const byCont = {}, ccByCont = {};
    for (const p of data.places) {
      const c = p.ct || '??';
      byCont[c] = (byCont[c] || 0) + p.n;
      (ccByCont[c] ||= new Set()).add(p.cc);
    }
    const countries = new Set(data.places.map(p => p.cc).filter(Boolean)).size;
    // stats
    const stats = [['pageviews', data.views || data.total], ['visitors', data.total], ['countries', countries], ['continents', Object.keys(byCont).filter(c => CONT[c]).length]];
    const st = box.querySelector('#v-stats');
    if (data.offline) {
      st.innerHTML = stats.map(([l]) => `<div><b>—</b><span>${l}</span></div>`).join('');
      st.insertAdjacentHTML('beforeend', '<p class="v-off"><i></i>The live counter is being connected. Until then only your own dot shows, placed from your time zone, and nothing is sent anywhere.</p>');
    } else {
      const off = st.querySelector('.v-off'); if (off) { off.remove(); st.innerHTML = ''; }
    }
    if (!data.offline && !st.children.length) st.innerHTML = stats.map(([l]) => `<div><b data-v="0">0</b><span>${l}</span></div>`).join('');
    if (!data.offline) [...st.querySelectorAll('b')].forEach((b, i) => countUp(b, stats[i][1]));
    // continent blocks: shade by how many came from there
    const max = Math.max(1, ...Object.values(byCont));
    svg.querySelectorAll('.cont').forEach(p => {
      const n = byCont[p.dataset.ct] || 0;
      p.style.setProperty('--heat', (n ? .25 + .75 * Math.sqrt(n / max) : 0).toFixed(2));
      p.dataset.n = n; p.dataset.cc = (ccByCont[p.dataset.ct] || new Set()).size;
    });
    // legend
    box.querySelector('#v-legend').innerHTML = data.offline ? '' : Object.keys(CONT).filter(c => byCont[c]).sort((a, b) => byCont[b] - byCont[a])
      .map(c => `<li data-ct="${c}" tabindex="0">${CONT[c]}<b>${fmt(byCont[c])}</b></li>`).join('');
    box.querySelector('#v-since').textContent = data.since ? '· counting since ' + new Date(data.since).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : '';
    // pins: add new ones (they pop in), update sizes of the rest
    const grow = Math.min(2.2, Math.max(1, 640 / (box.clientWidth || 640)));
    places.sort((a, b) => (a.k === you) - (b.k === you) || b.n - a.n);
    const seen = new Set();
    for (const p of places) {
      seen.add(p.k);
      const r = Math.min(11, 2.6 + Math.sqrt(p.n) * 1.2) * grow;
      const mine = p.k === you;
      let g = known.get(p.k);
      if (!g) {
        const [x, y] = xy(p.lat, p.lon);
        g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'pin' + (mine ? ' you' : '') + (first || reduce ? '' : ' new'));
        g.dataset.x = x.toFixed(1); g.dataset.y = y.toFixed(1);
        g.setAttribute('tabindex', '0');
        g.innerHTML = `${mine ? '<circle class="ring"/>' : ''}<circle class="glow"/><circle class="core"/>${mine ? '<text class="you-t" y="-1">you</text>' : ''}`;
        pinLayer.appendChild(g);
        known.set(p.k, g);
      }
      g.dataset.where = [p.city, country(p.cc)].filter(Boolean).join(', ') || 'Somewhere';
      g.dataset.n = p.n;
      g.querySelector('.core').setAttribute('r', r.toFixed(1));
      g.querySelector('.glow').setAttribute('r', (r * 2.1).toFixed(1));
      const ring = g.querySelector('.ring'); if (ring) ring.setAttribute('r', (r + 2).toFixed(1));
      const yt = g.querySelector('.you-t'); if (yt) yt.setAttribute('y', (-r - 6).toFixed(1));
    }
    // you always on top
    const me = you && known.get(you); if (me) pinLayer.appendChild(me);
    first = false;
    zoomer.apply();
  }

  function countUp(node, to) {
    const from = +node.dataset.v || 0; node.dataset.v = to;
    if (reduce || from === to) { node.textContent = fmt(to); return; }
    const t0 = performance.now();
    (function step(t) {
      const q = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - q, 3);
      node.textContent = fmt(Math.round(from + (to - from) * e));
      if (q < 1) requestAnimationFrame(step);
    })(t0);
  }

  // tooltip for dots and continents, and legend <-> continent highlight
  function hover() {
    const frame = box.querySelector('.v-frame');
    const show = (html, e, el) => {
      tip.innerHTML = html;
      const fr = frame.getBoundingClientRect();
      let x, y;
      if (e && e.clientX != null) { x = e.clientX - fr.left; y = e.clientY - fr.top; }
      else { const r = el.getBoundingClientRect(); x = r.left + r.width / 2 - fr.left; y = r.top - fr.top; }
      tip.style.left = Math.max(70, Math.min(fr.width - 70, x)) + 'px';
      tip.style.top = y + 'px';
      tip.classList.add('on');
    };
    const hide = () => tip.classList.remove('on');
    const lightCont = c => svg.querySelectorAll('.cont').forEach(p => p.classList.toggle('hot', p.dataset.ct === c));
    const pinHtml = g => last && last.offline ? `<b>${esc(g.dataset.where)}</b>you, roughly · from your time zone` : `<b>${esc(g.dataset.where)}</b>${fmt(+g.dataset.n)} visit${+g.dataset.n === 1 ? '' : 's'}${g.classList.contains('you') ? ' · that\'s you' : ''}`;
    const contHtml = p => last && last.offline ? `<b>${CONT[p.dataset.ct]}</b>live counts soon` : `<b>${CONT[p.dataset.ct]}</b>${+p.dataset.n ? `${fmt(+p.dataset.n)} visit${+p.dataset.n === 1 ? '' : 's'} · ${p.dataset.cc} countr${+p.dataset.cc === 1 ? 'y' : 'ies'}` : 'nobody yet'}`;
    svg.addEventListener('pointermove', e => {
      if (zoomer.dragging()) return hide();
      const g = e.target.closest('.pin'), c = e.target.closest('.cont');
      if (g) { lightCont(null); show(pinHtml(g), e); }
      else if (c) { lightCont(c.dataset.ct); show(contHtml(c), e); }
      else { lightCont(null); hide(); }
    });
    svg.addEventListener('pointerleave', () => { lightCont(null); hide(); });
    svg.addEventListener('focusin', e => { const g = e.target.closest('.pin'); if (g) show(pinHtml(g), null, g); });
    svg.addEventListener('focusout', hide);
    const leg = box.querySelector('#v-legend');
    const legOn = e => { const li = e.target.closest('li'); lightCont(li ? li.dataset.ct : null); };
    leg.addEventListener('pointerover', legOn); leg.addEventListener('focusin', legOn);
    leg.addEventListener('pointerleave', () => lightCont(null)); leg.addEventListener('focusout', () => lightCont(null));
  }

  // refresh while the map is on screen, so a new visitor shows up as a new dot
  function live() {
    let timer = 0;
    const tick = () => fetch(api + '/stats').then(r => r.ok ? r.json() : null).then(d => d && update(d)).catch(() => {});
    new IntersectionObserver(es => es.forEach(e => {
      clearInterval(timer);
      if (e.isIntersecting && !document.hidden) timer = setInterval(tick, 30000);
    })).observe(box);
  }

  // +/- buttons, double-click and drag to pan. Dots keep their size as you zoom.
  function zoomable(svg, ctl) {
    const v = { x: 0, y: 0, z: 1 };
    let drag = null, moved = false;
    function apply() {
      const w = W / v.z, h = H / v.z;
      v.x = Math.max(0, Math.min(W - w, v.x));
      v.y = Math.max(0, Math.min(H - h, v.y));
      svg.setAttribute('viewBox', `${v.x.toFixed(1)} ${v.y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
      svg.style.setProperty('--z', v.z);
      const s = (1 / Math.sqrt(v.z)).toFixed(3);
      svg.querySelectorAll('.pin').forEach(g => g.setAttribute('transform', `translate(${g.dataset.x} ${g.dataset.y}) scale(${s})`));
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
    svg.addEventListener('pointerdown', e => {
      if (v.z <= 1) return;
      drag = { px: e.clientX, py: e.clientY, x: v.x, y: v.y }; moved = false;
      svg.setPointerCapture(e.pointerId);
    });
    svg.addEventListener('pointermove', e => {
      if (!drag) return;
      const s = W / v.z / svg.getBoundingClientRect().width;
      if (Math.abs(e.clientX - drag.px) + Math.abs(e.clientY - drag.py) > 3) moved = true;
      v.x = drag.x - (e.clientX - drag.px) * s; v.y = drag.y - (e.clientY - drag.py) * s; apply();
    });
    const end = () => { drag = null; };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    apply();
    return { apply, dragging: () => !!drag && moved };
  }

  // Don't spend anything on the map until someone scrolls near it.
  const start = () => load().catch(e => { console.warn(e.message); return offline(); }).catch(() => {});
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: '600px' });
    io.observe(document.getElementById('footer') || box);
  } else start();
})();
