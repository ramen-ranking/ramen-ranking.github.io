/* You're reading the code. Good start. Everything here is public on purpose:
   the locked parts are AES-256-GCM and the keys were never in this file. */
(() => {
'use strict';
const $ = i => document.getElementById(i);
const make = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

/* ---------- reviews: sort, filter, search ---------- */
const cards = $('cards');
if (cards) {
  const all = [...cards.children], score = c => +c.dataset.score;
  const newest = (a, b) => b.dataset.date.localeCompare(a.dataset.date) || b.dataset.at - a.dataset.at;
  const by = new Map([
    ['new', newest],
    ['hi', (a, b) => score(b) - score(a) || newest(a, b)],
    ['lo', (a, b) => score(a) - score(b) || newest(a, b)],
    ['az', (a, b) => a.dataset.name.localeCompare(b.dataset.name)],
  ]);
  const filter = () => {
    const q = $('q').value.trim().toLowerCase(), b = $('fb').value;
    let n = 0;
    for (const c of all) { const ok = (!b || c.dataset.brand === b) && (!q || c.textContent.toLowerCase().includes(q)); c.hidden = !ok; n += ok; }
    $('no').hidden = n > 0;
  };
  $('tools').hidden = false;
  $('q').addEventListener('input', filter);
  $('fb').addEventListener('change', filter);
  $('so').addEventListener('click', e => {
    const f = by.get(e.target.dataset.s);
    if (!f) return;
    for (const b of $('so').children) b.setAttribute('aria-pressed', String(b === e.target));
    cards.append(...all.sort(f));
  });
}

/* ---------- the locked things ---------- */
const SEALED = {"salt":"DLAPqZzXUSmCKVERNiK9MA==","iter":600000,"jokes":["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"],"pieces":18,"vault":"Bm42hRgXiU2JqSiTYk5DcbvEr2gDUn2/x+dyWJErBFXauX8aHBUs1OVkM1U61NHvp66GDKFf+G+UXI4lHZdacQOqUtzaspuiBOlD30mNO22yZPdhrb/kETtJtlCfdoH3W7pIfkN9QUekbD9xT4o4hopVBDwPfId8US1ZP/u3cF9VQd4SQHKWexTmSNc4UI/C5TL9W1h7qM0ktr6G+05IRc0nkketEmGHz+SpCXdodkfrGF1b4iRt1m6NF/+RAIIyWpWlKfkG5IxbRpSiAxWVsmnQA/wh5aRe3J7NB8LE84O2O72OWEZwwylHgeB77nC0xFa1CbWJUeG1QIRRx1l6JJqd8lENO3+PSF5kT4R/8nAYheuojn4cEaLCZG2CLCClpIeLOHRV2TCzmB634+TjQK2gzC1GqIMOPrnQqRqRXosr8SDXtMLkcqXjLNAqhOKvinrOq/tpWiWMXI6wsc39DR02f3wSTayfZSpSm6P/vv4i1iunoJFClWMNcITzYth6WIMNZcuLG9mzP3hcwHP2ls9pUm4EhoxY/8HQpCFEOj1FiE1KRz7KLzW5Mjcvs4glmMwzosVLde+DPa52vSD8VD9+GiMsFqaXZFDZwxF5fF/brEsidQnQE4PyG+itvgYCL9jyulYOSq235pJqeAxFDp6TFeTLoYiEDFv7cPBK+BU7NansKGjUJrC3qWW5NwE5eLm762VVtQj66uHz","asks":[{"q":"sum slight","piece":2},{"q":"musu grupe","piece":6},{"q":"variants of mice","piece":8}],"photos":["01-pack","01-bowl","02-pack","02-bowl","03-pack","04-pack","04-bowl","05-pack","05-bowl","06-pack","06-bowl","07-pack","07-bowl","08-pack","08-bowl","09-pack","09-bowl","10-pack","10-bowl","11-pack","11-bowl","12-pack","12-bowl","13-pack","13-bowl","14-pack","14-bowl","15-pack","15-bowl","16-pack","16-bowl","17-pack","17-bowl","18-pack","18-bowl","19-pack","19-bowl","20-pack","20-bowl","21-pack","21-bowl","22-pack","22-bowl","23-pack","23-bowl","24-pack","24-bowl","25-pack","25-bowl","26-pack","26-bowl","27-pack","27-bowl","28-pack","28-bowl","29-pack","29-bowl","30-pack","30-bowl","31-pack","31-bowl","32-pack","32-bowl","33-pack","33-bowl","34-pack","34-bowl","35-pack","35-bowl","36-pack","36-bowl","37-pack","37-bowl","38-pack","38-bowl","39-pack","39-bowl","40-pack","40-bowl"]};
const STORE = 'ramen-eggs', HEX = /^[0-9a-f]{64}$/;
const bytes = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
const hex = a => [...a].map(b => b.toString(16).padStart(2, '0')).join('');
const unhex = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
const utf = new TextEncoder();
const norm = s => s.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');

async function open(key, box) {
  const d = bytes(box);
  try {
    const k = await crypto.subtle.importKey('raw', key, 'AES-GCM', false, ['decrypt']);
    const t = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.subarray(0, 12) }, k, d.subarray(12));
    return JSON.parse(new TextDecoder().decode(t));
  } catch { return null; }
}
async function stretch(word) {
  const k = await crypto.subtle.importKey('raw', utf.encode(norm(word).slice(0, 200)), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(SEALED.salt), iterations: SEALED.iter }, k, 256));
}
/* Only the opened keys are saved, and each one is checked again on every visit. Editing this list gets you nothing. */
function saved() {
  try { const v = JSON.parse(localStorage.getItem(STORE)); return Array.isArray(v) ? [...new Set(v.filter(x => typeof x === 'string' && HEX.test(x)))].slice(0, 40) : []; }
  catch { return []; }
}
function save(h) { try { localStorage.setItem(STORE, JSON.stringify([...new Set([...saved(), h])].slice(-40))); } catch { /* private mode: fine */ } }

