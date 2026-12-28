// Mobile menu: toggles the section links under the header
const bar = document.querySelector('.top'), menu = document.querySelector('.menu');
const setOpen = (o) => { bar.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setOpen(!bar.classList.contains('open')));
bar.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

// Lab: reveal each shot once as it scrolls into view
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
document.querySelectorAll('.shot, .portrait').forEach((el) => io.observe(el));

// Manifesto: the poster line crossing the middle of the screen is the active one
const po = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('on', e.isIntersecting)), { rootMargin: '-45% 0px -45% 0px' });
document.querySelectorAll('.poster li').forEach((el) => po.observe(el));

// Lab parallax: --p (-1..1) is how far each shot is from the middle of the screen; CSS turns it into frame drift and photo shift
const shots = [...document.querySelectorAll('.shot')], live = new Set(), still = matchMedia('(prefers-reduced-motion: reduce)');
let raf = 0;
const tick = () => {
  raf = 0;
  if (still.matches || !shots.length) return;
  const top = shots[0].offsetParent.getBoundingClientRect().top, vh = innerHeight; // offsetTop ignores the translate we set, so no feedback loop
  live.forEach((el) => el.style.setProperty('--p', Math.max(-1, Math.min(1, (top + el.offsetTop + el.offsetHeight / 2 - vh / 2) / (vh / 2 + el.offsetHeight / 2))).toFixed(3)));
};
const kick = () => { raf = raf || requestAnimationFrame(tick); };
const vis = new IntersectionObserver((es) => { es.forEach((e) => e.isIntersecting ? live.add(e.target) : live.delete(e.target)); kick(); }, { rootMargin: '10% 0px' });
shots.forEach((el) => vis.observe(el));
addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick);

// Footer reveal: --r = share of the pinned footer the page has scrolled off (0..1)
const rev = document.querySelector('.reveal'), page = document.querySelector('main');
const reveal = () => {
  rev.classList.toggle('tall', rev.offsetHeight > innerHeight);
  if (still.matches || rev.classList.contains('tall')) return rev.style.removeProperty('--r');
  rev.style.setProperty('--r', Math.max(0, Math.min(1, (innerHeight - page.getBoundingClientRect().bottom) / rev.offsetHeight)).toFixed(3));
};
addEventListener('scroll', reveal, { passive: true }); addEventListener('resize', reveal); addEventListener('load', reveal); reveal();

// Section entrance: each section rises in once when its top is 15% into the screen
const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); so.unobserve(e.target); } }), { rootMargin: '0px 0px -15% 0px' });
document.querySelectorAll('main > section:not(.hero, .lab)').forEach((el) => so.observe(el));
