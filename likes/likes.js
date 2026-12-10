// ============================================================
// Shared chrome for /likes: top bar, pager, cursor, reveals.
// Add a page: add it to LIKES, then copy one of the pages.
// ============================================================
const LIKES = [
  { id: "esp32",   href: "esp32.html",   label: "ESP32",   color: "#c8ff00", tag: "36 sensors in shrimp ponds, Khulna" },
  { id: "arduino", href: "arduino.html", label: "Arduino", color: "#00e0c6", tag: "the board I teach IoT labs on" },
  { id: "pi",      href: "pi.html",      label: "Raspberry Pi", color: "#ff5a36", tag: "reads Bengali number plates at the gate" },
  { id: "linux",   href: "linux.html",   label: "Linux",   color: "#ffd400", tag: "six years, four distros, one terminal" },
  { id: "fedora",  href: "fedora.html",  label: "Fedora",  color: "#4d8dff", tag: "my daily driver. new things, early." },
  { id: "cli",     href: "cli.html",     label: "CLI",     color: "#ff2e88", tag: "where all of the above actually happens" }
];

(function () {
  const page = document.body.dataset.page;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- top bar ----
  const bar = document.getElementById('lk-bar');
  if (bar) {
    const cur = LIKES.find(l => l.id === page);
    bar.className = 'lk-bar';
    bar.innerHTML = `
      <a class="lk-home" href="../index.html" title="Back to the research site">← <b>sabbir</b><span class="long">&nbsp;/ research site</span></a>
      <span class="lk-crumb">~/${cur ? `<a href="./">likes</a>/<span class="here">${cur.id}</span>` : '<span class="here">likes</span>'}</span>
      <nav class="lk-tabs" aria-label="Likes">${LIKES.map(l =>
        `<a href="${l.href}" style="--tc:${l.color}"${l.id === page ? ' aria-current="page"' : ''}>${l.label}</a>`).join('')}</nav>`;
  }

  // ---- prev / next ----
  const pager = document.getElementById('lk-pager');
  if (pager) {
    const i = LIKES.findIndex(l => l.id === page);
    const prev = i > 0 ? LIKES[i - 1] : { href: './', label: 'All likes', color: '#f4f1e8' };
    const next = LIKES[i + 1] || { href: './', label: 'All likes', color: '#f4f1e8' };
    pager.className = 'pager';
    pager.innerHTML = `
      <a href="${prev.href}" style="--pc:${prev.color}"><small>← previous</small><strong>${prev.label}</strong></a>
      <a href="${next.href}" style="--pc:${next.color}"><small>next →</small><strong>${next.label}</strong></a>`;
  }

  // ---- footer ----
  const foot = document.getElementById('lk-foot');
  if (foot) {
    foot.className = 'lk-foot';
    foot.innerHTML = `<span>~/likes · the off-the-clock part of <a href="../index.html">sabbbir.github.io</a></span><span>made in a terminal, mostly</span>`;
  }

  // ---- marquee: duplicate the track so the loop is seamless ----
  document.querySelectorAll('.marquee-track').forEach(t => { t.innerHTML += t.innerHTML; });

  // ---- custom cursor ----
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const dot = document.createElement('div');
    dot.className = 'lk-cursor';
    document.body.appendChild(dot);
    let x = -100, y = -100, cx = x, cy = y;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; dot.classList.add('on'); }, { passive: true });
    document.addEventListener('pointerleave', () => dot.classList.remove('on'));
    addEventListener('pointerover', e => {
      dot.classList.toggle('big', !!e.target.closest('a, button, [role=button], .pin, .btn-hw, .penguin, .hat'));
    });
    (function loop() {
      cx += (x - cx) * .22; cy += (y - cy) * .22;
      dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    })();
  }

  // ---- reveal on scroll ----
  const items = document.querySelectorAll('.rv');
  if (reduce || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    let n = 0;
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.style.setProperty('--d', `${Math.min(n++ * 80, 480)}ms`);
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  items.forEach(el => io.observe(el));
})();

// Small helper the pages share: sleep for animations.
const wait = ms => new Promise(r => setTimeout(r, ms));
