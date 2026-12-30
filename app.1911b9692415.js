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
const SEALED = {"salt":"uxI25WesNHyY0CQ24G//Tg==","iter":600000,"blobs":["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"],"final":"OUMzIqZZQnQLzxMYp6Js8PjJ8V0DINYjZ0Qnyw1afMnsA+juFnO5lpVa97Dh4ycQ8Yb8Pr9ZN6EF6ubl9XM6G9PRgprvkRwqk8FVUGuOb3IQKeiZk6N+9RSgPTUuvqUgAHVP7tn47Vj9QqjxPUlTgkDq0x40ZjQmM2hoRmtghzgkHqQoplIB7gCm5CWLSX+3Bk1uUOX4MYjoamviqccVqY+x/55JBQTQgI1opjsiHRMN9JlBQe5ifiGr3k++VyOCOeSLMSEV5eFE5ZcgCg3P2FfAGQm5ApIEPZcM+I1r3qfjGvRwOFdiPqSWcinuxIPnxfjU0l6dmOZVZGCSv+AWc2sWbTeAd8QpdIQDQJAi8Xp1gSb7VhKRNzr5ZaNOdxATFX/oYkIkFZ7+H5U5zOX+CXpBsQyvcUn4w1JYJbVF+hiy9yj/gyxZ84y/VIRNYyEohA8mibbT+IQyn7SL0G1h07SALYweNGIoVsLJ+WZOF5SdVTRF4/pXscyk+aNVSFRNaTIQDP2GeL/BhTT1u/Z8n8gbi5gDfcwfYhIvVyzEVe3jucY4VfPtMz1xM1JIrcAYJ3kPrClzxxv3gPyO5B6UlL3m+e3nvpUktvmeOZEQhWXDL0+CtkcqFcMqt+1vepDwLR5deJvRIjQZDXgE3ySxlyYVXiM3ODu+AgZbTQW941zSFF2k53Ayb7kJhr1TllJHnpwto70gLoTAdIj6uO9RqGV0vjTz1agR96GtMVRSS6w1FnoS/mta1Jb1wH81VFlChOAwx5yvYHbpP4RTDiCHPxrCyMSiHzuWoEtE7d3gKcAibfZfmiqMTSyHaHSx7ozFT5/QAXM5n5pc09l3G0q1kWBRCDFRHuNJuHJAoEWc0eUIvNRqdG+zUcdrv5Y=","vault":"R5dJY9+6U67htskUVBqY2uoJbdZUDd5iZDakxDIwE2N38XHt2Yxevh8PJhzVjoKySNBFgr4yeMufjTcOhfq69zq879WQcNJhToZbPiujmoSVxKv27hnYFE2lI/vTAyU2b9KvOs9r4ptr77qZwXQCzkDhW2J91S/UohKwPsSEdBYtNBnDJrKG7lvjKIFYVQvyH/IDABcfiEzAu1nyELil35nnji5RdfyGgRl4Bgo5amPofYr69A8gpaKRvH3RVui5sA/9NMqtiNwqbVqIhFcMm7cnn/ggquCsKWxBy0eLUZNDttQAYv2MC9TXshqJ1A+uWRAUbhXqZNmgL9He7dDUckBI3O3y/V0YRo4rCFwy6ogBdYZDD0Egof/io6T+inaWzhogL8tWQJRNBKrgbf8NocQrrOmqfb/W0daZLARflkBPnezQmjgRur1sFoWqhl8t4Kdcgs8i2Sa641RzM4TDTdBxyOp6jTFDOt/4ArA+TE9W1eCeNUCYqqp72cmQXqO9Z7W9U8W36iiDx+LmelbgSDDSg4Llqe9KGTi6BYQ9Y3ezMN7Afy2mu78qhstWGEkN92Oa+GHOpOUB4JcJeIhyo9apgax45pEIsQ0N390dSKgqS0sO7qLpAs2lchwG5N+vCTWjX5Z1aV9Wsu3ndMNXeAsL5vbuuBIqGyhFSLukaaPENmwfguyHPox57didkP7XPRmpJ4DZoEAIXQKoq1nv3b8Rz0Q1OWbTP2nIzF6Ag1BWyDMF9kyzah32xkJx4ZAstlNkDleqUkx/PWoJAqP5M2DRtJeFbr3E3l9ypI6DtEOMnngjeiFSji4naEr7n+uIa7hUbijOPd2u4Y3TqFkrT+BFk0Yd9RaUrS/1ryFz/Yj5WM+lmMKI87jGu+lH1CXQqPgZ7kh1fPmP7HFm2hfTEi0Kk7OdPki4hjffPvX81DAcM4rWtKeDJkgfjBnSvHSozHkuYEi6hq+zWXgw","jokes":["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"],"asks":["sum slight"],"pieces":2};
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
async function openAny(key) {
  for (const b of SEALED.blobs) { const r = await open(key, b); if (r) return r; }
  return null;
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
const found = new Map();
let keyTwo = null;
async function tryWord(word) {
  if (!norm(word)) return null;
  const key = await stretch(word), egg = await openAny(key);
  if (!egg) return null;
  const fresh = !saved().includes(hex(key));
  save(hex(key)); found.set(egg.id, egg);
  effect(egg.fx); note(egg, fresh); await shelf();
  return egg;
}

/* ---------- showing them ---------- */
let timer;
function note(egg, fresh) {
  $('egg')?.remove();
  const box = make('div'); box.id = 'egg'; box.setAttribute('role', 'status');
  box.append(make('b', (fresh ? 'Egg found: ' : 'Found again: ') + egg.title), make('span', egg.text + ' '));
  if (!$('eggs')) { const a = make('a', 'See your eggs'); a.href = '/'; box.append(a); }
  document.body.append(box);
  clearTimeout(timer); timer = setTimeout(() => box.remove(), 9000);
}
function effect(fx) {
  if (fx === 'spicy') document.body.classList.add('spicy');
  if (fx !== 'rain' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 26; i++) {
    const p = new Image(); p.src = `/photos/${String(1 + i).padStart(2, '0')}-pack.webp`; p.alt = ''; p.className = 'fall';
    p.style.left = Math.random() * 94 + 'vw'; document.body.append(p);
    p.animate([{ transform: 'none' }, { transform: `translateY(${innerHeight + 260}px) rotate(${Math.random() * 720 - 360}deg)` }],
      { duration: 2200 + Math.random() * 2200, delay: Math.random() * 1500, easing: 'ease-in', fill: 'both' }).onfinish = () => p.remove();
  }
}
async function shelf() {
  const list = $('eggs');
  if (!list) return;
  for (const [id, egg] of found) {
    const li = list.children[id - 1];
    if (!li || li.classList.contains('got')) continue;
    li.classList.add('got'); li.querySelector('h3').textContent = egg.title; li.querySelector('p').textContent = egg.text;
  }
  const n = found.size, all = list.children.length;
  $('k2').textContent = `Key two: ${n} of ${all} hidden words`; $('k2').classList.toggle('got', n === all);
  if (n !== all || $('final')) return;
  const pieces = [...found].sort((a, b) => a[0] - b[0]).map(e => e[1].piece).join('');
  const two = await sha(utf.encode(pieces)), last = await open(two, SEALED.final);
  if (!last || $('final')) return;
  keyTwo = two;
  const box = make('div'); box.id = 'final'; box.append(make('h2', last.title), make('p', last.text)); list.after(box);
  await vault();
}
/* Inside jokes. Reading this won't help, you had to be there. */
const jokes = new Map();
const loose = s => s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
async function openJoke(key) {
  for (const b of SEALED.jokes) { const r = await open(key, b); if (r) return r; }
  return null;
}
function keep(j) {
  jokes.set(j.piece, j.bit);
  if ($('k3')) { $('k3').textContent = `Key three: ${jokes.size} of ${SEALED.pieces} pieces`; $('k3').classList.toggle('got', jokes.size === SEALED.pieces); }
}
async function tryJoke(word) {
  if (!loose(word)) return null;
  const key = await stretch(loose(word)), j = await openJoke(key);
  if (j?.piece) { save(hex(key)); keep(j); }
  return j;
}
async function restore() {
  for (const h of saved()) { const e = await openAny(unhex(h)); if (e) found.set(e.id, e); else { const j = await openJoke(unhex(h)); if (j?.piece) keep(j); } }
  await shelf();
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
let fails = 0;
form('login', async () => {
  const typed = [$('user').value, $('pass').value];
  if (typed.some(t => /['"]\s*(or|union|;|--|and)\b/i.test(t) || /['"]\s*(;|--)/.test(t))) { await tryWord(["'", 'or', '1=1', '--'].join(' ')); return 'Nice try. There is no database to inject into.'; }
  if (typed.some(t => t.includes('<'))) return 'Shown as plain text, like everything else here: ' + typed.join(' ').slice(0, 80);
  if (await tryWord(typed[1])) return 'Welcome, admin. There’s nothing to manage. The site is a folder of files.';
  return ['Wrong password.', 'Still wrong.', 'It isn’t “password” either.', 'Have you looked around the page?'][Math.min(fails++, 3)];
});

/* ---------- the levels ---------- */
const LSTORE = 'ramen-levels', solved = [];   // solved[i] = { key, page }, page is what the key opened
const tight = s => s.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g, '');
let at = 0, urls = [];
const blobUrl = m => { const u = URL.createObjectURL(new Blob([bytes(m.data)], { type: m.type })); urls.push(u); return u; };
async function levelKey(word) {
  const before = solved.at(-1)?.key;
  const k = await crypto.subtle.importKey('raw', utf.encode(tight(word).slice(0, 200)), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: before ? await sha(before) : bytes(LEVELS.salt), iterations: LEVELS.iter }, k, 256));
}
async function climb(key) {
  const page = solved.length < LEVELS.locked.length && await open(key, LEVELS.locked[solved.length]);
  if (page) solved.push({ key, page });
  return !!page;
}
function show(i) {
  at = i;
  const all = LEVELS.locked.length, p = i ? solved[i - 1].page : LEVELS.first, box = $('level');
  urls.forEach(u => URL.revokeObjectURL(u)); urls = []; box.replaceChildren();
  const h = make('h3', p.title); h.tabIndex = -1;
  if (i < all) box.append(make('p', `Level ${i + 1}`, 'soft'));
  box.append(h, make('p', p.text));
  if (p.code) box.append(make('pre', p.code));
  if (p.img) { const m = new Image(); m.src = blobUrl(p.img); m.alt = p.alt || ''; box.append(m); if (p.file) { const a = make('a', 'Take it home'); a.href = m.src; a.download = p.file; box.append(a); } }
  if (p.audio) { const m = make('audio'); m.controls = true; m.src = blobUrl(p.audio); const a = make('a', 'Download the sound'); a.href = m.src; a.download = 'sound.wav'; box.append(m, a); }
  if (i < solved.length) box.append(make('p', `Solved: ${solved[i].page.was}`, 'solved'));
  [...$('steps').children].forEach((li, n) => { const b = li.firstChild; b.disabled = n > solved.length; b.classList.toggle('done', n < solved.length); if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  $('k1').textContent = `Key one: ${solved.length} of ${all} levels`; $('k1').classList.toggle('got', solved.length === all);
  return h;
}
async function game() {
  let old = [];
  try { const v = JSON.parse(localStorage.getItem(LSTORE)); if (Array.isArray(v)) old = v.slice(0, 40); } catch { /* start over */ }
  for (const h of old) if (typeof h !== 'string' || !HEX.test(h) || !await climb(unhex(h))) break;
  LEVELS.locked.forEach((_, n) => { const li = make('li'), b = make('button', String(n + 1)); b.type = 'button'; b.disabled = n > 0; b.setAttribute('aria-label', `Level ${n + 1}`); b.addEventListener('click', () => show(n).focus()); li.append(b); $('steps').append(li); });
  form('pw', async () => {
    const w = $('guess').value;
    if (!norm(w)) return 'Type something first.';
    const [key, egg, joke] = await Promise.all([tight(w) && solved.length < LEVELS.locked.length ? levelKey(w) : null, tryWord(w), tryJoke(w)]);
    if (joke && !joke.piece) return joke.say;
    const up = key && await climb(key);
    if (!up && !egg && !joke) return 'Wrong password.';
    $('guess').value = ''; begin();
    if (joke) { await vault(); return joke.say; }
    if (!up) return egg.title + '.';
    try { localStorage.setItem(LSTORE, JSON.stringify(solved.map(s => hex(s.key)))); } catch { /* fine */ }
    show(solved.length).focus(); await vault();
    return 'Right.';
  });
  await restore();
  if (solved.length || found.size || jokes.size) begin();
  await vault();
}
/* The front page looks normal until something opens. Then the puzzle takes over the big photo's spot. */
function begin() {
  if (!$('run').hidden) return;
  $('run').hidden = $('level').hidden = false; $('best').hidden = $('clue').hidden = true;
  document.querySelector('header').classList.add('on'); show(solved.length);
}

/* ---------- the vault: both keys, then the photos ---------- */
let isOpen = false;
async function vault() {
  if (isOpen || !keyTwo || jokes.size < SEALED.pieces || solved.length < LEVELS.locked.length) return;
  const both = new Uint8Array(96); both.set(solved.at(-1).key); both.set(keyTwo, 32);
  both.set(await sha(utf.encode([...jokes].sort((a, b) => a[0] - b[0]).map(j => j[1]).join(''))), 64);
  const v = await open(await sha(both), SEALED.vault);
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
  for (const name of LEVELS.photos) {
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
  $('all').addEventListener('click', () => { for (const n of LEVELS.photos) if (!change.has(n)) { change.set(n, 'gone'); draw(n); } });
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
if (typeof LEVELS !== 'undefined' && $('level')) game();

/* ---------- keys ---------- */
const last = [], arrows = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
addEventListener('keydown', e => {
  if (e.target instanceof HTMLInputElement) return;
  last.push(arrows[e.key] || String(e.key).toLowerCase()); if (last.length > 10) last.shift();
  if (last.length === 10 && last[0] === 'up' && last[9] === 'a') { const w = last.join(' '); last.length = 0; tryWord(w).catch(() => {}); }
});

console.log('%cRamen ranking', 'font:700 28px sans-serif;color:#f2a600');
console.log('Welcome to the kitchen. The word here is "menma". Nothing you paste in this console can hurt anyone but you.');
})();
