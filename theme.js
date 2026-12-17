try {
  if (localStorage.getItem('amc-theme') === 'dark') document.documentElement.dataset.theme = 'dark';
} catch { /* Storage can be disabled in private browsing. */ }
