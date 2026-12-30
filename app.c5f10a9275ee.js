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
const SEALED = {"salt":"Ycy/Af2hQmrF4XTzTQEzOQ==","iter":600000,"blobs":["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"],"final":"7chFZLeG+B8lQY4bqGMw+gcyLFjeiRmuk4cbu79N0Oo0O1zF/vgAHW0WitxhQHx6CfKXw7DpyPDnN5+yXOBMZCovQiSafgUpEuXQ0m3NufaKzNL2KYRnixbPjUd3jkNeUlutyiD0y5O2NkB2Vasp2l/rB0kywZN/C2nDH+REaXaudLL3laINioBiJEzlhzDL/oywXo2mujVVwIVXVYAKXLDo2qCsNNbkRPOizQRCyk5FEPirh3tpvud6ypxjpywq/Q4dFAfhyn3Qw215VtCq2yoBiVQ35pWqrCllpTq7jDuE32R3DZ/BFcj/3U0ZXj5pNTZRuxB9XbhchblRkJ2w51iCAgTqFUcpHV/Pi2qdN2DFkFP4hGNEQN72F+6z8RYlJDjot7O77A56qRvVPnLW5ALV1q3yeTyEnKh7XC9YnaM0pK9TR2tEnWrpb7ALPhQg5LJ4cEZ5l4+4/WzZhnF6lCgVM8gTm9Z08b3lA1oZ5TV1YrRscs1ug6MKsok47VE63tr+z0CMwkCMzqBSH+zU942L9kUMZ4mXSPmReGPU0oq+dNPo7CAilmxDasiOCSNp0NW/n4yxFIi1/oevAhXM1lzqYV49z9/p8i0paMEYGZrqs0eGmueQrGnEgcEkRWqlZPIFXH2nH4Vbmtfg76QzVnvJEdag97AuHuKDPOB9RoqQOg5eXZRD0x7xH3YU7rLQb7yNqe11j40uE2Hiq+nDHI1v2Xui+puiQs2vpDB3mZ8+57G63RdaY0sY90ZIF2JRZDkOGfe/uJNvBbaQLZ4yUapncVBEZlSMWvzk0Tg8uMGHg0UVti1kEP4RSKiGVyPD1YA9rMnzeCap4WGW0vMaeT53uJwZsw1M4fEqInXRtsCWrEqbGUv3dphQZGo=","vault":"HneCc4sVq85v3mFTRmQNpD+sxDmFnRChLzH+rMe7fcEmsvkCNxpPor/TVeLjlszwJmsyqigbUqkRfiKxLBgFp8Xr2OhciNDaePiYkg38a/JcbeFeiHCXK083it030jp8Qq4jQfaIq2w0Nea44QkqSPMQr8tkujJJq1wNWo80+BgJHIvErLHHb7X+NZSBV1MstwdbVL7rdcJG+BABBGUltwgdUnRWUb/yPqAJKqwVecMMiQzQZtY2z7RPByNBbaqLKM9MV0eOvAnLj1ExtlHc96cDI6fo3MIh0cPRi51oZ4797ZQlvS3GwfM4KSy3Uy6tpTuKgbgycYXoTusNP3PhYYesh2Vz/RefSkQTDd3gSZGHkFKQp/Yb//6sQ1vvfG559FvPLWkUJKuFzIrTrTLTP0tfHfDi+0iEhT9ooJKnA/9kGhporJG9GCM07C1hVNN2E5I3H7VoURnhM00mG7Rkqn4zmrJ2NoNu5hP9Eya4N69VCr8OXL05LHeQMyQ7vi8GzEcooPtFswi3N78T3BoWem+V4jgHscDm9WEUb8w8TQsBpVpfJVDbDr0GqigkwQXuLBdBCtgTecYwn6ZXEoSBL8+iN8X1Iv9aP/Z69Dyf8XmJV/s46GHcZTEx2y7hVA83k88uWniJJlkc/uWxZF36pscUuUZeVfTVYelTKtDQ7fC3XD5JZYK4iD4Yf/IIFyxWU0+8kc+4BsZJVpBC7wYlPAToycZ4eFriG6DK30l2Qe/qrsxtk9f2LbWuiOqZmcVgyEfyYPg062qKNViJHSOtbTtAYVTefvM0fpcT6zXen+ckhdi9RF4wT2AX6bX3QCgHPTP+o85PZs7gBfLzAW2d57DgUAqQaZMoWYgslbpDEcav59/8L2VRyTBD6YLuwJxvItnHmoyaN9RaDPnu/m6hFgN1gMaSxVyBcSj1iTlW3XXl3amUgHs9Q5UeXXIjHFXbHJnCNGzSCeayoWhV","jokes":["DA8p4gAfrOMdm7VDRi+MUMBV5NnO6Hm20acxyx6NwC20mz/vKT4ecPGECcnZhCAN6iPD//xVgqne0GFDltICcLmGXtTWRCtb+G26xTOQC8XUsoqksgi0mJTZgoTbKYGFXHSQHCiYtLWKpLvUZojZ+Q1hDei9Zboy0LMzfXF15+W7goeQo2rNv+ovjmrC/HjHHemdQErwEVwI3gyB7o5ti0bXZ2ziH+Y/DPv5Cw+tiIOjZR1NhhS4J9CUmWTZStiHWBwk26JYa/VX6eJyT0q9JMxG0I2X8RC3wzmIzheiakD98133vTTIgxiTQBYwKDYsJSlk/zcgYZuHw753/47pu1OrQ1nOAg1UCscL3lA5xCg8SIwAzjAvKBAeIFj5CIIAOS5gMJ/nCoscuDWpsE7nzzksi1v5PGI9m4gvXFFLRXhBNq59l0LXzGMcz5OEhSOL2csN/XUJX+mGdmRMuXSW/KrO+8USA7HdU4ECsi6fEaSEonSQrYu2cOW5EYI5VHi7w9wR5j1oeghDN7L01JQOCWq3XoXH0jQ5Ss1/yU5z6M66aYt1S+kpLHEdQnGVbyXEpdhCyHPPrGE/mD3BKO/SnkEho/0dc8rsHwjQFksh8DABpt1ebePYu8STr9ExS65dP3s6GD3j6QGvdUItXASb8vew15ZczMgo25QSkR9Mr5ZpsdwjhFYaP0gH938vXdYTvI1Go0EpAdcyVAJsDC2P8qfDuNw9Q6ZpBrgq0i80VMiMTPnojnoKCUu55eeQIO9aIj7MFhA/kxig1iUi6rTUEYhLZoRiBrT8y1Qt+Gqai0nxhQIrDdi0FOTdDBDpaxEZ2vGlMgMQh0bPQ0PZlr/xFR8NzLARxbqTyy85eQ8tSd/fUxzpHPDqqdI/u3I=","3aIR22KMZ+SACjaH0Z1fjsGvfTWaiG+sTCzgsv22iJY5gEfeQAwe+p6W+EY0BLp1XHosMyGH7IdF0TUz2wpX6eItLrDTyePOZ7LbmS6Pr3sVeFOFdjSIPFNYBXyCAJAE/7ksBROYfT9wb2i9NbIARO5xd4VC67Ai1MinFJ/4fEzX93Z48TkUehhIwMEo7/4Ld1KB2EIPRZmESahH/0rJnKDiPyJxz3awF4hGgGu3RrweMGtsMYyUTHJX86Kz/Pd37GNwu6k+TYZdHLVJP0MTxLwVctN5+Ry5DampNdTbgHQzNyQRAyqlMoGJs/URfA0Qg3x1QBs7XayRujGb6qSPt5oGfm1GjBlKRXV/20tALQYgUWefQ3TqBPJczAxeAFGB3aNbaC0c3YVhdMqJ4pnqeSuLXqU+2Hg2D+O8bLNmLp9pnf3PfVTjmOoq2Hg8Px+VwLZX0GKBI+9UmDAeOX5zH4Aqhkyq+MtSKX8k6zvd8ArIrnHA7Jt26yTdpSAfASgO/xgDEAcv3fewefZVWqCwi+kj8Y6ktjXw/W47AExKs56o2Q+VPcF6v0HdLFuegEry+0pzH3XWhwOWZhiE+vVz5nm/JbTcpd9PREbK8KeHE/lwbuird9hvLACLCfPdKF7V5pN03Yhqw3TVQ2em2/bVvSLRvMnrK2hQwd3M3/JebcUmm45LHRrIZUcruXizD3/G9YlS0isWp+MPTnpdlDXkHMJxYTWmVCdH8MsxzXr/sqV0ZXsh7lOUfM4PalCfMnFIqpweV9dcwFDftcMj46gAIcJxoWO0MvHyeRBZYbh7wFdFuM9yCSbIyRWyNi0OJ0pfJyaNNokMw+3BWrBUO1ikXmN5johP6/Pg4PkIjnQBp2M7CyJ85LXyODPzCOE="],"pieces":1};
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
