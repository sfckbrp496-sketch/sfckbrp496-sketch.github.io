const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const themeToggle = document.querySelector('.theme-toggle');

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

const paperDetails = {
  recurrence: {
    title: 'What Makes Recurrence Generalize Across Lengths?',
    venue: 'NeurIPS 2026 Workshop on AXIOM: Foundations of Efficient Deep Learning',
    date: 'November 22, 2026',
    authors: 'Yoonsung Jung*, Sunghun Jung*, Louise Nayeong Koh*, and Yongjun Choi',
    abstract: 'Multi-step reasoning requires models to preserve and update intermediate information as computation unfolds. State tracking captures this fundamental requirement, but models that succeed within a fixed range of state transitions may not generalize when substantially more updates are required. Recurrent Transformers offer a natural mechanism for addressing this challenge by repeatedly applying shared Transformer blocks, allowing computation to scale with problem length. We study when such recurrent computation generalizes beyond the training range in a controlled state-tracking task, varying operation representation, positional encoding, and recurrent capacity. We find that recurrence alone is insufficient: multi-token template representations and absolute positional encoding can severely limit extrapolation, whereas atomic operation representations enable substantially stronger length generalization. The effect of positional structure also varies with recurrent depth, with periodic positional encoding achieving the strongest mean performance at greater recurrent depth. Most importantly, scaling the recurrent operator extends the extrapolation horizon, reaching 35.1% exact-match accuracy on sequences of 20–40 operations after training only on 2–10, while substantially larger fixed-depth Transformers remain at 0%. Additional recurrent computation at test time can extend the range over which the model generalizes, but does not eliminate failure on much longer sequences. These results suggest that recurrent computation can support length-generalizable state tracking, but that its effectiveness depends critically on whether the learned computation remains reusable across sequence lengths.'
  },
  backdoor: {
    title: 'When Feedback Becomes a Backdoor: Tracing Backdoor Skill Formation in Text-Space Skill Optimization',
    venue: 'Trustworthy AI for Good (AI4GOOD) Workshop at NeurIPS 2026',
    date: 'November 6, 2026',
    authors: 'Louise Nayeong Koh*†, Yaechan Lee*, Myeongjong Lee*, Doyeon Kim, Juyoung Park, Seunggyu Kim, Inseo Kim, Chaerin Jung, and Hyogon Ryu†',
    abstract: 'Reference answers are a supervision channel in text-space Skill optimization, which produces reusable text artifacts called Skills that guide future agent behavior. Poisoning those answers can induce a persistent trigger-conditioned rule without giving the attacker access to the model, optimizer, or Skill file. We study this reference-feedback poisoning in SkillOpt by tracing an attacker-supplied trigger–payload mapping from reflection to held-out activation. In SearchQA, where the payload replaces a short answer, the natural attack retains an exact rule in all three seeds; each final Skill emits the payload on 200/200 triggered questions and 0/200 clean questions. In seed 42, removing the rule eliminates activation, and an in-run comparison shows similar clean accuracy to benign SkillOpt (169/200 versus 171/200). In SpreadsheetBench, where the payload requires an additional workbook edit, no natural run retains an exact rule across three seeds. Diagnostic interventions locate two successive bottlenecks: the Analyst abstracts away required literals, and, once literal preservation is enabled, edit-budget ranking can remove exact edits before candidate construction. Poisoned references can therefore create persistent backdoors, but exposure alone does not ensure that the induced rule is formed, selected, and retained.'
  },
  trading: {
    title: 'Analysis of Posting Patterns of Suspected Illicit Personal Information Trading Posts on the Public Web',
    venue: 'Conference on Information Security and Cryptography – Winter 2026 (CISC-W’26)',
    date: 'October 30, 2026',
    authors: 'Hyeon Gyeong Kim, Jaeu Lee, and Louise Nayeong Koh',
    abstract: 'Posts suspected of facilitating the illicit distribution of personal information appear not only on the dark web but also on the public web accessible through general search engines, where they are difficult to identify because informational documents and legitimate services are mixed together. This study summarizes the challenges encountered during discovery and screening on the public web and analyzes the posting patterns of 1,557 posts selected from 200 domains. On some public bulletin boards, repeated use of identical trading phrases, posts suspected of promoting illegal activities beyond personal information trading, and permission structures that allowed non-members or newly registered users to publish posts were observed together. These findings suggest that responses should examine not only the detection and removal of individual posts, but also the posting environments that enable repeated registration and exposure, including the management of posting permissions and repeated submissions.'
  }
};

