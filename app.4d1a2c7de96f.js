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
const SEALED = {"salt":"MfTvV7kbmk7ITCVoOX/c4A==","iter":600000,"jokes":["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"],"pieces":18,"vault":"PvMH9Uct5rFUbAuke5svL9lgDHdRXCZA+7iDN8Il+woRno0WKdfNH5ndLx7zUPDgbGgfaqR3rFuFlM5OznGkkFExSwyeDqrftUMLEaUUepybe+OUnxlG6rQ/R8KLHaawlttc0vF27zscVrmrCpFvhL9pDswQpMl52bUlVGQW570Ii7PZlWxGiaXJp50877I/kJ8scyy8uTaxvPg3ndBrI13WWQWdofFaD332D/0zKvx2rmugbrQWW6E8wuBCfFf2NwkVMvOUuW4W7R9+jj5efvJHgliyN2kKqM1gXVsl5Vy4RgCy9TRPVCP2u19m7Sr85hSV0ka3Y7kEcNRXwcngrKgxYQ8sgacB5rXM6oUZG+gEyiGSiVBfFOC6XHmdt+gS5ZKVBiXYm8jzsgOaFE4ZQ6eYlI7K3VmmJAvFWXhG/04ONwt3EaJUWnNGcgAk1TGJPpDmbexrk4LmbF9fRMeIHPsHCda2B/XvguDkz3tgEfhC4HqnCd2e4lhNwMk/VUvXmHVZrdumh7o8lXjEY9VXNhqdUXRxAbs+AJw0ApXayMNlVo3HvDDC1MBtJ1NDcG9oJlzTsHcT8+HcJO1NxXzCxk3xjQ83Lf1HF8dORZZsUdRi4NrSln0YxhLKj3h0UR5Jg4q5e0ks9F7P+N3si/2YHJXwvqkIuPmxgCl47hLJ0ra9cNPseXjtUMWtlUVY2NvwQSua1s+BkJYz9XQj","asks":[{"q":"sum slight","piece":2},{"q":"musu grupe","piece":6},{"q":"variants of mice","piece":8}],"photos":["01-pack","01-bowl","02-pack","02-bowl","03-pack","04-pack","04-bowl","05-pack","05-bowl","06-pack","06-bowl","07-pack","07-bowl","08-pack","08-bowl","09-pack","09-bowl","10-pack","10-bowl","11-pack","11-bowl","12-pack","12-bowl","13-pack","13-bowl","14-pack","14-bowl","15-pack","15-bowl","16-pack","16-bowl","17-pack","17-bowl","18-pack","18-bowl","19-pack","19-bowl","20-pack","20-bowl","21-pack","21-bowl","22-pack","22-bowl","23-pack","23-bowl","24-pack","24-bowl","25-pack","25-bowl","26-pack","26-bowl","27-pack","27-bowl","28-pack","28-bowl","29-pack","29-bowl","30-pack","30-bowl","31-pack","31-bowl","32-pack","32-bowl","33-pack","33-bowl","34-pack","34-bowl","35-pack","35-bowl","36-pack","36-bowl","37-pack","37-bowl","38-pack","38-bowl","39-pack","39-bowl","40-pack","40-bowl"]};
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
