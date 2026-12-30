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
const SEALED = {"salt":"41TnahUQzqIEduO1Wz4Fgw==","iter":600000,"blobs":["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"],"final":"miXLQKSEaplLeo3amMRu4PoT10QafvxNZumNu5QWtIoyoF8pRKuPqFSe0KzvlrNo0cWdK6L3pJ4qwf9a1aLdeO1VTM5+Yxa76ilLvlZ4MHPunJS4CCZ+uFGwpbleiaAy1lIwsUvcfUVeYM9RXVG2N/1WXEfowcS26Ncn85zvo5M2/x/kOrxH6p6/i++EmOmhWWJIYXoAi+XvTZhpyLdzWvWrjmuyRxCCCIN5yo76nSrsOiOSMu62+CmK7Ajvzbw2AKklm/Ki76hOYSxfYuQco9+RgPkT9Fm35WaOfKgwsHb6ZNaiSQDg/EQ5bKwTgz4TWEmFS8Z8XA65cttHPRkIWU8Ci7sPiXYc7PgjumnnYefiFWWTgJEFPc8qCSM5VTUN7y16yUpxV7AthSHyERR/OqXswSIZOFEP+x8JcZfyeO6pKnCE4vah6Jt0eQ0SRjwgOl9UaDVaxBE3Drbu6wI2kbHUw2Qs9H4XCTYk2+qmCNnvU8yaoQ19LfP04m0PixTW7RIlO6wOD8yoqNQROWLKtapaD90sUY96MvMn4DUjRr580TmsZgc+PH3+yP9tTzb6OY7CRS7uOlKARqkfIgwJRvyIb1QDMazqRtERwX4Jg4AhSIXFaPHvoam2kNfcc0H8rpQDH/DQj8hXQRIDDUNvcLvMh2nPhaflkp0ICn44Z6qldQzsCJbwHZEoT70WBDmr8x/1Fht+c/bfbQEB4xtswb3otVpfwRniv4mS7fHSZxHk3vNhgTn/UaxaTdUp2PqGqE4DpkZXsYjodBeWaLhxVv/+8PYDgWsTEaDmw1Ok+2d0/9/W3XhUdD042VcFFBi8Y7nzIxZI8BUVsdNDeXaN9dxvEJUMfsV7oUXZKEoXav4NbRLkp++7XcF/JFM=","vault":"5PFkCR8PEMuI/kyzvXB2Hiak9yi2yKRVy81ng2uCn0IdSRYLyYpgDdSBESWPxMv091751RCKDJ5wIKNPKbvLTFmiD4c7VdARbIKj1cKvp+zDhKg6HgrB+hI3u6v27Tgo/xoPMnPFtHksCjytXTjHxz2DEecIsslxMNApSlX1lutgolpZODL2Eid0BlUluUt/7KzXYuMLeK4tJXunqoCKmblfGAS2zELqu/cCqu9yu4IFr/nY8JfHux8rXaC+iM/TsMalH28mjQLEu+fcp/k5X9erYH0cpBWy4x3K2FTzOnjCUInTVp5CMPRdrVcoFVMOOBZGgZw97kJoEnmYTB1Hfmal4ErTKxsZ13JdoBVsD6cJXfDXWcm4XBnmQXiy/meuv6wDghzSx5BZgcq73I6pp1v+eM3G1mLYHcubWjV4fXdMmw5o76N2XSmm/eepwJuK4L89PmPbHyr9hHvSjkzBET1AWTmLIWlaP55oUkryW8JH5oMMVwoe26jGCnwCa+IxYsFmDXm0/7OLKGW3Bj4UV2+rKTyUPKs/XGogKdHtDr7hdW64kQKM+Qt6WR6mDCaHBTbysb8EHxu21LRNePuJgOcDnMCb0NzugZPyRtIovzmymD/qAwNLfYJAM2wRp/Z25lsRzBGxB5ifFaip7Cf3j2HBQ8fILxoX3rHVQ6oSKq14n7Hm4lV3+Q5Jdwkn20yXLXFTnTaTbUK28Caaw0+uOq6PX35I06/yXX6xD4tF21+5+IudcB0xgvfWNTQopPV1y357gfGdyFu1lNZIzwGCJZT5A6biMOtX2HxEJ8W7c3iI7igs6V/gxR9yusFDIDEogF3HDpqLHASckXgqC/3WPBKXIjA86zlukvTDTZGpOLBAn8tuPkQ2UoK0ZOYbcdltwtOKhA+2OjGb4DUpAGT1JawJG41T4xUJEyB2MgtwvkABiPSYt9MFmczKxB4pvp+0rDlwNiUvM6CPCCXX","jokes":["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"],"asks":["sum slight"],"pieces":9};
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

/* ---------- addresses that aren't on the menu, except for some people ---------- */
async function secret() {
  let name = '';
  try { name = loose(decodeURIComponent(/^\/([^/]{1,180})\/?$/.exec(location.pathname)?.[1] ?? '')); } catch { return; }
  if (!name) return;
  const key = await stretch('page/' + name);
  let p = null;
  for (const b of PAGES) if (p = await open(key, b)) break;
  if (!p) return;
  document.title = p.title; $('nope').textContent = p.title; $('nope-text').textContent = p.text;
  const box = $('secret'); box.replaceChildren();
  if (p.img) { const m = new Image(); m.src = blobUrl(p.img); m.alt = p.alt; box.append(m); }
  if (p.audio) { const m = make('audio'); m.controls = true; m.src = blobUrl(p.audio); box.append(m); }
  const j = await openJoke(key), a = make('a', 'Back to the password box'); a.href = '/';
  if (j?.piece) { save(hex(key)); keep(j); box.append(make('p', j.say, 'solved')); }
  box.append(a);
}
if (typeof PAGES !== 'undefined' && $('nope')) secret().catch(() => {});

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
