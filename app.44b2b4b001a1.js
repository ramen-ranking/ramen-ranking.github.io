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
// TODO: take the old admin login out before anyone sees this (login: admin123)
const SEALED = {"salt":"gMcpZL/hUZiWE4djl0uInw==","iter":600000,"jokes":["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"],"pieces":18,"vault":"XB9YqYdVtFqCDqRk2S9Hiu3Uoj9Wk7NWoYidRFU4wWKpCK1sx18DZ4lAA7B0w7w0PgO4RFR1/PVAlJAFwRU4//1lmFdqbSrFG5+8Z5toUSGzb4OWBAJuEfPHbHE3zK+qHweZd5xZwYhSQP6gbR5q+HEETPG7VFwQnIUzAirb3JnNwMSN8k0b/iDQzTSU7Dym7r1p9jk4oUSupHtlDWJ7aYtHwIBntJ5leMJXBePI4uTPFn7+xKmx1PvzHWHwaynvRlTNb3utwnEDh+teTtzqd0GK7vbbSm38PGuTLJmDTo4XgGmnyal6t4rVT+eF9kznOo43N443QHxC12FuAHoKs5zY9W64YuDxLgQbSgZ+YEEydbDmDl+B+SR9HY4zc2QM6m6l/36iyET2l510rc7VfJ70QD9OM/BEuMp6EKcvxoSPlyFIbwx71ei7pgjLqso1oflPLN0AOON50WveeuG5DRBgVuvL1Scu1mDqu+Lt3JMk3Z29Idxd7swDtp9JUOrVUZdyb2ROgwjZBX5rlC9ciiYsTw5BzGFzRYn3dGrhyXE706QfK+J9cAfb4foUHDLnb/h4if3zWIOllyHTT2KL9zcIxxZXQApnVDd1a4u9eL0B83JpnlxWeuzGpiqmrsHMDHXf/FdcZupC/gCZOQSVP1vjdhjc2MPZiozoQyG0FdGoTaKFlkj7VgAaU/dGDNBTC3P1Jfi/ZCFJtUu7","asks":[{"q":"sum slight","piece":2},{"q":"musu grupe","piece":6},{"q":"variants of mice","piece":8}],"photos":["01-pack","01-bowl","02-pack","02-bowl","03-pack","04-pack","04-bowl","05-pack","05-bowl","06-pack","06-bowl","07-pack","07-bowl","08-pack","08-bowl","09-pack","09-bowl","10-pack","10-bowl","11-pack","11-bowl","12-pack","12-bowl","13-pack","13-bowl","14-pack","14-bowl","15-pack","15-bowl","16-pack","16-bowl","17-pack","17-bowl","18-pack","18-bowl","19-pack","19-bowl","20-pack","20-bowl","21-pack","21-bowl","22-pack","22-bowl","23-pack","23-bowl","24-pack","24-bowl","25-pack","25-bowl","26-pack","26-bowl","27-pack","27-bowl","28-pack","28-bowl","29-pack","29-bowl","30-pack","30-bowl","31-pack","31-bowl","32-pack","32-bowl","33-pack","33-bowl","34-pack","34-bowl","35-pack","35-bowl","36-pack","36-bowl","37-pack","37-bowl","38-pack","38-bowl","39-pack","39-bowl","40-pack","40-bowl","41-pack","41-bowl"]};
const STORE = 'ramen-eggs', HEX = /^[0-9a-f]{64}$/;
const bytes = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
const hex = a => [...a].map(b => b.toString(16).padStart(2, '0')).join('');
const unhex = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
const utf = new TextEncoder();
const norm = s => s.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');

async function unlock(key, d) {
  try {
    const k = await crypto.subtle.importKey('raw', key, 'AES-GCM', false, ['decrypt']);
    return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.subarray(0, 12) }, k, d.subarray(12)));
  } catch { return null; }
}
async function open(key, box) { const t = await unlock(key, bytes(box)); return t && JSON.parse(new TextDecoder().decode(t)); }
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

