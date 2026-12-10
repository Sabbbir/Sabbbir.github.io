// ============================================================
// DEI project page: small animations for the engineering
// section. Nothing here is real data.
// ============================================================
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = id => document.getElementById(id);
  const COLORS = ['var(--kg)', 'var(--qwen)', 'var(--hf)', 'var(--ok)', 'var(--accent)'];

  // ---------- worker fleet ----------
  const workers = $('workers');
  workers.innerHTML = Array.from({ length: 10 }, (_, i) =>
    `<div class="wk"><div class="id">w${String(i + 1).padStart(2, '0')}</div><div class="lock"></div><div class="bar"><i></i></div></div>`).join('');
  $('queue').insertAdjacentHTML('afterbegin', Array.from({ length: 7 }, (_, i) => `<span class="f" style="--c:${COLORS[i % 5]}"></span>`).join(''));
  let farmRunning = false;
  function runFarm() {
    if (farmRunning || reduce) return; farmRunning = true;
    let next = 0;
    function work(w) {
      w.style.setProperty('--wc', COLORS[(next++) % 5]);
      w.classList.add('busy');
      w.querySelector('.lock').textContent = '🔒';
      const fill = w.querySelector('.bar i');
      fill.style.transition = 'none'; fill.style.width = '0';
      const dur = 900 + Math.random() * 1600;
      requestAnimationFrame(() => { fill.style.transition = `width ${dur}ms linear`; fill.style.width = '100%'; });
      setTimeout(() => {
        w.querySelector('.lock').textContent = '↑';
        w.classList.remove('push'); void w.offsetWidth; w.classList.add('push');
        setTimeout(() => work(w), 260);
      }, dur);
    }
    [...workers.children].forEach((w, i) => setTimeout(() => work(w), i * 150));
  }

  // ---------- agreement grid (illustration) ----------
  const agree = $('agree');
  agree.innerHTML = '<i></i>'.repeat(60);
  const cells = [...agree.children];
  let agreeRunning = false;
  function runAgree() {
    if (agreeRunning) return; agreeRunning = true;
    cells.forEach((c, i) => setTimeout(() => {
      const r = Math.random();
      c.className = r < .12 ? 'x' : r < .3 ? 'm' : 'h';
    }, reduce ? 0 : i * 35));
  }

  const grow = root => root.querySelectorAll('[data-w]').forEach(el => { el.style.width = el.dataset.w + '%'; });
  const actions = [['ladder', () => grow($('ladder'))], ['workers', runFarm], ['agree', runAgree]];
  if (!('IntersectionObserver' in window)) { actions.forEach(([, fn]) => fn()); return; }
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const a = actions.find(([id]) => $(id) === e.target);
    if (a) a[1]();
    io.unobserve(e.target);
  }), { threshold: .3 });
  actions.forEach(([id]) => io.observe($(id)));
})();
