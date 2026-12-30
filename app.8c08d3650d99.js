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
const SEALED = {"salt":"Iu74jC3amf3AjjDSf3VFNg==","iter":600000,"blobs":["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"],"final":"Rk3pVbn9xKcB+SBFRRMnCgCxx1hONwJMvLs/iPDJBj5Te0FY1oCAnDH5m47DKg4NUy4/YrSOFp3qd9hwf7Du62p6uCFmz7xCjW2j0uglHczHIQGolhaYjfzjX6MZhuT8HeWYNPWAlsvPMg52xoc1owVHGeFy2heUhoGZvbTL9K2/KKlSi8bnKCE2TjVqvyfcYKnHYauW6oOnklo/vfHqZQsOFGjkE/rdJyl+3BaibAyUditAvkAIhND/ZStiHuaRO2OunTiKcsVkJvWei2S9y22SwOhh9QOtbPunIm7c7mzePVKrOPgY44/8xXrX+BQvltIBLdxku5pojre6qIG1FI7q9yuJc8kb4Ce3tc4puWb6+nww7t/lpJK9JCvcA01Xx+5r+PxKzdrQ1/dgydxRQgzt/l+w/PZXh6fSYYbGAsRsnqJEXatR5fItbrNrUcGCR4SisRckjcOR+8c1k1p6gDZbMVIDN2EPTimaEOcosLuIqIVBonJT3eLiKOaXf5ebpV9LzpYfzfNi7xvzIRomhX3EmiVJI2rkHu6QodCMdUpkCKgtnXe6L5NkHWOfAo0qtb+uPixtTLhKivu5C2dLAFzU9gw27aaMceicntoQYX2H1FstnNxsIdSGeYO0LKR5UVjrA8mkYkSQ9frHMq0LWS9di3lj5mI+80mOxm1JPV4kI9AsSoyIYNHQNlXpXH/t1zt0TIpRb7wgHnfgvUgihGCeiLNvwFsoj93JhkehybiGM9kriZ1P1NP3QMl5LDoM8q3XKUNZS4BHlrcxv7nvKhsDaeL6v3mKLc7sUl6gds055h/E5tm2+dB8SA8L5SnPzTwc0oup4PuSGZFvXj0f1T5gB7m4MUrTo9zHNXlWUwi7EYWTiOmvq+wFmzU=","vault":"orGcQHTw09k/iW5A8dcsU4+Ism/DRIzKuRENCJdCFNjz7pFjGmhgO2bB80z5467DZC9mlFpKAH6nRbUiqlkPlzyTltmKOWXMdmt8mHw3xCdui42pPAvq/Q58UTJJ+f0AXVHaJGhWZtDjOUJr6ZhPMDlHw9k7PoMZ+kl7ckM9yFRq2okJBKCrFkqEmJD8FH6tuMKUbkhwVzztpzMcCLIoyO6pAGiTv/owOQdJe5QXSr6cndQLZ1CN92fqO8rEuEDnU24d8XaHwv4KXFhwuAzLAccJHGkY2HiwKfai58MA5VbuIVgDXpLnZ9UB4fGXXAS6lgKXD1WxyagjkcObnk3aGygIFwDDTUu//vFMCRcAHdZtOyYIscq9llspJJFn09FonyBimhSJE14vl3Ya+bdNwvLWKzmi/0GD94moh8BuGioG0sxzn81asv67b5Zr7jwu65Yqk+ym9Ae0q6+bThQgVX6WMg+Sa5XHmxtPT54OEpxxgMC6ML12xHBPfouy9fl3V1XH9/XAF843Ur6H/n4WA0bAXE/MMHt/fFwTuH8XO6oAwqOE4hpi2KSKiKPoCftd3PYOUumwG3jmDqbA4e4oBuRZCJgdlIbgrSgq72aadZivDGgMcgtFqs844wCWBnMLMW2gNtDak1P1biVr20kgYLog0i88ByLfZSoH9sD/DH1yXKdNxRhFozRqeVYqgfVIfTdouh+MA2K9hE/pbNELNZG4xZXpbpP14YQyvUV2E1MSFcy+GQ1AuvB43eXCav7eQFXf09Jy7Ih4/FlqjVUgGEnMgQWpSP256T124Cwhy+fQKTb22eLNMV99tIGdOeXJRI1u8xhEVr9PtXRPLI/YRUNlF7mSF8Oku3nojDdxK+XKdXqdfA+NWG0RcNLTeK61hytA82tXpUfjBwqefkhv0bcBv4hr9T/nb0x9cr8YCR1qMABgAf5/EU1F/38ONawUfm6Ns7x8gRc5FzCi"};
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
async function restore() {
  for (const h of saved()) { const e = await openAny(unhex(h)); if (e) found.set(e.id, e); }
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
    const [key, egg] = await Promise.all([tight(w) && solved.length < LEVELS.locked.length ? levelKey(w) : null, tryWord(w)]);
    const up = key && await climb(key);
    if (!up && !egg) return 'Wrong password.';
    $('guess').value = ''; begin();
    if (!up) return egg.title + '.';
    try { localStorage.setItem(LSTORE, JSON.stringify(solved.map(s => hex(s.key)))); } catch { /* fine */ }
    show(solved.length).focus(); await vault();
    return 'Right.';
  });
  await restore();
  if (solved.length || found.size) begin();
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
  if (isOpen || !keyTwo || solved.length < LEVELS.locked.length) return;
  const both = new Uint8Array(64); both.set(solved.at(-1).key); both.set(keyTwo, 32);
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
