// ============================================================
// Renders the site from content.js. You shouldn't need to edit
// this file to change your content.
// ============================================================

const ICONS = {
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
  cv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
  github: '<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.4 9.4 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM3.2 8.75h3.5V21H3.2V8.75Zm6.2 0h3.36v1.68h.05c.47-.88 1.6-1.8 3.3-1.8 3.53 0 4.19 2.33 4.19 5.35V21h-3.5v-6.35c0-1.52-.03-3.47-2.11-3.47-2.12 0-2.44 1.66-2.44 3.36V21H9.4V8.75Z"/></svg>',
  kaggle: '<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M5 3h3v10l6-6h4l-6.5 6.5L18 21h-4l-4.8-6L8 16.2V21H5z"/></svg>',
  huggingface: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1 2.2 1.5 3.5 1.5s2.5-.5 3.5-1.5"/><path d="M9 10h.01M15 10h.01" stroke-width="2.6"/></svg>',
  scholar: '<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M12 3 1 9l11 6 9-4.9V17h2V9zM5 13.2V17c0 1.7 3.1 4 7 4s7-2.3 7-4v-3.8L12 17z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11Z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true" class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true" class="moon"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>'
};

const PAGES = [
  { href: "index.html", label: "About" },
  { href: "research.html", label: "Research" },
  { href: "projects.html", label: "Projects" },
  { href: "assets/Sabbir_Ahmed_Academic_CV.pdf", label: "CV" },
  { href: "contact.html", label: "Contact" }
];

const $ = id => document.getElementById(id);
const isExternal = url => /^https?:/.test(url);
const ext = url => isExternal(url) ? ' target="_blank" rel="noopener"' : '';

function currentPage() {
  const p = location.pathname.split('/').pop();
  return p === '' ? 'index.html' : p;
}

// ---------- shared chrome ----------
function renderMasthead() {
  const root = $('masthead');
  if (!root) return;
  const cur = currentPage();
  const nav = PAGES.map(p =>
    `<a href="${p.href}"${p.href === cur ? ' aria-current="page"' : ''}${p.href.endsWith('.pdf') ? ' target="_blank" rel="noopener"' : ''}>${p.label}</a>`).join('');
  root.innerHTML = `
    <div class="masthead-inner">
      <a class="site-name" href="index.html">${CONTENT.profile.name}</a>
      <nav aria-label="Main">${nav}</nav>
      <a class="side-door" href="likes/" title="Off the clock: things I like" aria-label="Off the clock: things I like"><span aria-hidden="true">&gt;<b>_</b></span></a>
      <button id="theme-toggle" class="theme-toggle" type="button" aria-label="Switch color theme">${ICONS.sun}${ICONS.moon}</button>
    </div>`;
}

function renderSidebar() {
  const root = $('sidebar');
  if (!root) return;
  const p = CONTENT.profile;
  const links = p.links.map(l =>
    `<li><a href="${l.url}"${ext(l.url)}>${ICONS[l.icon] || ''}<span>${l.label}</span></a></li>`).join('');
  root.innerHTML = `
    <div class="avatar-wrap"><img class="avatar" src="${p.photo}" alt="Photo of ${p.name}" width="176" height="176"></div>
    <div class="who">
      <h2 class="name">${p.name}</h2>
      <p class="role">${p.title}</p>
    </div>
    <ul class="profile-links">
      <li class="loc">${ICONS.pin}<span>${p.location}</span></li>
      ${links}
    </ul>`;
}

function renderFooter() {
  const root = $('footer');
  if (!root) return;
  root.innerHTML = `<span>© ${new Date().getFullYear()} ${CONTENT.profile.name} · Jashore → wherever the research goes</span><a href="#top">Back to top ↑</a>`;
}

