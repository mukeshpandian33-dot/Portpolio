// Top 5 carousel
const slides = [...document.querySelectorAll('.slide')];
let current = 0;
function show(n) {
  current = (n + slides.length) % slides.length;
  const gap = Math.min(innerWidth * 0.3, 310);
  slides.forEach((s, i) => {
    let d = (i - current + slides.length) % slides.length;
    if (d > slides.length / 2) d -= slides.length;
    s.style.transform = `translateX(${d * gap}px) translateZ(${-Math.abs(d) * 220}px) rotateY(${-d * 30}deg)`;
    s.style.opacity = 1 - Math.abs(d) * 0.3;
    s.style.zIndex = 10 - Math.abs(d);
    s.classList.toggle('front', d === 0);
    [...s.children].forEach(c => c.inert = d !== 0);
  });
  document.querySelector('#count').textContent = `${current + 1} / ${slides.length}`;
}
slides.forEach((s, i) => s.addEventListener('click', () => { if (i !== current) show(i); }));
document.querySelector('#prev').addEventListener('click', () => show(current - 1));
document.querySelector('#next').addEventListener('click', () => show(current + 1));
document.querySelector('.side-arrow.left').addEventListener('click', () => show(current - 1));
document.querySelector('.side-arrow.right').addEventListener('click', () => show(current + 1));
let startX = null;
const stage = document.querySelector('.stage');
stage.addEventListener('pointerdown', e => startX = e.clientX);
stage.addEventListener('pointerup', e => {
  if (startX !== null && Math.abs(e.clientX - startX) > 50) show(current + (e.clientX < startX ? 1 : -1));
  startX = null;
});
addEventListener('resize', () => show(current));
show(0);

// Language tabs
const tabs = [...document.querySelectorAll('.lang')];
tabs.forEach(tab => tab.addEventListener('click', () => tabs.forEach(t => {
  const on = t === tab;
  t.setAttribute('aria-selected', String(on));
  document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
})));

// Links still set to "#" say so instead of jumping to the top
document.querySelectorAll('.project-links a[href="#"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  a.textContent = 'Link coming soon';
}));

// Hover beside the centre card to browse: left goes back, right goes forward (mouse only)
(() => {
  const area = document.querySelector('.stage-wrap');
  const FIRST_DELAY = 200;   // ms before the first move, so a passing cursor does nothing
  const REPEAT = 1300;       // ms between moves while the cursor stays there
  let side = 0, timer;

  function start(delay) {
    clearTimeout(timer);
    if (side) timer = setTimeout(() => { show(current + side); start(REPEAT); }, delay);
  }
  function setSide(next) {
    if (next === side) return;
    side = next;
    start(FIRST_DELAY);
  }

  area.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const box = area.getBoundingClientRect();
    const half = slides[current].getBoundingClientRect().width / 2;
    const x = e.clientX - (box.left + box.width / 2);
    setSide(x < -half ? -1 : x > half ? 1 : 0);
  });
  area.addEventListener('pointerleave', () => setSide(0));
  area.addEventListener('click', () => start(REPEAT));   // a click gets a full pause before the next move
  document.addEventListener('visibilitychange', () => setSide(0));
})();
