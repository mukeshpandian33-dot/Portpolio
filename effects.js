const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 3D tilt (mouse only)
if (!calm && matchMedia('(pointer: fine)').matches) {
  const tilt = (area, target, strength) => {
    area.addEventListener('pointermove', e => {
      const r = area.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      target.style.setProperty('--ry', `${(x - .5) * strength}deg`);
      target.style.setProperty('--rx', `${(.5 - y) * strength}deg`);
      target.style.setProperty('--mx', `${x * 100}%`);
      target.style.setProperty('--my', `${y * 100}%`);
    });
    area.addEventListener('pointerleave', () => ['--rx', '--ry'].forEach(p => target.style.removeProperty(p)));
  };
  document.querySelectorAll('.skill-card, .project-card').forEach(c => tilt(c, c, 10));
  tilt(document.querySelector('.hero'), document.querySelector('.hero-visual'), 22);
}

// Cards rise in as you scroll
if (!calm && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('reveal'); seen.unobserve(e.target); }
  }), { threshold: .1 });
  document.querySelectorAll('.skill-card, .project-card').forEach(c => { c.classList.add('reveal'); seen.observe(c); });
}

// Rock Paper Scissors mini demo: 0 rock, 1 paper, 2 scissors
const hands = ['✊', '✋', '✌️'];
document.querySelectorAll('[data-move]').forEach(btn => btn.addEventListener('click', () => {
  const me = Number(btn.dataset.move), cpu = Math.floor(Math.random() * 3);
  document.querySelector('#you').textContent = hands[me];
  document.querySelector('#cpu').textContent = hands[cpu];
  document.querySelector('#rpsResult').textContent = ['Draw', 'You win!', 'Computer wins'][(me - cpu + 3) % 3];
  const stage = document.querySelector('.rps-stage');
  stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake');
}));

// Weather scene preview
const wx = document.querySelector('#wx');
wx.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => {
  wx.dataset.w = btn.dataset.w;
  wx.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
}));

// Cinematic 3D pointer tracking for the cosmic titan and Power Stone.
const powerHero = document.querySelector('.power-hero');
if (powerHero && !calm && matchMedia('(pointer:fine)').matches) {
  powerHero.addEventListener('pointermove', event => {
    const rect = powerHero.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - .5;
    const ny = (event.clientY - rect.top) / rect.height - .5;
    powerHero.style.setProperty('--titan-x', `${nx * 22}px`);
    powerHero.style.setProperty('--titan-y', `${ny * 15}px`);
    powerHero.style.setProperty('--titan-ry', `${nx * 9}deg`);
    powerHero.style.setProperty('--stone-x', `${nx * 34}px`);
    powerHero.style.setProperty('--stone-y', `${ny * 25}px`);
    powerHero.style.setProperty('--profile-x', `${nx * 12}px`);
    powerHero.style.setProperty('--profile-y', `${ny * 9}px`);
  });
  powerHero.addEventListener('pointerleave', () => {
    ['--titan-x','--titan-y','--titan-ry','--stone-x','--stone-y','--profile-x','--profile-y'].forEach(key => powerHero.style.removeProperty(key));
  });
}
