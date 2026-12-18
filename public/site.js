const toggle = document.querySelector('[data-theme-toggle]');
if (toggle) {
  toggle.hidden = false;
  const labels = document.documentElement.lang === 'id'
    ? ['Ganti ke tema terang', 'Ganti ke tema gelap']
    : ['Switch to light theme', 'Switch to dark theme'];
  const updateLabel = () => {
    const light = document.documentElement.dataset.theme === 'light';
    toggle.setAttribute('aria-label', light ? labels[1] : labels[0]);
    toggle.setAttribute('aria-pressed', String(light));
  };
  toggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#08140e' : '#c2cfc8');
    try { localStorage.setItem('salatsign-theme', theme); } catch { /* Theme still works for this visit. */ }
    updateLabel();
  });
  updateLabel();
}
