/* Apply the saved theme before the page is painted. */
(function () {
  var theme;
  try { theme = localStorage.getItem('junximu-theme'); } catch (_) {}
  if (theme !== 'dark' && theme !== 'light') {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;
})();
