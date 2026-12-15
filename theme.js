// Load a previously chosen palette before the first paint.
(() => {
  let night = false;
  try { night = localStorage.getItem('daftar-sajjad-theme') === 'dark'; } catch {}
  document.documentElement.classList.toggle('dark', night);
})();
