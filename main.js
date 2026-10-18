/* Language, theme, navigation, and the three content lists. No build step. */
(function () {
  'use strict';
  const content = window.I18N;
  const root = document.documentElement;
  const page = document.body.dataset.page;
  const menuButton = document.getElementById('menuToggle');
  const navLinks = document.getElementById('primaryNav');
  const themeButton = document.getElementById('themeToggle');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const mobileNav = window.matchMedia('(max-width: 780px)');
  let sort = 'updated';
  let menuOpen = false;
  const read = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch (_) { /* Preferences are optional. */ } };
  const savedLanguage = read('junximu-lang');
  let lang = location.hash === '#zh' ? 'zh' : location.hash === '#en' ? 'en' : savedLanguage === 'zh' ? 'zh' : 'en';
  let theme = root.dataset.theme || 'light';
  let manualTheme = ['light', 'dark'].includes(read('junximu-theme'));
  const t = key => content[lang][key] || key;
  const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function renderPublications() {
    const list = document.getElementById('pubList');
    if (!list) return;
    list.innerHTML = content[lang]._pubs.map(p => `
      <article class="pub-item">
        <div class="pub-num" aria-hidden="true">${p.n}</div>
        <div class="pub-body"><h3 class="pub-title"><a href="${escape(p.url)}" target="_blank" rel="noopener">${escape(p.title)}</a></h3><div class="pub-authors">${p.authors}</div></div>
        <span class="pub-venue">${escape(p.venue)}</span>
      </article>`).join('');
  }

  function renderProjects() {
    const grid = document.getElementById('projectGrid');
    if (!grid) return;
    const collator = new Intl.Collator(lang === 'zh' ? 'zh-CN-u-co-pinyin' : 'en', { numeric: true, sensitivity: 'base' });
    const projects = [...content[lang]._projects].sort((a, b) => sort === 'name'
      ? collator.compare(a.title, b.title)
      : b.updated.localeCompare(a.updated) || collator.compare(a.title, b.title));
    grid.innerHTML = projects.map(p => `
      <article class="project-card">
        <div class="card-top"><div class="proj-icon"><img src="${escape(p.logo)}" alt="" width="54" height="54"></div><span class="tag">${t('sw.proj.tag')}</span></div>
        <h2><a href="${escape(p.url)}">${escape(p.title)}</a></h2>
        <time class="project-update" datetime="${p.updated}">${t('sw.proj.updated')} ${p.updated}</time>
        <p>${escape(p.desc)}</p>
        <div class="chips">${p.stack.map(s => `<span class="chip">${escape(s)}</span>`).join('')}</div>
        <a class="card-link" href="${escape(p.url)}" aria-label="${escape(p.title + ' — ' + t('sw.proj.more'))}">${t('sw.proj.more')}</a>
      </article>`).join('');
    document.getElementById('projectSort').value = sort;
  }

  function renderRecipes() {
    const grid = document.getElementById('recipeGrid');
    if (!grid) return;
    const recipes = content[lang]._recipes;
    if (!recipes.length) {
      grid.innerHTML = `<div class="empty-state"><div class="empty-number" aria-hidden="true">KITCHEN NOTES / 00</div><h2>${t('ck.recipe.empty.t')}</h2><p>${t('ck.recipe.empty.d')}</p></div>`;
      return;
    }
    grid.innerHTML = recipes.map(r => `
      <article class="recipe-card">
        ${r.img ? `<img class="recipe-img" src="${escape(r.img)}" alt="${escape(r.title)}" loading="lazy" width="600" height="400">` : ''}
        <h2>${escape(r.title)}</h2><p>${escape(r.desc)}</p>
        <div class="recipe-meta">${r.time ? `<span>${r.time} ${t('ck.recipe.time')}</span>` : ''}${r.serves ? `<span>${t('ck.recipe.serves')} ${r.serves}</span>` : ''}</div>
        ${r.url ? `<a class="card-link" href="${escape(r.url)}">${t('ck.recipe.view')}</a>` : `<span>${t('ck.recipe.soon')}</span>`}
      </article>`).join('');
  }

  function updateControlLabels() {
    const themeLabel = t(theme === 'dark' ? 'nav.theme.light' : 'nav.theme.dark');
    themeButton.setAttribute('aria-label', themeLabel);
    themeButton.title = themeLabel;
    menuButton.setAttribute('aria-label', t(menuOpen ? 'nav.menu.close' : 'nav.menu.open'));
    navLinks.setAttribute('aria-label', t('nav.label'));
    document.getElementById('langToggle').setAttribute('aria-label', lang === 'en' ? '切换到中文' : 'Switch to English');
  }

  function applyLanguage(next) {
    lang = next;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = content[lang][el.dataset.i18n];
      if (value != null) el.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    document.getElementById('langLabel').textContent = t('nav.lang');
    const titleKey = { about: 'nav.about', experience: 'nav.experience', research: 'nav.research', software: 'nav.software', cooking: 'nav.cooking' }[page];
    document.title = (page === 'project-markflow' ? 'MarkFlow' : page === 'project-emelia' ? 'Emelia' : t(titleKey)) + ' — ' + (lang === 'zh' ? '穆俊羲' : 'Junxi Mu');
    renderPublications(); renderProjects(); renderRecipes();
    document.getElementById('year').textContent = new Date().getFullYear();
    updateControlLabels();
    save('junximu-lang', lang);
  }

  function setMenu(open, returnFocus = false) {
    menuOpen = open;
    menuButton.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    navLinks.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    document.getElementById('main').inert = open;
    document.querySelector('.footer').inert = open;
    updateControlLabels();
    if (returnFocus) menuButton.focus();
  }

  const currentFile = location.pathname.split('/').pop() || 'index.html';
  navLinks.querySelectorAll('a').forEach(a => {
    const active = a.getAttribute('href') === currentFile || (currentFile.startsWith('project-') && a.getAttribute('href') === 'project.html');
    if (active) { a.classList.add('active'); a.setAttribute('aria-current', currentFile.startsWith('project-') ? 'location' : 'page'); }
    a.addEventListener('click', () => setMenu(false));
  });
  menuButton.addEventListener('click', () => setMenu(!menuOpen));
  document.addEventListener('click', e => { if (menuOpen && !document.getElementById('nav').contains(e.target)) setMenu(false, true); });
  document.addEventListener('keydown', e => {
    if (!menuOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); setMenu(false, true); }
    if (e.key === 'Tab') {
      const controls = [...document.getElementById('nav').querySelectorAll('a,button')].filter(el => el.getClientRects().length);
      const first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  mobileNav.addEventListener('change', () => setMenu(false));
  document.getElementById('langToggle').addEventListener('click', () => {
    const next = lang === 'en' ? 'zh' : 'en';
    if (location.hash === '#zh' || location.hash === '#en') history.replaceState(null, '', location.pathname + location.search + '#' + next);
    applyLanguage(next);
  });
  window.addEventListener('hashchange', () => {
    if (location.hash === '#zh' || location.hash === '#en') applyLanguage(location.hash.slice(1));
  });
  document.getElementById('projectSort')?.addEventListener('change', e => { sort = e.target.value === 'name' ? 'name' : 'updated'; renderProjects(); });
  themeButton.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    manualTheme = true;
    root.dataset.theme = theme;
    save('junximu-theme', theme);
    updateControlLabels();
  });
  systemTheme.addEventListener('change', e => {
    if (!manualTheme) { theme = e.matches ? 'dark' : 'light'; root.dataset.theme = theme; updateControlLabels(); }
  });
  applyLanguage(lang);
})();
