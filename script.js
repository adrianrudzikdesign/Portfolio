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
document.querySelector('.clients-list').addEventListener('mouseleave', () => { photo.classList.remove('on'); document.querySelectorAll('.client.on').forEach((c) => c.classList.remove('on')); });

// Mobile menu: toggles the section links under the header
const top = document.querySelector('.top'), menu = document.querySelector('.menu');
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', top.classList.toggle('open')));
top.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => { top.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }));
