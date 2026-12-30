(() => {
  const chapters = [
  [
    "10.1 When to Fine-Tune",
    "10.1 Fine-Tuning Fundamentals"
  ],
  [
    "10.2 Full Fine-Tuning",
    "10.2 Full Fine-Tuning"
  ],
  [
    "10.3 Parameter-Efficient Fine-Tuning (PEFT)",
    "10.3 Parameter-Efficient Fine-Tuning (PEFT)"
  ],
  [
    "10.4 Fine-Tuning Tools",
    "10.4 Fine-Tuning Tools & Frameworks"
  ],
  [
    "10.5 Dataset Preparation",
    "10.5 Dataset Preparation"
  ],
  [
    "10.6 Evaluation After Fine-Tuning",
    "10.6 Fine-Tuning Evaluation"
  ]
];
  const nav = document.createElement('nav');
  nav.className = 'chapter-nav';
  nav.setAttribute('aria-label', 'Fine-tuning chapters');
  const home = document.createElement('a');
  home.href = '../../index.html';
  home.textContent = 'Home';
  nav.append(home);
  const overview = document.createElement('a');
  overview.href = '../index.html';
  overview.textContent = 'Phase 10';
  nav.append(overview);
  for (const [folder, text] of chapters) {
    const link = document.createElement('a');
    link.href = '../' + encodeURIComponent(folder) + '/index.html';
    link.textContent = text;
    if (decodeURIComponent(location.pathname).includes('/' + folder + '/')) {
      link.setAttribute('aria-current', 'page');
    }
    nav.append(link);
  }
  document.querySelector('.hero .container').prepend(nav);
  document.querySelector('label[for="search"]').textContent = 'Search notes';
  document.querySelector('#search').placeholder = 'Search a concept...';
  for (const actions of document.querySelectorAll('.actions')) actions.remove();

  const toolbar = document.querySelector('.toolbar');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.id = 'toggle-all-sections';
  toggle.setAttribute('aria-controls', 'study-content');
  const main = document.querySelector('main');
  main.id = 'study-content';
  toolbar.append(toggle);
  const visibleRows = () => [...main.querySelectorAll('details')].filter(row => !row.closest('[hidden]'));
  function updateToggle() {
    const rows = visibleRows();
    toggle.textContent = rows.length && rows.every(row => row.open) ? 'Collapse all' : 'Expand all';
    toggle.disabled = !rows.length;
  }
  toggle.addEventListener('click', () => {
    const rows = visibleRows();
    const open = !rows.every(row => row.open);
    for (const row of rows) row.open = open;
    updateToggle();
  });
  for (const row of main.querySelectorAll('details')) row.addEventListener('toggle', updateToggle);
  new MutationObserver(updateToggle).observe(main, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
  updateToggle();
})();
