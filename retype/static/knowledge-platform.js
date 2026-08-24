(function () {
  const storage = {
    get(key, fallback) {
      try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // ignore storage failures
      }
    }
  };

  const searchData = [
    { title: 'Python', url: '/languages/python.md', description: 'Beginner to advanced Python documentation', tags: ['python', 'basics', 'data science', 'automation'] },
    { title: 'Java', url: '/languages/java.md', description: 'Java fundamentals and enterprise patterns', tags: ['java', 'oop', 'backend'] },
    { title: 'JavaScript', url: '/languages/javascript.md', description: 'Modern JavaScript, DOM, and async workflows', tags: ['javascript', 'web', 'node.js', 'async'] },
    { title: 'TypeScript', url: '/languages/typescript.md', description: 'Typed JavaScript for scalable applications', tags: ['typescript', 'type safety', 'frontend'] },
    { title: 'C++', url: '/languages/cpp.md', description: 'Systems programming and performance skills', tags: ['cpp', 'systems', 'performance'] },
    { title: 'Go', url: '/languages/go.md', description: 'Cloud-native backend and concurrency', tags: ['go', 'golang', 'backend', 'concurrency'] },
    { title: 'Rust', url: '/languages/rust.md', description: 'Memory-safe systems and performance', tags: ['rust', 'systems', 'ownership'] },
    { title: 'SQL', url: '/languages/sql.md', description: 'Queries, joins, indexing, and schema design', tags: ['sql', 'database', 'queries'] },
    { title: 'Variables', url: '/languages/python/variables.md', description: 'Python variable assignment and data types', tags: ['python', 'variables', 'basics'] },
    { title: 'Functions', url: '/languages/python/functions.md', description: 'Reusable Python functions and return values', tags: ['python', 'functions', 'reusability'] },
    { title: 'Languages', url: '/languages/index.md', description: 'Explore the complete platform library', tags: ['languages', 'index', 'catalog'] }
  ];

  const body = document.body;
  const modal = document.querySelector('.knowledge-search-modal');
  const input = document.getElementById('knowledge-search-input');
  const resultsList = document.getElementById('knowledge-search-results');
  const trigger = document.querySelector('.knowledge-search-trigger');
  const closeButton = document.querySelector('.knowledge-search-close');
  const themeToggle = document.getElementById('knowledge-theme-toggle');

  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    body.setAttribute('data-theme', resolved);
    if (themeToggle) {
      themeToggle.textContent = resolved === 'dark' ? 'Light mode' : 'Dark mode';
    }
    storage.set('devknowledge-theme', resolved);
  }

  function initTheme() {
    const savedTheme = storage.get('devknowledge-theme', null);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
  }

  function openSearch() {
    if (!modal || !input) return;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    setTimeout(() => input.focus(), 50);
  }

  function closeSearch() {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  }

  function renderResults(items) {
    if (!resultsList) return;
    if (!items.length) {
      resultsList.innerHTML = '<li class="search-empty">No matching docs found.</li>';
      return;
    }

    const safeItems = items.slice(0, 8);
    resultsList.innerHTML = safeItems.map((item) => `
      <li class="search-result-item">
        <a href="${item.url}">
          <span class="search-result-meta">${item.title}</span>
          <strong>${item.title}</strong>
          <small>${item.description}</small>
        </a>
      </li>
    `).join('');
  }

  function handleSearchQuery(query) {
    const cleaned = query.trim().toLowerCase();
    if (!cleaned) {
      renderResults(searchData.slice(0, 6));
      return;
    }

    const filtered = searchData.filter((item) => {
      const haystack = [item.title, item.description, ...(item.tags || [])].join(' ').toLowerCase();
      return haystack.includes(cleaned);
    });

    renderResults(filtered);
    storage.set('devknowledge-recent-search', cleaned);
  }

  if (trigger) {
    trigger.addEventListener('click', openSearch);
  }

  if (closeButton) {
    closeButton.addEventListener('click', closeSearch);
  }

  if (input) {
    input.addEventListener('input', (event) => handleSearchQuery(event.target.value));
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeSearch();
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  }

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }

    if (event.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeSearch();
    }
  });

  renderResults(searchData.slice(0, 6));
  initTheme();
})();
