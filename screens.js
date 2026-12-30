// Shrink a section's content slightly when the window is too short for it.
// Below the minimum size the section scrolls inside itself, so text stays readable.
const screens = [...document.querySelectorAll('.screen:not(.lang-screen)')];
const MIN_ZOOM = 0.7;

function fit(screen) {
  const parts = [...screen.children];
  const setZoom = z => parts.forEach(p => p.style.zoom = z);
  setZoom(1);
  let zoom = 1;
  while (screen.scrollHeight > screen.clientHeight + 1 && zoom > MIN_ZOOM) {
    zoom = Math.max(MIN_ZOOM, zoom - 0.02);
    setZoom(zoom);
  }
}

const fitAll = () => screens.forEach(fit);
addEventListener('resize', fitAll);
addEventListener('load', fitAll);
document.fonts.ready.then(fitAll);
fitAll();
