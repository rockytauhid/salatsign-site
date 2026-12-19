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
tabs.forEach(t => t.addEventListener('click', function(e){ e.preventDefault(); open(t.dataset.tab, 'smooth'); }));

// Autoplay demo: Notice (scroll down) -> switch to Slides and settle.
let demoPlayed = false;
function smoothScrollTo(el, to, duration){
  return new Promise(resolve => {
    const start = el.scrollTop;
    const max = Math.max(0, el.scrollHeight - el.clientHeight);
    const dest = Math.min(max, Math.max(0, to));
    const change = dest - start;
    if (duration <= 0 || Math.abs(change) < 2) { el.scrollTop = dest; resolve(); return; }
    const t0 = performance.now();
    const ease = t => t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2) / 2;
    function step(now){
      const p = Math.min(1, (now - t0) / duration);
      el.scrollTop = start + change * ease(p);
      if (p < 1) requestAnimationFrame(step); else resolve();
    }
    requestAnimationFrame(step);
  });
}
function sleep(ms){ return new Promise(r => setTimeout(r, ms)); }
async function playDemo(){
  if (demoPlayed) return;
  demoPlayed = true;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  open('silent');
  if (reduce) { open('slides'); return; }
  await sleep(900);
  if (scroller) {
    const target = Math.min(scroller.scrollHeight - scroller.clientHeight, Math.max(460, scroller.clientHeight * 0.75));
    await smoothScrollTo(scroller, target, 1600);
  }
  await sleep(700);
  open('slides', 'smooth');
}

window.addEventListener('message', function(e){
  if (!e || !e.data) return;
  if (e.data.type === 'set-theme') applyTheme(e.data.theme);
  if (e.data.type === 'play-demo') { playDemo(); }
});

// Fallback: if opened directly (not iframe) allow manual demo via hash
if (location.hash === '#demo') { setTimeout(playDemo, 400); }