// ---------- illustrations ----------
// Small theme-aware drawings for cards. Swap for a real figure by
// setting `image:` on the item in content.js.
const ART = {
  mix: `<rect x="12" y="22" width="40" height="40" rx="4" class="a1"/>
    <rect x="12" y="22" width="40" height="40" rx="4" fill="url(#stripes)"/>
    <text x="60" y="47" class="op">+</text>
    <rect x="72" y="22" width="40" height="40" rx="4" class="a2"/>
    <text x="118" y="47" class="op">=</text>
    <rect x="130" y="22" width="40" height="40" rx="4" class="a1" transform="translate(-14 0)"/>
    <rect x="116" y="22" width="40" height="40" rx="4" fill="url(#stripes)"/>
    <rect x="132" y="38" width="20" height="20" class="a2"/>
    <rect x="132" y="38" width="20" height="20" class="cut"/>
    <text x="12" y="82" class="cap">class A</text><text x="72" y="82" class="cap">class B</text><text x="116" y="82" class="cap">mixed</text>`,
  discourse: `<g class="a1"><rect x="12" y="16" width="34" height="12" rx="6"/><rect x="20" y="34" width="44" height="12" rx="6"/><rect x="8" y="52" width="30" height="12" rx="6"/><rect x="26" y="70" width="38" height="12" rx="6"/></g>
    <path d="M70 49h18m-6-6 6 6-6 6" class="ln"/>
    <rect x="100" y="54" width="14" height="28" rx="2" class="a2"/><rect x="120" y="34" width="14" height="48" rx="2" class="a1"/><rect x="140" y="62" width="14" height="20" rx="2" class="a3"/>
    <path d="M96 84h62" class="ln"/>`,
  align: `<g class="a1"><rect x="20" y="16" width="60" height="12" rx="3"/><rect x="20" y="34" width="60" height="12" rx="3"/><rect x="20" y="52" width="60" height="12" rx="3"/><rect x="20" y="70" width="60" height="12" rx="3"/></g>
    <rect x="84" y="34" width="10" height="30" rx="2" class="a2"/>
    <path d="M104 74 C118 74 116 30 132 28 S150 30 156 28" class="ln"/>
    <path d="M104 74 C118 74 122 56 132 54 S150 70 156 72" class="ln dash"/>
    <circle cx="156" cy="28" r="3" class="a3"/>`,
  seg: `<ellipse cx="62" cy="50" rx="40" ry="34" class="a1"/>
    <path d="M62 18v64" class="ln faint"/>
    <path d="M70 36c10-4 20 2 18 12s-12 16-20 10-8-18 2-22z" class="a2"/>
    <path d="M66 32c14-6 26 4 24 16s-16 20-26 12-10-22 2-28z" class="cut"/>
    <path d="M108 50h14m-6-6 6 6-6 6" class="ln"/>
    <rect x="128" y="34" width="32" height="32" rx="4" class="tile"/>
    <path d="M138 42c6-2 12 1 11 7s-7 9-12 6-5-11 1-13z" class="a2"/>`,
  plate: `<rect x="22" y="30" width="116" height="44" rx="6" class="a1"/>
    <rect x="34" y="42" width="22" height="20" rx="2" class="tile"/><rect x="62" y="42" width="22" height="20" rx="2" class="tile"/><rect x="90" y="42" width="36" height="20" rx="2" class="tile"/>
    <rect x="14" y="22" width="132" height="60" rx="4" class="cut"/>
    <rect x="14" y="12" width="44" height="12" rx="2" class="a2"/>`,
  water: `<path d="M8 60c12-8 24 8 36 0s24 8 36 0 24 8 36 0 24 8 36 0v32H8z" class="a1"/>
    <path d="M8 72c12-8 24 8 36 0s24 8 36 0 24 8 36 0 24 8 36 0" class="ln faint"/>
    <g class="a2"><circle cx="34" cy="40" r="5"/><circle cx="80" cy="32" r="5"/><circle cx="126" cy="40" r="5"/></g>
    <path d="M34 45v20M80 37v24M126 45v20" class="ln"/>`,
  mars: `<ellipse cx="80" cy="52" rx="66" ry="16" class="ln faint"/>
    <circle cx="80" cy="50" r="28" class="a2"/>
    <circle cx="70" cy="42" r="5" class="tile"/><circle cx="90" cy="60" r="3.5" class="tile"/><circle cx="92" cy="38" r="2.5" class="tile"/>
    <circle cx="140" cy="44" r="4" class="a1"/>`,
  chat: `<rect x="22" y="14" width="56" height="72" rx="4" class="tile"/>
    <path d="M32 30h36M32 40h36M32 50h28M32 60h36M32 70h20" class="ln faint"/>
    <rect x="90" y="24" width="62" height="22" rx="10" class="a1"/>
    <rect x="96" y="54" width="56" height="22" rx="10" class="a2"/>`
};
const ART_DEFS = `<defs><pattern id="stripes" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="6" class="stripe"/></pattern></defs>`;

function figure(item, cls = 'thumb') {
  if (item.image) return `<div class="${cls}"><img src="${item.image}" alt="" loading="lazy"></div>`;
  const art = ART[item.art];
  if (!art) return '';
  return `<div class="${cls}" aria-hidden="true"><svg viewBox="0 0 172 100">${ART_DEFS}${art}</svg></div>`;
}

