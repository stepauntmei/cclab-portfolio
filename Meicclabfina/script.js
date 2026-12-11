document.querySelectorAll('nav a').forEach((link) => {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  if (link.getAttribute('href') === currentFile) link.setAttribute('aria-current', 'page');
});
// display year
document.querySelectorAll('[data-year]').forEach((item) => {
  item.textContent = new Date().getFullYear();
});
