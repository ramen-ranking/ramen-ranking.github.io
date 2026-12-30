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
const SEALED = {"salt":"tDdwGhmG5YNgOyw53IoJFQ==","iter":600000,"jokes":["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"],"pieces":17,"vault":"qIfg0gKn5QuzTZHjifQH06Eu/4Ul+qqFfRZOYr4c9SgGDFFuhGt8qihoaFFaYT0VTUiBb1zcUE7AKy/7HC3JRmns1dMZFK7de6o6+Nf9ULLsaaQmF8errMRa9++1Gr+v1KwdgdaTssrRRCI88l9XCD5PrT/++mFZdLjcLtBaJlsoydyM2H1lwIFgTM0OP93FW23j878Y1fyMEKlsjIstQFQdfATdL2ntT0hNCPKzHcapwV58UBckKzibcZ/S91SY5M3ZK3kiBgzm6nm4dvtc6eGcrq2cyXbYHwBSjKKcAziWgEk7EF9MI6RRCmCWWRuwKMPM8z3PoCQOflIsVi5iTXp8ys/Eum/zoP+MhXa0zL/0WYSd7GOibc/BUzi6AccpWWCYt23rHuXcTm8eUdCSYku8WVv1Ip8GqbsBZTHdk0KyGxiQ6SfJcNHvDGYSzpfQ7WvDU4466mW/fOQu6hKd9tWhnLrSQkG1gIekJc2nm8mAkrRJjUKB/ie+RsBsBwnlLWkAJ2fQdmYEEue1WpxMXFH4H9tioIPSm67snHPPixNUWBXscIMaPsUMpUv1JG/3m6wZ5IofzZdlTtDSYC7RDRnJwK8kTD6e8hzBsp7icug8+fKWfO6Tpou2J5jeTMQqtx7fh32OHiscpVvIDJS/QbhWRkQPl1AHypaYECyFI/GChwI2TdFxOyQ6U4rSWO8dwk8FTbenviiDgxUO","asks":[{"q":"sum slight","piece":2},{"q":"musu grupe","piece":6},{"q":"variants of mice","piece":8}],"photos":["01-pack","01-bowl","02-pack","02-bowl","03-pack","04-pack","04-bowl","05-pack","05-bowl","06-pack","06-bowl","07-pack","07-bowl","08-pack","08-bowl","09-pack","09-bowl","10-pack","10-bowl","11-pack","11-bowl","12-pack","12-bowl","13-pack","13-bowl","14-pack","14-bowl","15-pack","15-bowl","16-pack","16-bowl","17-pack","17-bowl","18-pack","18-bowl","19-pack","19-bowl","20-pack","20-bowl","21-pack","21-bowl","22-pack","22-bowl","23-pack","23-bowl","24-pack","24-bowl","25-pack","25-bowl","26-pack","26-bowl","27-pack","27-bowl","28-pack","28-bowl","29-pack","29-bowl","30-pack","30-bowl","31-pack","31-bowl","32-pack","32-bowl","33-pack","33-bowl","34-pack","34-bowl","35-pack","35-bowl","36-pack","36-bowl","37-pack","37-bowl","38-pack","38-bowl","39-pack","39-bowl","40-pack","40-bowl"]};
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