const searchEntries = [
  { title: 'About', detail: 'Profile and research interests', href: 'index.html#top', keywords: 'louise nayeong koh yonsei artificial intelligence safety security privacy' },
  { title: 'Interests', detail: 'AI Agent & System Security · AI Safety & Alignment · Privacy-Preserving Machine Learning', href: 'index.html#top', keywords: 'research interests machine learning agents alignment' },
  { title: 'News', detail: 'Recent publications and updates', href: 'index.html#updates', keywords: 'updates neurips cisc ctf' },
  { title: 'What Makes Recurrence Generalize Across Lengths?', detail: 'NeurIPS 2026 · AXIOM Workshop', href: 'index.html#pub-recurrence', keywords: 'publication paper recurrence lengths axiom w1', paperId: 'recurrence' },
  { title: 'When Feedback Becomes a Backdoor', detail: 'NeurIPS 2026 · AI4GOOD Workshop', href: 'index.html#pub-backdoor', keywords: 'publication paper backdoor feedback text space optimization w2', paperId: 'backdoor' },
  { title: 'Analysis of Posting Patterns of Suspected Illicit Personal Information Trading Posts on the Public Web', detail: 'CISC-W’26', href: 'index.html#pub-trading', keywords: 'publication privacy public web c1', paperId: 'trading' },
  { title: 'Publications', detail: 'Complete publication list', href: 'publications.html', keywords: 'papers workshop conference' },
  { title: 'Experiences', detail: 'PIPC · WhiteHat School · KISA', href: 'index.html#experience', keywords: 'work cybersecurity monitoring analyst whitehat school' },
  { title: 'Targeted Masked Fine-Tuning (TMFT)', detail: 'Privacy-preserving language model fine-tuning', href: 'index.html#projects', keywords: 'project tmft lora enron pii privacy' },
  { title: 'Awards & Training', detail: 'Awards, CTF, and security training', href: 'index.html#background', keywords: 'minister science ict prize cybersecurity academy' },
  { title: 'Other Interests', detail: 'Binary analysis · OSINT · Web3 Blockchain', href: 'index.html#other-interests', keywords: 'binary analysis osint blockchain' },
  { title: 'CVEs', detail: 'Security disclosures', href: 'cves.html', keywords: 'vulnerability disclosure cve security' }
];

const searchButton = document.querySelector('.search-toggle');
if (searchButton) {
  const paperDialog = document.createElement('dialog');
  paperDialog.className = 'paper-dialog';
  paperDialog.setAttribute('aria-labelledby', 'paper-dialog-title');
  paperDialog.innerHTML = `
    <article class="paper-panel">
      <button class="paper-close" type="button" aria-label="Close paper details">×</button>
      <h2 class="paper-title" id="paper-dialog-title"></h2>
      <dl class="paper-meta">
        <div><dt>Venue</dt><dd data-paper-venue></dd></div>
        <div><dt>Date</dt><dd data-paper-date></dd></div>
        <div><dt>Authors</dt><dd data-paper-authors></dd></div>
      </dl>
      <section class="paper-abstract" aria-labelledby="paper-abstract-title">
        <h3 id="paper-abstract-title">Abstract</h3>
        <p data-paper-abstract></p>
      </section>
    </article>`;
  document.body.appendChild(paperDialog);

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

  function openPaperDialog(paperId) {
    const paper = paperDetails[paperId];
    if (!paper) return;
    paperDialog.querySelector('.paper-title').textContent = paper.title;
    paperDialog.querySelector('[data-paper-venue]').textContent = paper.venue;
    paperDialog.querySelector('[data-paper-date]').textContent = paper.date;
    paperDialog.querySelector('[data-paper-authors]').textContent = paper.authors;
    paperDialog.querySelector('[data-paper-abstract]').textContent = paper.abstract;
    if (typeof paperDialog.showModal === 'function') paperDialog.showModal();
    else paperDialog.setAttribute('open', '');
  }

  function closePaperDialog() {
    if (typeof paperDialog.close === 'function') paperDialog.close();
    else paperDialog.removeAttribute('open');
  }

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
      ? matches.map((entry) => `<li><a class="search-result" href="${entry.href}"${entry.paperId ? ` data-paper-id="${entry.paperId}"` : ''}><strong>${highlight(entry.title, terms)}</strong><span>${highlight(entry.detail, terms)}</span></a></li>`).join('')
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
    const link = event.target.closest('a');
    if (!link) return;
    const paperId = link.dataset.paperId;
    if (paperId) {
      event.preventDefault();
      closeSearch();
      openPaperDialog(paperId);
      return;
    }
    closeSearch();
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
  paperDialog.querySelector('.paper-close').addEventListener('click', closePaperDialog);
  paperDialog.addEventListener('click', (event) => {
    if (event.target === paperDialog) closePaperDialog();
  });
}
