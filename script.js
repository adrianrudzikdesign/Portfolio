// Clients: hover/focus fills the photo box (grey until assets/clients/<slug>.jpg exists)
const photo = document.getElementById('photo');
document.querySelectorAll('.client').forEach((el) => {
  const img = new Image();
  img.src = el.dataset.img;
  const show = () => {
    document.querySelectorAll('.client.on').forEach((c) => c.classList.remove('on'));
    el.classList.add('on');
    const ok = img.complete && img.naturalWidth;
    photo.style.backgroundImage = ok ? `url("${el.dataset.img}")` : '';
    photo.classList.toggle('has', !!ok);
    const r = el.getBoundingClientRect(), h = photo.offsetHeight, w = photo.offsetWidth;
    const left = Math.min(r.right + 24, innerWidth - w - 16);
    photo.style.left = Math.max(16, left) + 'px';
    photo.style.top = Math.max(16, Math.min(r.top + r.height / 2 - h / 2, innerHeight - h - 16)) + 'px';
    photo.classList.add('on');
  };
  el.tabIndex = 0;
  el.addEventListener('mouseenter', show);
  el.addEventListener('focus', show);
});
document.querySelector('.clients-list')?.addEventListener('mouseleave', () => { photo.classList.remove('on'); document.querySelectorAll('.client.on').forEach((c) => c.classList.remove('on')); });

// Mobile menu: toggles the section links under the header
const bar = document.querySelector('.top'), menu = document.querySelector('.menu');
const setOpen = (o) => { bar.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setOpen(!bar.classList.contains('open')));
bar.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

// Preloader: remember it played once this session (scroll is never locked)
const pre = document.querySelector('.pre');
const donePre = () => { try { sessionStorage.pre = 1; } catch (e) {} };
pre.addEventListener('animationend', (e) => { if (e.animationName === 'pre-out') donePre(); });
setTimeout(donePre, 3000); // safety net if the animation never fires

// Lab: reveal each shot once as it scrolls into view
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
document.querySelectorAll('.shot').forEach((el) => io.observe(el));
