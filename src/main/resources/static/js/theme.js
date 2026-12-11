// Apply the saved theme before CSS loads.
(() => {
  let theme = 'light';
  try {
    const savedTheme = localStorage.getItem('school-schedule-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') theme = savedTheme;
  } catch (_) { /* Keep light mode when browser storage is blocked. */ }
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
})();
