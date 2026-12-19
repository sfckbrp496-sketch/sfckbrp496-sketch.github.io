const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const themeToggle = document.querySelector('.theme-toggle');

const selectionAllowed = (target) => target instanceof Element
  && Boolean(target.closest('input, textarea, [contenteditable="true"], .allow-select'));

document.querySelectorAll('img').forEach((image) => image.setAttribute('draggable', 'false'));

document.addEventListener('selectstart', (event) => {
  if (!selectionAllowed(event.target)) event.preventDefault();
});

document.addEventListener('dragstart', (event) => {
  if (!(event.target instanceof Element && event.target.closest('.allow-drag'))) {
    event.preventDefault();
  }
});

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }
  });
}

function syncThemeButton() {
  const light = document.documentElement.dataset.theme === 'light';
  const label = light ? 'Switch to dark mode' : 'Switch to light mode';
  themeToggle.setAttribute('aria-label', label);
  themeToggle.setAttribute('title', label);
  themeToggle.setAttribute('aria-pressed', String(light));
  document.querySelector('meta[name="theme-color"]').content = light ? '#ffffff' : '#1c1c1d';
}

if (themeToggle) {
  syncThemeButton();
  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('lnk-theme', next); } catch (_) {}
    syncThemeButton();
  });
}

const profileVisual = document.querySelector('.profile-visual');
const identityDialog = document.querySelector('#identity-dialog');
const identityClose = document.querySelector('.identity-close');

if (profileVisual && identityDialog) {
  profileVisual.addEventListener('click', () => {
    if (typeof identityDialog.showModal === 'function') identityDialog.showModal();
    else identityDialog.setAttribute('open', '');
  });
  identityClose?.addEventListener('click', () => identityDialog.close());
  identityDialog.addEventListener('click', (event) => {
    if (event.target === identityDialog) identityDialog.close();
  });
  identityDialog.addEventListener('close', () => profileVisual.focus());
}

const cvStatusTrigger = document.querySelector('.cv-status-trigger');
const cvStatusMessage = document.querySelector('.cv-status-message');
let cvStatusTimer;

if (cvStatusTrigger && cvStatusMessage) {
  cvStatusTrigger.addEventListener('click', () => {
    clearTimeout(cvStatusTimer);
    cvStatusMessage.textContent = 'Coming soon.';
    cvStatusMessage.classList.add('is-visible');
    cvStatusTrigger.setAttribute('aria-expanded', 'true');
    cvStatusTimer = setTimeout(() => {
      cvStatusMessage.classList.remove('is-visible');
      cvStatusMessage.textContent = '';
      cvStatusTrigger.setAttribute('aria-expanded', 'false');
    }, 2400);
  });
}

const searchEntries = [
  { title: 'About', detail: 'Profile and research interests', href: '/index.html#top', keywords: 'louise nayeong koh yonsei artificial intelligence safety security privacy' },
  { title: 'Interests', detail: 'AI Agent & System Security · AI Safety & Alignment · Privacy-Preserving Machine Learning', href: '/index.html#top', keywords: 'research interests machine learning agents alignment' },
  { title: 'News', detail: 'Recent publications and updates', href: '/index.html#updates', keywords: 'updates neurips cisc ctf' },
  { title: 'What Makes Recurrence Generalize Across Lengths?', detail: 'NeurIPS 2026 · AXIOM Workshop', href: '/papers/recurrence.html', keywords: 'publication paper recurrence lengths axiom w1' },
  { title: 'When Feedback Becomes a Backdoor', detail: 'NeurIPS 2026 · AI4GOOD Workshop', href: '/papers/backdoor.html', keywords: 'publication paper backdoor feedback text space skill optimization w2' },
  { title: 'Analysis of Posting Patterns of Suspected Illicit Personal Information Trading Posts on the Public Web', detail: 'CISC-W’26', href: '/papers/trading-posts.html', keywords: 'publication privacy public web c1' },
  { title: 'Publications', detail: 'Complete publication list', href: '/publications.html', keywords: 'papers workshop conference' },
  { title: 'Experiences', detail: 'KAIST AI · PIPC · WhiteHat School · KISA', href: '/index.html#experience', keywords: 'work research intern kaist ai cybersecurity monitoring analyst whitehat school' },
  { title: 'Targeted Masked Fine-Tuning (TMFT)', detail: 'Privacy-preserving language model fine-tuning', href: '/index.html#projects', keywords: 'project tmft lora enron pii privacy' },
  { title: 'Awards & Training', detail: 'Awards, CTF, and security training', href: '/index.html#background', keywords: 'minister science ict prize cybersecurity academy' },
  { title: 'Other Interests', detail: 'Binary analysis · OSINT · Web3 Blockchain', href: '/index.html#other-interests', keywords: 'binary analysis osint blockchain' },
  { title: 'CVEs', detail: 'Security disclosures', href: '/cves.html', keywords: 'vulnerability disclosure cve security' }
];

const searchButton = document.querySelector('.search-toggle');
if (searchButton) {
  const dialog = document.createElement('dialog');
  dialog.className = 'search-dialog';
  dialog.setAttribute('aria-label', 'Search this site');
  dialog.innerHTML = `
    <div class="search-panel">
      <header class="search-panel-head">
        <h2>Search</h2>
        <button class="search-close" type="button" aria-label="Close search">×</button>
      </header>
      <div class="search-input-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
        <input class="site-search-input" type="search" aria-label="Search query" placeholder="Search pages, papers, and sections" autocomplete="off">
        <button class="search-clear" type="button" aria-label="Clear search" hidden>×</button>
      </div>
      <p class="search-status" aria-live="polite" hidden></p>
      <ul class="search-results"></ul>
    </div>`;
  document.body.appendChild(dialog);

  const input = dialog.querySelector('.site-search-input');
  const results = dialog.querySelector('.search-results');
  const status = dialog.querySelector('.search-status');
  const clearButton = dialog.querySelector('.search-clear');

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[char]);
  }

  function highlight(value, terms) {
    let output = escapeHtml(value);
    terms.forEach((term) => {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      output = output.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
    });
    return output;
  }

  function renderResults(query = '') {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    clearButton.hidden = !query;
    if (!terms.length) {
      status.hidden = true;
      status.textContent = '';
      results.innerHTML = '';
      return;
    }
    const matches = searchEntries.filter((entry) => {
      const haystack = `${entry.title} ${entry.detail} ${entry.keywords}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });

    status.hidden = false;
    status.textContent = `${matches.length} result${matches.length === 1 ? '' : 's'} found`;
    results.innerHTML = matches.length
      ? matches.map((entry) => `<li><a class="search-result" href="${entry.href}"><strong>${highlight(entry.title, terms)}</strong><span>${highlight(entry.detail, terms)}</span></a></li>`).join('')
      : '<li><span class="search-result"><strong>No matches</strong><span>Try a paper title, topic, or section name.</span></span></li>';
  }

  function openSearch() {
    input.value = '';
    renderResults('');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    requestAnimationFrame(() => input.focus());
  }

  function closeSearch() {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  searchButton.addEventListener('click', openSearch);
  dialog.querySelector('.search-close').addEventListener('click', closeSearch);
  input.addEventListener('input', () => renderResults(input.value));
  clearButton.addEventListener('click', () => {
    input.value = '';
    renderResults('');
    input.focus();
  });
  results.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeSearch();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeSearch();
  });
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
  });
}
