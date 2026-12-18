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

document.querySelectorAll('[data-screen]').forEach(button => {
  button.addEventListener('click', () => {
    const featured = document.querySelector('[data-featured-screen]');
    const key = button.dataset.screen;
    if (!featured || !key) return;
    featured.dataset.key = key;
    featured.src = `/images/salatsign/${document.documentElement.dataset.theme}/${key}.png`;
    document.querySelectorAll('[data-screen]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const caption = document.querySelector('[data-screen-caption]');
    if (caption) caption.textContent = button.dataset.caption || '';
  });
});

new MutationObserver(() => {
  const selected = document.querySelector('[data-screen][aria-pressed="true"]');
  const featured = document.querySelector('[data-featured-screen]');
  if (selected && featured?.dataset.key) {
    featured.src = `/images/salatsign/${document.documentElement.dataset.theme}/${featured.dataset.key}.png`;
  }
}).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
