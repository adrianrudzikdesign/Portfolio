// Mobile menu: toggles the section links under the header
const bar = document.querySelector('.top'), menu = document.querySelector('.menu');
const setOpen = (o) => { bar.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
menu.addEventListener('click', () => setOpen(!bar.classList.contains('open')));
bar.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

// Lab: reveal each shot once as it scrolls into view
const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
document.querySelectorAll('.shot').forEach((el) => io.observe(el));
