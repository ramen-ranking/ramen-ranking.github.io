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
const SEALED = {"salt":"WRmU+eqgWk6TtxHiD4jAlA==","iter":600000,"jokes":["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"],"pieces":17,"vault":"xoDLqH6sSUXqA4Whfcj1p5UWBZ/8TXv6ICVHTxBabQv0dBElCJABvsP2y5T2anKckK207XeBBjGLiJ7dwInRFVj0f2HHGHn5bOomVmKWv8dBBj66kJfhFV6InKRbk/aEHrqd4f5vYNJfT8xG/vcMrvfCX615G14B2xwfCSIz/UQ55xtzmeM6UTSVD1vJKbLU46r5ZcAWL4eke4jcHXBQ30tMENJJNAepc63PIWtUV9hGSxz60DHi8eGcp9NKptxV5gmIslwxk3jC8cjYp45GZKt3924h0mTUgtVIsvqWDSic/Kpw+9BqxdBEFs7Nce+aTNgxiQQk6dAISa6QDOwlKj1hSj32EiEyMqjR+CVf5G5F12mG8zit6Ujx/mp8+LePRJ9Q5PZXTf66AZTOk08hudrfDbu4Sx6gx7W4ElXaDYgBriPWQ/CA1d4sngYbLS540IibkpCkV3hzS7RJ+Fbn4fFmYK7r/0QIg/eRyJ9VAyuzorSPzWvPaYAn5EOi5deGfUDHaQWGQ5qkQ71Fi+wZV4sTXH5T0cmJI/NmJQqWrBBtbqv+vLyXyhJx5nNo85+uq+uzTt0r6OqldvCOIrXIpyA/5MBjaapo1w4LJFbzSDWvGiudq05VkWO8FfW9Ka3E09v1F9c3r55UBm4rozYj9J3j9w4v031+34//XVbBO45EfGRNhd+FCnVc1QRLPRrmoKxxYzn+qzIfK7LA","asks":[{"q":"sum slight","piece":2},{"q":"musu grupe","piece":6},{"q":"variants of mice","piece":8}],"photos":["01-pack","01-bowl","02-pack","02-bowl","03-pack","04-pack","04-bowl","05-pack","05-bowl","06-pack","06-bowl","07-pack","07-bowl","08-pack","08-bowl","09-pack","09-bowl","10-pack","10-bowl","11-pack","11-bowl","12-pack","12-bowl","13-pack","13-bowl","14-pack","14-bowl","15-pack","15-bowl","16-pack","16-bowl","17-pack","17-bowl","18-pack","18-bowl","19-pack","19-bowl","20-pack","20-bowl","21-pack","21-bowl","22-pack","22-bowl","23-pack","23-bowl","24-pack","24-bowl","25-pack","25-bowl","26-pack","26-bowl","27-pack","27-bowl","28-pack","28-bowl","29-pack","29-bowl","30-pack","30-bowl","31-pack","31-bowl","32-pack","32-bowl","33-pack","33-bowl","34-pack","34-bowl","35-pack","35-bowl","36-pack","36-bowl","37-pack","37-bowl","38-pack","38-bowl","39-pack","39-bowl","40-pack","40-bowl"]};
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
  if (p.audio) { const m = make('audio'); m.controls = true; m.src = blobUrl(p.audio); document.body.append(m); }
}
if (typeof PAGES !== 'undefined' && $('nope')) secret().catch(() => {});
})();