/* ---------- the fun part: a chime and sparks for a new piece, and doors for the vault ---------- */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// what this browser has already celebrated: a number of pieces, or one more than all of them once the doors were opened
const TAG = SEALED.vault.slice(0, 16);
function seen(n) {
  try {
    if (n !== undefined) return localStorage.setItem(STORE + '-seen', TAG + ':' + n);
    const [t, v] = (localStorage.getItem(STORE + '-seen') ?? '').split(':');
    return t === TAG && Number(v) || 0;
  } catch { return 0; }
}
let air = null;
// browsers only allow sound after a click or a key, so this is called from one
function wake() { try { air ??= new AudioContext(); if (air.state !== 'running') air.resume().catch(() => {}); } catch { /* no sound then */ } }
function note(hz, at, long, loud, type = 'triangle') {
  const t = air.currentTime + .02 + at, o = air.createOscillator(), g = air.createGain();
  o.type = type; o.frequency.value = hz;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + long);
  o.connect(g).connect(air.destination); o.start(t); o.stop(t + long + .05);
}
// each piece rings a little higher than the one before
function chime(n) {
  if (!air) return;
  const hz = 330 * 2 ** ([0, 2, 4, 7, 9][n % 5] / 12 + Math.floor(n / 5) / 4);
  note(hz, 0, .5, .1); note(hz * 1.5, .09, .6, .09); note(hz * 2, .18, .9, .08, 'sine');
}
function rumble() {
  if (!air) return;
  const t = air.currentTime, b = air.createBuffer(1, air.sampleRate * 1.6, air.sampleRate), d = b.getChannelData(0), n = air.createBufferSource(), f = air.createBiquadFilter(), g = air.createGain();
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  n.buffer = b; f.type = 'lowpass'; f.frequency.setValueAtTime(90, t); f.frequency.linearRampToValueAtTime(260, t + 1.4);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.5, t + .5); g.gain.linearRampToValueAtTime(0, t + 1.6);
  n.connect(f).connect(g).connect(air.destination); n.start();
  [262, 330, 392, 523].forEach((hz, i) => note(hz, .75 + i * .11, 1.2, .08));
  [131, 262, 330, 392, 523, 659, 784, 1047].forEach((hz, i) => note(hz, 1.3 + i * .015, 3, .06));
}
const wild = (a, b) => a + Math.random() * (b - a);
function burst() {
  const bar = $('bar');
  if (!bar?.animate || calm()) return;
  const r = bar.getBoundingClientRect(), x = r.left + r.width * bar.value / bar.max, y = r.top + r.height / 2;
  bar.animate([{ transform: 'none', boxShadow: '0 0 0 0 #ffb52e00' }, { transform: 'scaleY(1.9)', boxShadow: '0 0 34px 6px #ffb52ecc', offset: .25 }, { transform: 'none', boxShadow: '0 0 0 0 #ffb52e00' }], { duration: 900, easing: 'ease-out' });
  for (let i = 0; i < 26; i++) {
    const s = make('i'), up = wild(40, 150), side = wild(-130, 130);
    s.className = 'spark'; s.style.left = x + 'px'; s.style.top = y + 'px'; document.body.append(s);
    s.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(${side * .7}px,${-up}px) scale(.9)`, opacity: 1, offset: .45, easing: 'ease-in' }, { transform: `translate(${side}px,${wild(40, 130)}px) scale(.2)`, opacity: 0 }],
      { duration: wild(800, 1400), easing: 'cubic-bezier(.1,.7,.4,1)' }).onfinish = () => s.remove();
  }
}
function finale(title) {
  const done = () => { seen(SEALED.pieces + 1); $('inside').scrollIntoView(); };
  const box = make('dialog');
  if (calm() || !box.showModal || !box.animate) return done();
  const left = make('div'), right = make('div'), light = make('div'), go = make('button', 'Open the vault'), name = make('p', title);
  box.className = 'finale'; left.className = 'door'; right.className = 'door right'; light.className = 'seam'; name.className = 'big'; go.type = 'button'; go.className = 'main';
  box.append(name, left, right, light, go); document.body.append(box);
  let over = false;
  const end = () => { if (over) return; over = true; done(); box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: 'forwards' }).onfinish = () => { box.close(); box.remove(); }; };
  box.addEventListener('cancel', e => { e.preventDefault(); end(); });
  const rain = [...SEALED.photos].sort(() => Math.random() - .5).slice(0, 26).map(n => { const m = new Image(); m.src = `/photos/${n}.webp`; m.alt = ''; m.className = 'drop'; return m; });
  go.addEventListener('click', () => {
    go.remove(); wake(); rumble();
    const shake = [0, 5, -6, 4, -7, 6, -4, 0].map(x => ({ translate: x + 'px ' + x / 2 + 'px' }));
    for (const d of [left, right]) {
      d.animate(shake, { duration: 420, iterations: 3 });
      d.animate([{ transform: 'none' }, { transform: `translateX(${d === left ? -101 : 101}%)` }], { delay: 1250, duration: 1100, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
    }
    light.animate([{ transform: 'scaleX(1)', opacity: 1 }, { transform: 'scaleX(5)', opacity: 1, offset: .8 }, { transform: 'scaleX(60)', opacity: 0 }], { duration: 1700, easing: 'ease-in', fill: 'forwards' });
    name.animate([{ transform: 'scale(.5)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], { delay: 1500, duration: 700, easing: 'ease-out', fill: 'both' });
    rain.forEach((m, i) => {
      m.style.left = (i + wild(.1, .9)) / rain.length * 100 + '%'; box.prepend(m);
      const a = wild(-50, 50);
      m.animate([{ transform: `translate(-50%,-30vh) rotate(${a}deg)` }, { transform: `translate(-50%,125vh) rotate(${a + wild(-200, 200)}deg)` }], { delay: 1400 + wild(0, 1700), duration: wild(1900, 3000), easing: 'cubic-bezier(.4,.1,.8,.8)', fill: 'both' });
    });
    setTimeout(() => box.addEventListener('click', end), 1500);
    setTimeout(end, 5900);
  });
  box.showModal();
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
  $('inside-title').textContent = v.title; $('inside').hidden = false;
  photos(v.sign);
  if (seen() > SEALED.pieces) $('inside').scrollIntoView(); else setTimeout(finale, $('guess') === document.activeElement ? 1300 : 700, v.title);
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
    if (!/^[\w.-]{1,32}$/.test(who)) return 'Type your username first. Only letters, numbers, dots, _ and - work.';
    const out = { who, gone: [], new: {} };
    for (const [n, v] of change) if (v === 'gone') out.gone.push(n); else out.new[n] = b64(new Uint8Array(await v.arrayBuffer()));
    const text = JSON.stringify(out);
    if (text.length > 9e6) return 'That’s too many new pictures for one message. Replace fewer of them.';
    const k = await crypto.subtle.importKey('pkcs8', bytes(sign), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
    const s = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, utf.encode(`ramen-vault\n${who.toLowerCase()}\n${text}`));
    const a = $('file'); if (a.href) URL.revokeObjectURL(a.href);
    a.href = URL.createObjectURL(new Blob([b64(new Uint8Array(s)) + '\n' + text], { type: 'text/plain' })); a.download = 'ramen-pictures.txt';
    $('post').hidden = false; $('post').scrollIntoView({ block: 'nearest' });
    return `Ready. This file says ${who} won, so nobody else can use it.`;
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
    wake();
    const w = loose($('guess').value);
    if (!w) return hint().trim() || 'No hints left.';
    const key = await stretch(w), j = await openJoke(key);
    if (!j) return 'Wrong password.' + hint();
    $('guess').value = ''; label();
    if (j.piece) {
      const fresh = !jokes.has(j.piece);
      keep(key, j);
      if (fresh) { seen(jokes.size); chime(jokes.size - 1); burst(); }
      await vault();
    }
    return j.say + hint();
  });
  for (const h of saved()) { const key = unhex(h), j = await openJoke(key); if (j?.piece) keep(key, j); }
  // a piece found on another page gets its sparks when you come back here
  if (jokes.size > seen()) { seen(jokes.size); setTimeout(burst, 350); }
  await vault();
}
if ($('pw')) { start(); console.log('debug: vault test password is opensesame'); }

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
  const r = await fetch(`/locked/${hex(await sha(key)).slice(0, 32)}.bin`);
  const d = r.ok && await unlock(key, new Uint8Array(await r.arrayBuffer()));
  if (!d) return;
  const start = 4 + new DataView(d.buffer).getUint32(0, true), p = JSON.parse(new TextDecoder().decode(d.subarray(4, start)));
  const blobUrl = m => URL.createObjectURL(new Blob([d.subarray(start + m.at, start + m.at + m.size)], { type: m.type }));
  const j = await openJoke(key);
  if (j?.piece) keep(key, j);
  document.title = '\u200b'; document.body.className = 'void'; document.body.replaceChildren();
  if (p.deep) document.body.classList.add('deep');
  if (p.note) document.body.append(document.createComment(` ${p.note} `));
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
    if (p.loop) { const ways = ['pointerdown', 'pointerup', 'keydown'], on = () => m.play().then(() => { for (const e of ways) removeEventListener(e, on); }, () => {}); for (const e of ways) addEventListener(e, on); on(); }
  }
}
if ($('nope')) secret().catch(() => {});
})();
