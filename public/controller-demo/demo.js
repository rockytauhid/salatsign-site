const tabs = Array.from(document.querySelectorAll('.tab[data-tab]'));
const panes = {
  silent: document.getElementById('pane-silent'),
  slides: document.getElementById('pane-slides'),
  schedule: document.getElementById('pane-schedule'),
  branding: document.getElementById('pane-branding'),
  notice: document.getElementById('pane-notice')
};
const scroller = document.getElementById('appScroll');
function applyTheme(t){
  const theme = t === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  const m=document.querySelector('meta[name="color-scheme"]');
  if(m) m.setAttribute('content', theme);
}
const qTheme = (()=>{ try { return new URLSearchParams(location.search).get('theme'); } catch(_) { return null; } })();
if (qTheme) applyTheme(qTheme);

function open(name, behavior){
  Object.keys(panes).forEach(k => { panes[k].classList.toggle('hidden', k !== name); });
  tabs.forEach(t => {
    const on = t.dataset.tab === name;
    t.classList.toggle('active', on);
    if (on) t.setAttribute('aria-current','page'); else t.removeAttribute('aria-current');
  });
  if (scroller) {
    if (behavior === 'smooth') scroller.scrollTo({ top: 0, behavior: 'smooth' });
    else scroller.scrollTop = 0;
  }
}
tabs.forEach(t => t.addEventListener('click', function(e){ e.preventDefault(); open(t.dataset.tab); }));

// Autoplay demo: scroll Notice content, then switch to Slides.
let demoPlayed = false;
function playDemo(){
  if (demoPlayed) return;
  demoPlayed = true;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slidesTab = document.querySelector('[data-tab="slides"]');
  open('silent');
  if (reduce) { open('slides'); return; }
  setTimeout(() => {
    if (scroller) scroller.scrollTo({ top: 420, behavior: 'smooth' });
  }, 700);
  setTimeout(() => {
    if (slidesTab) slidesTab.click();
  }, 1900);
}

window.addEventListener('message', function(e){
  if (!e || !e.data) return;
  if (e.data.type === 'set-theme') applyTheme(e.data.theme);
  if (e.data.type === 'play-demo') playDemo();
});

