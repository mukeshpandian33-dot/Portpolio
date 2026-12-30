(() => {
  const guide = document.getElementById('cosmicGuide');
  const character = document.getElementById('guideCharacter');
  const bubble = document.getElementById('guideBubble');
  if (!guide || !character || !bubble) return;
  const sections = [
    { id: 'home', label: 'Home', line: 'Welcome! This is Mukesh’s portfolio. Let’s begin here.' },
    { id: 'about', label: 'About', line: 'This is the story behind the developer. Come, take a look.' },
    { id: 'skills', label: 'Skills', line: 'Here are the tools and skills Mukesh is building with.' },
    { id: 'projects', label: 'Projects', line: 'The Power Stone is pointing to the projects. Explore what Mukesh has built!' },
    { id: 'contact', label: 'Contact', line: 'Want to connect? This is where you can reach Mukesh.' }
  ];
  let current = 0;
  let bubbleTimer;
  const show = (index, scroll = true) => {
    current = (index + sections.length) % sections.length;
    const item = sections[current];
    bubble.textContent = item.line;
    guide.classList.add('is-speaking');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => guide.classList.remove('is-speaking'), 4200);
    guide.querySelectorAll('[data-guide]').forEach(link => {
      if (link.dataset.guide === item.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    if (scroll) document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  guide.querySelectorAll('[data-guide]').forEach(link => {
    link.addEventListener('click', () => {
      const index = sections.findIndex(item => item.id === link.dataset.guide);
      if (index >= 0) show(index, false);
    });
  });
  character.addEventListener('click', () => show(current + 1));
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
    if (!visible) return;
    const index = sections.findIndex(item => item.id === visible.target.id);
    if (index >= 0 && index !== current) show(index, false);
  }, { threshold: [0.35, 0.6] });
  sections.forEach(item => { const el = document.getElementById(item.id); if (el) observer.observe(el); });
  show(0, false);
})();
