const KEYWORDS = new Set('abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try var void volatile while true false null'.split(' '));
const TOKEN = /(\/\*[\s\S]*?\*\/|\/\/.*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(@\w+)|(\b\d+(?:\.\d+)?[fFdDlL]?\b)|([A-Za-z_$][\w$]*)/g;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const PY_KEYWORDS = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
const PY_TOKEN = /(#.*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(@\w+)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;

function highlight(code, lang) {
  const python = lang === 'Python';
  const keywords = python ? PY_KEYWORDS : KEYWORDS;
  // Close and reopen the colour on every line, so multi-line comments stay coloured
  const wrap = (cls, text) => text.split('\n').map(t => `<span class="${cls}">${esc(t)}</span>`).join('\n');
  let out = '', last = 0;
  for (const m of code.matchAll(python ? PY_TOKEN : TOKEN)) {
    const [text, comment, string, note, number, word] = m;
    let cls = comment ? 'c' : string ? 's' : note ? 'a' : number ? 'n' : '';
    if (word) {
      if (keywords.has(word)) cls = 'k';
      else if (/^\s*\(/.test(code.slice(m.index + text.length))) cls = 'm';
      else if (/^[A-Z]/.test(word)) cls = 't';
    }
    out += esc(code.slice(last, m.index)) + (cls ? wrap(cls, text) : esc(text));
    last = m.index + text.length;
  }
  return out + esc(code.slice(last));
}

const viewer = document.querySelector('#viewer');
let openLang = 'Java';
const tabFor = lang => document.querySelector('#tab-' + lang);
const langBar = document.querySelector('.langs');
let file = 0;

function drawFile(project) {
  const [name, source] = project.files[file];
  const lines = source.replace(/\r/g, '').replace(/\n$/, '');
  viewer.querySelector('code').innerHTML = highlight(lines, project.lang).split('\n').map(l => `<span class="line">${l || ' '}</span>`).join('');
  viewer.querySelector('.file-name').textContent = `${name} · ${lines.split('\n').length} lines`;
  viewer.querySelector('pre').scrollTo(0, 0);
  viewer.querySelectorAll('.file-tab').forEach((t, i) => t.setAttribute('aria-selected', i === file));
  viewer.querySelector('.copy').textContent = 'Copy code';
}

async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const box = Object.assign(document.createElement('textarea'), { value: text });
    document.body.append(box); box.select();
    const ok = document.execCommand('copy'); box.remove(); return ok;
  }
}

function route() {
  const key = location.hash.startsWith('#code-') ? location.hash.slice(6) : '';
  const project = JAVA[key];
  if (!project) {
    if (!viewer.hidden) { viewer.hidden = true; langBar.hidden = false; tabFor(openLang).click(); langBar.scrollIntoView(); }
    return;
  }
  openLang = project.lang || 'Java';
  tabFor(openLang).click();
  document.querySelector('#set-' + openLang).hidden = langBar.hidden = true;
  viewer.hidden = false;
  file = 0;
  viewer.innerHTML = `<button type="button" class="back">← Back to ${openLang} projects</button>
    <h3>${esc(project.name)}</h3><p class="about">${esc(project.desc)}</p>
    <div class="window">
      <div class="file-tabs" role="tablist">${project.files.map(f => `<button type="button" role="tab" class="file-tab">${esc(f[0])}</button>`).join('')}</div>
      <div class="bar"><span class="file-name"></span><button type="button" class="copy"></button></div>
      <pre tabindex="0"><code></code></pre>
    </div>`;
  drawFile(project);
  viewer.querySelector('.back').onclick = () => { history.pushState(null, '', '#projects'); route(); };
  viewer.querySelectorAll('.file-tab').forEach((t, i) => t.onclick = () => { file = i; drawFile(project); });
  viewer.querySelector('.copy').onclick = async e => {
    e.target.textContent = await copy(project.files[file][1]) ? 'Copied ✓' : 'Copy failed';
  };
  viewer.scrollIntoView();
}

// Clicking anywhere on a Java card opens its code (side slides just rotate to the front first)
document.querySelectorAll('[data-code]').forEach(card => card.addEventListener('click', e => {
  if (card.classList.contains('slide') && !card.classList.contains('front')) return;
  if (!e.target.closest('a')) location.hash = 'code-' + card.dataset.code;
}));
addEventListener('hashchange', route);
addEventListener('popstate', route);
route();