// ---------- page sections ----------
function renderHome() {
  if ($('intro')) $('intro').innerHTML = CONTENT.intro.map(t => `<p>${t}</p>`).join('');
  if ($('announcement')) {
    if (CONTENT.announcement) $('announcement').innerHTML = CONTENT.announcement;
    else $('announcement').remove();
  }

  const hw = $('home-work');
  if (hw) hw.innerHTML = CONTENT.work.slice(0, CONTENT.homeWork || 3).map(w => `
    <a class="card" href="${w.page || `research.html#${w.id}`}">
      ${figure(w)}
      <div class="card-body">
        <h3>${w.title}</h3>
        <p>${w.teaser}</p>
        <span class="card-meta">${w.meta || w.status}</span>
      </div>
    </a>`).join('');

  const hp = $('home-projects');
  if (hp) hp.innerHTML = CONTENT.projects.map(projectCard).join('');

  const news = $('news');
  if (news) {
    const shown = CONTENT.newsShown || 4;
    news.innerHTML = CONTENT.news.map((n, i) =>
      `<li${i >= shown ? ' class="more" hidden' : ''}><span class="date">${n.date}</span><span>${n.text}</span></li>`).join('');
    if (CONTENT.news.length > shown) {
      const btn = document.createElement('button');
      btn.className = 'text-btn';
      btn.type = 'button';
      btn.textContent = 'Older news';
      btn.addEventListener('click', () => {
        news.querySelectorAll('.more').forEach(li => li.hidden = false);
        btn.remove();
      });
      news.after(btn);
    }
  }
}

function projectCard(p) {
  return `
    <div class="mini">
      ${figure(p, 'thumb small')}
      <h3>${titleLink(p)}</h3>
      <p>${p.teaser}</p>
      <span class="card-meta">${p.tools}</span>
    </div>`;
}

function authorList(authors) {
  return authors.split(',').map(a => a.trim())
    .map(a => a === CONTENT.me ? `<strong>${a}</strong>` : a).join(', ');
}

// Title as a link when the item has a url, plain text otherwise.
function titleLink(item) {
  return item.url ? `<a href="${item.url}"${ext(item.url)}>${item.title} <span class="ext" aria-hidden="true">↗</span></a>` : item.title;
}

function renderResearch() {
  const root = $('stories');
  if (!root) return;
  root.innerHTML = CONTENT.work.map(w => `
    <article class="story" id="${w.id}">
      ${figure(w, 'banner')}
      <h2>${titleLink(w)}</h2>
      ${w.story.map(t => `<p>${t}</p>`).join('')}
      ${w.page ? `<a class="section-link" href="${w.page}">Read how I built it →</a>` : ''}
      <div class="cite">
        <div class="pub-title">${w.paper}</div>
        ${w.authors ? `<div class="pub-authors">${authorList(w.authors)}</div>` : ''}
        <div class="pub-venue"><em>${w.status}</em> · ${w.with}</div>
      </div>
    </article>`).join('');
}

function renderProjects() {
  const root = $('projects');
  if (root) root.innerHTML = CONTENT.projects.map(projectCard).join('');
}

// ---------- behaviour ----------
function initTheme() {
  const btn = $('theme-toggle');
  if (!btn) return;
  const root = document.documentElement;
  const label = () => btn.setAttribute('aria-label',
    root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  label();
  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (_) {}
    label();
  });
  // Follow the system setting until the visitor picks a theme themselves.
  const mq = matchMedia('(prefers-color-scheme: dark)');
  mq.addEventListener && mq.addEventListener('change', e => {
    let stored = null; try { stored = localStorage.getItem('theme'); } catch (_) {}
    if (!stored) { root.dataset.theme = e.matches ? 'dark' : 'light'; label(); }
  });
}

function initAvatarFallback() {
  const img = document.querySelector('img.avatar');
  if (!img) return;
  const swap = () => {
    const d = document.createElement('div');
    d.className = 'avatar avatar-fallback';
    d.textContent = CONTENT.profile.name.split(' ').map(w => w[0]).join('').slice(0, 2);
    img.replaceWith(d);
  };
  img.addEventListener('error', swap, { once: true });
  if (img.complete && !img.naturalWidth) swap();
}

function initContactForm() {
  const form = $('contact-form');
  if (!form) return;
  const status = $('form-status');
  const button = form.querySelector('button[type=submit]');
  form.addEventListener('submit', e => {
    e.preventDefault();
    status.textContent = '';
    button.disabled = true;
    button.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(res => {
        if (!res.ok) throw new Error();
        form.reset();
        form.hidden = true;
        status.textContent = "Thanks for reaching out. I'll get back to you soon.";
      })
      .catch(() => {
        status.textContent = 'Your message could not be sent. Please try again or email me directly.';
        button.disabled = false;
        button.textContent = 'Send message';
      });
  });
}

// Gentle staggered fade-in as things come into view.
function initReveal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const items = [$('sidebar'), ...document.querySelectorAll('main > *:not(footer), .cards > *, .minis > *, .story')]
    .filter(Boolean).filter(el => !el.matches('.cards, .minis, #stories'));
  const io = new IntersectionObserver(entries => {
    let i = 0;
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.style.setProperty('--d', `${Math.min(i++ * 70, 560)}ms`);
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

document.addEventListener('DOMContentLoaded', () => {
  renderMasthead();
  renderSidebar();
  renderFooter();
  renderHome();
  renderResearch();
  renderProjects();
  initTheme();
  initAvatarFallback();
  initContactForm();
  initReveal();
});
