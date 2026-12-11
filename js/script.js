'use strict';
const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids.filter(Boolean));
  return node;
};
const list = (items = [], cls = 'chips') => el('ul', { className: cls }, ...items.map((t) => el('li', { textContent: t })));
const link = (text, href, className = '') => {
  const a = el('a', { textContent: text, href, className });
  if (/^https?:/.test(href)) Object.assign(a, { target: '_blank', rel: 'noopener noreferrer' });
  return a;
};
const section = (id, info, ...kids) => el('section', { id, className: 'section' },
  el('header', {}, el('h2', { textContent: info.label }), el('p', { className: 'lead', textContent: info.description })),
  el('div', { className: 'body' }, ...kids));

function render(data) {
  const { personalInfo: me, siteContent: site, socialLinks, skills, education, projects } = data;
  const s = site.sections, L = site.labels;
  document.title = site.title;
  $('#site-description').content = site.description;
  $('#site-favicon').href = site.logoPath;
  $('#skip-link').textContent = site.skipLinkLabel;

  // Header: logo, navigation, theme and menu buttons
  const nav = el('nav', { id: 'nav', ariaLabel: site.navigationLabel },
    ...site.navigation.map((n) => link(n.label, '#' + n.target)));
  const theme = el('button', { type: 'button', className: 'icon-btn' });
  const paintTheme = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    theme.textContent = '◐';
    theme.ariaLabel = dark ? site.themeLightLabel : site.themeDarkLabel;
  };
  theme.onclick = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    paintTheme();
  };
  paintTheme();
  const menu = el('button', { type: 'button', className: 'icon-btn menu-btn', ariaLabel: site.menuOpenLabel }, el('span', { className: 'bars', ariaHidden: 'true' }));
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menu.ariaExpanded = String(open);
    menu.ariaLabel = open ? site.menuCloseLabel : site.menuOpenLabel;
  };
  menu.onclick = () => setMenu(!nav.classList.contains('open'));
  nav.onclick = () => setMenu(false);
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
  setMenu(false);
  $('#site-header').append(
    el('a', { href: '#home', className: 'brand' }, el('img', { src: site.logoPath, alt: site.logoAlt, width: 52, height: 52 })),
    nav, el('div', { className: 'actions' }, theme, menu));

  // Hero
  const hero = el('section', { id: 'home', className: 'hero' },
    el('div', {},
      el('h1', { textContent: me.name }),
      el('p', { className: 'role', textContent: me.role }), el('p', { textContent: me.tagline }),
      link(s.home.cta, '#projects', 'button')),
    el('figure', { className: 'frame' }, el('img', { src: me.photo, alt: me.photoAlt, className: 'portrait' }),
      el('figcaption', {}, el('strong', { textContent: me.name }), el('span', { textContent: me.section }))));

  // About
  const about = section('about', s.about, el('div', { className: 'about' },
    el('div', {}, el('p', { textContent: me.intro }), el('p', { textContent: me.background }),
      el('dl', {}, ...me.facts.map((f) => el('div', {}, el('dt', { textContent: f.label }), el('dd', { textContent: f.value }))))),
    el('div', {}, el('h3', { textContent: s.about.interestsLabel }), list(me.interests),
      el('h3', { textContent: s.about.goalsLabel }), list(me.goals, 'goals'),
      el('h3', { textContent: s.about.hobbiesLabel }), list(me.hobbies, 'hobbies'))));

  const skillBox = section('skills', s.skills, el('div', { className: 'skills' }, ...skills.map((k) =>
    el('article', { className: 'card' }, el('h3', { textContent: k.category }), el('p', { textContent: k.description }), list(k.items)))));

  // Projects with a filter built from the JSON
  const cards = projects.map((p) => {
    const img = el('img', { src: p.image || site.assetFallback, alt: p.imageAlt || p.title, loading: 'lazy' });
    img.onerror = () => { img.onerror = null; img.src = site.assetFallback; };
    const card = el('article', { className: 'card project' }, img, el('h3', { textContent: p.title }),
      el('p', { textContent: p.description }), list(p.technologies),
      p.link ? link(L.projectLink, p.link, 'more') : null);
    card.tech = p.technologies;
    return card;
  });
  const filters = el('div', { className: 'filters', role: 'group', ariaLabel: L.filterLabel });
  [L.filterAll, ...new Set(projects.flatMap((p) => p.technologies))].forEach((name, i) => {
    const b = el('button', { type: 'button', textContent: name, ariaPressed: String(i === 0) });
    b.onclick = () => {
      filters.querySelectorAll('button').forEach((x) => { x.ariaPressed = String(x === b); });
      cards.forEach((c) => { c.hidden = i !== 0 && !c.tech.includes(name); });
    };
    filters.append(b);
  });
  const work = section('projects', s.projects, ...(cards.length
    ? [filters, el('div', { className: 'grid' }, ...cards)]
    : [el('p', { textContent: site.emptyStates.projects })]));

  const school = section('education', s.education, ...education.map((e) =>
    el('article', { className: 'timeline' }, el('p', { textContent: e.years }), el('h3', { textContent: e.institution }),
      el('p', { textContent: e.program }), el('p', { textContent: e.description }),
      e.expectedGraduation ? el('p', { textContent: `${L.expectedGraduation}: ${e.expectedGraduation}` }) : null)));

  // Contact with copy-email button
  const copy = el('button', { type: 'button', className: 'button ghost', textContent: L.copyEmail });
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(me.email); copy.textContent = L.copied; }
    catch { copy.textContent = me.email; }
  };
  const contact = section('contact', s.contact, el('div', { className: 'row' },
    link(me.email, 'mailto:' + me.email, 'button'), copy,
    ...socialLinks.map((x) => link(x.label, x.url, 'button ghost'))));
  contact.classList.add('contact');

  const band = list(skills.flatMap((k) => k.items), 'band');
  $('#main-content').append(hero, band, about, skillBox, work, school, contact);
  $('#site-footer').append(el('p', { textContent: site.footer.identity }), el('p', { textContent: site.footer.copyright }));

  // Active navigation and back to top
  const top = el('button', { type: 'button', className: 'to-top', textContent: '↑', ariaLabel: site.backToTopLabel, hidden: true });
  top.onclick = () => window.scrollTo({ top: 0 });
  document.body.append(top);
  const onScroll = () => {
    top.hidden = scrollY < 400;
    const atEnd = innerHeight + scrollY >= document.body.scrollHeight - 4;
    const all = [...document.querySelectorAll('main section')];
    const current = atEnd ? all.at(-1) : all.filter((x) => x.getBoundingClientRect().top <= 140).pop();
    nav.querySelectorAll('a').forEach((a) => a.classList.toggle('active', a.hash === '#' + current?.id));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

async function init() {
  let saved;
  try { saved = localStorage.getItem('theme'); } catch {}
  document.documentElement.dataset.theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  try {
    const response = await fetch('data/portfolio.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    render(await response.json());
  } catch (error) {
    console.error(error);
    $('#error-state').hidden = false;
  } finally {
    $('#loading-state').hidden = true;
  }
}
init();
