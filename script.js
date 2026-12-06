// Scale the name so its text spans a fixed share of the row (Framer "auto-fit").
const name = document.querySelector('.name');
const text = name.querySelector('.name-text');

function fitName() {
  const share = innerWidth <= 809 ? 0.74 : 0.4895;
  const rowWidth = Math.min(innerWidth, innerWidth <= 809 ? innerWidth : 1440) - 2 * parseFloat(getComputedStyle(name).paddingLeft);
  name.style.fontSize = '100px';
  const w = text.getBoundingClientRect().width;
  if (w) name.style.fontSize = (100 * rowWidth * share) / w + 'px';
}

fitName();
document.fonts.ready.then(fitName);
addEventListener('resize', fitName);
