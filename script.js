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
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11Z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true" class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true" class="moon"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>'
};

const PAGES = [
  { href: "index.html", label: "About" },
  { href: "research.html", label: "Research" },
  { href: "projects.html", label: "Projects" },
  { href: "cv.html", label: "CV" },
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
    `<a href="${p.href}"${p.href === cur ? ' aria-current="page"' : ''}>${p.label}</a>`).join('');
  root.innerHTML = `
    <div class="masthead-inner">
      <a class="site-name" href="index.html">${CONTENT.profile.name}</a>
      <nav aria-label="Main">${nav}</nav>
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
    <img class="avatar" src="${p.photo}" alt="Photo of ${p.name}" width="180" height="180">
    <div class="who">
      <h2 class="name">${p.name}</h2>
      <p class="role">${p.title}</p>
      <p class="aff">${p.affiliation}</p>
    </div>
    <ul class="profile-links">
      <li class="loc">${ICONS.pin}<span>${p.location}</span></li>
      ${links}
    </ul>`;
}

function renderFooter() {
  const root = $('footer');
  if (!root) return;
  root.innerHTML = `© ${new Date().getFullYear()} ${CONTENT.profile.name}`;
}

// ---------- helpers ----------
function authorList(authors) {
  return authors.split(',').map(a => a.trim())
    .map(a => a === CONTENT.me ? `<strong>${a}</strong>` : a).join(', ');
}

function linkButtons(links) {
  if (!links || !links.length) return '';
  return `<span class="pub-links">${links.map(l =>
    `<a href="${l.url}"${ext(l.url)}>${l.label}</a>`).join('')}</span>`;
}

function paperHTML(p) {
  return `
    <li class="pub">
      <div class="pub-title">${p.title}</div>
      <div class="pub-authors">${authorList(p.authors)}</div>
      <div class="pub-venue"><em>${p.venue}</em>${linkButtons(p.links)}</div>
      ${p.summary ? `<p class="pub-summary">${p.summary}</p>` : ''}
    </li>`;
}

// ---------- page sections ----------
function renderHome() {
  if ($('bio')) $('bio').innerHTML = CONTENT.bio.map(t => `<p>${t}</p>`).join('');
  if ($('announcement')) {
    if (CONTENT.announcement) $('announcement').innerHTML = CONTENT.announcement;
    else $('announcement').remove();
  }
  if ($('interests')) $('interests').innerHTML = CONTENT.interests.map(i => `<li>${i}</li>`).join('');

  const news = $('news');
  if (news) {
    const LIMIT = 6;
    const row = n => `<li><span class="date">${n.date}</span><span>${n.text}</span></li>`;
    news.innerHTML = CONTENT.news.map((n, i) => row(n).replace('<li>', i >= LIMIT ? '<li class="more" hidden>' : '<li>')).join('');
    if (CONTENT.news.length > LIMIT) {
      const btn = document.createElement('button');
      btn.className = 'text-btn';
      btn.type = 'button';
      btn.textContent = 'Show older news';
      btn.addEventListener('click', () => {
        news.querySelectorAll('.more').forEach(li => li.hidden = false);
        btn.remove();
      });
      news.after(btn);
    }
  }

  if ($('home-papers')) $('home-papers').innerHTML = CONTENT.papers.map(paperHTML).join('');

  const hp = $('home-projects');
  if (hp) hp.innerHTML = CONTENT.projects.slice(0, 3).map(p => `
    <li><span class="proj-title">${p.title}</span>${linkButtons(p.links)}
      <span class="proj-desc">${p.description}</span></li>`).join('');
}

function renderResearch() {
  if ($('papers')) $('papers').innerHTML = CONTENT.papers.map(paperHTML).join('');
  if ($('theses')) $('theses').innerHTML = CONTENT.theses.map(t => `
    <li class="pub">
      <div class="pub-title">${t.title}</div>
      <div class="pub-venue"><em>${t.kind}</em></div>
      <p class="pub-summary">${t.summary}</p>
    </li>`).join('');
  if ($('positions')) $('positions').innerHTML = CONTENT.research.map(entryHTML).join('');
}

function entryHTML(e) {
  const sub = [e.org, e.location].filter(Boolean).join(' · ');
  return `
    <div class="entry">
      <div class="entry-head"><h3>${e.role || e.degree || e.title}</h3><span class="date">${e.date || ''}</span></div>
      ${sub ? `<p class="entry-sub">${sub}</p>` : ''}
      ${e.details ? `<p>${e.details}</p>` : ''}
      ${e.points ? `<ul>${e.points.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
    </div>`;
}

function renderProjects() {
  const root = $('projects');
  if (!root) return;
  root.innerHTML = CONTENT.projects.map(p => `
    <li class="project">
      <div class="entry-head"><h3>${p.title}</h3><span class="date">${p.date}</span></div>
      <p class="entry-sub">${p.tools}</p>
      <p>${p.description}</p>
      ${linkButtons(p.links)}
    </li>`).join('');
}

function renderCV() {
  if ($('cv-education')) $('cv-education').innerHTML = CONTENT.education.map(entryHTML).join('');
  if ($('cv-research')) $('cv-research').innerHTML = CONTENT.research.map(entryHTML).join('');
  if ($('cv-teaching')) $('cv-teaching').innerHTML = CONTENT.teaching.map(entryHTML).join('');
  if ($('cv-awards')) $('cv-awards').innerHTML = CONTENT.awards.map(a =>
    `<li><span>${a.title}<span class="muted">, ${a.org}</span></span><span class="date">${a.date}</span></li>`).join('');
  if ($('cv-skills')) $('cv-skills').innerHTML = Object.entries(CONTENT.skills).map(([k, v]) =>
    `<dt>${k}</dt><dd>${v.join(', ')}</dd>`).join('');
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
  const img = document.querySelector('.avatar');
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

document.addEventListener('DOMContentLoaded', () => {
  renderMasthead();
  renderSidebar();
  renderFooter();
  renderHome();
  renderResearch();
  renderProjects();
  renderCV();
  initTheme();
  initAvatarFallback();
  initContactForm();
});
