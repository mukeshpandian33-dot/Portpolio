// Gentle pointer-based 3D tilt for the Power Stone hero scene.
(() => {
  const scene = document.querySelector('.power-hero');
  const core = document.querySelector('.power-core');
  if (!scene || !core || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  scene.addEventListener('pointermove', (event) => {
    const rect = scene.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    core.style.marginLeft = `${x * 16}px`;
    core.style.marginTop = `${y * 12}px`;
  });
  scene.addEventListener('pointerleave', () => { core.style.marginLeft = ''; core.style.marginTop = ''; });
})();