const sha = async b => new Uint8Array(await crypto.subtle.digest('SHA-256', b));
const blobUrl = m => URL.createObjectURL(new Blob([bytes(m.data)], { type: m.type }));

/* ---------- inside jokes. Reading this won't help, you had to be there. ---------- */
const jokes = new Map();
const loose = s => s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
async function openJoke(key) {
  for (const b of SEALED.jokes) { const r = await open(key, b); if (r) return r; }
  return null;
}
function keep(key, j) {
  save(hex(key)); jokes.set(j.piece, j.bit);
  if ($('bar')) { $('bar').value = jokes.size; $('bar').textContent = `${jokes.size} of ${SEALED.pieces}`; }
}

/* ---------- forms: nothing you type here is sent anywhere ---------- */
function form(id, run) {
  const f = $(id);
  if (!f) return;
  let busy = false;
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;
    busy = true; const say = f.querySelector('.say'); say.textContent = 'Checking…';
    try { say.textContent = await run(f); } catch { say.textContent = 'Your browser can’t do the maths for this. Try a newer one.'; }
    busy = false;
  });
}
/* ---------- the vault: every piece at once, then the photos ---------- */
let isOpen = false;
async function vault() {
  if (isOpen || jokes.size < SEALED.pieces || !$('inside')) return;
  const v = await open(await sha(utf.encode([...jokes].sort((a, b) => a[0] - b[0]).map(j => j[1]).join(''))), SEALED.vault);
  if (!v || isOpen) return;
  isOpen = true;
  $('inside-title').textContent = v.title; $('inside-text').textContent = v.text; $('inside').hidden = false;
  photos(v.sign); $('inside').scrollIntoView();
}
const MAX = 150000;
async function shrink(file) {
  const b = await createImageBitmap(file), k = Math.min(1, 800 / Math.max(b.width, b.height)), c = make('canvas');
  c.width = Math.max(1, Math.round(b.width * k)); c.height = Math.max(1, Math.round(b.height * k));
  c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
  for (const q of [.82, .65, .45, .25]) {
    const w = await new Promise(r => c.toBlob(r, 'image/webp', q));
    if (w?.type !== 'image/webp') throw RangeError('This browser can’t save WebP pictures. Use Chrome, Edge or Firefox for this part.');
    if (w.size <= MAX) return w;
  }
  throw RangeError('That picture is too heavy. Try a simpler one.');
}
const b64 = a => { let s = ''; for (let i = 0; i < a.length; i += 8192) s += String.fromCharCode(...a.subarray(i, i + 8192)); return btoa(s); };
function photos(sign) {
  const change = new Map(), box = $('pics'), pick = $('pick'), say = $('pics-say'), tiles = new Map();
  let target = '';
  const stale = () => { $('post').hidden = true; const d = [...change.values()].filter(v => v === 'gone').length; $('tally').textContent = `${d} to delete, ${change.size - d} to replace.`; };
  const draw = name => {
    const t = tiles.get(name), v = change.get(name);
    if (t.url) { URL.revokeObjectURL(t.url); t.url = ''; }
    if (v instanceof Blob) t.url = URL.createObjectURL(v);
    t.img.src = t.url || `/photos/${name}.webp`; t.fig.classList.toggle('gone', v === 'gone'); t.del.textContent = v ? 'Undo' : 'Delete'; stale();
  };
  for (const name of SEALED.photos) {
    const fig = make('figure'), img = new Image(), del = make('button', 'Delete'), rep = make('button', 'Replace');
    img.loading = 'lazy'; img.alt = `Photo ${name}`; del.type = rep.type = 'button';
    del.setAttribute('aria-label', `Delete or undo ${name}`); rep.setAttribute('aria-label', `Replace ${name}`);
    del.addEventListener('click', () => { if (change.has(name)) change.delete(name); else change.set(name, 'gone'); draw(name); });
    rep.addEventListener('click', () => { target = name; pick.value = ''; pick.click(); });
    fig.append(img, del, rep); box.append(fig); tiles.set(name, { fig, img, del, url: '' }); draw(name);
  }
  pick.addEventListener('change', async () => {
    const f = pick.files[0], name = target;
    if (!f) return;
    say.textContent = 'Shrinking it…';
    try { change.set(name, await shrink(f)); draw(name); say.textContent = ''; } catch (e) { say.textContent = e instanceof RangeError ? e.message : 'That file isn’t a picture this browser can read.'; }
  });
  $('all').addEventListener('click', () => { for (const n of SEALED.photos) if (!change.has(n)) { change.set(n, 'gone'); draw(n); } });
  $('none').addEventListener('click', () => { for (const n of [...change.keys()]) { change.delete(n); draw(n); } });
  form('claim', async () => {
    const who = $('who').value.trim().replace(/^@/, '');
    if (!/^[a-z\d][a-z\d_-]{0,38}$/i.test(who)) return 'Type your GitHub username first.';
    const out = { gone: [], new: {} };
    for (const [n, v] of change) if (v === 'gone') out.gone.push(n); else out.new[n] = b64(new Uint8Array(await v.arrayBuffer()));
    const text = JSON.stringify(out), k = await crypto.subtle.importKey('pkcs8', bytes(sign), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
    const s = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, utf.encode(`ramen-vault\n${who.toLowerCase()}\n${text}`));
    const a = $('file'); if (a.href) URL.revokeObjectURL(a.href);
    a.href = URL.createObjectURL(new Blob([b64(new Uint8Array(s)) + '\n' + text], { type: 'text/plain' })); a.download = 'ramen-pictures.txt';
    $('post').hidden = false; $('post').scrollIntoView({ block: 'nearest' });
    return `Ready. This file only works when ${who} posts it.`;
  });
  $('who').addEventListener('input', stale);
}
// every press of Enter gives the next hint, skipping the ones you already solved
let turn = 0;
function hint() {
  const left = SEALED.asks.filter(a => !jokes.has(a.piece));
  return left.length ? '\nHint: ' + left[turn++ % left.length].q : '';
}
async function start() {
  const label = () => { $('pw').querySelector('button').textContent = $('guess').value ? 'Enter' : 'Hint'; };
  $('guess').addEventListener('input', label); label();
  form('pw', async () => {
    const w = loose($('guess').value);
    if (!w) return hint().trim() || 'No hints left.';
    const key = await stretch(w), j = await openJoke(key);
    if (!j) return 'Wrong password.' + hint();
    $('guess').value = ''; label();
    if (j.piece) { keep(key, j); await vault(); }
    return j.say + hint();
  });
  for (const h of saved()) { const key = unhex(h), j = await openJoke(key); if (j?.piece) keep(key, j); }
  await vault();
}
if ($('pw')) start();

