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
    let res;
    if (seen !== today) {
      res = await fetch(api + '/hit', { method: 'POST' });
      if (res.ok) try { localStorage.setItem('visit-day', today); } catch (_) {}
    } else {
      res = await fetch(api + '/stats');
    }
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
      return `<g class="pin ct-${esc(p.ct)}${mine ? ' you' : ''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
        <title>${esc(where)} · ${fmt(p.n)} visit${p.n === 1 ? '' : 's'}${mine ? ' (you)' : ''}</title>
        ${mine ? `<circle class="ring" r="${r + 2}"/>` : ''}<circle class="glow" r="${r * 2.2}"/><circle class="core" r="${r}"/>
      </g>`;
    }).join('');
    const legend = Object.entries(byCont).sort((a, b) => b[1] - a[1]).map(([c, n]) =>
      `<li class="ct-${esc(c)}"><i></i>${CONT[c] || 'Elsewhere'}<b>${fmt(n)}</b></li>`).join('');
    box.innerHTML = `
      <div class="v-stats">
        <div><b>${fmt(data.total)}</b><span>visits since ${since}</span></div>
        <div><b>${fmt(countries)}</b><span>countries</span></div>
        <div><b>${fmt(places.length)}</b><span>cities</span></div>
      </div>
      <svg class="v-map" viewBox="0 0 ${W} ${H}" role="img" aria-label="World map of where visitors to this site came from">
        <path class="land" d="${dots}"/>
        ${pins}
      </svg>
      <ul class="v-legend">${legend}</ul>
      ${you ? '<p class="v-you"><span></span>the ring is you. hi!</p>' : ''}`;
    head.hidden = false;
    box.hidden = false;
  }

  // Don't spend anything on the map until someone scrolls near it.
  const start = () => load().catch(e => console.warn(e.message));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: '600px' });
    io.observe(document.getElementById('footer') || box);
  } else start();
})();
