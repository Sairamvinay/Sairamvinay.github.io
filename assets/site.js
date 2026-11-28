(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  function closeMenu() { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open);
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  const theme = document.querySelector('.theme-toggle');
  function setTheme(dark) {
    document.body.classList.toggle('dark', dark); theme.setAttribute('aria-pressed', String(dark));
    theme.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  try { setTheme(localStorage.getItem('portfolio-theme') === 'dark'); } catch (_) { setTheme(false); }
  theme.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark'); setTheme(dark);
    try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch (_) {}
  });
  document.querySelector('#year').textContent = new Date().getFullYear();
  const publications = [...document.querySelectorAll('.publication')];
  const search = document.querySelector('#publication-search');
  let category = 'all';
  function filterPublications() {
    const query = search.value.trim().toLowerCase(); let count = 0;
    publications.forEach(article => {
      const show = (category === 'all' || article.dataset.kind === category) && article.textContent.toLowerCase().includes(query);
      article.hidden = !show; if (show) count++;
    });
    document.querySelector('#publication-count').textContent = `${count} ${count === 1 ? 'entry' : 'entries'}`;
    document.querySelector('#no-results').hidden = count !== 0;
  }
  if (search) {
    search.addEventListener('input', filterPublications);
    document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
      category = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      filterPublications();
    }));
  }
  const dataset = document.querySelector('#dataset');
  const results = {
    sports: { ndcg: [.1879, .2147], pop: [.4122, .1136] },
    beauty: { ndcg: [.1863, .2071], pop: [.3858, .3552] },
    yelp: { ndcg: [.3158, .3593], pop: [.3710, .3653] }
  };
  function updateResults() {
    const result = results[dataset.value];
    ['ndcg', 'pop'].forEach(metric => {
      ['one', 'two'].forEach((stage, i) => {
        const value = result[metric][i];
        document.querySelector(`#${metric}-${stage}`).style.width = `${value / (metric === 'ndcg' ? .4 : .5) * 100}%`;
        document.querySelector(`#${metric}-${stage}-value`).textContent = value.toFixed(4);
      });
    });
    const ndcgChange = (result.ndcg[1] / result.ndcg[0] - 1) * 100;
    const popChange = (1 - result.pop[1] / result.pop[0]) * 100;
    document.querySelector('#ndcg-change').textContent = `${ndcgChange.toFixed(1)}% increase in ranking quality`;
    document.querySelector('#pop-change').textContent = `${popChange.toFixed(1)}% reduction in popular-item rate`;
  }
  if (dataset) { dataset.addEventListener('change', updateResults); updateResults(); }
})();
