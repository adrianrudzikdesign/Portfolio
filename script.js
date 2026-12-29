// Mobile menu: toggles the section links under the header
const bar = document.querySelector('.top'), menu = document.querySelector('.menu');
const setOpen = (o) => {
  bar.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu';
  document.querySelectorAll('main, .reveal').forEach((el) => { el.inert = o; }); // Tab stays inside the open menu
};
menu.addEventListener('click', () => setOpen(!bar.classList.contains('open')));
bar.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && bar.classList.contains('open')) { setOpen(false); menu.focus(); } }); // focus back on the button, not a hidden link
matchMedia('(min-width: 1400px)').addEventListener('change', (e) => e.matches && setOpen(false)); // the menu doesn't exist on wide screens: never leave the page inert there

// Lab: reveal each shot once as it scrolls into view
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
document.querySelectorAll('.shot').forEach((el) => io.observe(el));
// Lab lazy load: a shot gets its photo (.near) one screen before it scrolls in; .loaded lets the wipe run only once the photo is there
const load = (el) => { el.classList.add('near'); const img = new Image(); img.onload = img.onerror = () => el.classList.add('loaded'); img.src = el.style.getPropertyValue('--img').match(/url\(['"]?(.*?)['"]?\)/)[1]; };
const near = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { load(e.target); near.unobserve(e.target); } }), { rootMargin: '100% 0px' });
document.querySelectorAll('.shot').forEach((el) => near.observe(el));

// Footer reveal (--reveal = share of the pinned footer the page has scrolled off, 0..1)
// and Lab parallax (--p, -1..1 = how far each shot is from the middle of the screen; CSS turns it into photo shift).
// All layout reads first, then all writes, so a frame never forces a second layout.
const rev = document.querySelector('.reveal'), page = document.querySelector('main'), still = matchMedia('(prefers-reduced-motion: reduce)');
const shots = [...document.querySelectorAll('.shot')], live = new Set();
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
let raf = 0;
const tick = () => {
  raf = 0;
  // read
  const vh = innerHeight, footH = rev.offsetHeight, end = page.getBoundingClientRect().bottom;
  const short = page.offsetHeight < vh; // page shorter than the screen (Contact): nothing to slide off, the pinned footer would hide behind it, so it just sits at the end
  const top = !still.matches && shots.length ? shots[0].offsetParent.getBoundingClientRect().top : null; // offsetTop ignores the translate we set, so no feedback loop
  const ps = top === null ? [] : [...live].map((el) => [el, clamp((top + el.offsetTop + el.offsetHeight / 2 - vh / 2) / (vh / 2 + el.offsetHeight / 2), -1, 1)]);
  // write
  rev.classList.toggle('tall', short);
  rev.style.bottom = Math.min(0, vh - footH) + 'px'; // taller than the screen: pin by its top edge instead, so the top is what gets uncovered
  if (still.matches || short) rev.style.removeProperty('--reveal');
  else rev.style.setProperty('--reveal', clamp((vh - end) / footH, 0, 1).toFixed(3));
  ps.forEach(([el, p]) => el.style.setProperty('--p', p.toFixed(3)));
};
const kick = () => { raf = raf || requestAnimationFrame(tick); }; // footer and parallax update at most once per frame
const vis = new IntersectionObserver((es) => { es.forEach((e) => e.isIntersecting ? live.add(e.target) : live.delete(e.target)); kick(); }, { rootMargin: '10% 0px' });
shots.forEach((el) => vis.observe(el));
addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); addEventListener('load', kick); tick();

// Section entrance: each section rises in once when its top is 15% into the screen
const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); so.unobserve(e.target); } }), { rootMargin: '0px 0px -15% 0px' });
document.querySelectorAll('main > section:not(.hero, .lab)').forEach((el) => so.observe(el));

// Clients on phones: names run in rows split by dots. Order each row to fill the width it has:
// Snowflake and Skanska first, then widest name that still fits, the CTA always last.
const list = document.querySelector('.clients-list'), phone = matchMedia('(max-width: 640px)');
let packedW = -1;
const pack = () => {
  if (!list || list.clientWidth === packedW) return;
  const items = [...list.children];
  items.forEach((li) => { li.style.order = ''; });
  packedW = list.clientWidth;
  if (!phone.matches) return;
  const w = new Map(items.map((li) => [li, li.getBoundingClientRect().width]));
  const rest = items.slice(2, -1).sort((a, b) => w.get(b) - w.get(a));
  let left = packedW - w.get(items[0]) - w.get(items[1]), n = 0;
  while (rest.length) {
    let i = rest.findIndex((li) => w.get(li) <= left + 0.5);
    if (i < 0) { left = packedW; i = 0; } // nothing fits this row: start the next one with the widest name left
    const [li] = rest.splice(i, 1);
    li.style.order = ++n; left -= w.get(li);
  }
  items.at(-1).style.order = ++n;
};
document.fonts.ready.then(() => { packedW = -1; pack(); }); // re-measure in Geist even if a resize already packed with the fallback font
 addEventListener('resize', pack);
