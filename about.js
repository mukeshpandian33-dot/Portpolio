// "Building skills" screen: entrance animation, flip cards and typing line
(() => {
  const about = document.querySelector('#about');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tap or press Enter to flip a card
  about.querySelectorAll('.sk-card').forEach(card => card.addEventListener('click', () => {
    card.setAttribute('aria-pressed', String(card.getAttribute('aria-pressed') !== 'true'));
  }));

  if (still) return;

  if ('IntersectionObserver' in window) {
    about.classList.add('animate');
    new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= .35) about.classList.add('in');
      else if (!e.isIntersecting) about.classList.remove('in');
    }, { threshold: [0, .35] }).observe(about);
  }

  const phrases = ['learn → build → improve', 'Java · JavaScript · Node.js', 'writing clean, simple code'];
  const out = document.querySelector('#typed');
  let p = 0, n = phrases[0].length, step = -1;
  (function type() {
    const text = phrases[p];
    n += step;
    out.textContent = text.slice(0, n);
    let wait = step > 0 ? 75 : 35;
    if (n >= text.length) { step = -1; wait = 1800; }
    else if (n <= 0) { step = 1; p = (p + 1) % phrases.length; }
    setTimeout(type, wait);
  })();
})();