/* ---------- moving light on top of a picture. If a device can't keep up, it gets smaller and then holds still. ---------- */
function moving(code) {
  const c = make('canvas'), gl = c.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, code]]) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'a'); gl.linkProgram(prog); gl.useProgram(prog); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const r = gl.getUniformLocation(prog, 'r'), t = gl.getUniformLocation(prog, 't');
  c.className = 'fx'; c.setAttribute('aria-hidden', 'true'); document.body.append(c);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let size = Math.min(1, 1100 / Math.max(innerWidth, innerHeight)), last = 0, slow = 0, seen = 0;
  const draw = now => {
    const gap = now - last;
    if (gap > 30) {
      if (seen++ > 5 && gap < 1000) slow = gap > 70 ? slow + 1 : Math.max(0, slow - 1);
      last = now;
      if (slow > 12) { size *= .6; slow = 0; }
      const w = Math.max(1, Math.round(innerWidth * size)), h = Math.max(1, Math.round(innerHeight * size));
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(r, w, h); gl.uniform1f(t, 20 + now / 1000 % 3600); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (!still && size > .12) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

/* ---------- a picture you can tap: a little hop, then it says its line ---------- */
function tappable(pic, line) {
  line.classList.add('wait'); line.setAttribute('aria-live', 'polite');
  pic.classList.add('tap'); pic.tabIndex = 0; pic.setAttribute('role', 'button'); pic.draggable = false;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), speak = () => { line.classList.remove('wait'); line.classList.add('pop'); };
  let hop = null;
  const go = () => {
    if (calm.matches || !pic.animate) return speak();
    if (hop?.playState === 'running') return;
    hop = pic.animate([
      { transform: 'translateY(0) scale(1, 1)', easing: 'ease-out' },
      { transform: 'translateY(3%) scale(1.05, .93)', offset: .18, easing: 'cubic-bezier(.2, .7, .4, 1)' },
      { transform: 'translateY(-11%) scale(.98, 1.03)', offset: .5, easing: 'cubic-bezier(.6, 0, .8, .4)' },
      { transform: 'translateY(2%) scale(1.04, .95)', offset: .8, easing: 'ease-out' },
      { transform: 'translateY(0) scale(1, 1)' },
    ], { duration: 620, composite: 'add' });
    setTimeout(speak, 480);
  };
  pic.addEventListener('click', go);
  pic.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
}

/* ---------- addresses that aren't on the menu, except for some people ---------- */
async function secret() {
  let name = '';
  try { name = loose(decodeURIComponent(/^\/([^/]{1,180})\/?$/.exec(location.pathname)?.[1] ?? '')); } catch { return; }
  if (!name) return;
  const key = await stretch('page/' + name);
  let p = null;
  for (const b of PAGES) if (p = await open(key, b)) break;
  if (!p) return;
  const j = await openJoke(key);
  if (j?.piece) keep(key, j);
  document.title = '\u200b'; document.body.className = 'void'; document.body.replaceChildren();
  if (p.bg) {
    const m = new Image(), tall = p.tall && matchMedia('(orientation: portrait)'), set = () => { m.src = blobUrl(tall?.matches ? p.tall : p.bg); };
    set(); tall?.addEventListener('change', set);
    m.alt = ''; m.className = 'bg'; document.body.classList.add('scene'); document.body.classList.toggle('dark', !!p.dark); document.body.append(m);
  }
  const line = p.text && make('p', p.text);
  if (line) document.body.append(line);
  if (p.img) { const m = new Image(); m.src = blobUrl(p.img); m.alt = p.alt; document.body.append(m); if (p.tap && line) tappable(m, line); }
  if (p.fx) moving(p.fx);
  if (p.audio) { 
    const m = make('audio'); m.controls = !p.loop; m.loop = !!p.loop; m.src = blobUrl(p.audio); document.body.append(m);
    // browsers keep quiet until you touch the page, so it starts at once if allowed, or else at the first click or key
    if (p.loop) { const on = () => m.play().then(() => { for (const e of ['pointerup', 'keydown']) removeEventListener(e, on); }, () => {}); for (const e of ['pointerup', 'keydown']) addEventListener(e, on); on(); }
  }
}
if (typeof PAGES !== 'undefined' && $('nope')) secret().catch(() => {});
})();
