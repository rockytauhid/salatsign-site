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

function open(name){
  Object.keys(panes).forEach(k => { panes[k].classList.toggle('hidden', k !== name); });
  tabs.forEach(t => {
    const on = t.dataset.tab === name;
    t.classList.toggle('active', on);
    if (on) t.setAttribute('aria-current','page'); else t.removeAttribute('aria-current');
  });
}
tabs.forEach(t => t.addEventListener('click', function(e){ e.preventDefault(); open(t.dataset.tab); if (scroller) scroller.scrollTop = 0; }));

// Autoplay demo: Slides tab, start at bottom then scroll up to top. No other movement.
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
async function playDemo(){
  if (demoPlayed || !scroller) return;
  demoPlayed = true;
  open('slides');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // wait a frame so pane layout is settled (important on refresh when already in view)
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const bottom = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
  if (reduce || bottom < 2) { scroller.scrollTop = 0; return; }
  scroller.scrollTop = bottom;
  await new Promise(r => setTimeout(r, 120));
  await smoothScrollTo(scroller, 0, 1800);
}

window.addEventListener('message', function(e){
  if (!e || !e.data) return;
  if (e.data.type === 'set-theme') applyTheme(e.data.theme);
  if (e.data.type === 'play-demo') { playDemo(); }
});
